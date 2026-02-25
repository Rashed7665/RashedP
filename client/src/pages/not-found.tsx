import React from "react";
import { Link } from "wouter";
import { AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-[hsl(var(--bg-void))] p-6">
      <div className="w-full max-w-lg rounded-2xl border bg-black/40 p-6 text-center" style={{ borderColor: "#1E1E3A" }}>
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl border" style={{ borderColor: "rgba(255,0,110,0.35)", background: "rgba(255,0,110,0.06)" }}>
          <AlertTriangle className="h-6 w-6 text-[hsl(var(--neon-pink))]" />
        </div>
        <div className="mt-4 font-display text-xl text-[hsl(var(--text-primary))]">404 — Signal Lost</div>
        <div className="mt-2 font-mono text-sm text-[hsl(var(--text-secondary))]">
          The requested route does not exist in this sector.
        </div>
        <div className="mt-5">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl border px-4 py-2 font-os text-[11px] tracking-[0.18em] text-[hsl(var(--neon-cyan))]"
            style={{ borderColor: "rgba(0,255,255,0.35)", background: "rgba(0,255,255,0.06)" }}
          >
            RETURN TO DESKTOP
          </Link>
        </div>
      </div>
    </div>
  );
}
