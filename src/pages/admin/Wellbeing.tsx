import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus } from "lucide-react";
import { NG_NAMES, CLASSES } from "@/data/mock";

const Wellbeing = () => {
  const behavior = NG_NAMES.slice(0, 6).map((n, i) => ({
    date: `2025-11-${10 + i}`, student: n, class: CLASSES[i % CLASSES.length],
    category: ["Late arrival", "Uniform", "Fighting", "Excellent conduct", "Homework", "Disruption"][i],
    severity: (["Low","Medium","High","Merit","Low","Medium"][i]) as string,
  }));
  const merit = NG_NAMES.slice(0, 8).map((n, i) => ({ name: n, class: CLASSES[i % CLASSES.length], merit: 40 - i * 3, demerit: (i * 2) % 8 }));
  const visits = NG_NAMES.slice(0, 5).map((n, i) => ({ date: `2025-11-${5 + i}`, student: n, complaint: ["Headache","Stomach ache","Injury (playground)","Fever","Cough"][i], treatment: ["Painkiller","Rest","First aid","Sent home","Cough syrup"][i] }));

  return (
    <div className="space-y-6">
      <div><h2 className="text-3xl font-bold">Behavior &amp; Health</h2><p className="text-muted-foreground mt-1">Log incidents, track merit points, and clinic visits</p></div>

      <Tabs defaultValue="behavior" className="space-y-6">
        <TabsList><TabsTrigger value="behavior">Behavior Log</TabsTrigger><TabsTrigger value="merit">Merit / Demerit</TabsTrigger><TabsTrigger value="clinic">Clinic Visits</TabsTrigger></TabsList>

        <TabsContent value="behavior" className="space-y-4">
          <div className="flex justify-end"><Button variant="hero" className="gap-2"><Plus className="w-4 h-4" />Log Incident</Button></div>
          <Card><CardContent className="pt-6"><Table>
            <TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Student</TableHead><TableHead>Class</TableHead><TableHead>Category</TableHead><TableHead>Severity</TableHead></TableRow></TableHeader>
            <TableBody>{behavior.map((b, i) => (<TableRow key={i}>
              <TableCell>{b.date}</TableCell><TableCell className="font-medium">{b.student}</TableCell><TableCell>{b.class}</TableCell><TableCell>{b.category}</TableCell>
              <TableCell><Badge variant={b.severity === "High" ? "destructive" : b.severity === "Merit" ? "default" : "outline"}>{b.severity}</Badge></TableCell>
            </TableRow>))}</TableBody>
          </Table></CardContent></Card>
        </TabsContent>

        <TabsContent value="merit">
          <Card><CardHeader><CardTitle>Merit Leaderboard</CardTitle></CardHeader><CardContent><Table>
            <TableHeader><TableRow><TableHead>Rank</TableHead><TableHead>Student</TableHead><TableHead>Class</TableHead><TableHead className="text-right">Merit</TableHead><TableHead className="text-right">Demerit</TableHead><TableHead className="text-right">Net</TableHead></TableRow></TableHeader>
            <TableBody>{merit.map((m, i) => (<TableRow key={m.name}>
              <TableCell>#{i + 1}</TableCell><TableCell className="font-medium">{m.name}</TableCell><TableCell>{m.class}</TableCell>
              <TableCell className="text-right text-primary">{m.merit}</TableCell><TableCell className="text-right text-destructive">{m.demerit}</TableCell>
              <TableCell className="text-right font-semibold">{m.merit - m.demerit}</TableCell>
            </TableRow>))}</TableBody>
          </Table></CardContent></Card>
        </TabsContent>

        <TabsContent value="clinic" className="space-y-4">
          <div className="flex justify-end"><Button variant="hero" className="gap-2"><Plus className="w-4 h-4" />New Visit</Button></div>
          <Card><CardContent className="pt-6"><Table>
            <TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Student</TableHead><TableHead>Complaint</TableHead><TableHead>Treatment</TableHead></TableRow></TableHeader>
            <TableBody>{visits.map((v, i) => (<TableRow key={i}>
              <TableCell>{v.date}</TableCell><TableCell className="font-medium">{v.student}</TableCell><TableCell>{v.complaint}</TableCell><TableCell>{v.treatment}</TableCell>
            </TableRow>))}</TableBody>
          </Table></CardContent></Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
export default Wellbeing;
