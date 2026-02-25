import React, { useEffect, useMemo, useState } from "react";
import type { WindowState } from "@/types";
import { Battery, Volume2, Wifi } from "lucide-react";
import { cn } from "@/lib/utils";

export const Taskbar = React.memo(function Taskbar(props: {
  openWindows: WindowState[];
  onTaskClick: (id: WindowState["id"]) => void;
  onTaskRestore: (id: WindowState["id"]) => void;
  onTaskMinimize: (id: WindowState["id"]) => void;
  onTaskFocus: (id: WindowState["id"]) => void;
}) {
  const { openWindows, onTaskClick, onTaskRestore, onTaskMinimize, onTaskFocus } = props;
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000 * 10);
    return () => clearInterval(t);
  }, []);

  const sorted = useMemo(
    () => [...openWindows].sort((a, b) => b.zIndex - a.zIndex),
    [openWindows],
  );

  return (
    <div
      className="relative z-[950] h-12 w-full border-t px-3"
      style={{
        background: "rgba(8,8,14,0.96)",
        borderTopColor: "#1E1E3A",
        backdropFilter: "blur(20px)",
      }}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3">
        {/* left */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div
              className="grid h-7 w-7 place-items-center rounded-md border"
              style={{
                borderColor: "rgba(0,255,255,0.22)",
                background: "rgba(0,255,255,0.06)",
                boxShadow: "0 0 20px rgba(0,255,255,0.10)",
              }}
              aria-hidden="true"
            >
              <div className="font-os text-[16px]" style={{ color: "hsl(var(--neon-cyan))" }}>
                ◈
              </div>
            </div>
            <div className="font-os text-xs tracking-wide text-[hsl(var(--text-secondary))]">
              RashedOS <span className="text-[hsl(var(--neon-cyan))]">v1.0</span>
            </div>
          </div>
        </div>

        {/* center tasks */}
        <div className="flex flex-1 items-center justify-center gap-2 overflow-x-auto px-2">
          {sorted.map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => {
                onTaskClick(w.id);
                if (w.isMinimized) onTaskRestore(w.id);
                else if (w.isFocused) onTaskMinimize(w.id);
                else onTaskFocus(w.id);
              }}
              className={cn(
                "flex min-w-[8.5rem] max-w-[10.5rem] items-center gap-2 rounded-md px-3 py-2 text-left",
                "border transition-all duration-200 ease-out",
              )}
              style={{
                background: w.isFocused ? "rgba(0,255,255,0.08)" : "rgba(255,255,255,0.03)",
                borderColor: w.isFocused ? "rgba(0,255,255,0.35)" : "rgba(255,255,255,0.08)",
                boxShadow: w.isFocused ? "0 0 18px rgba(0,255,255,0.10)" : "none",
              }}
            >
              <w.icon className="h-4 w-4 shrink-0" style={{ color: w.iconColor }} />
              <div className="min-w-0 flex-1">
                <div className="truncate font-os text-[10px] tracking-[0.12em] text-[hsl(var(--text-primary))]">
                  {w.title}
                </div>
                <div className="mt-0.5 h-[2px] w-full rounded-full bg-transparent">
                  <div
                    className="h-[2px] w-[55%] rounded-full"
                    style={{
                      background: w.isFocused ? "hsl(var(--neon-cyan))" : "transparent",
                      boxShadow: w.isFocused ? "0 0 12px rgba(0,255,255,0.20)" : "none",
                    }}
                  />
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* right tray */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-[hsl(var(--neon-cyan))] opacity-70">
            <Wifi className="h-4 w-4" />
            <Volume2 className="h-4 w-4" />
            <Battery className="h-4 w-4" />
          </div>
          <div className="h-6 w-px bg-[#1E1E3A]" aria-hidden="true" />
          <div className="font-os text-sm tracking-wide text-[hsl(var(--neon-cyan))]">
            {now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </div>
        </div>
      </div>
    </div>
  );
});
