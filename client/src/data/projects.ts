import type { Project } from "@/types";

/** Placeholder portfolio projects (owner will update later). */
export const projects: Project[] = [
  {
    id: "portfolio-os-v1",
    name: "Portfolio OS v1.0",
    folder: "web-apps",
    status: "LIVE",
    year: "2025",
    description:
      "A cyberpunk OS-inspired portfolio that runs entirely in the browser — draggable windows, terminal commands, and neon UI polish.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Lucide"],
    liveUrl: "https://rashed.dev", // TODO: Replace with real info
    githubUrl: "https://github.com/rashedmahmud", // TODO: Replace with real info
  },
  {
    id: "ai-chat-interface",
    name: "AI Chat Interface",
    folder: "ai-tools",
    status: "LIVE",
    year: "2025",
    description:
      "A sleek chat UI designed for streaming responses, prompt presets, and fast iteration—built for shipping AI experiences.",
    techStack: ["React", "TypeScript", "TanStack Query", "UI Systems"],
    liveUrl: "https://rashed.dev", // TODO: Replace with real info
    githubUrl: "https://github.com/rashedmahmud", // TODO: Replace with real info
  },
  {
    id: "task-manager-pro",
    name: "Task Manager Pro",
    folder: "web-apps",
    status: "DEV",
    year: "2024",
    description:
      "A productivity dashboard with an opinionated workflow: capture → prioritize → execute. Designed with premium micro-interactions.",
    techStack: ["React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://rashed.dev", // TODO: Replace with real info
    githubUrl: "https://github.com/rashedmahmud", // TODO: Replace with real info
  },
  {
    id: "weather-dashboard",
    name: "Weather Dashboard",
    folder: "experiments",
    status: "DEV",
    year: "2024",
    description:
      "A data-visual experiment exploring forecasts, radar layers, and responsive dashboards—built to feel fast and tactile.",
    techStack: ["React", "Charts", "UX Motion"],
    liveUrl: "https://rashed.dev", // TODO: Replace with real info
    githubUrl: "https://github.com/rashedmahmud", // TODO: Replace with real info
  },
  {
    id: "retro-synth-lab",
    name: "Retro Synth Lab",
    folder: "experiments",
    status: "ARCHIVED",
    year: "2023",
    description:
      "A nostalgic UI experiment: retro panels, synthwave gradients, and interaction sound cues (visual-only prototype).",
    techStack: ["CSS", "Design Systems", "Motion"],
    liveUrl: "https://rashed.dev", // TODO: Replace with real info
    githubUrl: "https://github.com/rashedmahmud", // TODO: Replace with real info
  },
];
