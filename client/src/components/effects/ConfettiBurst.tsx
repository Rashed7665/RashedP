import React, { useEffect, useMemo, useState } from "react";

interface ConfettiBurstProps {
  /** Increment this value to trigger a burst. */
  burstKey: number;
}

/** Lightweight confetti burst (10 particles) from window edges. */
export const ConfettiBurst = React.memo(function ConfettiBurst({ burstKey }: ConfettiBurstProps) {
  const [active, setActive] = useState(false);

  const particles = useMemo(() => {
    const colors = ["var(--neon-cyan)", "var(--neon-green)", "var(--neon-pink)", "var(--neon-yellow)", "var(--neon-purple)"];
    return new Array(10).fill(0).map((_, i) => {
      const angle = (Math.PI * 2 * i) / 10;
      return {
        id: i,
        dx: Math.cos(angle) * (60 + Math.random() * 110),
        dy: Math.sin(angle) * (40 + Math.random() * 120),
        rot: (Math.random() - 0.5) * 520,
        color: colors[i % colors.length],
        delay: Math.random() * 60,
      };
    });
  }, []);

  useEffect(() => {
    if (!burstKey) return;
    setActive(true);
    const t = setTimeout(() => setActive(false), 1200);
    return () => clearTimeout(t);
  }, [burstKey]);

  if (!active) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-[60] overflow-visible">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute left-1/2 top-1/2 h-2 w-2 rounded-[2px]"
          style={{
            background: `hsl(${p.color} / 1)`,
            boxShadow: "0 0 14px rgba(0,255,255,0.12)",
            transform: "translate3d(-50%, -50%, 0)",
            animation: `confetti-pop 1100ms cubic-bezier(.2,1.2,.2,1) ${p.delay}ms both`,
            ["--dx" as never]: `${p.dx}px`,
            ["--dy" as never]: `${p.dy}px`,
            ["--rot" as never]: `${p.rot}deg`,
          } as React.CSSProperties}
        />
      ))}
      <style>
        {`
        @keyframes confetti-pop {
          0% { transform: translate3d(-50%, -50%, 0) scale(.8) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translate3d(calc(-50% + var(--dx)), calc(-50% + var(--dy)), 0) scale(.9) rotate(var(--rot)); opacity: 0; }
        }
      `}
      </style>
    </div>
  );
});
