import { useMemo, useState } from "react";
import { useFinance } from "@/finance/store";
import { accountName, dateLabel, linesTotal, money } from "@/finance/engine";
import { KindPill, Money, Panel, StatCard, StatusPill } from "@/finance/components";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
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
import { Search } from "lucide-react";
import type { Tx } from "@/finance/types";

const FILTERS = [
  { key: "all", label: "All entries" },
  { key: "receipt", label: "Receipts" },
  { key: "payment", label: "Payments" },
  { key: "journal", label: "Journals" },
] as const;

export default function TransactionsTab() {
  const { state } = useFinance();
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Tx | null>(null);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.transactions
      .filter((t) => t.kind !== "opening")
      .filter((t) => (filter === "all" ? true : t.kind === filter))
      .filter((t) =>
        q
          ? `${t.ref} ${t.description} ${t.party || ""} ${t.method || ""}`.toLowerCase().includes(q)
          : true,
      )
      .slice()
      .sort((a, b) => b.date.localeCompare(a.date) || b.ref.localeCompare(a.ref));
  }, [state.transactions, filter, search]);

  const receipts = state.transactions.filter((t) => t.kind === "receipt");
  const payments = state.transactions.filter((t) => t.kind === "payment");
  const totalIn = receipts.reduce((s, t) => s + linesTotal(t.lines).debit, 0);
  const totalOut = payments.reduce((s, t) => s + linesTotal(t.lines).debit, 0);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Entries this term" value={String(receipts.length + payments.length)} hint="Receipts and payments" />
        <StatCard label="Money in" value={money(totalIn)} hint={`${receipts.length} receipts`} tone="positive" />
        <StatCard label="Money out" value={money(totalOut)} hint={`${payments.length} payments`} tone="negative" />
      </div>

      <Panel
        title="Transactions"
        subtitle="The day book. Every line here is a posted double entry you can trace to the ledger"
        action={
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search reference, party or description"
              className="h-9 pl-9 text-sm"
            />
          </div>
        }
      >
        <div className="flex flex-wrap gap-2 border-b border-border px-5 py-3">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                filter === f.key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {f.label}
            </button>
          ))}
          <span className="ml-auto self-center text-xs text-muted-foreground">{rows.length} entries</span>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Reference</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Party</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((t) => {
              const total = linesTotal(t.lines).debit;
              return (
                <TableRow key={t.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setSelected(t)}>
                  <TableCell className="whitespace-nowrap text-muted-foreground">{dateLabel(t.date)}</TableCell>
                  <TableCell className="font-mono text-[11px] text-muted-foreground">{t.ref}</TableCell>
                  <TableCell>
                    <KindPill kind={t.kind} />
                  </TableCell>
                  <TableCell className="max-w-[320px] truncate">{t.description}</TableCell>
                  <TableCell className="max-w-[160px] truncate text-muted-foreground">{t.party || "—"}</TableCell>
                  <TableCell className={`text-right ${t.kind === "payment" ? "text-destructive" : ""}`}>
                    <Money value={total} />
                  </TableCell>
                  <TableCell>
                    <StatusPill status={t.status} />
                  </TableCell>
                </TableRow>
              );
            })}
            {!rows.length && (
              <TableRow>
                <TableCell colSpan={7} className="py-10 text-center text-sm text-muted-foreground">
                  No entries match this filter.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Panel>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selected?.ref}
              {selected && <KindPill kind={selected.kind} />}
            </DialogTitle>
            <DialogDescription>
              {selected ? `${dateLabel(selected.date)} · ${selected.description}` : ""}
            </DialogDescription>
          </DialogHeader>
          {selected && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg border border-border p-3">
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Party</p>
                  <p className="text-foreground">{selected.party || "—"}</p>
                </div>
                <div className="rounded-lg border border-border p-3">
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Method</p>
                  <p className="text-foreground">{selected.method || "—"}</p>
                </div>
              </div>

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

              <div className="flex items-center justify-between">
                <Badge variant={linesTotal(selected.lines).debit === linesTotal(selected.lines).credit ? "default" : "destructive"}>
                  {linesTotal(selected.lines).debit === linesTotal(selected.lines).credit ? "Balanced entry" : "Out of balance"}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  Posted to the general ledger · {selected.status}
                </span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
