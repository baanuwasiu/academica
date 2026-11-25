import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AmisMark } from "@/components/brand/AmisMark";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Download,
  FileText,
  Loader2,
  MessageSquare,
  Printer,
  RotateCcw,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { toast } from "sonner";

/* ------------------------------------------------------------------ */
/* Sample ward — one school, one pupil, one term. Fictional.           */
/* ------------------------------------------------------------------ */

const WARD = {
  name: "Amina Bello",
  admissionNo: "ALH/2024/014",
  pin: "2468",
  className: "JSS 2A",
  school: "Al-Hikmah Academy",
  session: "2025/2026",
  attendance: 95,
  guardian: "Mrs. Hauwa Bello",
  subjects: [
    { name: "English Language", ca: 26, exam: 55, grade: "B2", remark: "Very good" },
    { name: "Mathematics", ca: 28, exam: 62, grade: "A1", remark: "Excellent" },
    { name: "Basic Science", ca: 24, exam: 50, grade: "C4", remark: "Good" },
    { name: "Islamic Studies", ca: 29, exam: 63, grade: "A1", remark: "Excellent" },
    { name: "Social Studies", ca: 22, exam: 47, grade: "C4", remark: "Good" },
    { name: "Arabic", ca: 26, exam: 51, grade: "B3", remark: "Very good" },
    { name: "Business Studies", ca: 21, exam: 44, grade: "C4", remark: "Credit" },
    { name: "Computer Studies", ca: 27, exam: 53, grade: "B2", remark: "Very good" },
  ],
  terms: [
    { name: "First Term 2025/2026", status: "Published", average: 78.5, position: "3rd", current: true },
    { name: "Third Term 2024/2025", status: "Published", average: 82.3, position: "2nd", current: false },
    { name: "Second Term 2025/2026", status: "In progress", average: null, position: "—", current: false },
  ],
  invoices: [
    { id: "INV-26-0114", label: "First Term tuition — 2025/2026", amount: 45000, due: "19 Sep 2026", status: "Due" },
    { id: "INV-26-0115", label: "School bus — First Term", amount: 12000, due: "26 Sep 2026", status: "Due" },
    { id: "INV-25-0413", label: "Third Term tuition — 2024/2025", amount: 43000, due: "14 Jun 2025", status: "Paid" },
  ],
};

const STORE_KEY = "academica.parent.demo.v2";

interface Complaint {
  ref: string;
  category: string;
  subject: string;
  message: string;
  status: "Received" | "In progress" | "Resolved";
  date: string;
}

interface DemoState {
  paid: string[];
  receipts: { ref: string; amount: number; date: string; method: string }[];
  complaints: Complaint[];
}

const initialState: DemoState = {
  paid: [],
  receipts: [],
  complaints: [
    {
      ref: "CMP-2026-0004",
      category: "Transport",
      subject: "Bus arrives before 6:30am",
      message: "The Lekki route bus has been arriving at 6:15am for the past week, before the agreed pickup time.",
      status: "Resolved",
      date: "12 Nov 2026",
    },
  ],
};

function loadState(): DemoState {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return initialState;
    const parsed = JSON.parse(raw) as DemoState;
    return {
      paid: Array.isArray(parsed.paid) ? parsed.paid : [],
      receipts: Array.isArray(parsed.receipts) ? parsed.receipts : [],
      complaints: Array.isArray(parsed.complaints) ? parsed.complaints : initialState.complaints,
    };
  } catch {
    return initialState;
  }
}

