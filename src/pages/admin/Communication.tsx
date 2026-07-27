import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from "sonner";
import { Send, Megaphone } from "lucide-react";
import { NG_NAMES } from "@/data/mock";

const Communication = () => {
  const [audience, setAudience] = useState("all");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const announcements = [
    { title: "Mid-Term Exam Notice", audience: "All", date: "2 days ago", status: "Sent" },
    { title: "PTA Meeting Reminder", audience: "Parents", date: "5 days ago", status: "Sent" },
    { title: "Sports Day Volunteers", audience: "Staff", date: "1 week ago", status: "Draft" },
  ];
  const threads = NG_NAMES.slice(0, 6).map((n, i) => ({
    name: n, snippet: ["About my child's result", "Fee balance inquiry", "Absence notification", "Uniform question", "Bus route change", "Thanks for the update"][i],
    time: `${i + 1}h`, unread: i < 2,
  }));
  const templates = [
    { name: "Fees Due", channel: "SMS", body: "Dear {{parent}}, {{student}}'s fees of ₦{{amount}} are due." },
    { name: "Result Published", channel: "Email", body: "{{student}}'s {{term}} results are ready in the parent portal." },
    { name: "Absence Alert", channel: "SMS", body: "{{student}} was marked absent today. Please contact the school." },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Communication</h2>
        <p className="text-muted-foreground mt-1">Announcements, parent messaging, and templates</p>
      </div>

      <Tabs defaultValue="announcements" className="space-y-6">
        <TabsList>
          <TabsTrigger value="announcements">Announcements</TabsTrigger>
          <TabsTrigger value="messages">Messages</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
        </TabsList>

        <TabsContent value="announcements" className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><Megaphone className="h-5 w-5 text-primary" />New Announcement</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
                <Select value={audience} onValueChange={setAudience}>
                  <SelectTrigger><SelectValue placeholder="Audience" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Everyone</SelectItem>
                    <SelectItem value="parents">Parents only</SelectItem>
                    <SelectItem value="staff">Staff only</SelectItem>
                    <SelectItem value="students">Students only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Textarea rows={4} placeholder="Announcement body..." value={body} onChange={(e) => setBody(e.target.value)} />
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => toast("Saved as draft")}>Save draft</Button>
                <Button variant="hero" onClick={() => { toast.success("Announcement sent"); setTitle(""); setBody(""); }}>
                  <Send className="h-4 w-4 mr-1" />Send
                </Button>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Recent Announcements</CardTitle></CardHeader>
            <CardContent className="divide-y">
              {announcements.map((a) => (
                <div key={a.title} className="flex items-center justify-between py-3">
                  <div>
                    <p className="font-medium">{a.title}</p>
                    <p className="text-xs text-muted-foreground">{a.audience} · {a.date}</p>
                  </div>
                  <Badge variant={a.status === "Sent" ? "default" : "outline"}>{a.status}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="messages">
          <Card>
            <CardContent className="p-0 grid md:grid-cols-3 min-h-[480px]">
              <div className="border-r divide-y">
                {threads.map((t) => (
                  <div key={t.name} className="flex items-center gap-3 p-3 hover:bg-muted/50 cursor-pointer">
                    <Avatar className="h-9 w-9"><AvatarFallback>{t.name.split(" ").map(x => x[0]).join("")}</AvatarFallback></Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium truncate">{t.name}</p>
                        <span className="text-[10px] text-muted-foreground">{t.time}</span>
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{t.snippet}</p>
                    </div>
                    {t.unread && <span className="w-2 h-2 rounded-full bg-primary" />}
                  </div>
                ))}
              </div>
              <div className="md:col-span-2 flex flex-col">
                <div className="border-b p-3 font-medium">{threads[0].name}</div>
                <div className="flex-1 p-4 space-y-3 bg-muted/30 overflow-y-auto">
                  <div className="bg-background p-3 rounded-lg max-w-md text-sm">Good morning. About my child's recent test result…</div>
                  <div className="bg-primary text-primary-foreground p-3 rounded-lg max-w-md text-sm ml-auto">Thanks for reaching out. The teacher will contact you today.</div>
                </div>
                <div className="border-t p-3 flex gap-2">
                  <Input placeholder="Type a reply..." />
                  <Button variant="hero"><Send className="h-4 w-4" /></Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          {templates.map((t) => (
            <Card key={t.name}>
              <CardContent className="pt-6 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <Badge variant="outline" className="mt-1">{t.channel}</Badge>
                  </div>
                  <Button variant="outline" size="sm">Edit</Button>
                </div>
                <Textarea defaultValue={t.body} rows={2} />
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
};
export default Communication;
