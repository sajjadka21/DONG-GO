export interface GroupMember {
  id: string;
  name: string;
  nickname?: string;
}

export interface ParsedExpense {
  payerId: string;
  totalAmount: number;
  category: string;
  description: string;
  expenseDate: string;
  splits: { userId: string; shareAmount: number }[];
  needsReview: boolean;
}

const VALID_CATEGORIES = ['غذا', 'کافه', 'رفت‌وآمد', 'خرید خونه', 'تفریح', 'سفر', 'عمومی'];

const SYSTEM_PROMPT = [
  'تو یک مبدل دقیق متن فارسی محاوره‌ای به JSON حساب‌کتاب (دونگ) هستی.',
  'فقط یک آبجکت JSON معتبر بدون هیچ متن اضافه یا markdown برگردان.',
  'قوانین:',
  '1. واحد پول تومان است. در گفتار فارسی «۴۵۰ تومن» یعنی 450000 و «یک و دویست» یعنی 1200000 تومان.',
  '2. اسم افراد را فقط از لیست اعضای گروه (members) انتخاب کن و id آن‌ها را بگذار. اگر گفت «من/خودم»، currentUserId را بگذار.',
  '3. اگر نگفت چه کسانی شریک هستند، همه اعضا را در participants بگذار.',
  '4. اگر کسی سهم اضافه یا کمتری داشت (مثلاً رضا ۵۰ تومن کمتر خورد)، در adjustments ثبت کن (منفی برای کمتر، مثبت برای بیشتر).',
  '5. دسته‌بندی یکی از این‌ها باشد: غذا، کافه، رفت‌وآمد، خرید خونه، تفریح، سفر، عمومی.',
  'ساختار خروجی:',
  '{"payerId":"id","totalAmount":450000,"category":"غذا","description":"توضیح کوتاه","expenseDate":"YYYY-MM-DD","participants":["id1","id2"],"adjustments":[{"userId":"id2","delta":-50000}]}',
].join('\n');

function computeBalancedSplits(
  totalAmount: number,
  participants: string[],
  adjustmentsMap: Record<string, number>
): { userId: string; shareAmount: number }[] {
  const safeTotal = Math.max(0, Math.round(totalAmount));
  if (participants.length === 0) return [];

  let totalAdjustments = 0;
  for (const uid of participants) {
    totalAdjustments += adjustmentsMap[uid] || 0;
  }

  // Prevent adjustments from exceeding the total pool or turning base share negative
  if (totalAdjustments > safeTotal) {
    const scale = safeTotal > 0 ? safeTotal / totalAdjustments : 0;
    totalAdjustments = 0;
    for (const uid of participants) {
      adjustmentsMap[uid] = Math.round((adjustmentsMap[uid] || 0) * scale);
      totalAdjustments += adjustmentsMap[uid];
    }
  }

  const basePool = Math.max(0, safeTotal - totalAdjustments);
  const baseShare = Math.floor(basePool / participants.length);
  let remainder = basePool - baseShare * participants.length;

  const splits = participants.map((userId) => {
    const extra = remainder > 0 ? 1 : 0;
    if (remainder > 0) remainder -= 1;
    const rawShare = baseShare + (adjustmentsMap[userId] || 0) + extra;
    return { userId, shareAmount: Math.max(0, Math.round(rawShare)) };
  });

  // Final rebalance so sum(splits) === safeTotal exactly
  const currentSum = splits.reduce((sum, s) => sum + s.shareAmount, 0);
  let diff = safeTotal - currentSum;
  if (diff !== 0) {
    for (let i = 0; i < splits.length && diff !== 0; i++) {
      if (diff > 0) {
        splits[i].shareAmount += diff;
        diff = 0;
      } else {
        const reducible = Math.min(splits[i].shareAmount, Math.abs(diff));
        splits[i].shareAmount -= reducible;
        diff += reducible;
      }
    }
  }

  return splits;
}

export async function parseExpenseWithAI(
  ai: Ai,
  text: string,
  members: GroupMember[],
  currentUserId: string,
  todayDate: string
): Promise<ParsedExpense> {
  const validMembers: GroupMember[] =
    members.length > 0 ? members : [{ id: currentUserId, name: 'خودم' }];
  const memberIds = new Set(validMembers.map((m) => m.id));

  const userMessage = JSON.stringify({
    today: todayDate,
    currentUserId,
    members: validMembers.map((m) => ({
      id: m.id,
      name: m.name,
      nickname: m.nickname || '',
    })),
    text,
  });

  const response: { response?: string } = await ai.run('@cf/meta/llama-3.1-8b-instruct-fast', {
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userMessage },
    ],
    temperature: 0.1,
    max_tokens: 350,
  });

  const rawText = typeof response?.response === 'string' ? response.response : '';
  const jsonMatch = rawText.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('Invalid AI JSON output');

  const data = JSON.parse(jsonMatch[0]);

  // Filter participants strictly to valid group members and deduplicate
  const rawParticipants: string[] = Array.isArray(data.participants)
    ? Array.from(new Set(data.participants.filter((id: unknown) => typeof id === 'string' && memberIds.has(id))))
    : [];
  const participants =
    rawParticipants.length > 0 ? rawParticipants : validMembers.map((m) => m.id);

  const adjustmentsMap: Record<string, number> = {};
  if (Array.isArray(data.adjustments)) {
    for (const adj of data.adjustments) {
      if (
        adj &&
        typeof adj.userId === 'string' &&
        participants.includes(adj.userId) &&
        typeof adj.delta === 'number' &&
        Number.isFinite(adj.delta)
      ) {
        adjustmentsMap[adj.userId] = (adjustmentsMap[adj.userId] || 0) + Math.round(adj.delta);
      }
    }
  }

  const parsedAmount = Number(data.totalAmount);
  const totalAmount = Number.isFinite(parsedAmount) && parsedAmount > 0 ? Math.round(parsedAmount) : 0;
  const splits = computeBalancedSplits(totalAmount, participants, adjustmentsMap);

  const payerId =
    typeof data.payerId === 'string' && memberIds.has(data.payerId) ? data.payerId : currentUserId;
  const category =
    typeof data.category === 'string' && VALID_CATEGORIES.includes(data.category)
      ? data.category
      : 'عمومی';
  const description =
    typeof data.description === 'string' && data.description.trim()
      ? data.description.trim().slice(0, 80)
      : text.trim().slice(0, 40);
  const expenseDate =
    typeof data.expenseDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(data.expenseDate)
      ? data.expenseDate
      : todayDate;

  return {
    payerId,
    totalAmount,
    category,
    description,
    expenseDate,
    splits,
    needsReview: totalAmount <= 0,
  };
}
