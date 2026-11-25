import type { Account, FinanceState, JournalLine, SchoolClass, Tx } from "./types";

export const TERM = { label: "First Term 2025/2026", start: "2026-09-01", end: "2026-12-19" };

export const FEE_PER_STUDENT = 45000;

export const ACCOUNTS: Account[] = [
  { code: "1010", name: "Cash at bank", type: "asset", normal: "debit" },
  { code: "1020", name: "Cash at hand", type: "asset", normal: "debit" },
  { code: "1030", name: "Fees receivable", type: "asset", normal: "debit" },
  { code: "1040", name: "Prepaid expenses", type: "asset", normal: "debit" },
  { code: "1050", name: "Inventory — books & stores", type: "asset", normal: "debit" },
  { code: "1210", name: "Land and buildings", type: "asset", normal: "debit" },
  { code: "1220", name: "Furniture and equipment", type: "asset", normal: "debit" },
  { code: "1230", name: "Motor vehicles", type: "asset", normal: "debit" },
  { code: "1240", name: "Accumulated depreciation", type: "asset", normal: "credit" },

  { code: "2010", name: "Fees received in advance", type: "liability", normal: "credit" },
  { code: "2020", name: "Accounts payable", type: "liability", normal: "credit" },
  { code: "2030", name: "PAYE payable", type: "liability", normal: "credit" },
  { code: "2040", name: "Pension payable", type: "liability", normal: "credit" },

  { code: "3010", name: "Accumulated fund", type: "equity", normal: "credit" },

  { code: "4010", name: "Tuition fees", type: "income", normal: "credit" },
  { code: "4020", name: "Transport fees", type: "income", normal: "credit" },
  { code: "4030", name: "Examination fees", type: "income", normal: "credit" },
  { code: "4040", name: "Levies and other income", type: "income", normal: "credit" },
  { code: "4050", name: "Donations", type: "income", normal: "credit" },

  { code: "5010", name: "Salaries and allowances", type: "expense", normal: "debit" },
  { code: "5020", name: "Utilities", type: "expense", normal: "debit" },
  { code: "5030", name: "Teaching supplies", type: "expense", normal: "debit" },
  { code: "5040", name: "Repairs and maintenance", type: "expense", normal: "debit" },
  { code: "5050", name: "Transport running costs", type: "expense", normal: "debit" },
  { code: "5060", name: "Examination costs", type: "expense", normal: "debit" },
  { code: "5070", name: "Administration", type: "expense", normal: "debit" },
  { code: "5080", name: "Software subscription", type: "expense", normal: "debit" },
  { code: "5090", name: "Depreciation", type: "expense", normal: "debit" },
  { code: "5100", name: "Staff training", type: "expense", normal: "debit" },
];

export const CLASSES: SchoolClass[] = [
  { id: "b1", name: "Basic 1", students: 62 },
  { id: "b2", name: "Basic 2", students: 58 },
  { id: "b3", name: "Basic 3", students: 55 },
  { id: "b4", name: "Basic 4", students: 51 },
  { id: "b5", name: "Basic 5", students: 48 },
  { id: "b6", name: "Basic 6", students: 45 },
  { id: "j1", name: "JSS 1", students: 55 },
  { id: "j2", name: "JSS 2", students: 50 },
  { id: "j3", name: "JSS 3", students: 46 },
  { id: "s1", name: "SS 1", students: 42 },
  { id: "s2", name: "SS 2", students: 38 },
];

/** Deliberately uneven collection rates — this is what a real term looks like. */
const COLLECTION_RATE = [0.94, 0.91, 0.89, 0.92, 0.9, 0.88, 0.93, 0.87, 0.91, 0.85, 0.9];

const COLLECTION_DATE = [
  "2026-09-15", "2026-09-18", "2026-09-24", "2026-09-29", "2026-10-06",
  "2026-10-13", "2026-10-20", "2026-10-27", "2026-11-04", "2026-11-11", "2026-11-18",
];

let seq = 0;
function id(): string {
  seq += 1;
  return `tx-${String(seq).padStart(4, "0")}`;
}

function tx(
  ref: string,
  date: string,
  description: string,
  kind: Tx["kind"],
  lines: JournalLine[],
  extra: Partial<Tx> = {},
): Tx {
  return { id: id(), ref, date, description, kind, status: "posted", lines, ...extra };
}

