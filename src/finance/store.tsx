import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { seedState } from "./seed";
import type { FinanceState, JournalLine, Tx } from "./types";
import { isBalanced, nextRef, todayISO } from "./engine";

const STORE_KEY = "academica.finance.demo.v1";

export interface PostResult {
  ok: boolean;
  error?: string;
  tx?: Tx;
}

interface FinanceContextValue {
  state: FinanceState;
  postJournal: (input: { date: string; description: string; lines: JournalLine[]; party?: string }) => PostResult;
  postReceipt: (input: {
    date: string;
    description: string;
    amount: number;
    accountCode: string;
    party?: string;
    method?: string;
  }) => PostResult;
  postPayment: (input: {
    date: string;
    description: string;
    amount: number;
    accountCode: string;
    party?: string;
    method?: string;
  }) => PostResult;
  recordFeePayment: (input: {
    date: string;
    classId: string;
    studentName: string;
    amount: number;
    method: string;
  }) => PostResult;
  reset: () => void;
}

const FinanceContext = createContext<FinanceContextValue | null>(null);

function load(): FinanceState {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw) as FinanceState;
    if (!parsed?.accounts?.length || !parsed?.transactions?.length) return seedState();
    return parsed;
  } catch {
    return seedState();
  }
}

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<FinanceState>(() => load());

  useEffect(() => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch {
      /* storage full or unavailable — the session still works */
    }
  }, [state]);

  const add = useCallback(
    (input: Omit<Tx, "id" | "ref" | "status">): PostResult => {
      const lines = input.lines.filter((l) => (Number(l.debit) || 0) + (Number(l.credit) || 0) > 0);
      if (!lines.length) return { ok: false, error: "Enter at least one amount." };
      if (!isBalanced(lines)) return { ok: false, error: "Debits and credits do not agree." };

      const ref = nextRef(state, input.kind === "receipt" ? "receipt" : input.kind === "payment" ? "payment" : "journal");
      const tx: Tx = {
        ...input,
        lines,
        id: `tx-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        ref,
        status: "posted",
      };
      setState((prev) => ({ ...prev, transactions: [...prev.transactions, tx] }));
      return { ok: true, tx };
    },
    [state],
  );

  const postJournal = useCallback<FinanceContextValue["postJournal"]>(
    ({ date, description, lines, party }) =>
      add({ date, description, kind: "journal", lines, party: party || "Journal" }),
    [add],
  );

  const postReceipt = useCallback<FinanceContextValue["postReceipt"]>(
    ({ date, description, amount, accountCode, party, method }) =>
      add({
        date,
        description,
        kind: "receipt",
        party: party || "Receipt",
        method,
        lines: [
          { code: "1010", debit: amount, credit: 0 },
          { code: accountCode, debit: 0, credit: amount },
        ],
      }),
    [add],
  );

  const postPayment = useCallback<FinanceContextValue["postPayment"]>(
    ({ date, description, amount, accountCode, party, method }) =>
      add({
        date,
        description,
        kind: "payment",
        party: party || "Payment",
        method,
        lines: [
          { code: accountCode, debit: amount, credit: 0 },
          { code: "1010", debit: 0, credit: amount },
        ],
      }),
    [add],
  );

  const recordFeePayment = useCallback<FinanceContextValue["recordFeePayment"]>(
    ({ date, classId, studentName, amount, method }) =>
      add({
        date: date || todayISO(),
        description: `Fees received — ${studentName}`,
        kind: "receipt",
        party: studentName,
        method,
        classId,
        lines: [
          { code: "1010", debit: amount, credit: 0 },
          { code: "1030", debit: 0, credit: amount },
        ],
      }),
    [add],
  );

  const reset = useCallback(() => {
    const fresh = seedState();
    setState(fresh);
  }, []);

  const value = useMemo<FinanceContextValue>(
    () => ({ state, postJournal, postReceipt, postPayment, recordFeePayment, reset }),
    [state, postJournal, postReceipt, postPayment, recordFeePayment, reset],
  );

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export function useFinance(): FinanceContextValue {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error("useFinance must be used inside FinanceProvider");
  return ctx;
}
