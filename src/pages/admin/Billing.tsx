import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AmisMark } from "@/components/brand/AmisMark";
import { CheckCircle2, CreditCard, Info, Receipt, Users } from "lucide-react";
import { toast } from "sonner";

const RATE = 2000;
const STUDENTS = 550;
const ONBOARDING = 350000;

const money = (n: number) => `₦${n.toLocaleString("en-NG")}`;

interface Invoice {
  id: string;
  label: string;
  students: number | null;
  amount: number;
  due: string;
  status: "Paid" | "Due" | "Scheduled";
}

const initialInvoices: Invoice[] = [
  { id: "SUB-26-03", label: "First Term 2025/2026", students: STUDENTS, amount: STUDENTS * RATE, due: "19 Sep 2026", status: "Paid" },
  { id: "SUB-26-04", label: "Second Term 2025/2026", students: STUDENTS, amount: STUDENTS * RATE, due: "12 Jan 2027", status: "Due" },
  { id: "SUB-26-05", label: "Third Term 2025/2026", students: STUDENTS, amount: STUDENTS * RATE, due: "20 Apr 2027", status: "Scheduled" },
];

const Billing = () => {
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [paying, setPaying] = useState<string | null>(null);

  const termTotal = STUDENTS * RATE;
  const paid = invoices.filter((i) => i.status === "Paid").reduce((s, i) => s + i.amount, 0);
  const due = invoices.filter((i) => i.status === "Due").reduce((s, i) => s + i.amount, 0);

  const pay = (id: string) => {
    setPaying(id);
    setTimeout(() => {
      setInvoices((prev) => prev.map((i) => (i.id === id ? { ...i, status: "Paid" } : i)));
      setPaying(null);
      toast.success("Term invoice paid", { description: `${id} · ${money(termTotal)} received` });
    }, 1200);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Subscription &amp; billing</h2>
          <p className="text-muted-foreground mt-1">
            AMIS member rate — {money(RATE)} per student, per term, plus a one-time onboarding fee
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5">
          <AmisMark className="h-4 w-4 text-primary" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">AMIS member school</span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Students billed", value: String(STUDENTS), hint: "Census, week 3 of term", icon: Users },
          { label: "Rate per student / term", value: money(RATE), hint: "Flat for all member schools", icon: CreditCard },
          { label: "This term", value: money(termTotal), hint: "550 × ₦2,000", icon: Receipt },
          { label: "Onboarding fee", value: money(ONBOARDING), hint: "One-time · paid 12 Sep 2026", icon: CheckCircle2 },
        ].map((m) => (
          <Card key={m.label} className="border-2">
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">{m.label}</CardTitle>
              <m.icon className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground">{m.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{m.hint}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Term invoices</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Session 2025/2026 · billed at the start of each term
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Due now</p>
              <p className="text-lg font-bold text-primary">{money(due)}</p>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Term</TableHead>
                  <TableHead className="text-right">Students</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead>Due</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((inv) => (
                  <TableRow key={inv.id}>
                    <TableCell className="font-mono text-xs text-muted-foreground">{inv.id}</TableCell>
                    <TableCell className="font-medium">{inv.label}</TableCell>
                    <TableCell className="text-right">{inv.students}</TableCell>
                    <TableCell className="text-right">{money(inv.amount)}</TableCell>
                    <TableCell className="text-muted-foreground">{inv.due}</TableCell>
                    <TableCell>
                      <Badge variant={inv.status === "Paid" ? "default" : inv.status === "Due" ? "outline" : "secondary"}>
                        {inv.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {inv.status === "Due" ? (
                        <Button size="sm" variant="hero" disabled={paying === inv.id} onClick={() => pay(inv.id)}>
                          {paying === inv.id ? "Paying…" : "Pay"}
                        </Button>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow className="bg-muted/40">
                  <TableCell className="font-mono text-xs text-muted-foreground">SUB-26-01</TableCell>
                  <TableCell className="font-medium">Onboarding &amp; commitment fee</TableCell>
                  <TableCell className="text-right">—</TableCell>
                  <TableCell className="text-right">{money(ONBOARDING)}</TableCell>
                  <TableCell className="text-muted-foreground">12 Sep 2026</TableCell>
                  <TableCell>
                    <Badge>Paid</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className="text-xs text-muted-foreground">—</span>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>

            <div className="mt-4 grid sm:grid-cols-3 gap-3 text-sm">
              <div className="rounded-lg bg-muted/60 px-4 py-3">
                <p className="text-xs text-muted-foreground">Paid to date</p>
                <p className="font-semibold text-foreground">{money(paid + ONBOARDING)}</p>
              </div>
              <div className="rounded-lg bg-muted/60 px-4 py-3">
                <p className="text-xs text-muted-foreground">Full year (3 terms)</p>
                <p className="font-semibold text-foreground">{money(termTotal * 3)}</p>
              </div>
              <div className="rounded-lg bg-muted/60 px-4 py-3">
                <p className="text-xs text-muted-foreground">First year, all in</p>
                <p className="font-semibold text-primary">{money(termTotal * 3 + ONBOARDING)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">How the charge is worked out</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="rounded-lg border border-gold/40 bg-gold/10 p-4">
              <p className="text-2xl font-bold text-foreground">{money(termTotal)}</p>
              <p className="text-xs text-muted-foreground mt-1">
                550 students × {money(RATE)} · this term
              </p>
            </div>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                Billed on the enrolment census taken in week 3 of term.
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                Late admissions are added pro-rata at the next census.
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                The onboarding fee is once per school, not per term or per year.
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                One price covers every module and every parent account.
              </li>
            </ul>
            <div className="flex gap-2 rounded-lg bg-muted/60 p-3 text-xs text-muted-foreground">
              <Info className="h-4 w-4 shrink-0 mt-0.5" />
              Demonstration only. In production this is a Paystack/Remita settlement against the group's
              agreed terms.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Billing;
