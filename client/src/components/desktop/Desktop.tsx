import React from "react";
import { DesktopWallpaper } from "@/components/desktop/DesktopWallpaper";
import { AppIcon } from "@/components/desktop/AppIcon";
import type { DesktopAppDefinition, WindowState, WindowId } from "@/types";
import { Window } from "@/components/window/Window";
import { AboutWindow } from "@/components/windows/AboutWindow";
import { ProjectsWindow } from "@/components/windows/ProjectsWindow";
import { SkillsWindow } from "@/components/windows/SkillsWindow";
import { TerminalWindow } from "@/components/windows/TerminalWindow";
import { ContactWindow } from "@/components/windows/ContactWindow";
import { InboxWindow } from "@/components/windows/InboxWindow";
import { ConfettiBurst } from "@/components/effects/ConfettiBurst";

export const Desktop = React.memo(function Desktop(props: {
  apps: DesktopAppDefinition[];
  windows: Record<WindowId, WindowState>;
  onOpenWindow: (id: WindowId) => void;
  onCloseWindow: (id: WindowId) => void;
  onMinimizeWindow: (id: WindowId) => void;
  onMaximizeWindow: (id: WindowId) => void;
  onFocusWindow: (id: WindowId) => void;
  onMoveWindow: (id: WindowId, pos: { x: number; y: number }) => void;
  onResizeWindow: (id: WindowId, size: { width: number; height: number }) => void;
  confettiKey: number;
  requestConfetti: () => void;
}) {
  const {
    apps,
    windows,
    onOpenWindow,
    onCloseWindow,
    onMinimizeWindow,
    onMaximizeWindow,
    onFocusWindow,
    onMoveWindow,
    onResizeWindow,
    confettiKey,
    requestConfetti,
  } = props;

  const windowList = Object.values(windows).filter((w) => w.isOpen);

  return (
    <div className="relative h-full w-full">
      <DesktopWallpaper />

      {/* desktop icons */}
      <div className="relative z-10 p-4 md:p-6 pointer-events-auto">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {apps.map((app) => (
            <AppIcon key={app.id} app={app} onOpen={onOpenWindow} />
          ))}
        </div>
        <div className="mt-3 font-mono text-[11px] text-[hsl(var(--text-secondary))]">
          Tip: Double click an icon to open. Use the Terminal for commands.
        </div>
      </div>

      {/* windows */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {windowList.map((w) => (
          <Window
            key={w.id}
            id={w.id}
            title={w.title}
            icon={w.icon}
            iconColor={w.iconColor}
            isOpen={w.isOpen}
            isMinimized={w.isMinimized}
            isFocused={w.isFocused}
            isMaximized={w.isMaximized}
            position={w.position}
            size={w.size}
            zIndex={w.zIndex}
            onClose={() => onCloseWindow(w.id)}
            onMinimize={() => onMinimizeWindow(w.id)}
            onMaximize={() => onMaximizeWindow(w.id)}
            onFocus={() => onFocusWindow(w.id)}
            onMove={(pos) => onMoveWindow(w.id, pos)}
            onResize={(s) => onResizeWindow(w.id, s)}
          >
            <div className="relative h-full">
              <ConfettiBurst burstKey={confettiKey} />
              {w.id === "about" ? <AboutWindow /> : null}
              {w.id === "projects" ? <ProjectsWindow /> : null}
              {w.id === "skills" ? <SkillsWindow /> : null}
              {w.id === "terminal" ? (
                <TerminalWindow 
                  onOpenWindow={onOpenWindow} 
                  onConfetti={requestConfetti}
                />
              ) : null}
              {w.id === "contact" ? <ContactWindow /> : null}
              {w.id === "inbox" ? <InboxWindow /> : null}
              {w.id === "github" ? (
                <div className="p-6 font-mono text-sm text-[hsl(var(--text-secondary))]">
                  External link launched in new tab.
                </div>
              ) : null}
            </div>
          </Window>
        ))}
      </div>
    </div>
  );
});
