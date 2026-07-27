import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { SessionBadge } from "@/components/session/SessionTermSwitcher";
import { Download } from "lucide-react";
import { LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, RadialBarChart, RadialBar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import {
  enrollmentTrend, genderSplit, ageDistribution, subjectPassRate,
  revenueVsExpense, outstandingAging, expenseCategories, feesCollection,
  CHART_COLORS, NG_NAMES, TEACHERS, exportCsv,
} from "@/data/mock";

const ChartCard = ({ title, data, filename, children }: { title: string; data: Record<string, unknown>[]; filename: string; children: React.ReactNode }) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-base">{title}</CardTitle>
      <Button size="sm" variant="ghost" onClick={() => exportCsv(filename, data)}><Download className="w-4 h-4" /></Button>
    </CardHeader>
    <CardContent className="h-64">{children}</CardContent>
  </Card>
);

const Analytics = () => {
  const topStudents = NG_NAMES.slice(0, 5).map((n, i) => ({ name: n, avg: 92 - i * 2 }));
  const teacherEff = TEACHERS.slice(0, 6).map((t, i) => ({ teacher: t.split(" ").slice(-1)[0], avg: 78 + ((i * 4) % 14) }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <div><h2 className="text-3xl font-bold">Analytics</h2><p className="text-muted-foreground mt-1">Data-driven insights across the school</p></div>
        <SessionBadge />
      </div>

      <section className="space-y-3">
        <h3 className="text-sm uppercase tracking-wide text-muted-foreground font-semibold">Enrollment</h3>
        <div className="grid gap-4 lg:grid-cols-3">
          <ChartCard title="Enrollment Trend" data={enrollmentTrend} filename="enrollment_trend.csv">
            <ResponsiveContainer width="100%" height="100%"><LineChart data={enrollmentTrend}>
              <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="term" /><YAxis /><Tooltip />
              <Line type="monotone" dataKey="students" stroke="hsl(var(--primary))" strokeWidth={2} /></LineChart></ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Gender Split" data={genderSplit} filename="gender_split.csv">
            <ResponsiveContainer width="100%" height="100%"><PieChart>
              <Pie data={genderSplit} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} label>
                {genderSplit.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
              </Pie><Legend /></PieChart></ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Age Distribution" data={ageDistribution} filename="age_distribution.csv">
            <ResponsiveContainer width="100%" height="100%"><BarChart data={ageDistribution}>
              <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="age" /><YAxis /><Tooltip />
              <Bar dataKey="count" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer>
          </ChartCard>
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-sm uppercase tracking-wide text-muted-foreground font-semibold">Academics</h3>
        <div className="grid gap-4 lg:grid-cols-2">
          <ChartCard title="Subject Pass Rate" data={subjectPassRate} filename="subject_pass_rate.csv">
            <ResponsiveContainer width="100%" height="100%"><BarChart data={subjectPassRate}>
              <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="subject" /><YAxis /><Tooltip />
              <Bar dataKey="rate" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Teacher Effectiveness" data={teacherEff} filename="teacher_effectiveness.csv">
            <ResponsiveContainer width="100%" height="100%"><BarChart data={teacherEff} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" /><XAxis type="number" /><YAxis dataKey="teacher" type="category" width={80} /><Tooltip />
              <Bar dataKey="avg" fill={CHART_COLORS[1]} radius={[0, 6, 6, 0]} /></BarChart></ResponsiveContainer>
          </ChartCard>
        </div>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0"><CardTitle>Top Students</CardTitle>
            <Button size="sm" variant="ghost" onClick={() => exportCsv("top_students.csv", topStudents)}><Download className="w-4 h-4" /></Button></CardHeader>
          <CardContent><Table>
            <TableHeader><TableRow><TableHead>Rank</TableHead><TableHead>Student</TableHead><TableHead className="text-right">Average</TableHead></TableRow></TableHeader>
            <TableBody>{topStudents.map((s, i) => <TableRow key={s.name}><TableCell>#{i + 1}</TableCell><TableCell>{s.name}</TableCell><TableCell className="text-right font-semibold text-primary">{s.avg}%</TableCell></TableRow>)}</TableBody>
          </Table></CardContent>
        </Card>
      </section>

      <section className="space-y-3">
        <h3 className="text-sm uppercase tracking-wide text-muted-foreground font-semibold">Finance</h3>
        <div className="grid gap-4 lg:grid-cols-2">
          <ChartCard title="Revenue vs Expense (₦M)" data={revenueVsExpense} filename="revenue_vs_expense.csv">
            <ResponsiveContainer width="100%" height="100%"><AreaChart data={revenueVsExpense}>
              <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Legend />
              <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.3} />
              <Area type="monotone" dataKey="expense" stroke={CHART_COLORS[2]} fill={CHART_COLORS[2]} fillOpacity={0.3} />
            </AreaChart></ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Fees Collection Rate" data={feesCollection} filename="fees_collection.csv">
            <ResponsiveContainer width="100%" height="100%"><RadialBarChart data={feesCollection} innerRadius="60%" outerRadius="90%" startAngle={90} endAngle={-270}>
              <RadialBar dataKey="value" fill="hsl(var(--primary))" cornerRadius={10} background /><Tooltip />
            </RadialBarChart></ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Outstanding Aging (₦'000)" data={outstandingAging} filename="outstanding_aging.csv">
            <ResponsiveContainer width="100%" height="100%"><BarChart data={outstandingAging}>
              <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="bucket" /><YAxis /><Tooltip />
              <Bar dataKey="amount" fill={CHART_COLORS[2]} radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Expense Categories" data={expenseCategories} filename="expense_categories.csv">
            <ResponsiveContainer width="100%" height="100%"><PieChart>
              <Pie data={expenseCategories} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80}>
                {expenseCategories.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
              </Pie><Legend /></PieChart></ResponsiveContainer>
          </ChartCard>
        </div>
      </section>
    </div>
  );
};
export default Analytics;
