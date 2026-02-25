import React, { useEffect, useMemo, useState } from "react";
import { BootSequence } from "@/components/boot/BootSequence";
import { Desktop } from "@/components/desktop/Desktop";
import { TopBar } from "@/components/topbar/TopBar";
import { Taskbar } from "@/components/taskbar/Taskbar";
import { Scanlines } from "@/components/effects/Scanlines";
import { CustomCursor } from "@/components/effects/CustomCursor";
import { useWindowManager } from "@/hooks/useWindowManager";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";

/** Main OS page. Desktop experience ≥ 900px; mobile fallback < 900px. */
export default function OSPage() {
  const wm = useWindowManager();
  const [booted, setBooted] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);

  const requestConfetti = () => setConfettiKey((k) => k + 1);

  const isMobile = useMemo(() => window.innerWidth < 900, []);

  // Get focused window ID for keyboard shortcuts
  const focusedWindowId = useMemo(() => {
    const focused = Object.values(wm.windows).find((w) => w.isFocused);
    return focused?.id ?? null;
  }, [wm.windows]);

  // Enable keyboard shortcuts
  useKeyboardShortcuts({
    openWindow: wm.openWindow,
    closeWindow: wm.closeWindow,
    minimizeWindow: wm.minimizeWindow,
    toggleMaximizeWindow: wm.toggleMaximizeWindow,
    focusedWindowId,
  });

  useEffect(() => {
    const onResize = () => {
      // Force rerender by toggling boot state no; keep simple:
      // This is only to switch between desktop and mobile layouts.
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      window.innerWidth;
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  if (!booted) {
    return <BootSequence onDone={() => setBooted(true)} />;
  }

  const mobile = window.innerWidth < 900;

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[hsl(var(--bg-void))]">
      <CustomCursor />
      <Scanlines />

      <div className="flex h-full w-full flex-col">
        <TopBar subtitle={mobile ? "MOBILE FALLBACK MODE" : "NEON WINDOW MANAGER"} />

        <div className="relative flex-1 overflow-hidden">
          {mobile ? (
            <MobileFallback onOpen={wm.openWindow} />
          ) : (
            <Desktop
              apps={wm.desktopApps}
              windows={wm.windows}
              onOpenWindow={wm.openWindow}
              onCloseWindow={wm.closeWindow}
              onMinimizeWindow={wm.minimizeWindow}
              onMaximizeWindow={wm.toggleMaximizeWindow}
              onFocusWindow={wm.focusWindow}
              onMoveWindow={wm.setWindowPosition}
              onResizeWindow={wm.setWindowSize}
              confettiKey={confettiKey}
              requestConfetti={requestConfetti}
            />
          )}
        </div>

        {mobile ? (
          <MobileBottomNav onOpen={wm.openWindow} />
        ) : (
          <Taskbar
            openWindows={wm.openWindows}
            onTaskClick={() => {}}
            onTaskRestore={wm.restoreWindow}
            onTaskMinimize={wm.minimizeWindow}
            onTaskFocus={wm.focusWindow}
          />
        )}
      </div>
    </div>
  );
}

function MobileFallback(props: { onOpen: (id: any) => void }) {
  const { onOpen } = props;

  return (
    <div className="h-full overflow-auto p-4">
      <div className="mx-auto max-w-2xl space-y-4">
        <MobileCard title="ABOUT" subtitle="Identity file" onOpen={() => onOpen("about")}>
          <div className="font-mono text-sm text-[hsl(var(--text-primary))]">
            Md Rashed Mahmud <span className="text-[hsl(var(--neon-cyan))]">/</span> Vibe Coder
          </div>
          <div className="mt-2 font-mono text-[12px] text-[hsl(var(--text-secondary))]">
            Cyberpunk OS portfolio — built for shipping fast, polished experiences.
          </div>
        </MobileCard>

        <MobileCard title="PROJECTS" subtitle="Directory tree" onOpen={() => onOpen("projects")}>
          <div className="font-mono text-[12px] text-[hsl(var(--text-secondary))]">
            Tap to open full Projects.exe window.
          </div>
        </MobileCard>

        <MobileCard title="SKILLS" subtitle="Process monitor" onOpen={() => onOpen("skills")}>
          <div className="font-mono text-[12px] text-[hsl(var(--text-secondary))]">
            Tap to open Skills.exe monitor.
          </div>
        </MobileCard>

        <MobileCard title="TERMINAL" subtitle="Read-only preview" onOpen={() => onOpen("terminal")}>
          <pre className="whitespace-pre-wrap rounded-lg border border-white/10 bg-black/40 p-3 font-mono text-[11px] text-[hsl(var(--neon-green))]">
            {`┌─────────────────────────────────────────────┐
│ OS:       RashedOS v1.0                     │
│ HOST:     rashed.dev                        │
│ KERNEL:   VibeCoder 9.1.0                   │
│ UPTIME:   Since 2023                        │
│ SHELL:    rashed-sh 2.0                     │
└─────────────────────────────────────────────┘`}
          </pre>
        </MobileCard>

        <MobileCard title="CONTACT" subtitle="Secure channel" onOpen={() => onOpen("contact")}>
          <div className="font-mono text-[12px] text-[hsl(var(--text-secondary))]">
            Send a message via Contact.exe — stored in system log.
          </div>
        </MobileCard>
      </div>
    </div>
  );
}

function MobileCard(props: { title: string; subtitle: string; onOpen: () => void; children: React.ReactNode }) {
  return (
    <div
      className="rounded-2xl border p-4"
      style={{
        borderColor: "rgba(0,255,255,0.35)",
        background: "rgba(13,13,26,0.86)",
        boxShadow: "0 0 24px rgba(0,255,255,0.08)",
        backdropFilter: "blur(14px) saturate(170%)",
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-display text-sm tracking-[0.22em] text-[hsl(var(--neon-cyan))]">{props.title}</div>
          <div className="mt-1 font-mono text-[11px] text-[hsl(var(--text-secondary))]">{props.subtitle}</div>
        </div>
        <button
          type="button"
          onClick={props.onOpen}
          className="rounded-xl border px-3 py-2 font-os text-[10px] tracking-[0.18em] text-[hsl(var(--text-primary))]"
          style={{ borderColor: "rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.03)" }}
        >
          OPEN
        </button>
      </div>
      <div className="mt-3">{props.children}</div>
    </div>
  );
}

function MobileBottomNav(props: { onOpen: (id: any) => void }) {
  const { onOpen } = props;
  return (
    <div
      className="h-14 border-t px-3"
      style={{
        borderTopColor: "#1E1E3A",
        background: "rgba(8,8,14,0.96)",
        backdropFilter: "blur(20px)",
      }}
    >
      <div className="mx-auto flex h-full max-w-2xl items-center justify-between">
        <button type="button" onClick={() => onOpen("about")} className="font-os text-[10px] tracking-[0.2em] text-[hsl(var(--neon-cyan))]">
          ABOUT
        </button>
        <button type="button" onClick={() => onOpen("projects")} className="font-os text-[10px] tracking-[0.2em] text-[hsl(var(--neon-yellow))]">
          PROJECTS
        </button>
        <button type="button" onClick={() => onOpen("skills")} className="font-os text-[10px] tracking-[0.2em] text-[hsl(var(--neon-purple))]">
          SKILLS
        </button>
        <button type="button" onClick={() => onOpen("terminal")} className="font-os text-[10px] tracking-[0.2em] text-[hsl(var(--neon-green))]">
          TERMINAL
        </button>
        <button type="button" onClick={() => onOpen("contact")} className="font-os text-[10px] tracking-[0.2em] text-[hsl(var(--neon-blue))]">
          CONTACT
        </button>
      </div>
    </div>
  );
}
