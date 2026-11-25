import { useFinance } from "@/finance/store";
import { money, trialBalance, typeLabel } from "@/finance/engine";
import { Money, Panel, PrintButton, PrintHeader, StatCard, exportCsv } from "@/finance/components";
import { Badge } from "@/components/ui/badge";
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
import { CheckCircle2, Download, TriangleAlert } from "lucide-react";

export default function TrialBalanceTab() {
  const { state } = useFinance();
  const tb = trialBalance(state);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3 no-print">
        <StatCard label="Total debits" value={money(tb.debit)} hint={`${tb.rows.length} accounts with a balance`} />
        <StatCard label="Total credits" value={money(tb.credit)} hint="Must equal debits" />
        <StatCard
          label="Status"
          value={tb.balanced ? "Balanced" : "Out of balance"}
          hint={tb.balanced ? "Debits equal credits" : `Difference ${money(tb.debit - tb.credit)}`}
          tone={tb.balanced ? "positive" : "negative"}
        />
      </div>

      <div className="print-sheet">
        <Panel
          title="Trial balance"
          subtitle={`${state.term.label} · extracted from the posted general ledger`}
          action={
            <div className="flex items-center gap-2 no-print">
              <Button
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={() =>
                  exportCsv(
                    "trial-balance.csv",
                    tb.rows.map((r) => ({ code: r.code, account: r.name, type: r.type, debit: r.debit, credit: r.credit })),
                  )
                }
              >
                <Download className="h-3.5 w-3.5" /> CSV
              </Button>
              <PrintButton />
            </div>
          }
        >
          <div className="p-5">
            <PrintHeader term={state.term.label} title="Trial balance" subtitle="As at the end of term" />
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Code</TableHead>
                  <TableHead>Account</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Debit</TableHead>
                  <TableHead className="text-right">Credit</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tb.rows.map((row) => (
                  <TableRow key={row.code}>
                    <TableCell className="font-mono text-[11px] text-muted-foreground">{row.code}</TableCell>
                    <TableCell className="font-medium">{row.name}</TableCell>
                    <TableCell className="text-muted-foreground">{typeLabel(row.type)}</TableCell>
                    <TableCell className="text-right">
                      {row.debit ? <Money value={row.debit} /> : "—"}
                    </TableCell>
                    <TableCell className="text-right">
                      {row.credit ? <Money value={row.credit} /> : "—"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow className="bg-muted/50 font-semibold">
                  <TableCell colSpan={3}>Total</TableCell>
                  <TableCell className="text-right">
                    <Money value={tb.debit} />
                  </TableCell>
                  <TableCell className="text-right">
                    <Money value={tb.credit} />
                  </TableCell>
                </TableRow>
              </TableFooter>
            </Table>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs">
                {tb.balanced ? (
                  <Badge variant="default" className="gap-1">
                    <CheckCircle2 className="h-3 w-3" /> Debits equal credits
                  </Badge>
                ) : (
                  <Badge variant="destructive" className="gap-1">
                    <TriangleAlert className="h-3 w-3" /> Difference {money(tb.debit - tb.credit)}
                  </Badge>
                )}
                <span className="text-muted-foreground">
                  A balanced trial balance proves the arithmetic, not the completeness of the records.
                </span>
              </div>
              <span className="text-[11px] text-muted-foreground">Prepared from {state.transactions.length} posted entries</span>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}
