import type { LucideIcon } from "lucide-react";

export type WindowId = "about" | "projects" | "skills" | "terminal" | "contact" | "inbox" | "github";

export interface Vec2 {
  x: number;
  y: number;
}

export interface WindowSize {
  width: number;
  height: number;
}

export interface WindowState {
  id: WindowId;
  title: string;
  icon: LucideIcon;
  iconColor: string;
  isOpen: boolean;
  isMinimized: boolean;
  isFocused: boolean;
  isMaximized: boolean;
  position: Vec2;
  size: WindowSize;
  zIndex: number;
  lastRestored?: { position: Vec2; size: WindowSize };
}

export interface DesktopAppDefinition {
  id: WindowId;
  title: string;
  icon: LucideIcon;
  iconColor: string;
  hint: string;
}

export type ProjectFolder = "web-apps" | "ai-tools" | "experiments";
export type ProjectStatus = "LIVE" | "DEV" | "ARCHIVED";

export interface Project {
  id: string;
  name: string;
  folder: ProjectFolder;
  status: ProjectStatus;
  description: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  year: string;
}

export type SkillStatus = "ACTIVE" | "LEARNING";
export type SkillCategory = "craft" | "tools" | "frontend" | "language" | "styling" | "backend" | "design" | "3d";

export interface Skill {
  name: string;
  level: number; // 0..100
  status: SkillStatus;
  category: SkillCategory;
}

export interface TerminalLine {
  id: string;
  type: "system" | "input" | "output" | "error";
  text: string;
}

export interface TerminalCommandContext {
  openWindow: (id: WindowId) => void;
  setMatrixMode: (on: boolean) => void;
  triggerConfetti: () => void;
  openExternal: (url: string) => void;
  getNow: () => Date;
}

export interface TerminalCommandSpec {
  name: string;
  description: string;
  /** Execute command and return output lines. */
  run: (args: string[], ctx: TerminalCommandContext) => Promise<string[]>;
  /** Optional autocomplete words (including name). */
  autocomplete?: string[];
}
