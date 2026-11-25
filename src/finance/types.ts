export type AccountType = "asset" | "liability" | "equity" | "income" | "expense";
export type Normal = "debit" | "credit";
export type TxKind = "opening" | "receipt" | "payment" | "journal";
export type TxStatus = "posted" | "pending";

export interface Account {
  code: string;
  name: string;
  type: AccountType;
  normal: Normal;
}

export interface JournalLine {
  code: string;
  debit: number;
  credit: number;
}

export interface Tx {
  id: string;
  ref: string;
  date: string;
  description: string;
  kind: TxKind;
  status: TxStatus;
  party?: string;
  method?: string;
  classId?: string;
  lines: JournalLine[];
}

export interface SchoolClass {
  id: string;
  name: string;
  students: number;
}

export interface Term {
  label: string;
  start: string;
  end: string;
}

export interface FinanceState {
  accounts: Account[];
  transactions: Tx[];
  classes: SchoolClass[];
  term: Term;
}

export interface LedgerRow extends Account {
  opening: number;
  debit: number;
  credit: number;
  balance: number;
  closingDebit: number;
  closingCredit: number;
}

export interface TrialBalance {
  rows: { code: string; name: string; type: AccountType; debit: number; credit: number }[];
  debit: number;
  credit: number;
  balanced: boolean;
}

export interface StatementRows {
  incomeRows: { code: string; name: string; amount: number }[];
  expenseRows: { code: string; name: string; amount: number }[];
  totalIncome: number;
  totalExpense: number;
  surplus: number;
}

export interface BalanceSheet {
  assetRows: { code: string; name: string; amount: number }[];
  liabilityRows: { code: string; name: string; amount: number }[];
  equityRows: { code: string; name: string; amount: number }[];
  assets: number;
  liabilities: number;
  equity: number;
  surplus: number;
  total: number;
  difference: number;
  balanced: boolean;
}

export interface ClassFeeRow {
  id: string;
  name: string;
  students: number;
  billed: number;
  collected: number;
  outstanding: number;
  rate: number;
}
