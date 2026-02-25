import React, { useEffect, useMemo, useState } from "react";
import { Github, Linkedin } from "lucide-react";

const GITHUB_URL = "https://github.com/rashedmahmud"; // TODO: Replace with real info
const LINKEDIN_URL = "https://linkedin.com/in/rashedmahmud"; // TODO: Replace with real info

const aboutText = [
  "> IDENTITY",
  "──────────────────────────────────",
  "NAME     : Md Rashed Mahmud",
  "ALIAS    : Rashed",
  "ROLE     : Vibe Coder",
  "LOCATION : Bangladesh",
  "STATUS   : [ ONLINE ] Building things",
  "",
  "> ABOUT",
  "──────────────────────────────────",
  "I don't just write code—I orchestrate AI",
  "to write it for me. Vibe coding is my craft.",
  "From a raw idea to a live deployment, I use",
  "AI agents to build fully functional products.",
  "",
  "> TOOLS",
  "──────────────────────────────────",
  "PRIMARY  : Replit AI",
  "AI MODEL : Claude Sonnet 4.5",
  "IDE      : Replit",
  "",
  "> STACK",
  "──────────────────────────────────",
  "FRONTEND : React · TypeScript · Tailwind CSS",
  "ICONS    : Lucide React",
  "RUNTIME  : Node.js",
  "HOSTING  : GitHub Pages / Custom Domain",
  "",
  "> PHILOSOPHY",
  "──────────────────────────────────",
  "\"The best code is the code you didn't",
  " have to write yourself.\"",
  "                         — Rashed, 2025",
  "",
  "> _",
].join("\n");

/** About.exe window content with typewriter bio. */
export const AboutWindow = React.memo(function AboutWindow() {
  const [typed, setTyped] = useState("");

  const prompt = useMemo(() => "rashed@rashedos:~$ cat about.txt\n\n", []);

  useEffect(() => {
    let i = 0;
    const full = prompt + aboutText;
    const t = setInterval(() => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i >= full.length) clearInterval(t);
    }, 18); // ~30ms per char feel, slightly faster for UX
    return () => clearInterval(t);
  }, [prompt]);

  return (
    <div className="h-full">
      <div className="grid h-full grid-cols-1 md:grid-cols-[40%_1px_1fr]">
        {/* Left panel */}
        <div className="p-5 md:p-6">
          <div className="font-os text-[11px] tracking-[0.2em] text-[hsl(var(--neon-cyan))] opacity-80">
            USER_PROFILE.SYS
          </div>

          <div className="mt-4 grid place-items-center">
            <div
              className="grid h-[140px] w-[140px] place-items-center border"
              style={{
                borderColor: "hsl(var(--neon-cyan))",
                boxShadow: "var(--glow-cyan)",
                background: "linear-gradient(135deg, rgba(0,255,255,0.08), rgba(157,0,255,0.06))",
              }}
            >
              <div className="text-center">
                <div className="font-display text-4xl tracking-tight text-[hsl(var(--neon-cyan))]">RM</div>
                <div className="mt-1 font-os text-[11px] tracking-[0.16em] text-[hsl(var(--text-secondary))]">
                  AVATAR.SLOT
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 text-center">
            <div
              className="font-display text-lg"
              style={{
                color: "hsl(var(--neon-cyan))",
                textShadow: "0 0 18px rgba(0,255,255,0.22)",
              }}
            >
              Md Rashed Mahmud
            </div>
            <div className="mt-1 font-mono text-sm text-[hsl(var(--neon-green))]">// Vibe Coder</div>

            <div className="mt-4 flex items-center justify-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[hsl(var(--neon-green))] shadow-[0_0_14px_rgba(0,255,65,0.25)] animate-pulse-dot" />
              <span className="font-os text-[11px] tracking-[0.22em] text-[hsl(var(--neon-green))]">ONLINE</span>
            </div>

            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => window.open(GITHUB_URL, "_blank", "noopener,noreferrer")}
                className="grid h-10 w-10 place-items-center rounded-lg border transition-transform duration-200 ease-out active:scale-[0.98]"
                style={{
                  borderColor: "rgba(255,255,255,0.10)",
                  background: "rgba(255,255,255,0.03)",
                }}
                aria-label="Open GitHub"
              >
                <Github className="h-5 w-5 text-[hsl(var(--text-primary))] transition-transform duration-200 ease-out hover:scale-[1.15]" />
              </button>
              <button
                type="button"
                onClick={() => window.open(LINKEDIN_URL, "_blank", "noopener,noreferrer")}
                className="grid h-10 w-10 place-items-center rounded-lg border transition-transform duration-200 ease-out active:scale-[0.98]"
                style={{
                  borderColor: "rgba(255,255,255,0.10)",
                  background: "rgba(255,255,255,0.03)",
                }}
                aria-label="Open LinkedIn"
              >
                <Linkedin className="h-5 w-5 text-[#0A66C2] transition-transform duration-200 ease-out hover:scale-[1.15]" />
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden md:block" style={{ background: "rgba(0,255,255,0.35)" }} />

        {/* Right panel */}
        <div className="border-t md:border-t-0 md:border-l-0" style={{ borderColor: "rgba(30,30,58,1)" }}>
          <div className="h-full bg-black/30 p-5 md:p-6">
            <div className="font-mono text-xs text-[hsl(var(--neon-green))] opacity-90">
              <span className="opacity-80">rashed@rashedos:~$</span>{" "}
              <span className="text-[hsl(var(--text-primary))]">cat about.txt</span>
            </div>
            <pre className="mt-3 whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-[hsl(var(--text-primary))]">
              {typed}
              <span className="inline-block w-2 align-middle bg-[hsl(var(--neon-green))] opacity-70 animate-blink">
                &nbsp;
              </span>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
});
