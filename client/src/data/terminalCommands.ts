import type { Project, TerminalCommandSpec } from "@/types";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { asciiArt } from "@/data/asciiArt";

const GITHUB_URL = "https://github.com/rashedmahmud"; // TODO: Replace with real info
const LINKEDIN_URL = "https://linkedin.com/in/rashedmahmud"; // TODO: Replace with real info
const EMAIL = "contact@rashed.dev"; // TODO: Replace with real info
const WEBSITE = "https://rashed.dev"; // TODO: Replace with real info

function aboutBlock(): string[] {
  return [
    ...asciiArt.about,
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
  ];
}

function neofetchBlock(): string[] {
  return [
    "┌─────────────────────────────────────────────┐",
    "│  ██████╗   ██████╗    ██████╗              │",
    "│  ██╔══██╗  ██╔══██╗  ██╔═══╝              │",
    "│  ██████╔╝  ██████╔╝  ██║                  │",
    "│  ██╔══██╗  ██╔══██╗  ██║                  │",
    "│  ██║  ██║  ██║  ██║  ╚██████╗             │",
    "│  ╚═╝  ╚═╝  ╚═╝  ╚═╝   ╚═════╝             │",
    "├─────────────────────────────────────────────┤",
    "│ OS:       RashedOS v1.0                     │",
    "│ HOST:     rashed.dev                        │",
    "│ KERNEL:   VibeCoder 9.1.0                   │",
    "│ UPTIME:   Since 2023                        │",
    "│ SHELL:    rashed-sh 2.0                     │",
    "│ EDITOR:   Replit AI                         │",
    "│ AI MODEL: Claude Sonnet 4.5                 │",
    "│ STACK:    React · TypeScript · Tailwind     │",
    "│ COLORS:   ██ ██ ██ ██ ██ ██                │",
    "└─────────────────────────────────────────────┘",
  ];
}

function aiBlock(): string[] {
  return [
    "        ,----------.",
    "       | [ AI ]     |",
    "   ,---|------------|---.",
    "  |    |  > VIBING  |    |",
    "  |    |  > CODING  |    |",
    "  |    `------------'    |",
    "  |   ________________   |",
    "  |  |                |  |",
    "  |  |  CLAUDE 4.5    |  |",
    "  |  |________________|  |",
    "  |______________________|",
    "",
    " > AI CORE STATUS: OPTIMIZED",
    " > VIBE LEVEL: MAXIMUM",
    " > CURRENT TASK: ORCHESTRATING AWESOMENESS",
  ];
}

function listProjectsCompact(ps: Project[]): string[] {
  const lines: string[] = [
    ...asciiArt.projects,
    "📁 Available Projects:",
    "──────────────────────",
  ];
  ps.slice(0, 4).forEach((p, idx) => {
    const dot = p.status === "LIVE" ? "●" : p.status === "DEV" ? "◎" : "◌";
    lines.push(
      `[${idx + 1}] ${p.name.padEnd(18)} (${p.folder})    ${dot} ${p.status}`,
    );
  });
  lines.push("");
  lines.push("Type 'open project [number]' for details.");
  return lines;
}

