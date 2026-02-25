import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { DesktopAppDefinition, WindowId, WindowState } from "@/types";
import { Code, Cpu, FolderKanban, Github, Mail, Terminal } from "lucide-react";

const GITHUB_URL = "https://github.com/rashedmahmud"; // TODO: Replace with real info

const CASCADE_OFFSET = 20;
const STORAGE_KEY = "rashedos-window-state";

/** Default app definitions (desktop icons). */
export const desktopApps: DesktopAppDefinition[] = [
  { id: "terminal", title: "TERMINAL.EXE", icon: Terminal, iconColor: "hsl(var(--neon-green))", hint: "Shell access" },
  { id: "about", title: "ABOUT.EXE", icon: Code, iconColor: "hsl(var(--neon-cyan))", hint: "Identity file" },
  { id: "projects", title: "PROJECTS.EXE", icon: FolderKanban, iconColor: "hsl(var(--neon-yellow))", hint: "Directory tree" },
  { id: "skills", title: "SKILLS.EXE", icon: Cpu, iconColor: "hsl(var(--neon-purple))", hint: "Process monitor" },
  { id: "contact", title: "CONTACT.EXE", icon: Mail, iconColor: "hsl(var(--neon-blue))", hint: "Secure channel" },
  { id: "inbox", title: "INBOX.LOG", icon: Mail, iconColor: "hsl(var(--neon-pink))", hint: "Sent messages" },
  { id: "github", title: "GITHUB.URL", icon: Github, iconColor: "hsl(var(--text-primary))", hint: "External link" },
];

/** Create baseline window definitions. */
function baseWindows(): Record<WindowId, Omit<WindowState, "isOpen" | "isMinimized" | "isFocused" | "zIndex">> {
  return {
    about: {
      id: "about",
      title: "ABOUT.EXE",
      icon: Code,
      iconColor: "hsl(var(--neon-cyan))",
      isMaximized: false,
      position: { x: 140, y: 110 },
      size: { width: 680, height: 480 },
    },
    projects: {
      id: "projects",
      title: "PROJECTS.EXE",
      icon: FolderKanban,
      iconColor: "hsl(var(--neon-yellow))",
      isMaximized: false,
      position: { x: 200, y: 140 },
      size: { width: 760, height: 540 },
    },
    skills: {
      id: "skills",
      title: "SKILLS.EXE",
      icon: Cpu,
      iconColor: "hsl(var(--neon-purple))",
      isMaximized: false,
      position: { x: 260, y: 170 },
      size: { width: 640, height: 480 },
    },
    terminal: {
      id: "terminal",
      title: "TERMINAL.EXE",
      icon: Terminal,
      iconColor: "hsl(var(--neon-green))",
      isMaximized: false,
      position: { x: 120, y: 160 },
      size: { width: 720, height: 500 },
    },
    contact: {
      id: "contact",
      title: "CONTACT.EXE",
      icon: Mail,
      iconColor: "hsl(var(--neon-blue))",
      isMaximized: false,
      position: { x: 180, y: 190 },
      size: { width: 580, height: 480 },
    },
    inbox: {
      id: "inbox",
      title: "INBOX.LOG",
      icon: Mail,
      iconColor: "hsl(var(--neon-pink))",
      isMaximized: false,
      position: { x: 320, y: 130 },
      size: { width: 720, height: 520 },
    },
    github: {
      id: "github",
      title: "GITHUB.URL",
      icon: Github,
      iconColor: "hsl(var(--text-primary))",
      isMaximized: false,
      position: { x: 220, y: 120 },
      size: { width: 520, height: 320 },
    },
  };
}

/** Safe localStorage get with fallback */
function getStoredWindowState(): Partial<Record<WindowId, Partial<WindowState>>> | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

