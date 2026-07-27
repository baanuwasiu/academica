import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CLASSES, NG_NAMES, attendanceWeek } from "@/data/mock";
import { SessionBadge } from "@/components/session/SessionTermSwitcher";
import { toast } from "sonner";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

type Status = "P" | "A" | "L";

const Attendance = () => {
  const [cls, setCls] = useState(CLASSES[0]);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [marks, setMarks] = useState<Record<string, Status>>(
    Object.fromEntries(NG_NAMES.slice(0, 10).map((n) => [n, "P" as Status]))
  );

  const markAll = (s: Status) => setMarks((m) => Object.fromEntries(Object.keys(m).map((k) => [k, s])));
  const set = (n: string, s: Status) => setMarks((m) => ({ ...m, [n]: s }));

  const chronic = NG_NAMES.slice(0, 5).map((n, i) => ({ name: n, absent: 12 - i, class: CLASSES[i % CLASSES.length] }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-3xl font-bold">Attendance</h2>
          <p className="text-muted-foreground mt-1">Daily attendance register and analytics</p>
        </div>
        <SessionBadge />
      </div>

      <Tabs defaultValue="daily" className="space-y-6">
        <TabsList>
          <TabsTrigger value="daily">Daily Register</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="daily" className="space-y-4">
          <Card>
            <CardContent className="pt-6 flex flex-wrap gap-3 items-end">
              <div className="w-40">
                <label className="text-xs text-muted-foreground">Class</label>
                <Select value={cls} onValueChange={setCls}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{CLASSES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs text-muted-foreground">Date</label>
                <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-44" />
              </div>
              <div className="ml-auto flex gap-2">
                <Button variant="outline" size="sm" onClick={() => markAll("P")}>Mark all present</Button>
                <Button variant="hero" size="sm" onClick={() => toast.success("Attendance saved")}>Save</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <Table>
                <TableHeader>
                  <TableRow><TableHead>S/N</TableHead><TableHead>Student</TableHead><TableHead className="text-right">Status</TableHead></TableRow>
                </TableHeader>
                <TableBody>
                  {Object.entries(marks).map(([name, status], i) => (
                    <TableRow key={name}>
                      <TableCell>{i + 1}</TableCell>
                      <TableCell className="font-medium">{name}</TableCell>
                      <TableCell className="text-right">
                        <div className="inline-flex gap-1">
                          {(["P", "A", "L"] as Status[]).map((s) => (
                            <Button key={s} size="sm" variant={status === s ? "default" : "outline"} className="w-9 h-8 p-0" onClick={() => set(name, s)}>{s}</Button>
                          ))}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader><CardTitle>Attendance Rate This Week</CardTitle></CardHeader>
              <CardContent className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={attendanceWeek}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" /><YAxis domain={[80, 100]} /><Tooltip />
                    <Line type="monotone" dataKey="rate" stroke="hsl(var(--primary))" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Class Comparison</CardTitle></CardHeader>
              <CardContent className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={CLASSES.slice(0, 6).map((c, i) => ({ class: c, rate: 85 + ((i * 3) % 12) }))}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="class" /><YAxis domain={[80, 100]} /><Tooltip />
                    <Bar dataKey="rate" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardHeader><CardTitle>Chronic Absentees (this term)</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Student</TableHead><TableHead>Class</TableHead><TableHead className="text-right">Days Absent</TableHead></TableRow></TableHeader>
                <TableBody>
                  {chronic.map((c) => (
                    <TableRow key={c.name}>
                      <TableCell>{c.name}</TableCell><TableCell>{c.class}</TableCell>
                      <TableCell className="text-right"><Badge variant="destructive">{c.absent}</Badge></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
export default Attendance;
