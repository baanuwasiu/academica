import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CLASSES, SUBJECTS, TEACHERS } from "@/data/mock";
import { SessionBadge } from "@/components/session/SessionTermSwitcher";

const PERIODS = ["8:00-8:45", "8:45-9:30", "9:30-10:15", "10:30-11:15", "11:15-12:00", "12:45-1:30", "1:30-2:15"];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

// Build a deterministic timetable for every class
function buildTimetable() {
  const map: Record<string, { subject: string; teacher: string }[][]> = {};
  CLASSES.forEach((cls, ci) => {
    map[cls] = PERIODS.map((_, pi) =>
      DAYS.map((_, di) => {
        const idx = (ci + pi * 2 + di) % SUBJECTS.length;
        return { subject: SUBJECTS[idx], teacher: TEACHERS[(idx + di) % TEACHERS.length] };
      })
    );
  });
  return map;
}

const Timetable = () => {
  const [cls, setCls] = useState(CLASSES[0]);
  const tt = useMemo(buildTimetable, []);

  // Conflict detection: same teacher, same period+day, across classes
  const conflicts = useMemo(() => {
    const set = new Set<string>();
    PERIODS.forEach((_, pi) => DAYS.forEach((_, di) => {
      const seen = new Map<string, string>();
      CLASSES.forEach((c) => {
        const t = tt[c][pi][di].teacher;
        if (seen.has(t) && c === cls) set.add(`${pi}-${di}`);
        else if (seen.has(t) && seen.get(t) === cls) set.add(`${pi}-${di}`);
        seen.set(t, c);
      });
    }));
    return set;
  }, [tt, cls]);

  const grid = tt[cls];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-3xl font-bold">Timetable</h2>
          <p className="text-muted-foreground mt-1">Weekly class schedule with conflict detection</p>
        </div>
        <div className="flex items-center gap-3">
          <SessionBadge />
          <Select value={cls} onValueChange={setCls}>
            <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
            <SelectContent>{CLASSES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
          </Select>
        </div>
      </div>

      <Card>
        <CardContent className="pt-6 overflow-x-auto">
          <table className="w-full text-sm border-collapse min-w-[720px]">
            <thead>
              <tr>
                <th className="p-2 text-left text-muted-foreground font-medium">Period</th>
                {DAYS.map((d) => <th key={d} className="p-2 text-left text-muted-foreground font-medium">{d}</th>)}
              </tr>
            </thead>
            <tbody>
              {PERIODS.map((p, pi) => (
                <tr key={p} className="border-t">
                  <td className="p-2 font-medium text-muted-foreground whitespace-nowrap">{p}</td>
                  {DAYS.map((d, di) => {
                    const cell = grid[pi][di];
                    const conflict = conflicts.has(`${pi}-${di}`);
                    return (
                      <td key={d} className="p-1 align-top">
                        <div className={`rounded-lg p-2 border ${conflict ? "border-destructive bg-destructive/10" : "border-border bg-muted/40"}`}>
                          <div className="font-medium">{cell.subject}</div>
                          <div className="text-xs text-muted-foreground">{cell.teacher}</div>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
};
export default Timetable;