/** Safe localStorage set */
function saveWindowState(windows: Record<WindowId, WindowState>) {
  try {
    // Only save position, size, isOpen, isMinimized, isMaximized
    const toSave: Partial<Record<WindowId, Partial<WindowState>>> = {};
    (Object.keys(windows) as WindowId[]).forEach((id) => {
      const w = windows[id];
      toSave[id] = {
        position: w.position,
        size: w.size,
        isOpen: w.isOpen,
        isMinimized: w.isMinimized,
        isMaximized: w.isMaximized,
      };
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch {
    // Silently fail if localStorage is not available
  }
}

/** Window state manager for RashedOS. */
export function useWindowManager() {
  const base = useMemo(() => baseWindows(), []);
  const zTopRef = useRef(50);

  const [windows, setWindows] = useState<Record<WindowId, WindowState>>(() => {
    const initial: Record<WindowId, WindowState> = {} as Record<WindowId, WindowState>;
    const stored = getStoredWindowState();
    
    (Object.keys(base) as WindowId[]).forEach((id, idx) => {
      const b = base[id];
      const s = stored?.[id];
      
      initial[id] = {
        ...b,
        isOpen: s?.isOpen ?? (id === "terminal"),
        isMinimized: s?.isMinimized ?? false,
        isFocused: (s?.isOpen && !s?.isMinimized) ? (id === "terminal") : false,
        isMaximized: s?.isMaximized ?? false,
        zIndex: 10 + idx,
        position: s?.position ?? { x: b.position.x + idx * CASCADE_OFFSET, y: b.position.y + idx * CASCADE_OFFSET },
        size: s?.size ?? b.size,
      };
    });
    return initial;
  });

  /** Focus and bring to front. */
  const focusWindow = useCallback((id: WindowId) => {
    setWindows((prev) => {
      const next: Record<WindowId, WindowState> = { ...prev };
      (Object.keys(next) as WindowId[]).forEach((k) => {
        next[k] = { ...next[k], isFocused: k === id && next[k].isOpen && !next[k].isMinimized };
      });
      zTopRef.current += 1;
      next[id] = { ...next[id], zIndex: zTopRef.current, isOpen: true, isMinimized: false, isFocused: true };
      return next;
    });
  }, []);

  /** Open a window (or special handling for github external). */
  const openWindow = useCallback(
    (id: WindowId) => {
      if (id === "github") {
        window.open(GITHUB_URL, "_blank", "noopener,noreferrer");
        return;
      }
      focusWindow(id);
    },
    [focusWindow],
  );

  /** Close a window. */
  const closeWindow = useCallback((id: WindowId) => {
    setWindows((prev) => {
      const next = { ...prev };
      next[id] = { ...next[id], isOpen: false, isMinimized: false, isFocused: false };
      // Focus fallback: most recent open window
      const openIds = (Object.keys(next) as WindowId[])
        .filter((k) => next[k].isOpen && !next[k].isMinimized)
        .sort((a, b) => next[b].zIndex - next[a].zIndex);
      if (openIds[0]) next[openIds[0]] = { ...next[openIds[0]], isFocused: true };
      return next;
    });
  }, []);

  /** Minimize a window. */
  const minimizeWindow = useCallback((id: WindowId) => {
    setWindows((prev) => {
      const next = { ...prev };
      next[id] = { ...next[id], isMinimized: true, isFocused: false };
      const openIds = (Object.keys(next) as WindowId[])
        .filter((k) => next[k].isOpen && !next[k].isMinimized)
        .sort((a, b) => next[b].zIndex - next[a].zIndex);
      if (openIds[0]) next[openIds[0]] = { ...next[openIds[0]], isFocused: true };
      return next;
    });
  }, []);

  /** Restore a minimized window. */
  const restoreWindow = useCallback(
    (id: WindowId) => {
      focusWindow(id);
    },
    [focusWindow],
  );

  /** Toggle maximize. */
  const toggleMaximizeWindow = useCallback((id: WindowId) => {
    setWindows((prev) => {
      const next = { ...prev };
      const w = next[id];
      if (!w.isOpen) return next;

      if (!w.isMaximized) {
        next[id] = {
          ...w,
          isMaximized: true,
          lastRestored: { position: w.position, size: w.size },
          position: { x: 16, y: 56 },
          size: { width: Math.max(980, window.innerWidth - 32), height: Math.max(620, window.innerHeight - 56 - 64) },
        };
      } else {
        const restore = w.lastRestored ?? { position: base[id].position, size: base[id].size };
        next[id] = { ...w, isMaximized: false, position: restore.position, size: restore.size };
      }
      return next;
    });
  }, [base]);

  /** Update position (drag). */
  const setWindowPosition = useCallback((id: WindowId, pos: { x: number; y: number }) => {
    setWindows((prev) => ({ ...prev, [id]: { ...prev[id], position: pos } }));
  }, []);

  /** Update size (resize). */
  const setWindowSize = useCallback((id: WindowId, size: { width: number; height: number }) => {
    setWindows((prev) => ({ ...prev, [id]: { ...prev[id], size } }));
  }, []);

  const openWindows = useMemo(
    () => (Object.values(windows) as WindowState[]).filter((w) => w.isOpen),
    [windows],
  );

  // Persist window state to localStorage
  useEffect(() => {
    saveWindowState(windows);
  }, [windows]);

  return {
    windows,
    openWindows,
    desktopApps,
    openWindow,
    closeWindow,
    minimizeWindow,
    restoreWindow,
    toggleMaximizeWindow,
    focusWindow,
    setWindowPosition,
    setWindowSize,
  };
}
