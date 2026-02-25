import React, { useEffect, useMemo, useState } from "react";
import { GlitchText } from "@/components/effects/GlitchText";

const bootLines = [
  "[RASHEDOS] Initializing kernel: VibeCoder 9.1.0",
  "[SYS] Loading modules: neon-ui, window-manager, terminal",
  "[GPU] Enabling CRT scanlines: OK",
  "[NET] Establishing secure uplink: ONLINE",
  "[FS] Mounting /projects and /skills: OK",
  "[SEC] Access level: GUEST",
  "[OK] Boot complete. Launching desktop...",
];

/** 4-second boot sequence screen. */
export const BootSequence = React.memo(function BootSequence(props: { onDone: () => void }) {
  const { onDone } = props;
  const [idx, setIdx] = useState(0);

  const durationMs = 4000;
  const stepMs = Math.floor(durationMs / (bootLines.length + 2));

  const visible = useMemo(() => bootLines.slice(0, idx), [idx]);

  useEffect(() => {
    const t = setInterval(() => setIdx((v) => Math.min(bootLines.length, v + 1)), stepMs);
    const done = setTimeout(() => onDone(), durationMs);
    return () => {
      clearInterval(t);
      clearTimeout(done);
    };
  }, [onDone, stepMs]);

  return (
    <div className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-[hsl(var(--bg-void))]">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 600px at 20% 10%, rgba(0,255,255,0.14), transparent 60%), radial-gradient(900px 600px at 85% 60%, rgba(157,0,255,0.14), transparent 62%)",
        }}
      />
      <div className="relative z-10 w-[min(920px,92vw)] rounded-2xl border p-6 sm:p-8">
        <div
          className="absolute inset-0 rounded-2xl"
          style={{
            background: "rgba(13,13,26,0.75)",
            backdropFilter: "blur(16px) saturate(170%)",
          }}
        />
        <div className="relative">
          <div className="flex items-center justify-between gap-3">
            <div className="font-os text-xs tracking-[0.22em] text-[hsl(var(--text-secondary))]">
              <GlitchText text="RASHEDOS" className="text-[hsl(var(--text-primary))]" />{" "}
              <span className="text-[hsl(var(--neon-cyan))]">v1.0</span>
            </div>
            <div className="font-mono text-[11px] text-[hsl(var(--text-secondary))]">BOOT SEQUENCE</div>
          </div>

          <div className="mt-5 rounded-xl border bg-black/40 p-4 sm:p-5">
            <div className="font-mono text-xs leading-relaxed text-[hsl(var(--text-terminal))]">
              {visible.map((l) => (
                <div key={l} className="whitespace-pre-wrap">
                  {l}
                </div>
              ))}
              <div className="mt-1 flex items-center gap-2">
                <span className="opacity-80">rashed@rashedos:~$</span>
                <span className="inline-block h-4 w-2 bg-[hsl(var(--neon-green))] opacity-70 animate-blink" />
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3">
            <div className="font-mono text-[11px] text-[hsl(var(--text-secondary))]">
              Initializing interface modules…
            </div>
            <div className="h-2 w-40 overflow-hidden rounded-full bg-white/5">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.round((idx / bootLines.length) * 100)}%`,
                  background: "linear-gradient(90deg, rgba(0,255,255,0.9), rgba(0,255,65,0.85))",
                  boxShadow: "0 0 18px rgba(0,255,255,0.16)",
                  transition: "width 220ms ease-out",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
