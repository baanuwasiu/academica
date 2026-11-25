import type {
  Account,
  AccountType,
  BalanceSheet,
  ClassFeeRow,
  FinanceState,
  LedgerRow,
  StatementRows,
  TrialBalance,
  Tx,
} from "./types";

const nf = new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 });

export function money(n: number): string {
  const v = Math.round(Number(n) || 0);
  return `${v < 0 ? "-₦" : "₦"}${nf.format(Math.abs(v))}`;
}

export function shortMoney(n: number): string {
  const v = Math.round(Number(n) || 0);
  const abs = Math.abs(v);
  if (abs >= 1_000_000) return `₦${(v / 1_000_000).toFixed(2)}m`;
  if (abs >= 1_000) return `₦${Math.round(v / 1_000)}k`;
  return money(v);
}

export function dateLabel(value: string): string {
  if (!value) return "—";
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function shortDate(value: string): string {
  if (!value) return "—";
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
}

export function monthKey(value: string): string {
  return value.slice(0, 7);
}

export function monthLabel(key: string): string {
  const [y, m] = key.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("en-GB", { month: "short" });
}

export function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function typeLabel(type: AccountType): string {
  return (
    {
      asset: "Asset",
      liability: "Liability",
      equity: "Fund",
      income: "Income",
      expense: "Expense",
    }[type] || type
  );
}

export function accountMap(state: FinanceState): Record<string, Account> {
  return Object.fromEntries(state.accounts.map((a) => [a.code, a]));
}

export function accountName(state: FinanceState, code: string): string {
  return state.accounts.find((a) => a.code === code)?.name || code;
}

export function posted(state: FinanceState): Tx[] {
  return state.transactions.filter((t) => t.status === "posted");
}

export function linesTotal(lines: { debit: number; credit: number }[]): { debit: number; credit: number } {
  return lines.reduce(
    (acc, l) => ({ debit: acc.debit + (Number(l.debit) || 0), credit: acc.credit + (Number(l.credit) || 0) }),
    { debit: 0, credit: 0 },
  );
}

export function isBalanced(lines: { debit: number; credit: number }[]): boolean {
  const { debit, credit } = linesTotal(lines);
  return debit > 0 && Math.abs(debit - credit) < 0.5;
}

export function ledger(state: FinanceState): Record<string, LedgerRow> {
  const map: Record<string, LedgerRow> = {};
  state.accounts.forEach((a) => {
    map[a.code] = { ...a, opening: 0, debit: 0, credit: 0, balance: 0, closingDebit: 0, closingCredit: 0 };
  });

  posted(state).forEach((t) => {
    t.lines.forEach((line) => {
      const row = map[line.code];
      if (!row) return;
      const debit = Number(line.debit) || 0;
      const credit = Number(line.credit) || 0;
      if (t.kind === "opening") {
        row.opening += debit - credit;
      } else {
        row.debit += debit;
        row.credit += credit;
      }
    });
  });

  Object.values(map).forEach((row) => {
    row.balance = row.opening + row.debit - row.credit;
    row.closingDebit = Math.max(row.balance, 0);
    row.closingCredit = Math.max(-row.balance, 0);
  });

  return map;
}

export function trialBalance(state: FinanceState): TrialBalance {
  const rows = Object.values(ledger(state))
    .filter((r) => Math.abs(r.balance) > 0.5)
    .map((r) => ({ code: r.code, name: r.name, type: r.type, debit: r.closingDebit, credit: r.closingCredit }))
    .sort((a, b) => a.code.localeCompare(b.code));
  const debit = rows.reduce((s, r) => s + r.debit, 0);
  const credit = rows.reduce((s, r) => s + r.credit, 0);
  return { rows, debit, credit, balanced: Math.abs(debit - credit) < 0.5 };
}

export function incomeStatement(state: FinanceState): StatementRows {
  const accounts = accountMap(state);
  const income = new Map<string, { name: string; amount: number }>();
  const expense = new Map<string, { name: string; amount: number }>();

  posted(state).forEach((t) => {
    if (t.kind === "opening") return;
    t.lines.forEach((line) => {
      const acc = accounts[line.code];
      if (!acc) return;
      const debit = Number(line.debit) || 0;
      const credit = Number(line.credit) || 0;
      if (acc.type === "income") {
        const prev = income.get(acc.code) || { name: acc.name, amount: 0 };
        income.set(acc.code, { name: acc.name, amount: prev.amount + credit - debit });
      }
      if (acc.type === "expense") {
        const prev = expense.get(acc.code) || { name: acc.name, amount: 0 };
        expense.set(acc.code, { name: acc.name, amount: prev.amount + debit - credit });
      }
    });
  });

  const incomeRows = [...income.entries()]
    .map(([code, v]) => ({ code, name: v.name, amount: v.amount }))
    .filter((r) => Math.abs(r.amount) > 0.5)
    .sort((a, b) => b.amount - a.amount);
  const expenseRows = [...expense.entries()]
    .map(([code, v]) => ({ code, name: v.name, amount: v.amount }))
    .filter((r) => Math.abs(r.amount) > 0.5)
    .sort((a, b) => b.amount - a.amount);

  const totalIncome = incomeRows.reduce((s, r) => s + r.amount, 0);
  const totalExpense = expenseRows.reduce((s, r) => s + r.amount, 0);
  return { incomeRows, expenseRows, totalIncome, totalExpense, surplus: totalIncome - totalExpense };
}

export function balanceSheet(state: FinanceState): BalanceSheet {
  const books = Object.values(ledger(state));
  const income = incomeStatement(state);

  const assetRows = books
    .filter((r) => r.type === "asset" && Math.abs(r.balance) > 0.5)
    .map((r) => ({ code: r.code, name: r.name, amount: r.balance }));
  const liabilityRows = books
    .filter((r) => r.type === "liability" && Math.abs(r.balance) > 0.5)
    .map((r) => ({ code: r.code, name: r.name, amount: -r.balance }));
  const equityRows = books
    .filter((r) => r.type === "equity" && Math.abs(r.balance) > 0.5)
    .map((r) => ({ code: r.code, name: r.name, amount: -r.balance }));

  const assets = assetRows.reduce((s, r) => s + r.amount, 0);
  const liabilities = liabilityRows.reduce((s, r) => s + r.amount, 0);
  const equity = equityRows.reduce((s, r) => s + r.amount, 0);
  const total = liabilities + equity + income.surplus;

  return {
    assetRows,
    liabilityRows,
    equityRows,
    assets,
    liabilities,
    equity,
    surplus: income.surplus,
    total,
    difference: assets - total,
    balanced: Math.abs(assets - total) < 0.5,
  };
}

export function classFees(state: FinanceState): ClassFeeRow[] {
  const rows = state.classes.map((cls) => {
    let billed = 0;
    let collected = 0;
    posted(state).forEach((t) => {
      if (t.classId !== cls.id) return;
      t.lines.forEach((line) => {
        if (line.code === "4010") billed += Number(line.credit) || 0;
        if (line.code === "1030" && t.kind === "receipt") collected += Number(line.credit) || 0;
      });
    });
    return {
      id: cls.id,
      name: cls.name,
      students: cls.students,
      billed,
      collected,
      outstanding: billed - collected,
      rate: billed ? collected / billed : 0,
    };
  });
  return rows;
}

export function monthlyCash(state: FinanceState): { key: string; label: string; inflow: number; outflow: number }[] {
  const keys: Record<string, { key: string; label: string; inflow: number; outflow: number }> = {};
  const d = new Date(`${state.term.start}T00:00:00`);
  const end = new Date(`${state.term.end}T00:00:00`);
  while (d <= end) {
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    keys[key] = { key, label: monthLabel(key), inflow: 0, outflow: 0 };
    d.setMonth(d.getMonth() + 1);
  }

  posted(state).forEach((t) => {
    if (t.kind === "opening" || t.kind === "journal") return;
    const bucket = keys[monthKey(t.date)];
    if (!bucket) return;
    t.lines.forEach((line) => {
      if (line.code === "1010" || line.code === "1020") {
        bucket.inflow += Number(line.debit) || 0;
        bucket.outflow += Number(line.credit) || 0;
      }
    });
  });

  return Object.values(keys);
}

export function postingsFor(state: FinanceState, code: string) {
  let running = 0;
  const rows: { tx: Tx; debit: number; credit: number; balance: number }[] = [];
  posted(state)
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date) || a.ref.localeCompare(b.ref))
    .forEach((t) => {
      const line = t.lines.find((l) => l.code === code);
      if (!line) return;
      const debit = Number(line.debit) || 0;
      const credit = Number(line.credit) || 0;
      running += debit - credit;
      rows.push({ tx: t, debit, credit, balance: running });
    });
  return rows;
}

export function nextRef(state: FinanceState, kind: "receipt" | "payment" | "journal"): string {
  const prefix = kind === "receipt" ? "RC" : kind === "payment" ? "PV" : "JV";
  const max = state.transactions
    .filter((t) => t.ref.startsWith(`${prefix}-2026-`))
    .reduce((m, t) => Math.max(m, Number(t.ref.split("-").pop()) || 0), 0);
  return `${prefix}-2026-${String(max + 1).padStart(4, "0")}`;
}

export function termProgress(state: FinanceState): number {
  const start = new Date(`${state.term.start}T00:00:00`).getTime();
  const end = new Date(`${state.term.end}T00:00:00`).getTime();
  const now = Math.min(Date.now(), end);
  return Math.max(0, Math.min(1, (now - start) / (end - start)));
}
