import { useSession, Term } from "@/context/SessionContext";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarDays } from "lucide-react";

export function SessionTermSwitcher() {
  const { activeSession, activeTerm, sessions, terms, setActiveSession, setActiveTerm } = useSession();
  return (
    <div className="hidden md:flex items-center gap-2 rounded-lg border bg-muted/40 pl-2 pr-1 py-1">
      <CalendarDays className="h-4 w-4 text-muted-foreground" />
      <Select value={activeSession} onValueChange={setActiveSession}>
        <SelectTrigger className="h-7 w-[110px] border-0 bg-transparent focus:ring-0 text-xs font-medium">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {sessions.map((s) => (
            <SelectItem key={s} value={s}>{s}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      <span className="text-muted-foreground/50">·</span>
      <Select value={activeTerm} onValueChange={(v) => setActiveTerm(v as Term)}>
        <SelectTrigger className="h-7 w-[100px] border-0 bg-transparent focus:ring-0 text-xs font-medium">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {terms.map((t) => (
            <SelectItem key={t} value={t}>{t} Term</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function SessionBadge() {
  const { activeSession, activeTerm } = useSession();
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium">
      <CalendarDays className="h-3 w-3" />
      {activeSession} · {activeTerm} Term
    </span>
  );
}
