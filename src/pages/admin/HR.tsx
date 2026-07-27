import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TEACHERS } from "@/data/mock";
import { Plus, Check, X } from "lucide-react";
import { toast } from "sonner";

const HR = () => {
  const staff = TEACHERS.map((name, i) => ({
    name,
    role: ["Teacher", "HOD", "Bursar", "Admin", "Principal"][i % 5],
    dept: ["Sciences", "Arts", "Commercial", "Admin", "Sports"][i % 5],
    qualification: ["B.Sc Ed", "M.Ed", "B.A", "MBA", "PhD"][i % 5],
    joined: `202${(i % 4) + 1}-0${(i % 9) + 1}-15`,
  }));
  const leave = [
    { name: "Mrs. Amaka Nnamdi", type: "Sick", days: 3, from: "Nov 20", status: "Pending" },
    { name: "Mr. Sadiq Umar", type: "Casual", days: 2, from: "Nov 22", status: "Pending" },
    { name: "Mrs. Grace Adamu", type: "Annual", days: 7, from: "Dec 1", status: "Approved" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <div><h2 className="text-3xl font-bold">Staff HR</h2><p className="text-muted-foreground mt-1">Directory, leave requests, and performance</p></div>
        <Button variant="hero" className="gap-2"><Plus className="w-4 h-4" />Add Staff</Button>
      </div>

      <Tabs defaultValue="directory" className="space-y-6">
        <TabsList>
          <TabsTrigger value="directory">Staff Directory</TabsTrigger>
          <TabsTrigger value="leave">Leave Requests</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="directory">
          <Card><CardContent className="pt-6">
            <Table>
              <TableHeader><TableRow><TableHead></TableHead><TableHead>Name</TableHead><TableHead>Role</TableHead><TableHead>Dept</TableHead><TableHead>Qualification</TableHead><TableHead>Joined</TableHead><TableHead></TableHead></TableRow></TableHeader>
              <TableBody>{staff.map((s) => (
                <TableRow key={s.name}>
                  <TableCell><Avatar className="h-8 w-8"><AvatarFallback className="bg-primary/15 text-primary text-xs">{s.name.split(" ").map(x => x[0]).slice(0, 2).join("")}</AvatarFallback></Avatar></TableCell>
                  <TableCell className="font-medium">{s.name}</TableCell><TableCell>{s.role}</TableCell><TableCell>{s.dept}</TableCell><TableCell>{s.qualification}</TableCell><TableCell>{s.joined}</TableCell>
                  <TableCell><Button size="sm" variant="outline">View</Button></TableCell>
                </TableRow>))}</TableBody>
            </Table>
          </CardContent></Card>
        </TabsContent>

        <TabsContent value="leave" className="space-y-3">
          {leave.map((l) => (
            <Card key={l.name}><CardContent className="pt-6 flex flex-wrap items-center gap-4">
              <div className="flex-1 min-w-[200px]">
                <p className="font-semibold">{l.name}</p>
                <p className="text-xs text-muted-foreground">{l.type} · {l.days} days · from {l.from}</p>
              </div>
              <Badge variant={l.status === "Approved" ? "default" : "outline"}>{l.status}</Badge>
              {l.status === "Pending" && (<>
                <Button size="sm" variant="outline" onClick={() => toast.success("Approved")}><Check className="w-4 h-4 mr-1" />Approve</Button>
                <Button size="sm" variant="outline" onClick={() => toast("Rejected")}><X className="w-4 h-4 mr-1" />Reject</Button>
              </>)}
            </CardContent></Card>
          ))}
        </TabsContent>

        <TabsContent value="performance">
          <Card><CardHeader><CardTitle>Performance Reviews — Current Term</CardTitle></CardHeader>
            <CardContent><Table>
              <TableHeader><TableRow><TableHead>Staff</TableHead><TableHead>Reviewer</TableHead><TableHead>Rating</TableHead><TableHead>Notes</TableHead></TableRow></TableHeader>
              <TableBody>{TEACHERS.slice(0, 5).map((t, i) => (
                <TableRow key={t}>
                  <TableCell className="font-medium">{t}</TableCell><TableCell>Principal</TableCell>
                  <TableCell><Badge>{["Excellent","Good","Excellent","Satisfactory","Good"][i]}</Badge></TableCell>
                  <TableCell className="text-muted-foreground text-sm">Consistent classroom engagement.</TableCell>
                </TableRow>))}</TableBody>
            </Table></CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
export default HR;
