import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { parseExpenseWithAI, GroupMember } from './aiParser';

type Bindings = {
  AI: Ai;
  DB: D1Database;
};

interface SplitInput {
  userId: string;
  shareAmount: number;
}

interface UserAccountRow {
  username: string;
  password_hash: string;
  salt: string;
  session_token: string | null;
  app_data: string | null;
  updated_at: string;
}

const app = new Hono<{ Bindings: Bindings }>();
app.use('/api/*', cors());

async function ensureAuthTable(db: D1Database) {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS user_accounts (
        username TEXT PRIMARY KEY,
        password_hash TEXT NOT NULL,
        salt TEXT NOT NULL,
        session_token TEXT,
        app_data TEXT,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`
    )
    .run();
}

function normalizeUsername(raw: unknown): string {
  return typeof raw === 'string' ? raw.trim().toLowerCase().replace(/[^a-z0-9._-]/g, '') : '';
}

function bufToHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function hashPassword(password: string, saltHex: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, [
    'deriveBits',
  ]);
  const saltBytes = new Uint8Array(saltHex.match(/.{2}/g)?.map((h) => parseInt(h, 16)) || []);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: saltBytes, iterations: 100000, hash: 'SHA-256' },
    key,
    256
  );
  return bufToHex(bits);
}

function generateRandomHex(bytes = 16): string {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return bufToHex(arr.buffer);
}

app.get('/api/health', (c) => {
  return c.json({ ok: true, service: 'donggo-api', timestamp: new Date().toISOString() });
});

app.post('/api/auth/register', async (c) => {
  try {
    await ensureAuthTable(c.env.DB);
    const body = await c.req.json();
    const username = normalizeUsername(body?.username);
    const password = typeof body?.password === 'string' ? body.password : '';
    const appData = body?.data ? JSON.stringify(body.data) : null;

    if (username.length < 3) {
      return c.json(
        { success: false, error: 'نام کاربری باید حداقل ۳ کاراکتر انگلیسی/عدد باشد.' },
        400
      );
    }
    if (password.length < 4) {
      return c.json({ success: false, error: 'رمز عبور باید حداقل ۴ کاراکتر باشد.' }, 400);
    }

    const existing = await c.env.DB.prepare('SELECT username FROM user_accounts WHERE username = ?')
      .bind(username)
      .first();
    if (existing) {
      return c.json({ success: false, error: 'این نام کاربری قبلاً ثبت شده است.' }, 409);
    }

    const salt = generateRandomHex(16);
    const passwordHash = await hashPassword(password, salt);
    const sessionToken = generateRandomHex(24);
    const now = new Date().toISOString();

    await c.env.DB.prepare(
      'INSERT INTO user_accounts (username, password_hash, salt, session_token, app_data, updated_at) VALUES (?, ?, ?, ?, ?, ?)'
    )
      .bind(username, passwordHash, salt, sessionToken, appData, now)
      .run();

    return c.json({ success: true, username, token: sessionToken, updatedAt: now }, 201);
  } catch (err) {
    console.error('register error:', err);
    return c.json({ success: false, error: 'خطا در ثبت‌نام حساب کاربری.' }, 500);
  }
});

app.post('/api/auth/login', async (c) => {
  try {
    await ensureAuthTable(c.env.DB);
    const body = await c.req.json();
    const username = normalizeUsername(body?.username);
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!username || !password) {
      return c.json({ success: false, error: 'نام کاربری و رمز عبور را وارد کنید.' }, 400);
    }

    const row = await c.env.DB.prepare(
      'SELECT username, password_hash, salt, session_token, app_data, updated_at FROM user_accounts WHERE username = ?'
    )
      .bind(username)
      .first<UserAccountRow>();

    if (!row) {
      return c.json({ success: false, error: 'نام کاربری یا رمز عبور اشتباه است.' }, 401);
    }

    const computed = await hashPassword(password, row.salt);
    if (computed !== row.password_hash) {
      return c.json({ success: false, error: 'نام کاربری یا رمز عبور اشتباه است.' }, 401);
    }

    const sessionToken = row.session_token || generateRandomHex(24);
    if (!row.session_token) {
      await c.env.DB.prepare('UPDATE user_accounts SET session_token = ? WHERE username = ?')
        .bind(sessionToken, username)
        .run();
    }

    let parsedData: unknown = null;
    if (row.app_data) {
      try {
        parsedData = JSON.parse(row.app_data);
      } catch {
        parsedData = null;
      }
    }

    return c.json({
      success: true,
      username: row.username,
      token: sessionToken,
      data: parsedData,
      updatedAt: row.updated_at,
    });
  } catch (err) {
    console.error('login error:', err);
    return c.json({ success: false, error: 'خطا در ورود به حساب کاربری.' }, 500);
  }
});

app.get('/api/auth/me', async (c) => {
  try {
    await ensureAuthTable(c.env.DB);
    const authHeader = c.req.header('Authorization') || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!token) {
      return c.json({ success: false, error: 'نشست کاربری معتبر نیست.' }, 401);
    }

    const row = await c.env.DB.prepare(
      'SELECT username, app_data, updated_at FROM user_accounts WHERE session_token = ?'
    )
      .bind(token)
      .first<{ username: string; app_data: string | null; updated_at: string }>();

    if (!row) {
      return c.json({ success: false, error: 'نشست منقضی شده؛ دوباره وارد شوید.' }, 401);
    }

    let parsedData: unknown = null;
    if (row.app_data) {
      try {
        parsedData = JSON.parse(row.app_data);
      } catch {
        parsedData = null;
      }
    }

    return c.json({
      success: true,
      username: row.username,
      data: parsedData,
      updatedAt: row.updated_at,
    });
  } catch (err) {
    console.error('me error:', err);
    return c.json({ success: false, error: 'خطا در دریافت اطلاعات حساب.' }, 500);
  }
});

app.post('/api/auth/sync', async (c) => {
  try {
    await ensureAuthTable(c.env.DB);
    const authHeader = c.req.header('Authorization') || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!token) {
      return c.json({ success: false, error: 'برای همگام‌سازی ابتدا وارد شوید.' }, 401);
    }

    const body = await c.req.json();
    const appData = body?.data ? JSON.stringify(body.data) : null;
    if (!appData) {
      return c.json({ success: false, error: 'داده همگام‌سازی خالی است.' }, 400);
    }

    const now = new Date().toISOString();
    const result = await c.env.DB.prepare(
      'UPDATE user_accounts SET app_data = ?, updated_at = ? WHERE session_token = ?'
    )
      .bind(appData, now, token)
      .run();

    if (!result.meta?.changes) {
      return c.json({ success: false, error: 'نشست کاربری معتبر نیست.' }, 401);
    }

    return c.json({ success: true, updatedAt: now });
  } catch (err) {
    console.error('sync error:', err);
    return c.json({ success: false, error: 'خطا در ذخیره ابری اطلاعات.' }, 500);
  }
});

app.post('/api/parse-expense', async (c) => {
  try {
    const body = await c.req.json();
    const text = typeof body?.text === 'string' ? body.text.trim() : '';
    const groupId = typeof body?.groupId === 'string' ? body.groupId.trim() : '';
    const currentUserId = typeof body?.currentUserId === 'string' ? body.currentUserId.trim() : '';

    if (!text || !currentUserId) {
      return c.json({ success: false, error: 'اطلاعات ورودی ناقص است.' }, 400);
    }

    let groupMembers: GroupMember[] = Array.isArray(body?.members)
      ? body.members.filter(
          (m: unknown): m is GroupMember =>
            Boolean(m) &&
            typeof (m as GroupMember).id === 'string' &&
            typeof (m as GroupMember).name === 'string'
        )
      : [];

    if (groupMembers.length === 0 && groupId && c.env.DB) {
      const { results } = await c.env.DB.prepare(
        'SELECT u.id, u.name, gm.nickname FROM group_members gm JOIN users u ON u.id = gm.user_id WHERE gm.group_id = ?'
      )
        .bind(groupId)
        .all<GroupMember>();
      groupMembers = results || [];
    }

    const todayDate = new Date().toISOString().split('T')[0];
    const parsed = await parseExpenseWithAI(
      c.env.AI,
      text,
      groupMembers,
      currentUserId,
      todayDate
    );

    return c.json({ success: true, data: parsed });
  } catch (err) {
    console.error('parse-expense error:', err);
    return c.json(
      {
        success: false,
        fallbackToManual: true,
        error: 'پردازش هوشمند کلادفلر انجام نشد؛ از موتور آفلاین استفاده کنید.',
      },
      503
    );
  }
});

app.get('/api/groups/:groupId', async (c) => {
  try {
    const groupId = c.req.param('groupId');
    const group = await c.env.DB.prepare('SELECT * FROM groups WHERE id = ?').bind(groupId).first();
    if (!group) {
      return c.json({ success: false, error: 'گروه پیدا نشد.' }, 404);
    }

    const { results: members } = await c.env.DB.prepare(
      'SELECT u.id, u.name, u.card_number AS cardNumber, gm.nickname FROM group_members gm JOIN users u ON u.id = gm.user_id WHERE gm.group_id = ?'
    )
      .bind(groupId)
      .all();

    const { results: expenses } = await c.env.DB.prepare(
      'SELECT * FROM expenses WHERE group_id = ? ORDER BY created_at DESC'
    )
      .bind(groupId)
      .all();

    const { results: settlements } = await c.env.DB.prepare(
      'SELECT * FROM settlements WHERE group_id = ? ORDER BY settled_at DESC'
    )
      .bind(groupId)
      .all();

    return c.json({ success: true, data: { ...group, members, expenses, settlements } });
  } catch (err) {
    console.error('get group error:', err);
    return c.json({ success: false, error: 'خطا در دریافت اطلاعات گروه.' }, 500);
  }
});

app.post('/api/expenses', async (c) => {
  try {
    const body = await c.req.json();
    const totalAmount = Math.round(Number(body?.totalAmount));
    const splits: SplitInput[] = Array.isArray(body?.splits) ? body.splits : [];

    if (
      !body?.groupId ||
      !body?.payerId ||
      !body?.description ||
      !body?.expenseDate ||
      !Number.isFinite(totalAmount) ||
      totalAmount <= 0 ||
      splits.length === 0
    ) {
      return c.json({ success: false, error: 'فیلدهای هزینه ناقص یا نامعتبر است.' }, 400);
    }

    const splitsSum = splits.reduce((acc, s) => acc + Math.round(Number(s.shareAmount) || 0), 0);
    if (Math.abs(splitsSum - totalAmount) > 1) {
      return c.json(
        { success: false, error: 'جمع سهم اعضا باید دقیقاً برابر مبلغ کل باشد.' },
        400
      );
    }

    const expenseId = crypto.randomUUID();
    const statements = [
      c.env.DB.prepare(
        'INSERT INTO expenses (id, group_id, payer_id, total_amount, category, description, raw_voice_text, expense_date) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
      ).bind(
        expenseId,
        body.groupId,
        body.payerId,
        totalAmount,
        body.category || 'عمومی',
        String(body.description).trim(),
        body.rawVoiceText || null,
        body.expenseDate
      ),
      ...splits.map((s) =>
        c.env.DB.prepare(
          'INSERT INTO expense_splits (expense_id, user_id, share_amount) VALUES (?, ?, ?)'
        ).bind(expenseId, s.userId, Math.round(Number(s.shareAmount)))
      ),
    ];

    await c.env.DB.batch(statements);
    return c.json({ success: true, expenseId }, 201);
  } catch (err) {
    console.error('create expense error:', err);
    return c.json({ success: false, error: 'خطا در ثبت هزینه در دیتابیس.' }, 500);
  }
});

app.post('/api/settlements', async (c) => {
  try {
    const body = await c.req.json();
    const amount = Math.round(Number(body?.amount));
    if (
      !body?.groupId ||
      !body?.fromUserId ||
      !body?.toUserId ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      return c.json({ success: false, error: 'اطلاعات تسویه ناقص یا نامعتبر است.' }, 400);
    }

    const id = crypto.randomUUID();
    await c.env.DB.prepare(
      'INSERT INTO settlements (id, group_id, from_user_id, to_user_id, amount) VALUES (?, ?, ?, ?, ?)'
    )
      .bind(id, body.groupId, body.fromUserId, body.toUserId, amount)
      .run();

    return c.json({ success: true, settlementId: id }, 201);
  } catch (err) {
    console.error('create settlement error:', err);
    return c.json({ success: false, error: 'خطا در ثبت تسویه حساب.' }, 500);
  }
});

export default app;
