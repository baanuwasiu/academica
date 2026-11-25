import { useFinance } from "@/finance/store";
import {
  classFees,
  dateLabel,
  incomeStatement,
  ledger,
  monthlyCash,
  money,
  trialBalance,
} from "@/finance/engine";
import { Money, Panel, StatCard } from "@/finance/components";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CheckCircle2, Wallet } from "lucide-react";

const PIE_COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
  "hsl(162 30% 45%)",
  "hsl(42 40% 40%)",
];

export default function OverviewTab({ onFeePayment }: { onFeePayment: () => void }) {
  const { state } = useFinance();
  const books = ledger(state);
  const pl = incomeStatement(state);
  const tb = trialBalance(state);
  const fees = classFees(state);
  const cash = monthlyCash(state);

  const billed = fees.reduce((s, f) => s + f.billed, 0);
  const collected = fees.reduce((s, f) => s + f.collected, 0);
  const outstanding = billed - collected;
  const recent = state.transactions
    .filter((t) => t.kind !== "opening")
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date) || b.ref.localeCompare(a.ref))
    .slice(0, 8);

  const expenseChart = pl.expenseRows.slice(0, 6).map((r) => ({ name: r.name, value: r.amount }));

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Cash at bank" value={money(books["1010"].balance)} hint="1010 · current account" />
        <StatCard label="Cash at hand" value={money(books["1020"].balance)} hint="1020 · petty cash" />
        <StatCard
          label="Fees receivable"
          value={money(books["1030"].balance)}
          hint={`${Math.round((collected / billed) * 100)}% of term fees collected`}
          tone="gold"
        />
        <StatCard
          label="Term surplus"
          value={money(pl.surplus)}
          hint={`Income ${money(pl.totalIncome)} · expenses ${money(pl.totalExpense)}`}
          tone={pl.surplus >= 0 ? "positive" : "negative"}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.35fr_1fr]">
        <Panel title="Cash movement" subtitle="Receipts and payments through bank and cash, by month">
          <div className="h-64 px-3 py-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cash} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="label" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${Math.round(Number(v) / 1_000_000)}m`}
                />
                <Tooltip formatter={(v: number) => money(Number(v))} />
                <Bar dataKey="inflow" name="Received" fill="hsl(var(--chart-1))" radius={[3, 3, 0, 0]} />
                <Bar dataKey="outflow" name="Paid" fill="hsl(var(--gold))" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title="Where the money went" subtitle="Term expenditure by account">
          <div className="grid grid-cols-[1.1fr_1fr] items-center gap-2 px-3 py-3">
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={expenseChart} dataKey="value" nameKey="name" innerRadius="55%" outerRadius="85%" paddingAngle={2}>
                    {expenseChart.map((entry, index) => (
                      <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v: number) => money(Number(v))} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="space-y-1.5 text-xs">
              {expenseChart.map((row, index) => (
                <li key={row.name} className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <span
                      className="inline-block h-2 w-2 rounded-sm"
                      style={{ background: PIE_COLORS[index % PIE_COLORS.length] }}
                    />
                    {row.name}
                  </span>
                  <span className="tabular-nums text-foreground">{Math.round(row.value / 1000)}k</span>
                </li>
              ))}
            </ul>
          </div>
        </Panel>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <Panel
          title="Recent postings"
          subtitle="Every receipt, payment and journal lands in the same ledger"
          action={
            <Button variant="outline" size="sm" className="gap-2" onClick={onFeePayment}>
              <Wallet className="h-3.5 w-3.5" /> Record fee payment
            </Button>
          }
        >
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Reference</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recent.map((t) => {
                const total = t.lines.reduce((s, l) => s + (Number(l.debit) || 0), 0);
                return (
                  <TableRow key={t.id}>
                    <TableCell className="whitespace-nowrap text-muted-foreground">{dateLabel(t.date)}</TableCell>
                    <TableCell className="font-mono text-[11px] text-muted-foreground">{t.ref}</TableCell>
                    <TableCell className="max-w-[280px] truncate">{t.description}</TableCell>
                    <TableCell className="text-right">
                      <Money value={total} className={t.kind === "payment" ? "text-destructive" : "text-foreground"} />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Panel>

        <Panel title="Books check" subtitle="What an auditor would look at first">
          <div className="space-y-3 p-5">
            <div className="flex items-start gap-2 rounded-lg bg-primary/5 p-3">
              <CheckCircle2 className="h-4 w-4 text-primary mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {tb.balanced ? "Trial balance agrees" : "Trial balance out"}
                </p>
                <p className="text-xs text-muted-foreground">
                  Debits {money(tb.debit)} · credits {money(tb.credit)}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-border p-3">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Fees billed</p>
                <p className="font-semibold text-foreground">{money(billed)}</p>
              </div>
              <div className="rounded-lg border border-border p-3">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Outstanding</p>
                <p className="font-semibold text-destructive">{money(outstanding)}</p>
              </div>
              <div className="rounded-lg border border-border p-3">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Postings</p>
                <p className="font-semibold text-foreground">{state.transactions.length}</p>
              </div>
              <div className="rounded-lg border border-border p-3">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Accounts</p>
                <p className="font-semibold text-foreground">{state.accounts.length}</p>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-muted/60 px-3 py-2 text-xs">
              <span className="text-muted-foreground">Pupils billed this term</span>
              <Badge variant="outline">{state.classes.reduce((s, c) => s + c.students, 0)}</Badge>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}
