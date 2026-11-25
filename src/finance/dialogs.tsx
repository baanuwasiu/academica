import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { useFinance } from "./store";
import { accountMap, isBalanced, linesTotal, money, todayISO } from "./engine";
import type { JournalLine } from "./types";

function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs">{label}</Label>
      {children}
      {hint && <p className="text-[11px] text-muted-foreground">{hint}</p>}
    </div>
  );
}

function AccountSelect({
  value,
  onChange,
  filter,
  placeholder = "Select account",
}: {
  value: string;
  onChange: (v: string) => void;
  filter?: (type: string) => boolean;
  placeholder?: string;
}) {
  const { state } = useFinance();
  const accounts = state.accounts.filter((a) => (filter ? filter(a.type) : true));
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {accounts.map((a) => (
          <SelectItem key={a.code} value={a.code}>
            {a.code} · {a.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

/* ------------------------------------------------------------------ */
/* Receipt                                                             */
/* ------------------------------------------------------------------ */
export function ReceiptDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { state, postReceipt } = useFinance();
  const [date, setDate] = useState(todayISO());
  const [description, setDescription] = useState("");
  const [party, setParty] = useState("");
  const [amount, setAmount] = useState("");
  const [accountCode, setAccountCode] = useState("4040");
  const [method, setMethod] = useState("Bank transfer");
  const [error, setError] = useState("");

  const submit = () => {
    const value = Number(amount);
    if (!description.trim() || !value || value <= 0) {
      setError("Give the receipt a description and an amount.");
      return;
    }
    const res = postReceipt({ date, description: description.trim(), amount: value, accountCode, party: party.trim(), method });
    if (!res.ok) {
      setError(res.error || "Could not post");
      return;
    }
    toast.success(`${money(value)} received`, { description: `${res.tx?.ref} · ${accountMap(state)[accountCode]?.name}` });
    onOpenChange(false);
    setDescription("");
    setParty("");
    setAmount("");
    setError("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Record a receipt</DialogTitle>
          <DialogDescription>Money in. Posts to Cash at bank and the income account you choose.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 py-2">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date">
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </Field>
            <Field label="Method">
              <Select value={method} onValueChange={setMethod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["Bank transfer", "Cash", "Cheque", "POS"].map((m) => (
                    <SelectItem key={m} value={m}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>
          <Field label="Description">
            <Input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="e.g. PTA levy — JSS 2" />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Received from">
              <Input value={party} onChange={(e) => setParty(e.target.value)} placeholder="e.g. PTA" />
            </Field>
            <Field label="Amount (₦)">
              <Input value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="numeric" placeholder="0" />
            </Field>
          </div>
          <Field label="Income account">
            <AccountSelect value={accountCode} onChange={setAccountCode} filter={(t) => t === "income"} />
          </Field>
          {error && <p className="text-xs text-destructive">{error}</p>}
          <Button variant="hero" onClick={submit} className="mt-1">
            Post receipt
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ------------------------------------------------------------------ */
/* Payment                                                             */
/* ------------------------------------------------------------------ */
export function PaymentDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { state, postPayment } = useFinance();
  const [date, setDate] = useState(todayISO());
  const [description, setDescription] = useState("");
  const [party, setParty] = useState("");
  const [amount, setAmount] = useState("");
  const [accountCode, setAccountCode] = useState("5020");
  const [method, setMethod] = useState("Bank transfer");
  const [error, setError] = useState("");

  const submit = () => {
    const value = Number(amount);
    if (!description.trim() || !value || value <= 0) {
      setError("Give the payment a description and an amount.");
      return;
    }
    const res = postPayment({ date, description: description.trim(), amount: value, accountCode, party: party.trim(), method });
    if (!res.ok) {
      setError(res.error || "Could not post");
      return;
    }
    toast.success(`${money(value)} paid`, { description: `${res.tx?.ref} · ${accountMap(state)[accountCode]?.name}` });
    onOpenChange(false);
    setDescription("");
    setParty("");
    setAmount("");
    setError("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Record a payment</DialogTitle>
          <DialogDescription>Money out. Posts to the expense account you choose and Cash at bank.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 py-2">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date">
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </Field>
            <Field label="Method">
              <Select value={method} onValueChange={setMethod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["Bank transfer", "Cash", "Cheque", "POS"].map((m) => (
                    <SelectItem key={m} value={m}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>
          <Field label="Description">
            <Input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="e.g. Diesel for the generator" />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Paid to">
              <Input value={party} onChange={(e) => setParty(e.target.value)} placeholder="e.g. Total Energies" />
            </Field>
            <Field label="Amount (₦)">
              <Input value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="numeric" placeholder="0" />
            </Field>
          </div>
          <Field label="Expense account">
            <AccountSelect value={accountCode} onChange={setAccountCode} filter={(t) => t === "expense"} />
          </Field>
          {error && <p className="text-xs text-destructive">{error}</p>}
          <Button variant="hero" onClick={submit} className="mt-1">
            Post payment
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ------------------------------------------------------------------ */
/* Journal                                                             */
/* ------------------------------------------------------------------ */
const blankLine = (): JournalLine => ({ code: "", debit: 0, credit: 0 });

export function JournalDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { postJournal } = useFinance();
  const [date, setDate] = useState(todayISO());
  const [description, setDescription] = useState("");
  const [lines, setLines] = useState<JournalLine[]>([blankLine(), blankLine()]);
  const [error, setError] = useState("");

  const totals = useMemo(() => linesTotal(lines), [lines]);
  const balanced = isBalanced(lines);

  const setLine = (index: number, patch: Partial<JournalLine>) => {
    setLines((prev) => prev.map((l, i) => (i === index ? { ...l, ...patch } : l)));
  };

  const addLine = () => setLines((prev) => (prev.length >= 6 ? prev : [...prev, blankLine()]));
  const removeLine = (index: number) =>
    setLines((prev) => (prev.length <= 2 ? prev : prev.filter((_, i) => i !== index)));

  const submit = () => {
    if (!description.trim()) {
      setError("Give the journal a narration.");
      return;
    }
    const res = postJournal({ date, description: description.trim(), lines, party: "Journal" });
    if (!res.ok) {
      setError(res.error || "Could not post");
      return;
    }
    toast.success(`Journal ${res.tx?.ref} posted`, { description: `${money(totals.debit)} debited and credited` });
    onOpenChange(false);
    setDescription("");
    setLines([blankLine(), blankLine()]);
    setError("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>New journal entry</DialogTitle>
          <DialogDescription>
            Double entry. The entry posts only when debits equal credits.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 py-2">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date">
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </Field>
            <Field label="Narration">
              <Input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="e.g. Depreciation for the term" />
            </Field>
          </div>

          <div className="rounded-lg border border-border">
            <div className="grid grid-cols-[1fr_110px_110px_32px] gap-2 border-b border-border px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              <span>Account</span>
              <span className="text-right">Debit</span>
              <span className="text-right">Credit</span>
              <span />
            </div>
            {lines.map((line, index) => (
              <div key={index} className="grid grid-cols-[1fr_110px_110px_32px] items-center gap-2 border-b border-border/60 px-3 py-2 last:border-0">
                <AccountSelect value={line.code} onChange={(code) => setLine(index, { code })} />
                <Input
                  className="text-right"
                  inputMode="numeric"
                  value={line.debit || ""}
                  onChange={(e) => setLine(index, { debit: Number(e.target.value) || 0, credit: 0 })}
                  placeholder="0"
                />
                <Input
                  className="text-right"
                  inputMode="numeric"
                  value={line.credit || ""}
                  onChange={(e) => setLine(index, { credit: Number(e.target.value) || 0, debit: 0 })}
                  placeholder="0"
                />
                <button
                  type="button"
                  onClick={() => removeLine(index)}
                  className="text-muted-foreground hover:text-destructive text-sm"
                  aria-label="Remove line"
                >
                  ×
                </button>
              </div>
            ))}
            <div className="grid grid-cols-[1fr_110px_110px_32px] gap-2 border-t border-border px-3 py-2 text-sm">
              <span className="text-muted-foreground">
                Totals{" "}
                <button type="button" onClick={addLine} className="ml-2 text-[11px] text-primary hover:underline">
                  + add line
                </button>
              </span>
              <span className="text-right font-semibold tabular-nums">{money(totals.debit)}</span>
              <span className="text-right font-semibold tabular-nums">{money(totals.credit)}</span>
              <span />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className={totals.debit === 0 ? "text-muted-foreground" : balanced ? "text-primary" : "text-destructive"}>
              {totals.debit === 0
                ? "Enter both sides of the entry"
                : balanced
                  ? "Balanced — ready to post"
                  : `Difference ${money(Math.abs(totals.debit - totals.credit))}`}
            </span>
            {error && <span className="text-destructive">{error}</span>}
          </div>

          <Button variant="hero" onClick={submit} disabled={!balanced} className="w-full">
            Post journal
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ------------------------------------------------------------------ */
/* Fee payment                                                         */
/* ------------------------------------------------------------------ */
export function FeePaymentDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { state, recordFeePayment } = useFinance();
  const [classId, setClassId] = useState(state.classes[0]?.id || "");
  const [studentName, setStudentName] = useState("Amina Bello");
  const [amount, setAmount] = useState("45000");
  const [method, setMethod] = useState("Bank transfer");
  const [date, setDate] = useState(todayISO());
  const [error, setError] = useState("");

  const submit = () => {
    const value = Number(amount);
    if (!studentName.trim() || !value || value <= 0) {
      setError("Enter the pupil and the amount received.");
      return;
    }
    const res = recordFeePayment({ date, classId, studentName: studentName.trim(), amount: value, method });
    if (!res.ok) {
      setError(res.error || "Could not post");
      return;
    }
    toast.success(`${money(value)} fees received`, {
      description: `${res.tx?.ref} · ${studentName} · Fees receivable reduced`,
    });
    onOpenChange(false);
    setError("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Record a fee payment</DialogTitle>
          <DialogDescription>
            Posts to Cash at bank and reduces Fees receivable for the class.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 py-2">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Class">
              <Select value={classId} onValueChange={setClassId}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {state.classes.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label="Pupil">
              <Input value={studentName} onChange={(e) => setStudentName(e.target.value)} />
            </Field>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Field label="Amount (₦)">
              <Input value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="numeric" />
            </Field>
            <Field label="Method">
              <Select value={method} onValueChange={setMethod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["Bank transfer", "Cash", "POS", "Cheque"].map((m) => (
                    <SelectItem key={m} value={m}>
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label="Date">
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </Field>
          </div>
          {error && <p className="text-xs text-destructive">{error}</p>}
          <Button variant="hero" onClick={submit}>
            Post fee receipt
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
