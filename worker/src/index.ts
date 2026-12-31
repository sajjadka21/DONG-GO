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

const app = new Hono<{ Bindings: Bindings }>();
app.use('/api/*', cors());

app.get('/api/health', (c) => {
  return c.json({ ok: true, service: 'donggo-api', timestamp: new Date().toISOString() });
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
