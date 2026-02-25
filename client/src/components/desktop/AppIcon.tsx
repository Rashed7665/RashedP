import React, { useCallback, useEffect, useRef, useState } from "react";
import type { DesktopAppDefinition } from "@/types";
import { cn } from "@/lib/utils";

/** Desktop icon with double-click to open. */
export const AppIcon = React.memo(function AppIcon(props: {
  app: DesktopAppDefinition;
  onOpen: (id: DesktopAppDefinition["id"]) => void;
}) {
  const { app, onOpen } = props;
  const lastClickRef = useRef<number>(0);
  const [selected, setSelected] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  /** Handle double-click with visual feedback. */
  const onClick = useCallback(() => {
    const now = performance.now();
    const delta = now - lastClickRef.current;
    lastClickRef.current = now;

    // Double click detected (within 400ms)
    if (delta < 400) {
      setSelected(false);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      onOpen(app.id);
    } else {
      // Single click - show selection
      setSelected(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setSelected(false), 2000);
    }
  }, [app.id, onOpen]);

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group relative flex w-full max-w-[10rem] flex-col items-center gap-2 rounded-xl p-3 text-left",
        "transition-all duration-200 ease-out focus-visible:outline-none cursor-pointer",
        selected && "ring-2 ring-[hsl(var(--neon-cyan))] ring-offset-2 ring-offset-transparent",
      )}
      style={{
        background: selected ? "rgba(0,255,255,0.08)" : "rgba(255,255,255,0.02)",
        border: selected ? "1px solid rgba(0,255,255,0.3)" : "1px solid rgba(255,255,255,0.06)",
        boxShadow: selected ? "0 0 20px rgba(0,255,255,0.15)" : "none",
        zIndex: 5,
      }}
    >
      <div
        className={cn(
          "grid h-12 w-12 place-items-center rounded-xl border transition-all duration-200 ease-out",
          selected && "scale-110",
        )}
        style={{
          background: selected ? "rgba(0,255,255,0.15)" : "rgba(0,0,0,0.25)",
          borderColor: selected ? "rgba(0,255,255,0.4)" : "rgba(0,255,255,0.18)",
          boxShadow: selected ? "0 0 16px rgba(0,255,255,0.25)" : "0 0 0 rgba(0,0,0,0)",
        }}
      >
        <app.icon 
          className={cn("h-6 w-6 transition-colors", selected && "drop-shadow-[0_0_8px_rgba(0,255,255,0.5)]")} 
          style={{ color: app.iconColor }} 
        />
      </div>

      <div className="w-full">
        <div className={cn(
          "truncate text-center font-os text-[11px] tracking-[0.16em] transition-colors",
          selected ? "text-[hsl(var(--neon-cyan))]" : "text-[hsl(var(--text-primary))]"
        )}>
          {app.title}
        </div>
        <div className="mt-0.5 truncate text-center font-mono text-[10px] text-[hsl(var(--text-secondary))]">
          {app.hint}
        </div>
      </div>
    </button>
  );
});
