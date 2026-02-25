import React, { useMemo, useState } from "react";
import { projects } from "@/data/projects";
import type { Project, ProjectFolder } from "@/types";
import { FileCode2, Folder, FolderOpen, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

const folders: { id: ProjectFolder; label: string }[] = [
  { id: "web-apps", label: "web-apps" },
  { id: "ai-tools", label: "ai-tools" },
  { id: "experiments", label: "experiments" },
];

function statusStyle(status: Project["status"]) {
  if (status === "LIVE") return { color: "hsl(var(--neon-green))", bg: "rgba(0,255,65,0.10)" };
  if (status === "DEV") return { color: "hsl(var(--neon-yellow))", bg: "rgba(255,214,10,0.10)" };
  return { color: "hsl(var(--neon-pink))", bg: "rgba(255,0,110,0.10)" };
}

/** Projects.exe file explorer layout. */
export const ProjectsWindow = React.memo(function ProjectsWindow() {
  const [expanded, setExpanded] = useState<Record<ProjectFolder, boolean>>({
    "web-apps": true,
    "ai-tools": true,
    experiments: true,
  });

  const [selectedId, setSelectedId] = useState<string | null>(null);

  const grouped = useMemo(() => {
    const g: Record<ProjectFolder, Project[]> = { "web-apps": [], "ai-tools": [], experiments: [] };
    projects.forEach((p) => g[p.folder].push(p));
    return g;
  }, []);

  const selected = useMemo(() => projects.find((p) => p.id === selectedId) ?? null, [selectedId]);

  return (
    <div className="h-full">
      <div className="flex h-full flex-col md:flex-row">
        {/* Sidebar */}
        <div
          className="w-full md:w-[200px]"
          style={{
            background: "rgba(0,0,0,0.20)",
            borderRight: "1px solid #1E1E3A",
          }}
        >
          <div className="p-4">
            <div className="font-os text-[12px] tracking-[0.18em] text-[hsl(var(--neon-yellow))]">
              PROJECTS/
            </div>
          </div>

          <div className="px-2 pb-4">
            {folders.map((f) => (
              <div key={f.id} className="mb-2">
                <button
                  type="button"
                  onClick={() => setExpanded((p) => ({ ...p, [f.id]: !p[f.id] }))}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left",
                    "transition-colors duration-200",
                  )}
                  style={{ background: "transparent" }}
                >
                  {expanded[f.id] ? (
                    <FolderOpen className="h-4 w-4 text-[hsl(var(--text-primary))] opacity-80" />
                  ) : (
                    <Folder className="h-4 w-4 text-[hsl(var(--text-primary))] opacity-70" />
                  )}
                  <span className="font-os text-[11px] tracking-[0.16em] text-[hsl(var(--text-primary))]">
                    {f.label}
                  </span>
                </button>

                {expanded[f.id] ? (
                  <div className="mt-1">
                    {grouped[f.id].map((p) => {
                      const selectedRow = p.id === selectedId;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setSelectedId(p.id)}
                          className={cn(
                            "flex w-full items-center gap-2 rounded-md py-1.5 pl-8 pr-2 text-left",
                            "transition-all duration-200",
                          )}
                          style={{
                            background: selectedRow ? "rgba(0,255,255,0.12)" : "transparent",
                          }}
                        >
                          <FileCode2 className="h-4 w-4 text-[hsl(var(--neon-cyan))] opacity-80" />
                          <span className="truncate font-mono text-[11px] text-[hsl(var(--text-primary))]">
                            {p.name.toLowerCase().replace(/\s+/g, "-")}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-5 md:p-6">
          {!selected ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="font-mono text-sm text-[hsl(var(--text-secondary))]">
                // Select a project to view details
              </div>
              <div className="mt-3 flex gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--neon-cyan))] opacity-30 animate-pulse-dot" />
                <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--neon-cyan))] opacity-50 animate-pulse-dot" />
                <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--neon-cyan))] opacity-70 animate-pulse-dot" />
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col">
              {/* Top */}
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div className="min-w-0">
                  <div className="font-display text-2xl text-[hsl(var(--neon-cyan))]">
                    {selected.name}
                  </div>
                  <div className="mt-1 font-mono text-xs text-[hsl(var(--text-secondary))]">
                    {selected.folder} · {selected.year}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-md border px-2 py-1 font-os text-[10px] tracking-[0.22em]"
                    style={{
                      color: statusStyle(selected.status).color,
                      background: statusStyle(selected.status).bg,
                      borderColor: "rgba(255,255,255,0.10)",
                    }}
                  >
                    {selected.status}
                  </span>
                  {selected.techStack.slice(0, 6).map((t) => (
                    <span
                      key={t}
                      className="rounded-md border px-2 py-1 font-os text-[10px] tracking-[0.16em] text-[hsl(var(--text-primary))]"
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        borderColor: "rgba(255,255,255,0.08)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Middle */}
              <div className="mt-5 grid flex-1 grid-cols-1 gap-4 md:grid-cols-[60%_1fr]">
                <div
                  className="group relative rounded-xl border p-4"
                  style={{
                    borderColor: "#1E1E3A",
                    background: "rgba(0,0,0,0.18)",
                    boxShadow: "0 0 0 rgba(0,0,0,0)",
                  }}
                >
                  <div className="grid h-[220px] place-items-center rounded-lg border border-white/10 bg-black/20">
                    <div className="text-center">
                      <div className="font-display text-xl text-[hsl(var(--text-secondary))] opacity-60">
                        {selected.name}
                      </div>
                      <div className="mt-2 font-mono text-xs text-[hsl(var(--text-secondary))]">
                        Screenshot placeholder
                      </div>
                    </div>
                  </div>

                  <div className="pointer-events-none absolute inset-4 rounded-lg opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <div className="absolute inset-0 rounded-lg bg-black/45 backdrop-blur-sm" />
                    <div className="relative flex h-full items-center justify-center">
                      <div className="flex items-center gap-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 font-os text-[11px] tracking-[0.18em] text-[hsl(var(--neon-cyan))]">
                        VIEW LIVE <ExternalLink className="h-4 w-4" />
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => window.open(selected.liveUrl, "_blank", "noopener,noreferrer")}
                    className="absolute inset-0 rounded-xl"
                    aria-label="Open live demo"
                  />
                </div>

                <div className="rounded-xl border bg-black/25 p-4" style={{ borderColor: "#1E1E3A" }}>
                  <div className="font-mono text-xs text-[hsl(var(--neon-green))] opacity-90">
                    $ cat README.md
                  </div>
                  <div className="mt-3 whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-[hsl(var(--text-primary))]">
                    {selected.description}
                  </div>
                </div>
              </div>

              {/* Bottom */}
              <div className="mt-5">
                <div className="font-os text-[11px] tracking-[0.22em] text-[hsl(var(--text-secondary))]">
                  TECHNOLOGIES USED:
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selected.techStack.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border px-2 py-1 font-os text-[10px] tracking-[0.16em]"
                      style={{
                        color: "hsl(var(--neon-cyan))",
                        borderColor: "rgba(0,255,255,0.22)",
                        background: "rgba(0,255,255,0.06)",
                        boxShadow: "0 0 18px rgba(0,255,255,0.08)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => window.open(selected.liveUrl, "_blank", "noopener,noreferrer")}
                    className="h-11 rounded-xl border font-display text-xs tracking-[0.24em] transition-transform duration-200 active:scale-[0.99]"
                    style={{
                      color: "hsl(var(--neon-cyan))",
                      borderColor: "rgba(0,255,255,0.45)",
                      background: "rgba(0,255,255,0.06)",
                      boxShadow: "0 0 22px rgba(0,255,255,0.10)",
                    }}
                  >
                    ▶ LIVE DEMO
                  </button>
                  <button
                    type="button"
                    onClick={() => window.open(selected.githubUrl, "_blank", "noopener,noreferrer")}
                    className="h-11 rounded-xl border font-display text-xs tracking-[0.24em] transition-transform duration-200 active:scale-[0.99]"
                    style={{
                      color: "hsl(var(--text-primary))",
                      borderColor: "rgba(255,255,255,0.14)",
                      background: "rgba(255,255,255,0.03)",
                    }}
                  >
                    ◈ SOURCE CODE
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});
