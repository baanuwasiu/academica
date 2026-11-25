import { useMemo, useState } from "react";
import { useFinance } from "@/finance/store";
import { accountName, dateLabel, ledger, money, typeLabel } from "@/finance/engine";
import { Money, Panel, StatCard } from "@/finance/components";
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

const TYPES = [
  { key: "all", label: "All accounts" },
  { key: "asset", label: "Assets" },
  { key: "liability", label: "Liabilities" },
  { key: "equity", label: "Funds" },
  { key: "income", label: "Income" },
  { key: "expense", label: "Expenses" },
] as const;

export default function LedgerTab() {
  const { state } = useFinance();
  const [type, setType] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [selectedCode, setSelectedCode] = useState<string | null>(null);

  const books = useMemo(() => ledger(state), [state]);
  const rows = Object.values(books)
    .filter((r) => type === "all" || r.type === type)
    .filter((r) => `${r.code} ${r.name}`.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => a.code.localeCompare(b.code));

  const totalDebit = Object.values(books).reduce((s, r) => s + r.debit, 0);
  const totalCredit = Object.values(books).reduce((s, r) => s + r.credit, 0);
  const selected = selectedCode ? books[selectedCode] : null;

  const postings = useMemo(() => {
    if (!selectedCode) return [];
    let running = books[selectedCode]?.opening || 0;
    return state.transactions
      .filter((t) => t.status === "posted" && t.lines.some((l) => l.code === selectedCode))
      .slice()
      .sort((a, b) => a.date.localeCompare(b.date) || a.ref.localeCompare(b.ref))
      .map((t) => {
        const line = t.lines.find((l) => l.code === selectedCode);
        const debit = Number(line?.debit) || 0;
        const credit = Number(line?.credit) || 0;
        running += debit - credit;
        return { tx: t, debit, credit, running };
      });
  }, [books, selectedCode, state.transactions]);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Accounts" value={String(Object.values(books).length)} hint="In the chart of accounts" />
        <StatCard label="Term debits" value={money(totalDebit)} hint="Posted to the ledger" />
        <StatCard label="Term credits" value={money(totalCredit)} hint="Posted to the ledger" />
      </div>

      <Panel
        title="General ledger"
        subtitle="Opening balance, term movement and closing balance for every account"
        action={
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search account or code"
              className="h-9 pl-9 text-sm"
            />
          </div>
        }
      >
        <div className="flex flex-wrap gap-2 border-b border-border px-5 py-3">
          {TYPES.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setType(t.key)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                type === t.key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Account</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="text-right">Opening</TableHead>
              <TableHead className="text-right">Debits</TableHead>
              <TableHead className="text-right">Credits</TableHead>
              <TableHead className="text-right">Closing</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.code} className="cursor-pointer hover:bg-muted/50" onClick={() => setSelectedCode(row.code)}>
                <TableCell className="font-mono text-[11px] text-muted-foreground">{row.code}</TableCell>
                <TableCell className="font-medium">{row.name}</TableCell>
                <TableCell className="text-muted-foreground">{typeLabel(row.type)}</TableCell>
                <TableCell className="text-right text-muted-foreground">
                  <Money value={row.opening} />
                </TableCell>
                <TableCell className="text-right">
                  <Money value={row.debit} />
                </TableCell>
                <TableCell className="text-right">
                  <Money value={row.credit} />
                </TableCell>
                <TableCell className={`text-right font-semibold ${row.balance < 0 ? "text-destructive" : ""}`}>
                  <Money value={row.balance} />
                </TableCell>
              </TableRow>
            ))}
            {!rows.length && (
              <TableRow>
                <TableCell colSpan={7} className="py-10 text-center text-sm text-muted-foreground">
                  No accounts match this filter.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Panel>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelectedCode(null)}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {selected?.code} · {selected?.name}
            </DialogTitle>
            <DialogDescription>
              {selected ? `${typeLabel(selected.type)} · opening ${money(selected.opening)} · closing ${money(selected.closingDebit - selected.closingCredit)}` : ""}
            </DialogDescription>
          </DialogHeader>
          {selected && (
            <div className="max-h-[60vh] overflow-y-auto rounded-lg border border-border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Ref</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="text-right">Debit</TableHead>
                    <TableHead className="text-right">Credit</TableHead>
                    <TableHead className="text-right">Balance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow className="bg-muted/40">
                    <TableCell colSpan={5} className="text-xs text-muted-foreground">
                      Opening balance
                    </TableCell>
                    <TableCell className="text-right text-xs tabular-nums">{money(selected.opening)}</TableCell>
                  </TableRow>
                  {postings.map((p, index) => (
                    <TableRow key={`${p.tx.id}-${index}`}>
                      <TableCell className="whitespace-nowrap text-muted-foreground">{dateLabel(p.tx.date)}</TableCell>
                      <TableCell className="font-mono text-[11px] text-muted-foreground">{p.tx.ref}</TableCell>
                      <TableCell className="max-w-[260px] truncate">{p.tx.description}</TableCell>
                      <TableCell className="text-right tabular-nums">{p.debit ? money(p.debit) : "—"}</TableCell>
                      <TableCell className="text-right tabular-nums">{p.credit ? money(p.credit) : "—"}</TableCell>
                      <TableCell className="text-right tabular-nums">{money(p.running)}</TableCell>
                    </TableRow>
                  ))}
                  {!postings.length && (
                    <TableRow>
                      <TableCell colSpan={6} className="py-6 text-center text-sm text-muted-foreground">
                        No postings to {accountName(state, selected.code)} this term.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
