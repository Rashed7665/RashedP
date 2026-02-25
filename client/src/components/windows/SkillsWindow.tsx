import React, { useEffect, useMemo, useState } from "react";
import { skills } from "@/data/skills";
import type { Skill, SkillCategory } from "@/types";
import { cn } from "@/lib/utils";

const tabs: { id: "all" | "frontend" | "tools" | "craft" | "learning"; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "frontend", label: "FRONTEND" },
  { id: "tools", label: "TOOLS" },
  { id: "craft", label: "CRAFT" },
  { id: "learning", label: "LEARNING" },
];

function bar(level: number) {
  const filled = Math.round((level / 100) * 10);
  const full = "██████████".slice(0, filled);
  const empty = "░░░░░░░░░░".slice(0, 10 - filled);
  return `[${full}${empty}]`;
}

function levelColor(level: number) {
  if (level >= 90) return "hsl(var(--neon-cyan))";
  if (level >= 70) return "hsl(var(--neon-green))";
  if (level >= 50) return "hsl(var(--neon-yellow))";
  return "hsl(var(--neon-pink))";
}

function matches(tab: (typeof tabs)[number]["id"], s: Skill) {
  if (tab === "all") return true;
  if (tab === "learning") return s.status === "LEARNING";
  if (tab === "frontend") return s.category === ("frontend" satisfies SkillCategory) || s.category === "styling";
  if (tab === "tools") return s.category === "tools";
  if (tab === "craft") return s.category === "craft";
  return true;
}

/** Skills.exe — htop-like monitor. */
export const SkillsWindow = React.memo(function SkillsWindow() {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("all");
  const [ram, setRam] = useState(80);
  const [cpu, setCpu] = useState(62);

  useEffect(() => {
    const t = setInterval(() => {
      setRam((v) => Math.max(62, Math.min(92, v + (Math.random() > 0.5 ? 1 : -1) * (Math.random() > 0.6 ? 2 : 1))));
      setCpu((v) => Math.max(35, Math.min(88, v + (Math.random() > 0.5 ? 1 : -1) * (Math.random() > 0.6 ? 3 : 1))));
    }, 850);
    return () => clearInterval(t);
  }, []);

  const filtered = useMemo(() => skills.filter((s) => matches(tab, s)), [tab]);

  return (
    <div className="h-full p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="font-os text-[12px] tracking-[0.18em] text-[hsl(var(--neon-cyan))]">
            SKILL MONITOR v2.5 — Active processes: {filtered.length}
          </div>
          <span className="h-2 w-2 rounded-full bg-[hsl(var(--neon-green))] shadow-[0_0_12px_rgba(0,255,65,0.25)] animate-pulse-dot" />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((t) => {
            const active = t.id === tab;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={cn("rounded-md border px-3 py-1.5 font-os text-[10px] tracking-[0.18em] transition-all duration-200")}
                style={{
                  color: active ? "hsl(var(--bg-void))" : "hsl(var(--text-primary))",
                  background: active ? "hsl(var(--neon-cyan))" : "rgba(255,255,255,0.03)",
                  borderColor: active ? "rgba(0,255,255,0.6)" : "rgba(255,255,255,0.10)",
                  boxShadow: active ? "0 0 22px rgba(0,255,255,0.14)" : "none",
                }}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border" style={{ borderColor: "#1E1E3A" }}>
        <div className="sticky top-0 z-10 bg-black/40 backdrop-blur-md">
          <div className="grid grid-cols-[1.4fr_1.1fr_.6fr_.7fr] gap-2 px-4 py-3 font-mono text-[11px] text-[hsl(var(--text-secondary))]">
            <div>PROCESS</div>
            <div>PROFICIENCY</div>
            <div>LEVEL</div>
            <div>STATUS</div>
          </div>
          <div className="px-4 font-mono text-[11px] text-[hsl(var(--text-secondary))] opacity-70">
            ─────────────────────────────────────────────────────────────
          </div>
        </div>

        <div className="max-h-[290px] overflow-auto bg-black/25 py-2">
          {filtered.map((s) => (
            <div
              key={s.name}
              className={cn(
                "grid grid-cols-[1.4fr_1.1fr_.6fr_.7fr] gap-2 px-4 py-2 transition-all duration-200",
              )}
              style={{ background: "transparent" }}
            >
              <div className="font-os text-[12px] text-[hsl(var(--text-primary))]">{s.name}</div>
              <div className="font-mono text-[12px]">
                <span
                  style={{
                    color: "hsl(var(--neon-green))",
                    textShadow: "0 0 18px rgba(0,255,65,0.12)",
                  }}
                >
                  {bar(s.level)}
                </span>
              </div>
              <div className="font-mono text-[12px]" style={{ color: levelColor(s.level) }}>
                {s.level}%
              </div>
              <div className="font-os text-[11px] tracking-[0.18em]">
                {s.status === "ACTIVE" ? (
                  <span className="text-[hsl(var(--neon-green))]">
                    ACTIVE <span className="inline-block h-1.5 w-1.5 rounded-full bg-[hsl(var(--neon-green))] align-middle animate-pulse-dot" />
                  </span>
                ) : (
                  <span className="text-[hsl(var(--neon-yellow))]">
                    LEARNING <span className="inline-block opacity-70 animate-blink">_</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-xl border bg-black/25 px-4 py-3 font-mono text-[12px] text-[hsl(var(--text-primary))]" style={{ borderColor: "#1E1E3A" }}>
        <div className="flex flex-wrap items-center gap-4">
          <div>
            RAM:{" "}
            <span className="text-[hsl(var(--neon-cyan))]">
              {bar(ram)}
            </span>{" "}
            <span className="text-[hsl(var(--text-secondary))]">{ram}%</span>
          </div>
          <div>
            CPU:{" "}
            <span className="text-[hsl(var(--neon-green))]">
              {bar(cpu)}
            </span>{" "}
            <span className="text-[hsl(var(--text-secondary))]">{cpu}%</span>
          </div>
          <div className="text-[hsl(var(--text-secondary))]">UPTIME: Since 2023</div>
        </div>
      </div>
    </div>
  );
});
