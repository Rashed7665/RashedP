import React, { useEffect, useRef } from "react";
import type { DesktopAppDefinition } from "@/types";
import { useTerminal } from "@/hooks/useTerminal";
import { cn } from "@/lib/utils";

export const TerminalWindow = React.memo(function TerminalWindow(props: {
  onOpenWindow: (id: DesktopAppDefinition["id"]) => void;
  onConfetti: () => void;
}) {
  const { onOpenWindow, onConfetti } = props;

  const term = useTerminal({
    openWindow: (id) => onOpenWindow(id),
    onConfetti,
  });

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [term.lines.length]);

  return (
    <div className="h-full relative" style={{ background: "#000000" }}>
      {/* output */}
      <div ref={scrollRef} className="h-full overflow-auto px-4 py-4">
        {term.matrixMode ? (
          <MatrixOverlay />
        ) : null}

        <div className="space-y-1 font-mono text-[13px] leading-relaxed">
          {term.lines.map((l) => (
            <div
              key={l.id}
              className={cn(
                l.type === "input" ? "text-[hsl(var(--text-primary))]" : "",
                l.type === "system" ? "text-[hsl(var(--text-secondary))]" : "",
                l.type === "output" ? "text-[hsl(var(--text-primary))]" : "",
                l.type === "error" ? "text-[hsl(var(--neon-pink))]" : "",
              )}
              style={{
                textShadow: l.type === "output" ? "0 0 18px rgba(0,255,65,0.06)" : "none",
              }}
            >
              {l.text}
            </div>
          ))}
        </div>

        {/* prompt */}
        <div className="mt-4 flex items-center gap-2 font-mono text-[13px]">
          <span className="opacity-90" style={{ color: "hsl(var(--neon-green))" }}>
            rashed@rashedos:~$
          </span>
          {term.sudoStep === "password" ? (
            <input
              value={term.sudoPasswordMasked}
              onChange={(e) => term.setInput(e.target.value)}
              onKeyDown={term.onKeyDown}
              className="min-w-0 flex-1 bg-transparent text-[hsl(var(--text-primary))] outline-none"
              placeholder=""
              autoFocus
            />
          ) : (
            <input
              value={term.input}
              onChange={(e) => term.setInput(e.target.value)}
              onKeyDown={term.onKeyDown}
              className="min-w-0 flex-1 bg-transparent text-[hsl(var(--text-primary))] outline-none"
              placeholder="type a command..."
              autoFocus
            />
          )}
          <span className="inline-block h-4 w-2 bg-[hsl(var(--neon-green))] opacity-70 animate-blink" />
        </div>
      </div>
    </div>
  );
});

function MatrixOverlay() {
  // Tiny visual overlay (3 seconds triggered in hook)
  return (
    <div className="pointer-events-none absolute inset-0 z-10 opacity-70">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,255,65,0.08), transparent 35%, rgba(0,255,65,0.05))",
        }}
      />
      <div className="absolute inset-0 font-mono text-[12px] text-[hsl(var(--neon-green))]">
        {Array.from({ length: 30 }).map((_, row) => (
          <div key={row} className="whitespace-nowrap opacity-60">
            {Array.from({ length: 90 })
              .map(() => String.fromCharCode(0x30a0 + Math.floor(Math.random() * 96)))
              .join("")}
          </div>
        ))}
      </div>
    </div>
  );
}
