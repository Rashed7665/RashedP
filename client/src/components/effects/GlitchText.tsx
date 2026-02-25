import React from "react";
import { cn } from "@/lib/utils";

/** Glitchy text for headers; subtle and premium. */
export const GlitchText = React.memo(function GlitchText(props: { text: string; className?: string }) {
  const { text, className } = props;
  return (
    <span className={cn("relative inline-block", className)}>
      <span className="relative z-10">{text}</span>
      <span
        className="pointer-events-none absolute inset-0 -translate-x-[1px] text-[hsl(var(--neon-cyan))] opacity-40"
        style={{ clipPath: "inset(0 0 55% 0)" }}
        aria-hidden="true"
      >
        {text}
      </span>
      <span
        className="pointer-events-none absolute inset-0 translate-x-[1px] text-[hsl(var(--neon-pink))] opacity-35"
        style={{ clipPath: "inset(58% 0 0 0)" }}
        aria-hidden="true"
      >
        {text}
      </span>
    </span>
  );
});
