import { useFinance } from "@/finance/store";
import { classFees, money } from "@/finance/engine";
import { Money, Panel, StatCard, exportCsv } from "@/finance/components";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Download, Wallet } from "lucide-react";

export default function FeesTab({ onFeePayment }: { onFeePayment: () => void }) {
  const { state } = useFinance();
  const rows = classFees(state);
  const billed = rows.reduce((s, r) => s + r.billed, 0);
  const collected = rows.reduce((s, r) => s + r.collected, 0);
  const outstanding = billed - collected;
  const pupils = rows.reduce((s, r) => s + r.students, 0);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Pupils billed" value={String(pupils)} hint={`${rows.length} classes`} />
        <StatCard label="Billed this term" value={money(billed)} hint={`${money(Math.round(billed / pupils))} per pupil`} />
        <StatCard label="Collected" value={money(collected)} hint={`${Math.round((collected / billed) * 100)}% of billing`} tone="positive" />
        <StatCard label="Outstanding" value={money(outstanding)} hint="Fees receivable at term end" tone="negative" />
      </div>

      <Panel
        title="Fee register — by class"
        subtitle="Each class is billed once and collected against; the totals here agree with Fees receivable in the ledger"
        action={
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="gap-2"
              onClick={() =>
                exportCsv(
                  "fee-register.csv",
                  rows.map((r) => ({
                    class: r.name,
                    pupils: r.students,
                    billed: r.billed,
                    collected: r.collected,
                    outstanding: r.outstanding,
                    rate: `${Math.round(r.rate * 100)}%`,
                  })),
                )
              }
            >
              <Download className="h-3.5 w-3.5" /> CSV
            </Button>
            <Button variant="hero" size="sm" className="gap-2" onClick={onFeePayment}>
              <Wallet className="h-3.5 w-3.5" /> Record fee payment
            </Button>
          </div>
        }
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Class</TableHead>
              <TableHead className="text-right">Pupils</TableHead>
              <TableHead className="text-right">Billed</TableHead>
              <TableHead className="text-right">Collected</TableHead>
              <TableHead className="text-right">Outstanding</TableHead>
              <TableHead className="w-[160px]">Collected</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="font-medium">{row.name}</TableCell>
                <TableCell className="text-right text-muted-foreground">{row.students}</TableCell>
                <TableCell className="text-right">
                  <Money value={row.billed} />
                </TableCell>
                <TableCell className="text-right text-primary">
                  <Money value={row.collected} />
                </TableCell>
                <TableCell className="text-right text-destructive">
                  <Money value={row.outstanding} />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 flex-1 rounded-full bg-muted">
                      <div
                        className="h-1.5 rounded-full bg-primary"
                        style={{ width: `${Math.round(row.rate * 100)}%` }}
                      />
                    </div>
                    <span className="w-9 text-right text-[11px] text-muted-foreground">
                      {Math.round(row.rate * 100)}%
                    </span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow className="bg-muted/50 font-semibold">
              <TableCell>Total</TableCell>
              <TableCell className="text-right">{pupils}</TableCell>
              <TableCell className="text-right">
                <Money value={billed} />
              </TableCell>
              <TableCell className="text-right text-primary">
                <Money value={collected} />
              </TableCell>
              <TableCell className="text-right text-destructive">
                <Money value={outstanding} />
              </TableCell>
              <TableCell>{Math.round((collected / billed) * 100)}%</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </Panel>

      <Panel title="How fees are billed" subtitle="The rule the demo applies">
        <div className="grid gap-4 p-5 sm:grid-cols-3">
          <div className="rounded-lg border border-border p-4">
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Billing basis</p>
            <p className="mt-1 text-sm text-foreground">
              {money(45000)} per pupil, per term, raised on the term's first Monday.
            </p>
          </div>
          <div className="rounded-lg border border-border p-4">
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Collection</p>
            <p className="mt-1 text-sm text-foreground">
              Any part payment is posted against the class, reducing Fees receivable.
            </p>
          </div>
          <div className="rounded-lg border border-border p-4">
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Arrears</p>
            <p className="mt-1 text-sm text-foreground">
              The balance carries into the next term and appears on the parent portal.
            </p>
          </div>
        </div>
      </Panel>
    </div>
  );
}
