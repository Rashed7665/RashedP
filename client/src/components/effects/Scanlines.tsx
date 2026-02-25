import React from "react";

/** CRT scanlines overlay (pointer-events none). */
export const Scanlines = React.memo(function Scanlines() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[999]">
      {/* scanline texture */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          background:
            "repeating-linear-gradient(to bottom, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, rgba(0,0,0,0) 3px, rgba(0,0,0,0) 6px)",
          mixBlendMode: "overlay",
        }}
      />
      {/* moving bright scan */}
      <div
        className="absolute -inset-x-8 -top-24 h-40 opacity-[0.12]"
        style={{
          background: "linear-gradient(to bottom, transparent, rgba(0,255,255,0.18), transparent)",
          animation: "marquee-scan 5.5s linear infinite",
        }}
      />
      {/* vignette */}
      <div
        className="absolute inset-0 opacity-[0.8]"
        style={{
          background:
            "radial-gradient(70% 70% at 50% 35%, rgba(0,0,0,0) 0%, rgba(0,0,0,0.42) 55%, rgba(0,0,0,0.78) 100%)",
        }}
      />
    </div>
  );
});
