import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";
import { money } from "./engine";

export function Money({ value, className = "" }: { value: number; className?: string }) {
  return <span className={`tabular-nums ${className}`}>{money(value)}</span>;
}

export function StatCard({
  label,
  value,
  hint,
  tone = "default",
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: "default" | "positive" | "negative" | "gold";
}) {
  const valueColour =
    tone === "positive"
      ? "text-primary"
      : tone === "negative"
        ? "text-destructive"
        : tone === "gold"
          ? "text-[hsl(var(--gold))]"
          : "text-foreground";
  return (
    <Card className="border-2 p-5 min-w-0">
      <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className={`mt-1 text-2xl font-bold ${valueColour}`}>{value}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </Card>
  );
}

export function Panel({
  title,
  subtitle,
  action,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Card className={`border-2 min-w-0 overflow-hidden ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-5 py-4">
        <div>
          <h3 className="text-base font-bold text-foreground">{title}</h3>
          {subtitle && <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>}
        </div>
        {action}
      </div>
      <div className="p-0">{children}</div>
    </Card>
  );
}

export function StatusPill({ status }: { status: string }) {
  if (status === "posted") return <Badge variant="default">Posted</Badge>;
  if (status === "pending") return <Badge variant="secondary">Pending</Badge>;
  return <Badge variant="outline">{status}</Badge>;
}

export function KindPill({ kind }: { kind: string }) {
  const map: Record<string, { label: string; variant: "default" | "secondary" | "outline" }> = {
    receipt: { label: "Receipt", variant: "default" },
    payment: { label: "Payment", variant: "outline" },
    journal: { label: "Journal", variant: "secondary" },
    opening: { label: "Opening", variant: "secondary" },
  };
  const item = map[kind] || { label: kind, variant: "outline" as const };
  return <Badge variant={item.variant}>{item.label}</Badge>;
}

export function PrintButton({ label = "Print" }: { label?: string }) {
  return (
    <Button variant="outline" size="sm" className="gap-2 no-print" onClick={() => window.print()}>
      <Printer className="h-3.5 w-3.5" /> {label}
    </Button>
  );
}

export function PrintHeader({ term, title, subtitle }: { term: string; title: string; subtitle?: string }) {
  return (
    <div className="hidden print:block border-b-2 border-primary pb-3 mb-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[hsl(var(--gold))]">
            Al-Hikmah Academy
          </p>
          <h2 className="font-display text-xl font-bold text-foreground mt-1">{title}</h2>
          {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
        </div>
        <div className="text-right text-[11px] text-muted-foreground">
          <p>{term}</p>
          <p>All amounts in Nigerian naira</p>
        </div>
      </div>
    </div>
  );
}

export function exportCsv(filename: string, rows: Record<string, string | number>[]) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(","),
    ...rows.map((r) => headers.map((h) => JSON.stringify(r[h] ?? "")).join(",")),
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
