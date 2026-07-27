import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { FileText, Download } from "lucide-react";
import { NG_NAMES, CLASSES, exportCsv } from "@/data/mock";

const previewCard = (label: string, template: string, onGen: () => void) => (
  <div className="grid gap-4 lg:grid-cols-3">
    <Card className="lg:col-span-2"><CardContent className="pt-6">
      <div className="aspect-[4/5] rounded-lg border-2 border-dashed border-border/60 bg-muted/30 flex flex-col items-center justify-center text-muted-foreground">
        <FileText className="h-16 w-16 mb-3 opacity-40" />
        <p className="font-medium">{label} — {template}</p>
        <p className="text-xs mt-1">Preview area (PDF generation stubbed for this phase)</p>
      </div>
    </CardContent></Card>
    <div className="space-y-3">
      <Card><CardHeader><CardTitle className="text-base">Template</CardTitle></CardHeader>
        <CardContent><Select defaultValue={template}><SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value={template}>{template}</SelectItem><SelectItem value="Modern Blue">Modern Blue</SelectItem><SelectItem value="Compact">Compact</SelectItem></SelectContent>
        </Select></CardContent>
      </Card>
      <Button variant="hero" className="w-full" onClick={onGen}><Download className="w-4 h-4 mr-2" />Generate PDF</Button>
    </div>
  </div>
);

const Reports = () => {
  const [source, setSource] = useState("students");
  const [cls, setCls] = useState<string>("all");
  const rows = source === "students"
    ? NG_NAMES.slice(0, 8).map((n, i) => ({ name: n, class: CLASSES[i % CLASSES.length], gender: i % 2 ? "F" : "M" }))
    : NG_NAMES.slice(0, 8).map((n, i) => ({ parent: `Mr./Mrs. ${n.split(" ")[1]}`, student: n, balance: `₦${(80000 + i * 5000).toLocaleString()}` }));
  const filtered = cls === "all" ? rows : rows.filter((r) => "class" in r && r.class === cls);

  return (
    <div className="space-y-6">
      <div><h2 className="text-3xl font-bold">Reports &amp; Documents</h2><p className="text-muted-foreground mt-1">Report cards, receipts, ID cards, transcripts, and custom builder</p></div>

      <Tabs defaultValue="report-cards" className="space-y-6">
        <TabsList className="flex-wrap">
          <TabsTrigger value="report-cards">Report Cards</TabsTrigger><TabsTrigger value="receipts">Receipts</TabsTrigger>
          <TabsTrigger value="id-cards">ID Cards</TabsTrigger><TabsTrigger value="transcripts">Transcripts</TabsTrigger>
          <TabsTrigger value="custom">Custom Reports</TabsTrigger>
        </TabsList>
        <TabsContent value="report-cards">{previewCard("Term Report Card", "Classic", () => toast.success("Report card queued"))}</TabsContent>
        <TabsContent value="receipts">{previewCard("Payment Receipt", "Standard", () => toast.success("Receipt generated"))}</TabsContent>
        <TabsContent value="id-cards">{previewCard("Student ID Card", "Portrait", () => toast.success("ID card generated"))}</TabsContent>
        <TabsContent value="transcripts">{previewCard("Academic Transcript", "Official", () => toast.success("Transcript generated"))}</TabsContent>

        <TabsContent value="custom" className="space-y-4">
          <Card><CardContent className="pt-6 grid gap-3 sm:grid-cols-3">
            <div><label className="text-xs text-muted-foreground">Data Source</label>
              <Select value={source} onValueChange={setSource}><SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="students">Students</SelectItem><SelectItem value="finance">Outstanding Fees</SelectItem></SelectContent></Select>
            </div>
            {source === "students" && (
              <div><label className="text-xs text-muted-foreground">Class filter</label>
                <Select value={cls} onValueChange={setCls}><SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="all">All</SelectItem>{CLASSES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent></Select>
              </div>
            )}
            <div className="flex items-end"><Button variant="outline" className="w-full" onClick={() => exportCsv(`${source}.csv`, filtered)}><Download className="w-4 h-4 mr-2" />Export CSV</Button></div>
          </CardContent></Card>
          <Card><CardHeader><CardTitle>Preview</CardTitle></CardHeader><CardContent><Table>
            <TableHeader><TableRow>{filtered[0] && Object.keys(filtered[0]).map(k => <TableHead key={k} className="capitalize">{k}</TableHead>)}</TableRow></TableHeader>
            <TableBody>{filtered.map((r, i) => (<TableRow key={i}>{Object.values(r).map((v, j) => <TableCell key={j}>{String(v)}</TableCell>)}</TableRow>))}</TableBody>
          </Table></CardContent></Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
export default Reports;
