import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, GraduationCap, TrendingUp, DollarSign, UserCheck, BookOpen, Calendar, AlertTriangle, ChevronRight } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { SessionBadge } from "@/components/session/SessionTermSwitcher";
import { LineChart, Line, BarChart, Bar, RadialBarChart, RadialBar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { enrollmentTrend, attendanceWeek, feesCollection, profitCompare } from "@/data/mock";

const Dashboard = () => {
  // Mock data
  const metrics = [
    {
      title: "Total Students",
      value: "550",
      change: "+12%",
      trend: "up",
      icon: Users,
      description: "from last term"
    },
    {
      title: "Total Classes",
      value: "12",
      change: "No change",
      trend: "neutral",
      icon: GraduationCap,
      description: "active classes"
    },
    {
      title: "Term Profit",
      value: "₦2.5M",
      change: "+18%",
      trend: "up",
      icon: TrendingUp,
      description: "revenue increase"
    },
    {
      title: "Staff Members",
      value: "45",
      change: "+3",
      trend: "up",
      icon: UserCheck,
      description: "teaching & non-teaching"
    }
  ];

  const recentActivities = [
    { action: "New student enrolled", student: "Chioma Adebayo", class: "JSS 1A", time: "2 hours ago", status: "success" },
    { action: "Fee payment received", student: "Ibrahim Musa", amount: "₦45,000", time: "3 hours ago", status: "success" },
    { action: "Exam scheduled", class: "SS 3", subject: "Mathematics", time: "5 hours ago", status: "info" },
    { action: "Staff added", staff: "Mr. Oluwaseun Bello", role: "Physics Teacher", time: "1 day ago", status: "success" },
  ];

  const upcomingEvents = [
    { title: "Mid-Term Exams", date: "Nov 15-20, 2024", type: "exam" },
    { title: "Parent-Teacher Meeting", date: "Nov 25, 2024", type: "meeting" },
    { title: "Sports Day", date: "Dec 5, 2024", type: "event" },
    { title: "End of Term", date: "Dec 15, 2024", type: "holiday" },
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

      {/* Quick Stats Table */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-primary" />
            Financial Overview - Current Term
          </CardTitle>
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
                <TableCell className="font-medium">Total Fees Collected</TableCell>
                <TableCell className="text-right">₦8,250,000</TableCell>
                <TableCell className="text-right">
                  <Badge variant="default">On Track</Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Outstanding Fees</TableCell>
                <TableCell className="text-right">₦1,450,000</TableCell>
                <TableCell className="text-right">
                  <Badge variant="outline">Pending</Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Staff Salaries</TableCell>
                <TableCell className="text-right">₦3,200,000</TableCell>
                <TableCell className="text-right">
                  <Badge variant="secondary">Paid</Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Operational Expenses</TableCell>
                <TableCell className="text-right">₦2,550,000</TableCell>
                <TableCell className="text-right">
                  <Badge variant="secondary">Paid</Badge>
                </TableCell>
              </TableRow>
              <TableRow className="bg-primary/5 font-semibold">
                <TableCell>Net Profit (This Term)</TableCell>
                <TableCell className="text-right text-primary">₦2,500,000</TableCell>
                <TableCell className="text-right">
                  <Badge className="bg-primary">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    +18%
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

export default Dashboard;
