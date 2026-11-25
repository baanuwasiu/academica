import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import { AmisMark } from "@/components/brand/AmisMark";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  CreditCard,
  FileText,
  MessageSquare,
  ShieldCheck,
  Smartphone,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 pb-16 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[var(--gradient-hero)] -z-20" />
        <div className="absolute inset-y-0 right-0 w-1/2 amis-pattern opacity-[0.18] -z-10" />

        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 mb-6">
                <AmisMark className="h-4 w-4 text-primary" />
                <span className="text-[11px] font-semibold tracking-[0.14em] text-primary uppercase">
                  An AMIS initiative for member schools
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-foreground leading-[1.08] mb-6">
                One school.
                <br />
                One record.
                <br />
                <span className="text-primary">One portal for parents.</span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-xl mb-8">
                Academica gives every AMIS member school a single system for enrolment, results, fees
                and communication — and gives parents a link to check their ward's results, settle
                fees and raise a complaint from a phone.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/parent">
                  <Button variant="hero" size="lg" className="gap-2 w-full sm:w-auto">
                    <Smartphone className="w-5 h-5" />
                    Open the parent portal
                  </Button>
                </Link>
                <Link to="/staff-login">
                  <Button variant="outline" size="lg" className="gap-2 w-full sm:w-auto">
                    School sign-in
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>

              <p className="mt-4 text-xs text-muted-foreground">
                Live demonstration with sample data. No real pupil, parent or school records are used.
              </p>
            </div>

            {/* Parent-link card */}
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-[hsl(var(--gold))]/10 blur-2xl" />
              <Card className="relative overflow-hidden border-2 border-primary/15 shadow-[var(--shadow-medium)]">
                <div className="bg-primary px-6 py-5 text-primary-foreground">
                  <div className="flex items-center gap-3">
                    <AmisMark className="h-7 w-7 text-[hsl(var(--gold))]" />
                    <div>
                      <p className="font-display text-lg font-bold leading-tight">Al-Hikmah Academy</p>
                      <p className="text-[11px] text-primary-foreground/70">Parent portal · demonstration</p>
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-4 bg-card">
                  <p className="text-sm text-muted-foreground">
                    A parent opens one link, enters their ward's admission number and a PIN, and sees:
                  </p>
                  <div className="space-y-2">
                    {[
                      { icon: FileText, label: "Term results and report card" },
                      { icon: CreditCard, label: "Fees due, and pay online" },
                      { icon: MessageSquare, label: "Complaints, with a reference" },
                    ].map((row) => (
                      <div key={row.label} className="flex items-center gap-3 rounded-lg bg-muted/60 px-3 py-2.5">
                        <row.icon className="h-4 w-4 text-primary shrink-0" />
                        <span className="text-sm text-foreground">{row.label}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/parent" className="block">
                    <Button variant="hero" className="w-full gap-2">
                      Try the parent demo
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Strip */}
      <section className="border-y border-border bg-card">
        <div className="container mx-auto max-w-7xl px-4 py-4">
          <div className="grid sm:grid-cols-3 gap-3 text-sm">
            {[
              { icon: ShieldCheck, text: "Built for AMIS member schools" },
              { icon: Smartphone, text: "Runs on the bursar's phone" },
              { icon: Users, text: "No new hardware, no servers to keep" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2 justify-center sm:justify-start">
                <item.icon className="h-4 w-4 text-[hsl(var(--gold))]" />
                <span className="text-muted-foreground">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What it does */}
      <section id="features" className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[hsl(var(--gold))] uppercase mb-3">
              What it does
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              The three jobs a school does every term
            </h2>
            <p className="text-lg text-muted-foreground">
              Results, fees and parents. Academica does all three in one place, and gives each a
              record the school can stand behind.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: BarChart3,
                title: "Results that compute themselves",
                body: "Teachers enter scores once. Totals, averages, grades, positions and report cards follow — and parents see the published result at the same moment.",
              },
              {
                icon: CreditCard,
                title: "Fees that reconcile",
                body: "Invoices per student, per term. Part payments, balances and receipts. The bursar sees what is due, what is paid, and who to call.",
              },
              {
                icon: MessageSquare,
                title: "Parents who are answered",
                body: "Every complaint gets a reference and a status. The school sees the queue; the parent sees the response. No more lost WhatsApp messages.",
              },
            ].map((pillar) => (
              <Card key={pillar.title} className="p-7 border-2 border-border hover:border-primary/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-primary/10 grid place-items-center mb-5">
                  <pillar.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{pillar.title}</h3>
                <p className="text-muted-foreground">{pillar.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Parent band */}
      <section className="relative bg-primary text-primary-foreground py-16 px-4 overflow-hidden">
        <div className="absolute inset-0 amis-pattern opacity-[0.12]" />
        <div className="container mx-auto max-w-7xl relative">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[hsl(var(--gold))] uppercase mb-3">
                For parents
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                A link in the class WhatsApp group, and the term is settled
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-6">
                No app to install, no password to post home. One link per school; each parent signs
                in with their ward's admission number and a PIN the school issues.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Check results and download the report card",
                  "Pay fees and receive a numbered receipt",
                  "Raise a complaint and follow its status",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[hsl(var(--gold))] mt-0.5 shrink-0" />
                    <span className="text-primary-foreground/90">{line}</span>
                  </li>
                ))}
              </ul>
              <Link to="/parent">
                <Button size="lg" className="gap-2 bg-[hsl(var(--gold))] text-[hsl(var(--gold-foreground))] hover:bg-[hsl(var(--gold))]/90">
                  Open the parent demo
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>

            <div className="relative">
              <div className="rounded-2xl bg-background text-foreground p-6 shadow-[var(--shadow-medium)]">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Ward</p>
                    <p className="font-display text-xl font-bold">Amina Bello</p>
                    <p className="text-xs text-muted-foreground">JSS 2A · ALH/2024/014</p>
                  </div>
                  <span className="text-[10px] font-semibold rounded-full bg-primary/10 text-primary px-2 py-1">
                    DEMO
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  {[
                    { k: "Average", v: "78.5%" },
                    { k: "Position", v: "3rd" },
                    { k: "Balance", v: "₦57,000" },
                  ].map((s) => (
                    <div key={s.k} className="rounded-lg bg-muted/70 py-3">
                      <p className="text-lg font-bold text-primary">{s.v}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wide">{s.k}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex gap-2">
                  <span className="flex-1 rounded-md border border-border px-3 py-2 text-xs text-center">Report card</span>
                  <span className="flex-1 rounded-md bg-primary text-primary-foreground px-3 py-2 text-xs text-center">Pay fees</span>
                  <span className="flex-1 rounded-md border border-border px-3 py-2 text-xs text-center">Complain</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[hsl(var(--gold))] uppercase mb-3">
              Pricing
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              ₦2,000 per student, per term
            </h2>
            <p className="text-lg text-muted-foreground">
              One price for every member school, and every module. Plus a one-time onboarding and
              commitment fee. Priced per learner, so a small school pays little and a large school
              pays in proportion.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card className="p-8 border-2 border-primary/25 relative">
              <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
                Per term
              </span>
              <p className="text-sm text-muted-foreground mb-2">School subscription</p>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-4xl font-bold text-foreground">₦2,000</span>
                <span className="text-muted-foreground">/ student / term</span>
              </div>
              <p className="text-sm text-muted-foreground mb-6">Billed on enrolment, once a term. Three terms a year.</p>
              <ul className="space-y-2 text-sm">
                {[
                  "Every module: enrolment, academics, results, fees, payroll, HR and analytics",
                  "Parent portal for every ward, included",
                  "Hosting, updates and backups included",
                  "Unlimited staff accounts",
                ].map((line) => (
                  <li key={line} className="flex gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span className="text-foreground/90">{line}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-8 border-2 border-border">
              <p className="text-sm text-muted-foreground mb-2">One-time</p>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-4xl font-bold text-foreground">₦350,000</span>
              </div>
              <p className="text-sm text-muted-foreground mb-6">Onboarding &amp; commitment fee, once per school.</p>
              <ul className="space-y-2 text-sm">
                {[
                  "Setup of the school's records and class structure",
                  "Import of students, guardians and opening fee balances",
                  "Two days of on-site training for bursar and admin",
                  "Branded report cards and receipts",
                  "One named support contact for the first term",
                ].map((line) => (
                  <li key={line} className="flex gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[hsl(var(--gold))] mt-0.5 shrink-0" />
                    <span className="text-foreground/90">{line}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <Card className="mt-6 max-w-4xl mx-auto p-6 bg-card">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Worked example</p>
            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">500 students</p>
                <p className="text-lg font-bold text-foreground">₦1,000,000 <span className="text-xs font-normal text-muted-foreground">per term</span></p>
              </div>
              <div>
                <p className="text-muted-foreground">Full year (3 terms)</p>
                <p className="text-lg font-bold text-foreground">₦3,000,000</p>
              </div>
              <div>
                <p className="text-muted-foreground">First year, all in</p>
                <p className="text-lg font-bold text-primary">₦3,350,000</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              Worked at ₦2,000 per student per term plus the one-time fee. A 200-student school pays
              ₦400,000 a term; a 1,200-student school pays ₦2,400,000 a term.
            </p>
          </Card>

          <div className="text-center mt-8">
            <Link to="/parent">
              <Button variant="hero" size="lg" className="gap-2">
                See the parent experience
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative py-16 px-4 bg-secondary text-secondary-foreground overflow-hidden">
        <div className="absolute inset-0 amis-pattern opacity-[0.1]" />
        <div className="container mx-auto max-w-3xl text-center relative">
          <AmisMark className="h-10 w-10 mx-auto mb-5 text-[hsl(var(--gold))]" />
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Start with one school, one term</h2>
          <p className="text-secondary-foreground/80 text-lg mb-8">
            A member school can run Academica for a term, alongside the AMIS bookkeeping, before
            deciding. The first conversation is with Mr. Adelani Ahmad — after the session, not in it.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/parent">
              <Button size="lg" className="bg-[hsl(var(--gold))] text-[hsl(var(--gold-foreground))] hover:bg-[hsl(var(--gold))]/90">
                Parent portal demo
              </Button>
            </Link>
            <Link to="/staff-login">
              <Button size="lg" variant="outline" className="border-secondary-foreground/30 bg-transparent text-secondary-foreground hover:bg-secondary-foreground/10 hover:text-secondary-foreground">
                School demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 border-t border-border bg-card">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between gap-6 mb-8">
            <div className="max-w-md">
              <div className="flex items-center gap-2 mb-3">
                <AmisMark className="h-6 w-6 text-primary" />
                <span className="font-display text-xl font-bold text-foreground">Academica</span>
                <span className="text-xs rounded bg-muted px-2 py-0.5 text-muted-foreground">for AMIS</span>
              </div>
              <p className="text-sm text-muted-foreground">
                A school management platform offered to AMIS member schools, alongside the AMIS
                Bookkeeping module. Built and supported by STG Integrated.
              </p>
            </div>
            <div className="flex gap-12 text-sm">
              <div>
                <p className="font-semibold text-foreground mb-2">Product</p>
                <ul className="space-y-1.5 text-muted-foreground">
                  <li><a href="#features" className="hover:text-primary">What it does</a></li>
                  <li><a href="#pricing" className="hover:text-primary">Pricing</a></li>
                  <li><Link to="/parent" className="hover:text-primary">Parent portal</Link></li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-foreground mb-2">Access</p>
                <ul className="space-y-1.5 text-muted-foreground">
                  <li><Link to="/staff-login" className="hover:text-primary">School sign-in</Link></li>
                  <li><Link to="/parent" className="hover:text-primary">Parent sign-in</Link></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-6 border-t border-border flex flex-col md:flex-row justify-between gap-3 text-xs text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Academica · STG Integrated. Demonstration build.</p>
            <p>Sample schools and pupils are fictional. No real school data is used.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
