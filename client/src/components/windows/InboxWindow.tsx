import React, { useMemo, useState } from "react";
import { Inbox, RefreshCcw, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

// Demo messages for static deployment (simulated inbox)
const DEMO_MESSAGES = [
  {
    id: "demo-1",
    fromEmail: "john.developer@techcorp.com",
    subject: "Interested in collaboration on React project",
    content: "Hi Rashed,\n\nI came across your portfolio and I'm really impressed with your work, especially the cyberpunk OS design! We're working on a React-based dashboard and would love to discuss a potential collaboration.\n\nLooking forward to hearing from you!",
    createdAt: new Date(2026, 1, 24, 14, 30).toISOString(),
  },
  {
    id: "demo-2",
    fromEmail: "sarah.recruiter@startupxyz.io",
    subject: "Full-stack Developer Position",
    content: "Hello,\n\nWe're a fast-growing startup looking for talented full-stack developers. Your portfolio caught our attention and we'd like to schedule an interview.\n\nAre you available for a quick call this week?",
    createdAt: new Date(2026, 1, 23, 10, 15).toISOString(),
  },
  {
    id: "demo-3",
    fromEmail: "mike.client@agency.com",
    subject: "Freelance Project Inquiry",
    content: "Hi there,\n\nI need help building a modern web application with React and TypeScript. Based on your portfolio, you seem like the perfect fit.\n\nBudget: $5000-8000\nTimeline: 6-8 weeks\n\nInterested?",
    createdAt: new Date(2026, 1, 22, 16, 45).toISOString(),
  },
  {
    id: "demo-4",
    fromEmail: "alex.designer@creativestudio.dev",
    subject: "Love your terminal design! 🚀",
    content: "Hey Rashed!\n\nJust wanted to say your portfolio is absolutely amazing! The terminal interface and ASCII art are so creative. Would love to connect and maybe collaborate on something cool in the future.\n\nKeep up the awesome work!",
    createdAt: new Date(2026, 1, 21, 9, 20).toISOString(),
  },
  {
    id: "demo-5",
    fromEmail: "contact@webinar.tech",
    subject: "Speaker Invitation - React Best Practices",
    content: "Dear Rashed,\n\nWe're hosting a webinar on Modern React Development and would love to have you as a speaker. Your innovative portfolio demonstrates expertise we'd like to share with our community.\n\nDate: March 15, 2026\nDuration: 45 mins\nCompensation: $500\n\nInterested?",
    createdAt: new Date(2026, 1, 20, 11, 0).toISOString(),
  },
];

function formatDate(d: string) {
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return "Unknown";
  return date.toLocaleString([], { 
    year: "numeric", 
    month: "short", 
    day: "2-digit", 
    hour: "2-digit", 
    minute: "2-digit" 
  });
}

/** Simulated inbox window (static demo messages) */
export const InboxWindow = React.memo(function InboxWindow() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    if (!s) return DEMO_MESSAGES;
    return DEMO_MESSAGES.filter((m) => {
      return (
        m.fromEmail.toLowerCase().includes(s) ||
        m.subject.toLowerCase().includes(s) ||
        m.content.toLowerCase().includes(s)
      );
    });
  }, [search]);

  return (
    <div className="h-full p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Inbox className="h-5 w-5 text-[hsl(var(--neon-pink))]" />
          <div className="font-os text-[12px] tracking-[0.18em] text-[hsl(var(--text-primary))]">
            MESSAGE LOG
          </div>
          <span className="font-mono text-[11px] text-[hsl(var(--text-secondary))]">
            ({filtered.length})
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="search..."
            className={cn(
              "rounded-md border bg-black/35 px-3 py-2 font-mono text-[12px]",
              "text-[hsl(var(--text-primary))] placeholder:text-[hsl(var(--text-secondary))]",
              "focus:outline-none",
            )}
            style={{ borderColor: "#1E1E3A" }}
            onFocus={(e) => e.currentTarget.classList.add("neon-focus")}
            onBlur={(e) => e.currentTarget.classList.remove("neon-focus")}
          />
        </div>
      </div>

      {/* Demo Notice */}
      <div className="mt-3 flex items-center gap-2 rounded-lg border px-3 py-2" style={{ 
        borderColor: "rgba(255,165,0,0.3)",
        background: "rgba(255,165,0,0.05)" 
      }}>
        <AlertCircle className="h-4 w-4 text-orange-400" />
        <div className="font-mono text-[10px] text-orange-300">
          DEMO MODE: These are simulated messages for design preview
        </div>
      </div>

      <div className="mt-4">
        {filtered.length === 0 ? (
          <div className="rounded-xl border bg-black/25 p-6 font-mono text-[12px] text-[hsl(var(--text-secondary))]" style={{ borderColor: "#1E1E3A" }}>
            No messages found matching "{search}"
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border" style={{ borderColor: "#1E1E3A" }}>
            <div className="max-h-[360px] overflow-auto bg-black/25">
              {filtered.map((m) => (
                <div key={m.id} className="border-b px-4 py-4 last:border-b-0 hover:bg-white/5 transition-colors" style={{ borderBottomColor: "rgba(30,30,58,1)" }}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-os text-[11px] tracking-[0.16em] text-[hsl(var(--text-primary))]">
                      {m.subject}
                    </div>
                    <div className="font-mono text-[11px] text-[hsl(var(--text-secondary))]">
                      {formatDate(m.createdAt)}
                    </div>
                  </div>
                  <div className="mt-1 font-mono text-[12px] text-[hsl(var(--neon-cyan))]">
                    FROM: {m.fromEmail}
                  </div>
                  <div className="mt-3 whitespace-pre-wrap font-mono text-[12px] leading-relaxed text-[hsl(var(--text-primary))]">
                    {m.content}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
});
