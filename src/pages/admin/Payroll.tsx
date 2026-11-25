import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PAYROLL_TOTALS, STAFF, type StaffPay } from "@/finance/staff";
import { money } from "@/finance/engine";
import { CheckCircle2, Play, Search } from "lucide-react";
import { toast } from "sonner";

const MONTHS = ["Sep", "Oct", "Nov", "Dec"];

const Payroll = () => {
  const [month, setMonth] = useState("Nov");
  const [year, setYear] = useState("2026");
  const [processed, setProcessed] = useState<string[]>(["Sep", "Oct"]);
  const [search, setSearch] = useState("");
  const [payslip, setPayslip] = useState<StaffPay | null>(null);

  const runKey = `${month}-${year}`;
  const isProcessed = processed.includes(`${runKey}`);

  const rows = useMemo(
    () =>
      STAFF.filter((s) =>
        `${s.name} ${s.role} ${s.department}`.toLowerCase().includes(search.trim().toLowerCase()),
      ),
    [search],
  );

  const run = () => {
    setProcessed((prev) => [...prev, `${month}-${year}`]);
    toast.success(`Payroll processed — ${month} ${year}`, {
      description: `${PAYROLL_TOTALS.headcount} staff · ${money(PAYROLL_TOTALS.net)} net`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Payroll</h2>
          <p className="text-muted-foreground mt-1">
            {PAYROLL_TOTALS.headcount} staff · three monthly runs make up the {money(PAYROLL_TOTALS.termCost)} salaries charge in the ledger
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Select value={month} onValueChange={setMonth}>
            <SelectTrigger className="w-24">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {MONTHS.map((m) => (
                <SelectItem key={m} value={m}>
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={year} onValueChange={setYear}>
            <SelectTrigger className="w-24">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {["2025", "2026", "2027"].map((y) => (
                <SelectItem key={y} value={y}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="hero" className="gap-2" onClick={run} disabled={isProcessed}>
            {isProcessed ? <CheckCircle2 className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isProcessed ? "Processed" : "Run payroll"}
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Monthly gross</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">{money(PAYROLL_TOTALS.gross)}</p>
            <p className="text-xs text-muted-foreground mt-1">{PAYROLL_TOTALS.headcount} staff</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Deductions</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">{money(PAYROLL_TOTALS.deductions)}</p>
            <p className="text-xs text-muted-foreground mt-1">PAYE and pension</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Net pay</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-primary">{money(PAYROLL_TOTALS.net)}</p>
            <p className="text-xs text-muted-foreground mt-1">Paid to staff</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Term cost</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">{money(PAYROLL_TOTALS.termCost)}</p>
            <p className="text-xs text-muted-foreground mt-1">Three monthly runs · account 5010</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-2">
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <CardTitle>Staff payroll — {month} {year}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Basic, allowances, statutory deductions and net pay
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant={isProcessed ? "default" : "outline"}>{isProcessed ? "Processed" : "Draft"}</Badge>
            <div className="relative w-56">
              <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search staff or role"
                className="h-9 pl-9 text-sm"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Staff</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="text-right">Basic</TableHead>
                  <TableHead className="text-right">Allowances</TableHead>
                  <TableHead className="text-right">Gross</TableHead>
                  <TableHead className="text-right">Deductions</TableHead>
                  <TableHead className="text-right">Net</TableHead>
                  <TableHead />
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-medium">
                      <span className="font-mono text-[11px] text-muted-foreground mr-2">{s.id}</span>
                      {s.name}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {s.role}
                      <span className="ml-1 text-[11px] text-muted-foreground/70">· {s.department}</span>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">{money(s.basic)}</TableCell>
                    <TableCell className="text-right tabular-nums">{money(s.allowances)}</TableCell>
                    <TableCell className="text-right tabular-nums">{money(s.gross)}</TableCell>
                    <TableCell className="text-right tabular-nums text-destructive">{money(s.deductions)}</TableCell>
                    <TableCell className="text-right tabular-nums font-semibold">{money(s.net)}</TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="outline" onClick={() => setPayslip(s)}>
                        Payslip
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {!rows.length && (
                  <TableRow>
                    <TableCell colSpan={8} className="py-8 text-center text-sm text-muted-foreground">
                      No staff match “{search}”.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
              <TableFooter>
                <TableRow className="bg-muted/50 font-semibold">
                  <TableCell colSpan={2}>Total ({rows.length} staff)</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {money(rows.reduce((s, x) => s + x.basic, 0))}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {money(rows.reduce((s, x) => s + x.allowances, 0))}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {money(rows.reduce((s, x) => s + x.gross, 0))}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {money(rows.reduce((s, x) => s + x.deductions, 0))}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {money(rows.reduce((s, x) => s + x.net, 0))}
                  </TableCell>
                  <TableCell />
                </TableRow>
              </TableFooter>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={!!payslip} onOpenChange={(open) => !open && setPayslip(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Payslip — {month} {year}</DialogTitle>
            <DialogDescription>
              {payslip?.name} · {payslip?.role}
            </DialogDescription>
          </DialogHeader>
          {payslip && (
            <div className="space-y-3 text-sm">
              <div className="rounded-lg border border-border p-4 space-y-1.5">
                {[
                  ["Basic", payslip.basic],
                  ["Allowances", payslip.allowances],
                  ["Gross", payslip.gross],
                  ["Deductions (PAYE, pension)", -payslip.deductions],
                ].map(([label, value]) => (
                  <div key={String(label)} className="flex justify-between">
                    <span className="text-muted-foreground">{label}</span>
                    <span className="tabular-nums">{money(Number(value))}</span>
                  </div>
                ))}
                <div className="flex justify-between border-t border-border pt-2 font-semibold">
                  <span>Net pay</span>
                  <span className="tabular-nums text-primary">{money(payslip.net)}</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                Paid by bank transfer. The monthly payroll total is posted to Salaries and allowances (5010).
              </p>
              <Button variant="outline" className="w-full" onClick={() => window.print()}>
                Print payslip
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Payroll;
