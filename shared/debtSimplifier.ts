export interface Split {
  userId: string;
  shareAmount: number;
}

export interface Expense {
  payerId: string;
  totalAmount: number;
  splits: Split[];
}

export interface Settlement {
  fromUserId: string;
  toUserId: string;
  amount: number;
}

export interface Transfer {
  from: string;
  to: string;
  amount: number;
}

export function calculateNetBalances(
  expenses: Expense[],
  settlements: Settlement[] = []
): Record<string, number> {
  const balances: Record<string, number> = {};
  const addBalance = (userId: string, amount: number) => {
    balances[userId] = (balances[userId] || 0) + amount;
  };

  for (const exp of expenses) {
    addBalance(exp.payerId, exp.totalAmount);
    for (const split of exp.splits) {
      addBalance(split.userId, -split.shareAmount);
    }
  }

  for (const set of settlements) {
    addBalance(set.fromUserId, set.amount);
    addBalance(set.toUserId, -set.amount);
  }

  return balances;
}

export function simplifyDebts(balances: Record<string, number>): Transfer[] {
  const debtors: { userId: string; amount: number }[] = [];
  const creditors: { userId: string; amount: number }[] = [];

  for (const [userId, amount] of Object.entries(balances)) {
    if (amount < -10) debtors.push({ userId, amount: Math.abs(amount) });
    else if (amount > 10) creditors.push({ userId, amount });
  }

  const transfers: Transfer[] = [];
  while (debtors.length > 0 && creditors.length > 0) {
    debtors.sort((a, b) => b.amount - a.amount);
    creditors.sort((a, b) => b.amount - a.amount);

    const maxDebtor = debtors[0];
    const maxCreditor = creditors[0];
    const settledAmount = Math.min(maxDebtor.amount, maxCreditor.amount);

    transfers.push({
      from: maxDebtor.userId,
      to: maxCreditor.userId,
      amount: Math.round(settledAmount),
    });

    maxDebtor.amount -= settledAmount;
    maxCreditor.amount -= settledAmount;

    if (maxDebtor.amount <= 10) debtors.shift();
    if (maxCreditor.amount <= 10) creditors.shift();
  }

  return transfers;
}
