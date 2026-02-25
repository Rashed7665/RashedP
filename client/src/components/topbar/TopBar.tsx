import React from "react";
import { GlitchText } from "@/components/effects/GlitchText";
import { cn } from "@/lib/utils";
import { Shield, Signal, SquareDashedMousePointer } from "lucide-react";

export const TopBar = React.memo(function TopBar(props: { subtitle?: string }) {
  const { subtitle } = props;

  return (
    <div
      className={cn("relative z-[940] h-8 w-full border-b px-3")}
      style={{
        background: "rgba(10,10,15,0.72)",
        borderBottomColor: "#1E1E3A",
        backdropFilter: "blur(18px) saturate(160%)",
      }}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="font-os text-[12px] tracking-[0.18em] text-[hsl(var(--text-secondary))]">
            <GlitchText text="RASHEDOS" className="text-[hsl(var(--text-primary))]" />{" "}
            <span className="text-[hsl(var(--neon-cyan))]">/</span> DESKTOP
          </div>
          {subtitle ? (
            <div className="hidden font-os text-[11px] tracking-[0.16em] text-[hsl(var(--text-secondary))] sm:block">
              {subtitle}
            </div>
          ) : null}
        </div>

        <div className="flex items-center gap-3 text-[hsl(var(--text-secondary))]">
          <div className="hidden items-center gap-2 sm:flex">
            <Signal className="h-4 w-4 opacity-70" />
            <Shield className="h-4 w-4 opacity-70" />
            <SquareDashedMousePointer className="h-4 w-4 opacity-70" />
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[hsl(var(--neon-green))] shadow-[0_0_14px_rgba(0,255,65,0.25)] animate-pulse-dot" />
            <span className="font-os text-[11px] tracking-[0.18em] text-[hsl(var(--neon-green))]">ONLINE</span>
          </div>
        </div>
      </div>
    </div>
  );
});
