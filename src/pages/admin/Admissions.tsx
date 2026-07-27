import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, ChevronRight } from "lucide-react";
import { NG_NAMES, CLASSES } from "@/data/mock";
import { toast } from "sonner";

type Stage = "Applied" | "Reviewed" | "Interview" | "Offer" | "Enrolled" | "Rejected";
const STAGES: Stage[] = ["Applied", "Reviewed", "Interview", "Offer", "Enrolled", "Rejected"];

interface Applicant { id: string; name: string; class: string; guardian: string; score: number; stage: Stage; }

const Admissions = () => {
  const [apps, setApps] = useState<Applicant[]>(
    NG_NAMES.slice(0, 12).map((n, i) => ({
      id: `A${i + 1}`,
      name: n,
      class: CLASSES[i % CLASSES.length],
      guardian: `Mr./Mrs. ${n.split(" ")[1]}`,
      score: 55 + ((i * 7) % 40),
      stage: STAGES[i % STAGES.length],
    }))
  );

  const advance = (id: string) => {
    setApps((prev) => prev.map(a => {
      if (a.id !== id) return a;
      const idx = STAGES.indexOf(a.stage);
      const next = STAGES[Math.min(idx + 1, STAGES.length - 2)];
      if (next === "Enrolled") toast.success(`${a.name} enrolled into ${a.class}`);
      return { ...a, stage: next };
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <div><h2 className="text-3xl font-bold">Admissions</h2><p className="text-muted-foreground mt-1">Applicant pipeline from inquiry to enrollment</p></div>
        <Button variant="hero" className="gap-2"><Plus className="w-4 h-4" />New Application</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {STAGES.map(stage => {
          const items = apps.filter(a => a.stage === stage);
          return (
            <Card key={stage}>
              <CardContent className="pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">{stage}</h3>
                  <Badge variant="outline">{items.length}</Badge>
                </div>
                <div className="space-y-2 min-h-[80px]">
                  {items.map(a => (
                    <div key={a.id} className="p-3 rounded-lg border bg-muted/30 hover:bg-muted/60 transition">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-medium truncate">{a.name}</p>
                          <p className="text-xs text-muted-foreground">{a.class} · Score {a.score}</p>
                          <p className="text-xs text-muted-foreground truncate">{a.guardian}</p>
                        </div>
                        {stage !== "Enrolled" && stage !== "Rejected" && (
                          <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => advance(a.id)}><ChevronRight className="h-4 w-4" /></Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
export default Admissions;
