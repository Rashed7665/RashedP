import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { TerminalCommandContext, TerminalLine, WindowId } from "@/types";
import { terminalCommands } from "@/data/terminalCommands";

/** Build stable id (no crypto dependency). */
function uid() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/** Terminal simulator with history, autocomplete, and easter-egg flows. */
export function useTerminal(params: {
  openWindow: (id: WindowId) => void;
  onConfetti: () => void;
}) {
  const { openWindow, onConfetti } = params;

  const [lines, setLines] = useState<TerminalLine[]>(() => [
    {
      id: uid(),
      type: "system",
      text: "┌──────────────────────────────────────────────┐",
    },
    { id: uid(), type: "system", text: "│  RASHEDOS TERMINAL v1.0                      │" },
    { id: uid(), type: "system", text: "│  Type 'help' for available commands          │" },
    { id: uid(), type: "system", text: "│  Type 'sudo hire rashed' for a surprise      │" },
    { id: uid(), type: "system", text: "└──────────────────────────────────────────────┘" },
    { id: uid(), type: "system", text: "" },
  ]);

  const [input, setInput] = useState("");
  const [matrixMode, setMatrixMode] = useState(false);

  const historyRef = useRef<string[]>([]);
  const historyIdxRef = useRef<number>(-1);

  const [sudoStep, setSudoStep] = useState<"none" | "password">("none");
  const sudoPasswordRef = useRef("");

  const ctx = useMemo<TerminalCommandContext>(
    () => ({
      openWindow,
      setMatrixMode: (on) => setMatrixMode(on),
      triggerConfetti: onConfetti,
      openExternal: (url) => window.open(url, "_blank", "noopener,noreferrer"),
      getNow: () => new Date(),
    }),
    [onConfetti, openWindow],
  );

  /** Append multiple terminal output lines with typewriter effect. */
  const appendOutput = useCallback(async (out: { type: TerminalLine["type"]; text: string }[]) => {
    for (const line of out) {
      const id = uid();
      // Add empty line first
      setLines((prev) => [...prev, { id, type: line.type, text: "" }]);
      
      // Typewriter characters
      let displayedText = "";
      for (let i = 0; i < line.text.length; i++) {
        displayedText += line.text[i];
        const currentText = displayedText;
        setLines((prev) => prev.map(l => l.id === id ? { ...l, text: currentText } : l));
        // Faster for longer lines to keep it usable
        const delay = line.text.length > 50 ? 5 : 15;
        await new Promise(r => setTimeout(r, delay));
      }
    }
  }, []);

  /** Clear terminal lines but keep welcome header. */
  const clear = useCallback(() => {
    setLines([
      { id: uid(), type: "system", text: "RASHEDOS TERMINAL v1.0 — cleared." },
      { id: uid(), type: "system", text: "" },
    ]);
  }, []);

  /** Execute command string. */
  const execute = useCallback(
    async (raw: string) => {
      const trimmed = raw.trim();
      if (!trimmed) return;

      // history
      historyRef.current = [trimmed, ...historyRef.current].slice(0, 20);
      historyIdxRef.current = -1;

      // Immediate add for input to avoid typewriter on user command
      setLines((prev) => [...prev, { id: uid(), type: "input", text: `rashed@rashedos:~$ ${trimmed}` }]);

      // sudo interactive flow
      if (sudoStep === "password") {
        // Consume input as password (masked display already handled in UI)
        sudoPasswordRef.current = trimmed;
        setSudoStep("none");
        await appendOutput([{ type: "system", text: "" }]);

        const seq = [
          "> Verifying credentials............",
          "> Checking portfolio quality........",
          "> Assessing vibe coding skills......",
          "> Cross-referencing awesomeness.....",
          ">",
          "> ✅ ACCESS GRANTED",
          "> ✅ PORTFOLIO REVIEW: IMPRESSIVE",
          "> ✅ VIBE LEVEL: MAXIMUM",
          ">",
          "> CONGRATULATIONS, WISE VISITOR!",
          "> You have made an excellent decision.",
          ">",
          "> Initiating hire sequence...",
          "> Opening LinkedIn in 3...",
          "> Opening LinkedIn in 2...",
          "> Opening LinkedIn in 1...",
          "> Redirecting...",
        ];

        await appendOutput(seq.map(s => ({ type: "output", text: s })));

        onConfetti();
        setTimeout(() => {
          ctx.openExternal("https://linkedin.com/in/rashedmahmud"); // TODO: Replace with real info
        }, 600);

        return;
      }

      // matrix: show for 3 seconds
      if (trimmed === "matrix") {
        setMatrixMode(true);
        setTimeout(async () => {
          setMatrixMode(false);
          await appendOutput([{ type: "output", text: "> You took the green pill. Welcome." }]);
        }, 3000);
        return;
      }

      // special: sudo hire rashed triggers password prompt
      if (trimmed === "sudo hire rashed") {
        setSudoStep("password");
        sudoPasswordRef.current = "";
        await appendOutput([{ type: "system", text: "[sudo] password for visitor: " }]);
        return;
      }

      const [cmd, ...args] = trimmed.split(/\s+/g);
      const spec = terminalCommands.find((c) => c.name === cmd);

      if (!spec) {
        await appendOutput([
          { type: "error", text: `> Command not found: ${trimmed}` },
          { type: "system", text: "> Type 'help' for available commands." },
        ]);
        return;
      }

      try {
        const result = await spec.run(args, ctx);

        if (result.includes("__CLEAR__")) {
          clear();
          return;
        }

        // If this command toggled matrix on, finish message later
        await appendOutput(result.map((t) => ({ type: "output" as const, text: t })));
      } catch (e) {
        await appendOutput([{ type: "error", text: `> Error: ${(e as Error).message}` }]);
      }
    },
    [appendOutput, clear, ctx, onConfetti, sudoStep],
  );

  /** Handle key navigation and autocomplete. */
  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        e.preventDefault();
        void execute(input);
        setInput("");
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        const h = historyRef.current;
        const nextIdx = Math.min(h.length - 1, historyIdxRef.current + 1);
        historyIdxRef.current = nextIdx;
        setInput(h[nextIdx] ?? "");
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        const h = historyRef.current;
        const nextIdx = Math.max(-1, historyIdxRef.current - 1);
        historyIdxRef.current = nextIdx;
        setInput(nextIdx === -1 ? "" : h[nextIdx] ?? "");
        return;
      }
      if (e.key === "Tab") {
        e.preventDefault();
        const current = input.trim();
        if (!current) return;

        const words = terminalCommands.flatMap((c) => [c.name, ...(c.autocomplete ?? [])]);
        const match = words.find((w) => w.startsWith(current));
        if (match) setInput(match + " ");
      }
    },
    [execute, input],
  );

  /** After matrix mode ends, ensure it doesn't stay on if tab visibility changes. */
  useEffect(() => {
    const onVis = () => {
      if (document.hidden) setMatrixMode(false);
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  return {
    lines,
    input,
    setInput,
    onKeyDown,
    matrixMode,
    sudoStep,
    sudoPasswordMasked: sudoPasswordRef.current.replace(/./g, "•"),
  };
}
