import { useEffect } from "react";
import type { WindowId } from "@/types";

export interface KeyboardShortcuts {
  openWindow: (id: WindowId) => void;
  closeWindow: (id: WindowId) => void;
  minimizeWindow: (id: WindowId) => void;
  toggleMaximizeWindow: (id: WindowId) => void;
  focusedWindowId: WindowId | null;
}

/**
 * Global keyboard shortcuts for RashedOS
 * 
 * Shortcuts:
 * - Ctrl/Cmd + T: Open Terminal
 * - Ctrl/Cmd + A: Open About
 * - Ctrl/Cmd + P: Open Projects
 * - Ctrl/Cmd + S: Open Skills
 * - Ctrl/Cmd + K: Open Contact
 * - Ctrl/Cmd + W: Close focused window
 * - Ctrl/Cmd + M: Minimize focused window
 * - Ctrl/Cmd + F: Toggle maximize focused window
 * - Escape: Close focused window
 */
export function useKeyboardShortcuts(callbacks: KeyboardShortcuts) {
  const { openWindow, closeWindow, minimizeWindow, toggleMaximizeWindow, focusedWindowId } = callbacks;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
      const modKey = isMac ? e.metaKey : e.ctrlKey;

      // Ignore if user is typing in input/textarea
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        // Allow Escape even in inputs
        if (e.key !== "Escape") return;
      }

      // Open window shortcuts
      if (modKey && !e.shiftKey && !e.altKey) {
        switch (e.key.toLowerCase()) {
          case "t":
            e.preventDefault();
            openWindow("terminal");
            break;
          case "a":
            e.preventDefault();
            openWindow("about");
            break;
          case "p":
            e.preventDefault();
            openWindow("projects");
            break;
          case "s":
            e.preventDefault();
            openWindow("skills");
            break;
          case "k":
            e.preventDefault();
            openWindow("contact");
            break;
          case "i":
            e.preventDefault();
            openWindow("inbox");
            break;
          case "w":
            // Close focused window
            e.preventDefault();
            if (focusedWindowId) {
              closeWindow(focusedWindowId);
            }
            break;
          case "m":
            // Minimize focused window
            e.preventDefault();
            if (focusedWindowId) {
              minimizeWindow(focusedWindowId);
            }
            break;
          case "f":
            // Toggle maximize focused window
            e.preventDefault();
            if (focusedWindowId) {
              toggleMaximizeWindow(focusedWindowId);
            }
            break;
        }
      }

      // Escape to close focused window
      if (e.key === "Escape" && focusedWindowId) {
        e.preventDefault();
        closeWindow(focusedWindowId);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [openWindow, closeWindow, minimizeWindow, toggleMaximizeWindow, focusedWindowId]);
}
