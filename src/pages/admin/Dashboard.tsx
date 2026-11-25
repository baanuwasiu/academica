import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, GraduationCap, TrendingUp, DollarSign, UserCheck, BookOpen, Calendar, AlertTriangle, ChevronRight } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { SessionBadge } from "@/components/session/SessionTermSwitcher";
import { LineChart, Line, BarChart, Bar, RadialBarChart, RadialBar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { attendanceWeek, enrollmentTrend } from "@/data/mock";
import { FinanceProvider, useFinance } from "@/finance/store";
import { classFees, incomeStatement, ledger, money, shortMoney } from "@/finance/engine";
import { PAYROLL_TOTALS } from "@/finance/staff";

const DashboardInner = () => {
  const { state } = useFinance();
  const books = ledger(state);
  const pl = incomeStatement(state);
  const fees = classFees(state);
  const students = state.classes.reduce((s, c) => s + c.students, 0);
  const billed = fees.reduce((s, f) => s + f.billed, 0);
  const collected = fees.reduce((s, f) => s + f.collected, 0);
  const outstanding = billed - collected;
  const collectionRate = Math.round((collected / billed) * 100);
  const salaries = pl.expenseRows.find((r) => r.code === "5010")?.amount || 0;
  const otherExpenses = pl.totalExpense - salaries;
  const profitCompare = [
    { term: "Last", profit: Number((pl.surplus * 0.86 / 1_000_000).toFixed(1)) },
    { term: "Current", profit: Number((pl.surplus / 1_000_000).toFixed(1)) },
  ];

  const metrics = [
    {
      title: "Total students",
      value: String(students),
      change: "+12%",
      trend: "up",
      icon: Users,
      description: "from last term",
    },
    {
      title: "Total classes",
      value: String(state.classes.length),
      change: "No change",
      trend: "neutral",
      icon: GraduationCap,
      description: "active classes",
    },
    {
      title: "Term surplus",
      value: shortMoney(pl.surplus),
      change: `${collectionRate}% fees collected`,
      trend: "up",
      icon: TrendingUp,
      description: "per the finance ledger",
    },
    {
      title: "Staff members",
      value: String(PAYROLL_TOTALS.headcount),
      change: "+3",
      trend: "up",
      icon: UserCheck,
      description: "teaching & non-teaching",
    },
  ];

  const recentActivities = [
    { action: "New student enrolled", student: "Chioma Adebayo", class: "Basic 1", time: "2 hours ago", status: "success" },
    { action: "Fee payment received", student: "Ibrahim Musa", amount: "₦45,000", time: "3 hours ago", status: "success" },
    { action: "Exam scheduled", class: "SS 3", subject: "Mathematics", time: "5 hours ago", status: "info" },
    { action: "Staff added", staff: "Mr. Oluwaseun Bello", role: "Physics Teacher", time: "1 day ago", status: "success" },
  ];

  const upcomingEvents = [
    { title: "Mid-Term Exams", date: "Nov 15-20, 2026", type: "exam" },
    { title: "Parent-Teacher Meeting", date: "Nov 25, 2026", type: "meeting" },
    { title: "Sports Day", date: "Dec 5, 2026", type: "event" },
    { title: "End of Term", date: "Dec 19, 2026", type: "holiday" },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Dashboard Overview</h2>
          <p className="text-muted-foreground mt-1">Welcome back! Here's what's happening in your school.</p>
        </div>
        <SessionBadge />
      </div>

      {/* Metrics Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow border-2">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {metric.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${
                metric.trend === "up" ? "bg-primary/10" :
                metric.trend === "down" ? "bg-destructive/10" :
                "bg-muted"
              }`}>
                <metric.icon className={`h-4 w-4 ${
                  metric.trend === "up" ? "text-primary" :
                  metric.trend === "down" ? "text-destructive" :
                  "text-muted-foreground"
                }`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{metric.value}</div>
              <div className="flex items-center gap-2 mt-2">
                <span className={`text-xs font-medium ${
                  metric.trend === "up" ? "text-primary" :
                  metric.trend === "down" ? "text-destructive" :
                  "text-muted-foreground"
                }`}>
                  {metric.change}
                </span>
                <span className="text-xs text-muted-foreground">{metric.description}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Enrollment Trend</CardTitle></CardHeader>
          <CardContent className="h-40"><ResponsiveContainer width="100%" height="100%">
            <LineChart data={enrollmentTrend}><XAxis dataKey="term" hide /><YAxis hide /><Tooltip />
              <Line type="monotone" dataKey="students" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} /></LineChart>
          </ResponsiveContainer></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Fees Collection</CardTitle></CardHeader>
          <CardContent className="h-40"><ResponsiveContainer width="100%" height="100%">
            <RadialBarChart data={[{ name: "Collected", value: collectionRate }]} innerRadius="65%" outerRadius="95%" startAngle={90} endAngle={-270}>
              <RadialBar dataKey="value" fill="hsl(var(--primary))" cornerRadius={10} background /></RadialBarChart>
          </ResponsiveContainer><p className="text-center -mt-24 text-2xl font-bold text-primary pointer-events-none">{collectionRate}%</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Attendance This Week</CardTitle></CardHeader>
          <CardContent className="h-40"><ResponsiveContainer width="100%" height="100%">
            <BarChart data={attendanceWeek}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="day" fontSize={11} /><YAxis hide domain={[80, 100]} /><Tooltip />
              <Bar dataKey="rate" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} /></BarChart>
          </ResponsiveContainer></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Surplus vs Last Term</CardTitle></CardHeader>
          <CardContent className="h-40"><ResponsiveContainer width="100%" height="100%">
            <BarChart data={profitCompare}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="term" fontSize={11} /><YAxis hide /><Tooltip />
              <Bar dataKey="profit" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} /></BarChart>
          </ResponsiveContainer></CardContent></Card>
      </div>

      {/* Attention Required */}
      <Card className="border-2 border-amber-200 dark:border-amber-900/40 bg-amber-50/50 dark:bg-amber-950/20">
        <CardHeader><CardTitle className="flex items-center gap-2 text-amber-800 dark:text-amber-200"><AlertTriangle className="h-5 w-5" />Attention Required</CardTitle></CardHeader>
        <CardContent className="divide-y divide-amber-200/60 dark:divide-amber-900/40">
          {[
            { label: `${money(outstanding)} in fees outstanding across ${fees.filter((f) => f.outstanding > 0).length} classes`, to: "/admin/finance/fees" },
            { label: "3 leave requests awaiting approval", to: "/admin/hr" },
            { label: "SS 2A results unpublished for First Term", to: "/admin/results" },
          ].map((it) => (
            <Link key={it.to} to={it.to} className="flex items-center justify-between py-3 hover:text-primary transition-colors">
              <span className="text-sm font-medium">{it.label}</span><ChevronRight className="h-4 w-4" />
            </Link>
          ))}
        </CardContent>
      </Card>

      {/* Two Column Layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activities */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Recent Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start gap-4 pb-4 border-b last:border-0 last:pb-0">
                  <div className={`w-2 h-2 mt-2 rounded-full flex-shrink-0 ${
                    activity.status === "success" ? "bg-primary" :
                    activity.status === "info" ? "bg-blue-500" :
                    "bg-muted"
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{activity.action}</p>
                    <p className="text-sm text-muted-foreground truncate">
                      {activity.student || activity.staff || activity.class}
                      {activity.amount && ` - ${activity.amount}`}
                      {activity.subject && ` - ${activity.subject}`}
                      {activity.role && ` - ${activity.role}`}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {activity.time}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              Upcoming Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                  <div>
                    <p className="text-sm font-medium text-foreground">{event.title}</p>
                    <p className="text-xs text-muted-foreground">{event.date}</p>
                  </div>
                  <Badge variant={
                    event.type === "exam" ? "default" :
                    event.type === "meeting" ? "secondary" :
                    event.type === "event" ? "outline" :
                    "secondary"
                  }>
                    {event.type}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Financial Overview */}
      <Card className="border-2">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-primary" />
            Financial overview — {state.term.label}
          </CardTitle>
          <Link to="/admin/finance" className="text-xs font-medium text-primary hover:underline">
            Open the finance module →
          </Link>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Amount (₦)</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Fees collected this term</TableCell>
                <TableCell className="text-right">{money(collected)}</TableCell>
                <TableCell className="text-right">
                  <Badge variant="default">{collectionRate}% collected</Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Fees outstanding</TableCell>
                <TableCell className="text-right">{money(outstanding)}</TableCell>
                <TableCell className="text-right">
                  <Badge variant="outline">Receivable</Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Salaries and allowances</TableCell>
                <TableCell className="text-right">{money(salaries)}</TableCell>
                <TableCell className="text-right">
                  <Badge variant="secondary">Posted</Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Other operating expenses</TableCell>
                <TableCell className="text-right">{money(otherExpenses)}</TableCell>
                <TableCell className="text-right">
                  <Badge variant="secondary">Posted</Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Total income</TableCell>
                <TableCell className="text-right">{money(pl.totalIncome)}</TableCell>
                <TableCell className="text-right">
                  <Badge variant="outline">Ledger</Badge>
                </TableCell>
              </TableRow>
              <TableRow className="bg-primary/5 font-semibold">
                <TableCell>Surplus this term</TableCell>
                <TableCell className="text-right text-primary">{money(pl.surplus)}</TableCell>
                <TableCell className="text-right">
                  <Badge className="bg-primary">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    {money(books["1010"].balance)} at bank
                  </Badge>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

const Dashboard = () => (
  <FinanceProvider>
    <DashboardInner />
  </FinanceProvider>
);

export default Dashboard;