export const terminalCommands: TerminalCommandSpec[] = [
  {
    name: "help",
    description: "Show available commands",
    run: async () => {
      return [
        ...asciiArt.help,
        "┌────────────────┬────────────────────────────────────────┐",
        "│ COMMAND        │ DESCRIPTION                            │",
        "├────────────────┼────────────────────────────────────────┤",
        "│ about          │ Display info about Rashed               │",
        "│ projects       │ List all projects                       │",
        "│ skills         │ Show skill matrix                       │",
        "│ contact        │ Get contact information                 │",
        "│ whoami         │ Who are you?                            │",
        "│ ls             │ List available files                    │",
        "│ neofetch       │ System information                      │",
        "│ hire me        │ You know what this does ;)              │",
        "│ sudo hire rashed│ For the BOLD ones                      │",
        "│ clear          │ Clear the terminal                      │",
        "│ date           │ Show current date and time              │",
        "│ echo [text]    │ Echo text back                          │",
        "│ ai             │ Show AI core status                     │",
        "│ vibe           │ Check current vibe level                │",
        "│ hack           │ ???                                     │",
        "│ matrix         │ ??? Try it                              │",
        "└────────────────┴────────────────────────────────────────┘",
      ];
    },
    autocomplete: ["help"],
  },
  {
    name: "ai",
    description: "Show AI core status",
    run: async () => aiBlock(),
    autocomplete: ["ai"],
  },
  {
    name: "vibe",
    description: "Check vibe level",
    run: async () => [
      " > ANALYZING VIBES...",
      " [████████████████████] 100%",
      " > VIBE CHECK: IMMACULATE",
      " > RECOMMENDATION: CONTINUE CODING",
    ],
    autocomplete: ["vibe"],
  },
  {
    name: "hack",
    description: "Hack the planet",
    run: async () => [
      " > ACCESSING MAIN FRAME...",
      " > BYPASSING FIREWALL...",
      " > [WARNING] COUNTER-HACK DETECTED",
      " > RETREATING...",
      " > hack failed: too much vibe.",
    ],
    autocomplete: ["hack"],
  },
  {
    name: "about",
    description: "Display about.txt content",
    run: async () => {
      return aboutBlock();
    },
    autocomplete: ["about"],
  },
  {
    name: "projects",
    description: "List all projects",
    run: async () => listProjectsCompact(projects),
    autocomplete: ["projects", "open project"],
  },
  {
    name: "open",
    description: "Open a project by number",
    run: async (args, ctx) => {
      if (args[0] !== "project") {
        return [`> Command not found: open ${args.join(" ")}`, "> Type 'help' for available commands."];
      }
      const num = Number(args[1]);
      if (!Number.isFinite(num) || num < 1 || num > 4) {
        return ["> Usage: open project [number]", "> Tip: run 'projects' to see the list."];
      }
      const p = projects[num - 1];
      ctx.openWindow("projects");
      return [
        `> Opening: ${p.name}`,
        `> Folder: ${p.folder} · Status: ${p.status} · Year: ${p.year}`,
        `> Live: ${p.liveUrl}`,
        `> Source: ${p.githubUrl}`,
      ];
    },
    autocomplete: ["open project 1", "open project 2", "open project 3", "open project 4"],
  },
  {
    name: "skills",
    description: "Show a simplified skills table",
    run: async () => {
      const top = [...skills].sort((a, b) => b.level - a.level).slice(0, 8);
      const lines: string[] = [
        ...asciiArt.skills,
        "PROCESS              LEVEL     STATUS",
        "──────────────────────────────────────",
      ];
      for (const s of top) {
        lines.push(`${s.name.padEnd(20)} ${String(s.level).padStart(3)}%     ${s.status}`);
      }
      return lines;
    },
    autocomplete: ["skills"],
  },
  {
    name: "contact",
    description: "Get contact information",
    run: async () => [
      ...asciiArt.contact,
      `📧 EMAIL   : ${EMAIL}`,
      `🔗 GITHUB  : ${GITHUB_URL.replace("https://", "")}`,
      `💼 LINKEDIN: ${LINKEDIN_URL.replace("https://", "")}`,
      `🌐 WEBSITE : ${WEBSITE.replace("https://", "")}`,
    ],
    autocomplete: ["contact"],
  },
  {
    name: "whoami",
    description: "Who are you?",
    run: async () => [
      ...asciiArt.whoami,
      "> You are a curious visitor to RashedOS.",
      "> Access level: GUEST",
      "> Recommendation: Type 'hire me' to upgrade access.",
    ],
    autocomplete: ["whoami"],
  },
  {
    name: "ls",
    description: "List available files",
    run: async () => [
      ...asciiArt.files,
      "total 6",
      "drwxr-xr-x  about.txt",
      "drwxr-xr-x  projects/",
      "drwxr-xr-x  skills.log",
      "drwxr-xr-x  contact.vcf",
      "drwxr-xr-x  secret.exe",
      "drwxr-xr-x  README.md",
    ],
    autocomplete: ["ls"],
  },
  {
    name: "neofetch",
    description: "System information",
    run: async () => neofetchBlock(),
    autocomplete: ["neofetch"],
  },
  {
    name: "hire",
    description: "Hire me sequence",
    run: async (args) => {
      if (args[0] !== "me") {
        return [`> Command not found: hire ${args.join(" ")}`, "> Type 'help' for available commands."];
      }
      return [
        ...asciiArt.hire,
        "> Initiating contact sequence...",
        "> Loading impressive portfolio...",
        "> Calculating ROI of hiring Rashed...",
        "> Result: EXTREMELY HIGH",
        ">",
        "> Rashed is available for:",
        "  • Freelance projects",
        "  • Full-time opportunities",
        "  • Collaborations",
        "  • Cool experiments",
        ">",
        `> To proceed: ${EMAIL}`,
        "> Or type: sudo hire rashed",
        "> (for the VIP experience)",
      ];
    },
    autocomplete: ["hire me"],
  },
  {
    name: "sudo",
    description: "VIP hire flow (handled interactively in terminal hook)",
    run: async (args) => {
      if (args.join(" ") !== "hire rashed") {
        return [`> Command not found: sudo ${args.join(" ")}`, "> Type 'help' for available commands."];
      }
      return [
        ...asciiArt.vip,
        "> This command requires elevated privileges.",
        "> (UI will prompt for password...)",
      ];
    },
    autocomplete: ["sudo hire rashed"],
  },
  {
    name: "matrix",
    description: "Hidden easter egg",
    run: async (_args, ctx) => {
      ctx.setMatrixMode(true);
      return ["> Initiating MATRIX sequence..."];
    },
    autocomplete: ["matrix"],
  },
  {
    name: "clear",
    description: "Clear terminal",
    run: async () => ["__CLEAR__"],
    autocomplete: ["clear"],
  },
  {
    name: "date",
    description: "Show current date and time",
    run: async (_args, ctx) => {
      const d = ctx.getNow();
      return [...asciiArt.time, `> ${d.toLocaleString()}`];
    },
    autocomplete: ["date"],
  },
  {
    name: "echo",
    description: "Echo text back",
    run: async (args) => [...asciiArt.echo, `> ${args.join(" ")}`],
    autocomplete: ["echo hello", "echo vibe coding"],
  },
];
