import { createContext, useContext, useMemo, useState, ReactNode } from "react";

export type Term = "First" | "Second" | "Third";

interface SessionCtx {
  activeSession: string;
  activeTerm: Term;
  sessions: string[];
  terms: Term[];
  setActiveSession: (s: string) => void;
  setActiveTerm: (t: Term) => void;
}

const Ctx = createContext<SessionCtx | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [activeSession, setActiveSession] = useState("2025/2026");
  const [activeTerm, setActiveTerm] = useState<Term>("First");

  const value = useMemo<SessionCtx>(
    () => ({
      activeSession,
      activeTerm,
      sessions: ["2023/2024", "2024/2025", "2025/2026", "2026/2027"],
      terms: ["First", "Second", "Third"],
      setActiveSession,
      setActiveTerm,
    }),
    [activeSession, activeTerm]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSession() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useSession must be used within SessionProvider");
  return ctx;
}
