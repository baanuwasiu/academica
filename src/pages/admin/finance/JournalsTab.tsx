import { useMemo, useState } from "react";
import { useFinance } from "@/finance/store";
import { accountName, dateLabel, linesTotal, money } from "@/finance/engine";
import { Money, Panel, StatCard } from "@/finance/components";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Tx } from "@/finance/types";

export default function JournalsTab() {
  const { state } = useFinance();
  const [selected, setSelected] = useState<Tx | null>(null);

  const journals = useMemo(
    () =>
      state.transactions
        .filter((t) => t.kind === "journal")
        .slice()
        .sort((a, b) => b.date.localeCompare(a.date) || b.ref.localeCompare(a.ref)),
    [state.transactions],
  );

  const debits = journals.reduce((s, t) => s + linesTotal(t.lines).debit, 0);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Journal entries" value={String(journals.length)} hint="Including term fee billing" />
        <StatCard label="Value posted" value={money(debits)} hint="Debits raised through journals" />
        <StatCard
          label="Non-cash entries"
          value={String(journals.filter((t) => t.description.toLowerCase().includes("depreciation")).length)}
          hint="Depreciation and similar"
        />
      </div>

      <Panel
        title="Journal entries"
        subtitle="Adjustments, accruals, depreciation and the term fee billing — click a row to see both sides"
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Reference</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Narration</TableHead>
              <TableHead className="text-right">Debit</TableHead>
              <TableHead className="text-right">Credit</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {journals.map((t) => {
              const totals = linesTotal(t.lines);
              return (
                <TableRow key={t.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setSelected(t)}>
                  <TableCell className="font-mono text-[11px] text-muted-foreground">{t.ref}</TableCell>
                  <TableCell className="whitespace-nowrap text-muted-foreground">{dateLabel(t.date)}</TableCell>
                  <TableCell className="max-w-[420px] truncate">{t.description}</TableCell>
                  <TableCell className="text-right">
                    <Money value={totals.debit} />
                  </TableCell>
                  <TableCell className="text-right">
                    <Money value={totals.credit} />
                  </TableCell>
                  <TableCell>
                    <Badge variant="default">Posted</Badge>
                  </TableCell>
                </TableRow>
              );
            })}
            {!journals.length && (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-sm text-muted-foreground">
                  No journal entries yet. Use “Journal entry” above to post one.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Panel>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>{selected?.ref}</DialogTitle>
            <DialogDescription>
              {selected ? `${dateLabel(selected.date)} · ${selected.description}` : ""}
            </DialogDescription>
          </DialogHeader>
          {selected && (
            <div className="rounded-lg border border-border">
              <div className="grid grid-cols-[1fr_110px_110px] gap-2 border-b border-border px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <span>Account</span>
                <span className="text-right">Debit</span>
                <span className="text-right">Credit</span>
              </div>
              {selected.lines.map((line, index) => (
                <div key={index} className="grid grid-cols-[1fr_110px_110px] gap-2 border-b border-border/60 px-3 py-2 text-sm last:border-0">
                  <span className="text-foreground">
                    <span className="font-mono text-[11px] text-muted-foreground">{line.code}</span>{" "}
                    {accountName(state, line.code)}
                  </span>
                  <span className="text-right tabular-nums">{line.debit ? money(line.debit) : "—"}</span>
                  <span className="text-right tabular-nums">{line.credit ? money(line.credit) : "—"}</span>
                </div>
              ))}
              <div className="grid grid-cols-[1fr_110px_110px] gap-2 border-t border-border px-3 py-2 text-sm font-semibold">
                <span>Total</span>
                <span className="text-right tabular-nums">{money(linesTotal(selected.lines).debit)}</span>
                <span className="text-right tabular-nums">{money(linesTotal(selected.lines).credit)}</span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
