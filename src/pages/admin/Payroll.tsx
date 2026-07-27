import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { TEACHERS } from "@/data/mock";
import { toast } from "sonner";
import { Play } from "lucide-react";

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const Payroll = () => {
  const [month, setMonth] = useState("Nov");
  const [year, setYear] = useState("2025");
  const rows = TEACHERS.map((name, i) => {
    const gross = 180000 + i * 25000;
    const allowances = 25000 + (i % 3) * 5000;
    const deductions = 15000 + (i % 4) * 3000;
    return { name, gross, allowances, deductions, net: gross + allowances - deductions };
  });
  const totalGross = rows.reduce((a, r) => a + r.gross, 0);
  const totalNet = rows.reduce((a, r) => a + r.net, 0);
  const fmt = (n: number) => `₦${n.toLocaleString()}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <div><h2 className="text-3xl font-bold">Payroll</h2><p className="text-muted-foreground mt-1">Process staff salaries and payslips</p></div>
        <div className="flex items-center gap-2">
          <Select value={month} onValueChange={setMonth}><SelectTrigger className="w-24"><SelectValue /></SelectTrigger>
            <SelectContent>{MONTHS.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent></Select>
          <Select value={year} onValueChange={setYear}><SelectTrigger className="w-24"><SelectValue /></SelectTrigger>
            <SelectContent>{["2024","2025","2026"].map(y => <SelectItem key={y} value={y}>{y}</SelectItem>)}</SelectContent></Select>
          <Button variant="hero" className="gap-2" onClick={() => toast.success(`Payroll processed for ${month} ${year}`)}><Play className="w-4 h-4" />Run Payroll</Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Total Gross</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">{fmt(totalGross)}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Total Net</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold text-primary">{fmt(totalNet)}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Headcount</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">{rows.length}</p></CardContent></Card>
      </div>

      <Card><CardContent className="pt-6">
        <Table>
          <TableHeader><TableRow><TableHead>Staff</TableHead><TableHead className="text-right">Gross</TableHead><TableHead className="text-right">Allowances</TableHead><TableHead className="text-right">Deductions</TableHead><TableHead className="text-right">Net</TableHead><TableHead></TableHead></TableRow></TableHeader>
          <TableBody>{rows.map(r => (
            <TableRow key={r.name}>
              <TableCell className="font-medium">{r.name}</TableCell>
              <TableCell className="text-right">{fmt(r.gross)}</TableCell>
              <TableCell className="text-right">{fmt(r.allowances)}</TableCell>
              <TableCell className="text-right text-destructive">{fmt(r.deductions)}</TableCell>
              <TableCell className="text-right font-semibold">{fmt(r.net)}</TableCell>
              <TableCell><Button size="sm" variant="outline" onClick={() => toast(`Payslip preview for ${r.name}`)}>Payslip</Button></TableCell>
            </TableRow>))}
            <TableRow className="bg-primary/5 font-semibold"><TableCell>Totals</TableCell><TableCell className="text-right">{fmt(totalGross)}</TableCell><TableCell className="text-right">—</TableCell><TableCell className="text-right">—</TableCell><TableCell className="text-right text-primary">{fmt(totalNet)}</TableCell><TableCell><Badge>Draft</Badge></TableCell></TableRow>
          </TableBody>
        </Table>
      </CardContent></Card>
    </div>
  );
};
export default Payroll;