const ParentDemoPortal = () => {
  const [stage, setStage] = useState<"lookup" | "portal">("lookup");
  const [admission, setAdmission] = useState(WARD.admissionNo);
  const [pin, setPin] = useState(WARD.pin);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("results");
  const [state, setState] = useState<DemoState>(initialState);
  const [payOpen, setPayOpen] = useState(false);
  const [method, setMethod] = useState("card");
  const [paying, setPaying] = useState(false);
  const [lastReceipt, setLastReceipt] = useState<{ ref: string; amount: number; method: string } | null>(null);
  const [complaintCategory, setComplaintCategory] = useState("Academic");
  const [complaintSubject, setComplaintSubject] = useState("");
  const [complaintBody, setComplaintBody] = useState("");

  useEffect(() => {
    setState(loadState());
  }, []);

  useEffect(() => {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  }, [state]);

  const isPaid = (id: string) => state.paid.includes(id) || WARD.invoices.find((i) => i.id === id)?.status === "Paid";
  const outstanding = WARD.invoices.filter((i) => !isPaid(i.id));
  const balance = outstanding.reduce((sum, i) => sum + i.amount, 0);
  const totalScore = useMemo(() => WARD.subjects.reduce((s, x) => s + x.ca + x.exam, 0), []);
  const average = useMemo(() => (totalScore / WARD.subjects.length).toFixed(1), [totalScore]);

  const money = (n: number) => `₦${n.toLocaleString("en-NG")}`;

  const signIn = () => {
    const clean = admission.trim().toUpperCase();
    if (!clean || !pin.trim()) {
      setError("Enter the admission number and PIN.");
      return;
    }
    if (clean !== WARD.admissionNo.toUpperCase() || pin.trim() !== WARD.pin) {
      setError("That admission number and PIN do not match. For this demo use ALH/2024/014 and 2468.");
      return;
    }
    setError("");
    setStage("portal");
  };

  const pay = () => {
    if (!outstanding.length) return;
    setPaying(true);
    const amount = balance;
    const ids = outstanding.map((i) => i.id);
    setTimeout(() => {
      const ref = `RCPT-2026-${String(Math.floor(Math.random() * 9000) + 1000)}`;
      setState((prev) => ({
        ...prev,
        paid: [...prev.paid, ...ids],
        receipts: [
          {
            ref,
            amount,
            date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
            method,
          },
          ...prev.receipts,
        ],
      }));
      setPaying(false);
      setPayOpen(false);
      setLastReceipt({ ref, amount, method });
      toast.success(`Payment received — ${money(amount)}`, { description: `Receipt ${ref}` });
    }, 1400);
  };

  const submitComplaint = () => {
    if (complaintSubject.trim().length < 4 || complaintBody.trim().length < 12) {
      toast.error("Please give the complaint a subject and a short description.");
      return;
    }
    const ref = `CMP-2026-${String(1000 + state.complaints.length + 1)}`;
    const complaint: Complaint = {
      ref,
      category: complaintCategory,
      subject: complaintSubject.trim(),
      message: complaintBody.trim(),
      status: "Received",
      date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
    };
    setState((prev) => ({ ...prev, complaints: [complaint, ...prev.complaints] }));
    setComplaintSubject("");
    setComplaintBody("");
    toast.success(`Complaint logged — ${ref}`, {
      description: "The school has 48 hours to respond. You can follow the status here.",
    });
  };

  const resetDemo = () => {
    localStorage.removeItem(STORE_KEY);
    setState(initialState);
    setLastReceipt(null);
    setStage("lookup");
    setAdmission(WARD.admissionNo);
    setPin(WARD.pin);
    toast.success("Demo reset");
  };

  /* ---------------- lookup ---------------- */
  if (stage === "lookup") {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border bg-card">
          <div className="container mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <AmisMark className="h-7 w-7 text-primary" />
              <div className="leading-tight">
                <p className="font-display font-bold text-foreground">Academica</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Parent portal</p>
              </div>
            </Link>
            <Link to="/" className="text-xs text-muted-foreground hover:text-primary inline-flex items-center gap-1">
              <ArrowLeft className="h-3 w-3" /> Back to overview
            </Link>
          </div>
        </header>

        <div className="container mx-auto max-w-5xl px-4 py-12">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 mb-5">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">Demonstration</span>
              </div>
              <h1 className="text-4xl font-bold text-foreground mb-4">
                Your ward's term, in one place
              </h1>
              <p className="text-muted-foreground text-lg mb-6">
                Check results, settle fees and raise a complaint with {WARD.school}. Sign in with the
                admission number on the school's term letter and the PIN the school issued.
              </p>
              <div className="rounded-xl border border-gold/40 bg-gold/10 p-4 text-sm">
                <p className="font-semibold text-foreground mb-1">For this demonstration</p>
                <p className="text-muted-foreground">
                  Admission number <span className="font-mono text-foreground">{WARD.admissionNo}</span> · PIN{" "}
                  <span className="font-mono text-foreground">{WARD.pin}</span> — already filled in below.
                </p>
              </div>
            </div>

            <Card className="p-7 border-2">
              <h2 className="text-xl font-bold text-foreground mb-1">Parent sign-in</h2>
              <p className="text-sm text-muted-foreground mb-6">{WARD.school}</p>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="admission">Admission number</Label>
                  <Input
                    id="admission"
                    value={admission}
                    onChange={(e) => setAdmission(e.target.value)}
                    placeholder="ALH/2024/014"
                    className="font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pin">PIN</Label>
                  <Input
                    id="pin"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    inputMode="numeric"
                    placeholder="1234"
                    className="font-mono"
                  />
                </div>
                {error && <p className="text-sm text-destructive">{error}</p>}
                <Button variant="hero" className="w-full gap-2" onClick={signIn}>
                  Open my ward's portal
                </Button>
                <button
                  type="button"
                  onClick={() => {
                    setAdmission(WARD.admissionNo);
                    setPin(WARD.pin);
                    setError("");
                    setStage("portal");
                  }}
                  className="w-full text-xs text-muted-foreground hover:text-primary"
                >
                  Skip — open the demo ward directly
                </button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  /* ---------------- portal ---------------- */
  return (
    <div className="min-h-screen bg-background pb-16">
      <header className="bg-primary text-primary-foreground no-print">
        <div className="container mx-auto max-w-6xl px-4 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <AmisMark className="h-9 w-9 text-[hsl(var(--gold))]" />
            <div className="leading-tight">
              <p className="font-display text-lg font-bold">{WARD.school}</p>
              <p className="text-[11px] text-primary-foreground/70">Parent portal · {WARD.session}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-semibold rounded-full bg-[hsl(var(--gold))] text-[hsl(var(--gold-foreground))] px-2.5 py-1 uppercase tracking-wider">
              Demo
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={resetDemo}
              className="text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground gap-1"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setStage("lookup")}
              className="text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground gap-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Exit
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto max-w-6xl px-4 -mt-0">
        {/* ward strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-6 border-b border-border">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Ward</p>
            <h1 className="text-2xl font-bold text-foreground">{WARD.name}</h1>
            <p className="text-sm text-muted-foreground">
              {WARD.className} · {WARD.admissionNo} · Guardian: {WARD.guardian}
            </p>
          </div>
          <div className="flex gap-6 text-sm">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Average</p>
              <p className="text-xl font-bold text-primary">{average}%</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Position</p>
              <p className="text-xl font-bold text-foreground">3rd</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Balance</p>
              <p className={`text-xl font-bold ${balance ? "text-destructive" : "text-primary"}`}>{money(balance)}</p>
            </div>
          </div>
        </div>

        <Tabs value={tab} onValueChange={setTab} className="mt-6">
          <TabsList className="grid w-full sm:w-auto sm:inline-grid grid-cols-3 no-print">
            <TabsTrigger value="results" className="gap-2">
              <FileText className="h-4 w-4" /> Results
            </TabsTrigger>
            <TabsTrigger value="fees" className="gap-2">
              <CreditCard className="h-4 w-4" /> Fees
            </TabsTrigger>
            <TabsTrigger value="complaints" className="gap-2">
              <MessageSquare className="h-4 w-4" /> Complaints
            </TabsTrigger>
          </TabsList>

          {/* RESULTS */}
          <TabsContent value="results" className="mt-6 space-y-6">
            <div className="grid md:grid-cols-3 gap-4">
              {WARD.terms.map((t) => (
                <Card key={t.name} className={`p-5 ${t.current ? "border-2 border-primary/40" : ""}`}>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <Badge variant={t.status === "Published" ? "default" : "secondary"}>{t.status}</Badge>
                  </div>
                  {t.average ? (
                    <div className="flex items-end gap-4 mt-3">
                      <div>
                        <p className="text-2xl font-bold text-primary">{t.average}%</p>
                        <p className="text-[11px] text-muted-foreground">Average</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-foreground">{t.position}</p>
                        <p className="text-[11px] text-muted-foreground">Position</p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground mt-3">Scores are still being entered.</p>
                  )}
                  {t.current && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-4 w-full gap-2 no-print"
                      onClick={() => {
                        document.getElementById("report-card")?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                    >
                      <FileText className="h-3.5 w-3.5" /> View report card
                    </Button>
                  )}
                </Card>
              ))}
            </div>

            {/* Report card */}
            <div id="report-card" className="print-sheet">
              <Card className="p-0 overflow-hidden border-2">
                <div className="bg-primary text-primary-foreground px-6 py-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <AmisMark className="h-9 w-9 text-[hsl(var(--gold))]" />
                    <div>
                      <p className="font-display text-lg font-bold leading-tight">{WARD.school}</p>
                      <p className="text-[11px] text-primary-foreground/70">
                        Terminal report · First Term, {WARD.session}
                      </p>
                    </div>
                  </div>
                  <div className="text-right text-[11px] text-primary-foreground/70">
                    <p>12 Adeola Odeku Street, Victoria Island, Lagos</p>
                    <p>+234 801 234 5678 · info@alhikmah.edu.ng</p>
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid sm:grid-cols-4 gap-4 pb-5 border-b border-border text-sm">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Student</p>
                      <p className="font-semibold text-foreground">{WARD.name}</p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Class</p>
                      <p className="font-semibold text-foreground">{WARD.className}</p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Admission no.</p>
                      <p className="font-semibold text-foreground">{WARD.admissionNo}</p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Attendance</p>
                      <p className="font-semibold text-foreground">{WARD.attendance}%</p>
                    </div>
                  </div>

                  <table className="w-full text-sm mt-5">
                    <thead>
                      <tr className="border-b border-border text-left">
                        <th className="py-2 font-semibold text-muted-foreground">Subject</th>
                        <th className="py-2 font-semibold text-muted-foreground text-right">CA (30)</th>
                        <th className="py-2 font-semibold text-muted-foreground text-right">Exam (70)</th>
                        <th className="py-2 font-semibold text-muted-foreground text-right">Total</th>
                        <th className="py-2 font-semibold text-muted-foreground text-right">Grade</th>
                        <th className="py-2 pl-6 font-semibold text-muted-foreground">Remark</th>
                      </tr>
                    </thead>
                    <tbody>
                      {WARD.subjects.map((s) => (
                        <tr key={s.name} className="border-b border-border/60 last:border-0">
                          <td className="py-2 text-foreground">{s.name}</td>
                          <td className="py-2 text-right text-muted-foreground">{s.ca}</td>
                          <td className="py-2 text-right text-muted-foreground">{s.exam}</td>
                          <td className="py-2 text-right font-semibold text-foreground">{s.ca + s.exam}</td>
                          <td className="py-2 text-right font-semibold text-primary">{s.grade}</td>
                          <td className="py-2 pl-6 text-muted-foreground">{s.remark}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className="grid sm:grid-cols-4 gap-4 mt-6 pt-5 border-t border-border">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Total score</p>
                      <p className="text-xl font-bold text-foreground">{totalScore} / 800</p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Average</p>
                      <p className="text-xl font-bold text-primary">{average}%</p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Position</p>
                      <p className="text-xl font-bold text-foreground">3rd of 42</p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Next term begins</p>
                      <p className="text-xl font-bold text-foreground">12 Jan 2027</p>
                    </div>
                  </div>

                  <div className="mt-6 rounded-lg bg-muted/60 p-4">
                    <p className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1">
                      Class teacher's comment
                    </p>
                    <p className="text-sm text-foreground">
                      Amina has had a strong term, particularly in Mathematics and Islamic Studies.
                      She should give more attention to Business Studies next term. A diligent and
                      well-mannered pupil.
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between text-[11px] text-muted-foreground">
                    <p>Mrs. F. Adeyemi · Class Teacher</p>
                    <p>Published 4 November 2026</p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="flex flex-wrap gap-3 no-print">
              <Button variant="outline" className="gap-2" onClick={() => window.print()}>
                <Printer className="h-4 w-4" /> Print / save as PDF
              </Button>
              <Button variant="outline" className="gap-2" onClick={() => toast.success("Report card downloaded (demo)")}>
                <Download className="h-4 w-4" /> Download
              </Button>
            </div>
          </TabsContent>

          {/* FEES */}
          <TabsContent value="fees" className="mt-6 space-y-6">
            <div className="grid sm:grid-cols-3 gap-4">
              <Card className="p-5">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Outstanding</p>
                <p className="text-2xl font-bold text-destructive">{money(balance)}</p>
              </Card>
              <Card className="p-5">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Paid this term</p>
                <p className="text-2xl font-bold text-primary">
                  {money(WARD.invoices.filter((i) => isPaid(i.id)).reduce((s, i) => s + i.amount, 0))}
                </p>
              </Card>
              <Card className="p-5">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Receipts</p>
                <p className="text-2xl font-bold text-foreground">{state.receipts.length}</p>
              </Card>
            </div>

            <Card className="overflow-hidden">
              <div className="px-6 py-4 border-b border-border flex items-center justify-between">
                <h2 className="text-lg font-bold text-foreground">Term account</h2>
                <Button
                  variant="hero"
                  size="sm"
                  className="gap-2"
                  disabled={!outstanding.length}
                  onClick={() => setPayOpen(true)}
                >
                  <CreditCard className="h-4 w-4" />
                  {outstanding.length ? `Pay ${money(balance)}` : "Nothing due"}
                </Button>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="py-3 px-6 font-semibold text-muted-foreground">Invoice</th>
                    <th className="py-3 px-4 font-semibold text-muted-foreground">Item</th>
                    <th className="py-3 px-4 font-semibold text-muted-foreground">Due</th>
                    <th className="py-3 px-4 font-semibold text-muted-foreground text-right">Amount</th>
                    <th className="py-3 px-6 font-semibold text-muted-foreground text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {WARD.invoices.map((inv) => {
                    const paid = isPaid(inv.id);
                    return (
                      <tr key={inv.id} className="border-b border-border/60 last:border-0">
                        <td className="py-3 px-6 font-mono text-xs text-muted-foreground">{inv.id}</td>
                        <td className="py-3 px-4 text-foreground">{inv.label}</td>
                        <td className="py-3 px-4 text-muted-foreground">{inv.due}</td>
                        <td className="py-3 px-4 text-right text-foreground">{money(inv.amount)}</td>
                        <td className="py-3 px-6 text-right">
                          <Badge variant={paid ? "default" : "outline"}>{paid ? "Paid" : "Due"}</Badge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </Card>

            {state.receipts.length > 0 && (
              <Card className="p-6">
                <h2 className="text-lg font-bold text-foreground mb-3">Receipts</h2>
                <div className="space-y-2">
                  {state.receipts.map((r) => (
                    <div key={r.ref} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border px-4 py-3 text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                        <span className="font-mono text-xs text-muted-foreground">{r.ref}</span>
                        <span className="text-foreground">{money(r.amount)}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>{r.date}</span>
                        <span className="uppercase">{r.method}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            <p className="text-xs text-muted-foreground">
              Demonstration only — no payment is taken and no card details are stored.
            </p>
          </TabsContent>

          {/* COMPLAINTS */}
          <TabsContent value="complaints" className="mt-6 space-y-6">
            <div className="grid lg:grid-cols-[1fr_1fr] gap-6">
              <Card className="p-6">
                <h2 className="text-lg font-bold text-foreground mb-1">Raise a complaint</h2>
                <p className="text-sm text-muted-foreground mb-5">
                  The school receives a reference and responds within 48 hours.
                </p>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select value={complaintCategory} onValueChange={setComplaintCategory}>
                      <SelectTrigger id="category">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {["Academic", "Fees", "Transport", "Welfare", "Discipline", "Other"].map((c) => (
                          <SelectItem key={c} value={c}>
                            {c}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      value={complaintSubject}
                      onChange={(e) => setComplaintSubject(e.target.value)}
                      placeholder="e.g. Bus arrived late on Tuesday"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="body">What happened?</Label>
                    <textarea
                      id="body"
                      value={complaintBody}
                      onChange={(e) => setComplaintBody(e.target.value)}
                      rows={4}
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      placeholder="Give the date, the class or route, and what you would like the school to do."
                    />
                  </div>
                  <Button variant="hero" className="w-full gap-2" onClick={submitComplaint}>
                    <MessageSquare className="h-4 w-4" /> Submit complaint
                  </Button>
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="text-lg font-bold text-foreground mb-4">My complaints</h2>
                <div className="space-y-3">
                  {state.complaints.map((c) => (
                    <div key={c.ref} className="rounded-lg border border-border p-4">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-mono text-[11px] text-muted-foreground">{c.ref}</span>
                        <Badge variant={c.status === "Resolved" ? "default" : c.status === "In progress" ? "secondary" : "outline"}>
                          {c.status}
                        </Badge>
                      </div>
                      <p className="text-sm font-semibold text-foreground">{c.subject}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {c.category} · {c.date}
                      </p>
                      <p className="text-sm text-muted-foreground mt-2">{c.message}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <footer className="mt-12 pt-6 border-t border-border flex flex-wrap items-center justify-between gap-3 text-[11px] text-muted-foreground no-print">
          <p className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5" /> Demonstration portal · sample data only
          </p>
          <p className="flex items-center gap-1.5">
            <Smartphone className="h-3.5 w-3.5" /> Works on any phone · no app to install
          </p>
        </footer>
      </div>

      {/* Payment dialog */}
      <Dialog open={payOpen} onOpenChange={setPayOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" /> Pay {money(balance)}
            </DialogTitle>
            <DialogDescription>
              {outstanding.length} invoice{outstanding.length === 1 ? "" : "s"} · {WARD.name} · {WARD.className}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="rounded-lg border border-gold/40 bg-gold/10 px-3 py-2 text-xs text-foreground">
              Demonstration only. No money moves and no card details are stored.
            </div>
            <div className="space-y-2">
              <Label>Payment method</Label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "card", label: "Card" },
                  { id: "transfer", label: "Transfer" },
                  { id: "ussd", label: "USSD" },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMethod(m.id)}
                    className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                      method === m.id
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:border-primary/40"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-muted/60 px-4 py-3 text-sm">
              <span className="text-muted-foreground">Total</span>
              <span className="text-lg font-bold text-primary">{money(balance)}</span>
            </div>
            <Button variant="hero" className="w-full gap-2" disabled={paying} onClick={pay}>
              {paying ? <Loader2 className="h-4 w-4 animate-spin" /> : <CreditCard className="h-4 w-4" />}
              {paying ? "Confirming payment…" : `Pay ${money(balance)}`}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Receipt dialog */}
      <Dialog open={!!lastReceipt} onOpenChange={(open) => !open && setLastReceipt(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-primary">
              <CheckCircle2 className="h-5 w-5" /> Payment received
            </DialogTitle>
            <DialogDescription>Keep this reference for the school's records.</DialogDescription>
          </DialogHeader>
          {lastReceipt && (
            <div className="space-y-4">
              <div className="rounded-lg border border-border p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Receipt</span>
                  <span className="font-mono">{lastReceipt.ref}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount</span>
                  <span className="font-semibold">{money(lastReceipt.amount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Method</span>
                  <span className="uppercase text-xs">{lastReceipt.method}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Pupil</span>
                  <span>{WARD.name}</span>
                </div>
              </div>
              <Button variant="outline" className="w-full gap-2" onClick={() => window.print()}>
                <Printer className="h-4 w-4" /> Print receipt
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ParentDemoPortal;
