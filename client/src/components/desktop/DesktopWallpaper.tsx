import React from "react";
import { ParticleGrid } from "@/components/effects/ParticleGrid";

/** OS wallpaper background (no stock images; pure effects). */
export const DesktopWallpaper = React.memo(function DesktopWallpaper() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <ParticleGrid />
      {/* subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(70% 65% at 45% 35%, black 0%, transparent 72%)",
        }}
      />
      {/* bottom haze */}
      <div
        className="absolute -bottom-24 left-0 right-0 h-72 opacity-[0.9]"
        style={{
          background:
            "radial-gradient(50% 70% at 50% 60%, rgba(0,255,255,0.14), transparent 60%), radial-gradient(45% 70% at 20% 70%, rgba(157,0,255,0.14), transparent 65%)",
          filter: "blur(2px)",
        }}
      />
    </div>
  );
});