function buildTransactions(): Tx[] {
  seq = 0;
  const rows: Tx[] = [];

  // 1. Opening position at the start of the term
  rows.push(
    tx(
      "OB-2026",
      TERM.start,
      "Opening balances brought forward",
      "opening",
      [
        { code: "1010", debit: 9_800_000, credit: 0 },
        { code: "1020", debit: 180_000, credit: 0 },
        { code: "1040", debit: 300_000, credit: 0 },
        { code: "1220", debit: 14_000_000, credit: 0 },
        { code: "1230", debit: 6_500_000, credit: 0 },
        { code: "1240", debit: 0, credit: 3_200_000 },
        { code: "2010", debit: 0, credit: 600_000 },
        { code: "2020", debit: 0, credit: 740_000 },
        { code: "2030", debit: 0, credit: 310_000 },
        { code: "3010", debit: 0, credit: 25_930_000 },
      ],
      { party: "Balance sheet" },
    ),
  );

  // 2. Term fee billing, one journal per class
  let billingRef = 0;
  CLASSES.forEach((cls) => {
    billingRef += 1;
    const billed = cls.students * FEE_PER_STUDENT;
    rows.push(
      tx(
        `JV-2026-${String(billingRef).padStart(4, "0")}`,
        "2026-09-07",
        `First term fees — ${cls.name} (${cls.students} pupils)`,
        "journal",
        [
          { code: "1030", debit: billed, credit: 0 },
          { code: "4010", debit: 0, credit: billed },
        ],
        { classId: cls.id, party: "Pupils and guardians" },
      ),
    );

    // 3. Collection against that billing
    const collected = Math.round((billed * COLLECTION_RATE[CLASSES.indexOf(cls)]) / 1000) * 1000;
    rows.push(
      tx(
        `RC-2026-${String(CLASSES.indexOf(cls) + 1).padStart(4, "0")}`,
        COLLECTION_DATE[CLASSES.indexOf(cls)],
        `Fees received — ${cls.name}`,
        "receipt",
        [
          { code: "1010", debit: collected, credit: 0 },
          { code: "1030", debit: 0, credit: collected },
        ],
        { classId: cls.id, party: "Pupils and guardians", method: "Bank transfer" },
      ),
    );
  });

  // 4. Other income
  rows.push(
    tx(
      "RC-2026-0021",
      "2026-09-21",
      "Transport fees — 210 pupils on 6 routes",
      "receipt",
      [
        { code: "1010", debit: 1_575_000, credit: 0 },
        { code: "4020", debit: 0, credit: 1_575_000 },
      ],
      { party: "Bus pupils", method: "Bank transfer" },
    ),
  );
  rows.push(
    tx(
      "RC-2026-0022",
      "2026-10-02",
      "Examination fees — first term",
      "receipt",
      [
        { code: "1010", debit: 825_000, credit: 0 },
        { code: "4030", debit: 0, credit: 825_000 },
      ],
      { party: "Pupils", method: "Cash" },
    ),
  );
  rows.push(
    tx(
      "RC-2026-0023",
      "2026-10-09",
      "Levies — PTA and development fund",
      "receipt",
      [
        { code: "1010", debit: 550_000, credit: 0 },
        { code: "4040", debit: 0, credit: 550_000 },
      ],
      { party: "PTA", method: "Bank transfer" },
    ),
  );
  rows.push(
    tx(
      "RC-2026-0024",
      "2026-11-06",
      "Donation — alumni set",
      "receipt",
      [
        { code: "1010", debit: 250_000, credit: 0 },
        { code: "4050", debit: 0, credit: 250_000 },
      ],
      { party: "Alumni association", method: "Bank transfer" },
    ),
  );

  // 5. Payments
  const payments: { date: string; description: string; code: string; amount: number; party: string }[] = [
    { date: "2026-09-25", description: "September payroll — 45 staff", code: "5010", amount: 3_200_000, party: "Payroll" },
    { date: "2026-10-25", description: "October payroll — 45 staff", code: "5010", amount: 3_200_000, party: "Payroll" },
    { date: "2026-11-25", description: "November payroll — 45 staff", code: "5010", amount: 3_200_000, party: "Payroll" },
    { date: "2026-09-30", description: "PHCN and water — September", code: "5020", amount: 480_000, party: "Ikeja Electric" },
    { date: "2026-10-31", description: "PHCN and water — October", code: "5020", amount: 445_000, party: "Ikeja Electric" },
    { date: "2026-11-06", description: "Generator diesel and servicing", code: "5020", amount: 425_000, party: "Total Energies" },
    { date: "2026-09-12", description: "Textbooks and exercise books", code: "5030", amount: 620_000, party: "LearnAfrica Plc" },
    { date: "2026-10-16", description: "Laboratory and teaching supplies", code: "5030", amount: 360_000, party: "SciLab Supplies" },
    { date: "2026-09-19", description: "Roof repairs — Basic block", code: "5040", amount: 380_000, party: "BuildRight Ltd" },
    { date: "2026-11-13", description: "Plumbing and painting", code: "5040", amount: 240_000, party: "BuildRight Ltd" },
    { date: "2026-09-28", description: "Bus fuel and maintenance", code: "5050", amount: 620_000, party: "Route operations" },
    { date: "2026-10-30", description: "Bus fuel and maintenance", code: "5050", amount: 480_000, party: "Route operations" },
    { date: "2026-11-10", description: "Examination printing and materials", code: "5060", amount: 450_000, party: "Exam unit" },
    { date: "2026-10-07", description: "Office, security and cleaning", code: "5070", amount: 380_000, party: "Administration" },
    { date: "2026-09-10", description: "Academica subscription — first term (550 pupils)", code: "5080", amount: 1_100_000, party: "AMIS / STG Integrated" },
    { date: "2026-10-21", description: "Teacher training — literacy and assessment", code: "5100", amount: 320_000, party: "Training partner" },
  ];

  payments.forEach((p, i) => {
    rows.push(
      tx(
        `PV-2026-${String(i + 1).padStart(4, "0")}`,
        p.date,
        p.description,
        "payment",
        [
          { code: p.code, debit: p.amount, credit: 0 },
          { code: "1010", debit: 0, credit: p.amount },
        ],
        { party: p.party, method: "Bank transfer" },
      ),
    );
  });

  // 6. Depreciation for the term
  rows.push(
    tx(
      "JV-2026-0012",
      "2026-11-30",
      "Depreciation — term charge",
      "journal",
      [
        { code: "5090", debit: 450_000, credit: 0 },
        { code: "1240", debit: 0, credit: 450_000 },
      ],
      { party: "Non-cash" },
    ),
  );

  return rows;
}

export function seedState(): FinanceState {
  return {
    accounts: ACCOUNTS,
    classes: CLASSES,
    transactions: buildTransactions(),
    term: TERM,
  };
}

export const SEED_TOTALS = {
  students: CLASSES.reduce((s, c) => s + c.students, 0),
  billed: CLASSES.reduce((s, c) => s + c.students * FEE_PER_STUDENT, 0),
  payroll: 9_600_000,
};
