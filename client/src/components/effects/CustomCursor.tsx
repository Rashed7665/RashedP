import React, { useEffect, useRef } from "react";

/** Custom crosshair cursor with a subtle trailing dot. */
export const CustomCursor = React.memo(function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const trailRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const trail = trailRef.current;
    if (!dot || !trail) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let raf: number | null = null;

    const onMove = (e: MouseEvent) => {
      cx = e.clientX;
      cy = e.clientY;
      dot.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const tick = () => {
      tx += (cx - tx) * 0.18;
      ty += (cy - ty) * 0.18;
      trail.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={trailRef}
        className="pointer-events-none fixed left-0 top-0 z-[998] h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          border: "1px solid rgba(0,255,255,0.18)",
          boxShadow: "0 0 18px rgba(0,255,255,0.10)",
          backdropFilter: "blur(2px)",
        }}
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[998] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: "rgba(0,255,255,0.55)",
          boxShadow: "0 0 14px rgba(0,255,255,0.28)",
        }}
      />
    </>
  );
});
