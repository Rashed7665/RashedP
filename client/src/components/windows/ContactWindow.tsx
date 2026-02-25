import React, { useMemo, useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
// import { useCreateMessage } from "@/hooks/use-messages"; // Disabled for static deployment
import { cn } from "@/lib/utils";

const GITHUB_URL = "https://github.com/rashedmahmud"; // TODO: Replace with real info
const LINKEDIN_URL = "https://linkedin.com/in/rashedmahmud"; // TODO: Replace with real info
const EMAIL = "contact@rashed.dev"; // TODO: Replace with real info

function SocialCard(props: {
  icon: React.ReactNode;
  title: string;
  handle: string;
  color: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={props.onClick}
      className={cn(
        "group w-full rounded-lg border p-3 text-left transition-all duration-200",
      )}
      style={{
        background: "rgba(0,255,255,0.04)",
        borderColor: "#1E1E3A",
      }}
    >
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-md border" style={{ borderColor: "rgba(255,255,255,0.10)", background: "rgba(0,0,0,0.25)" }}>
          {props.icon}
        </div>
        <div className="min-w-0 flex-1">
          <div className="font-os text-[11px] tracking-[0.18em] text-[hsl(var(--text-primary))]">
            {props.title}
          </div>
          <div className="mt-0.5 truncate font-mono text-[12px]" style={{ color: props.color }}>
            {props.handle}
          </div>
        </div>
      </div>
      <div
        className="mt-3 h-px w-full"
        style={{ background: "linear-gradient(90deg, rgba(0,255,255,0.0), rgba(0,255,255,0.22), rgba(0,255,255,0.0))" }}
      />
      <div className="mt-2 font-mono text-[11px] text-[hsl(var(--text-secondary))]">
        Click to open in new tab →
      </div>
    </button>
  );
}

/** Contact.exe secure messaging UI. */
export const ContactWindow = React.memo(function ContactWindow() {
  // const create = useCreateMessage(); // Disabled for static deployment

  const [fromEmail, setFromEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [content, setContent] = useState("");

  const [localStatus, setLocalStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [localMsg, setLocalMsg] = useState<string | null>(null);

  const canSend = useMemo(() => {
    return fromEmail.trim().length > 3 && subject.trim().length > 1 && content.trim().length > 4;
  }, [content, fromEmail, subject]);

  /** For static site: Open email client instead of API call */
  const onSend = async () => {
    if (!canSend) return;

    setLocalStatus("sending");
    setLocalMsg(null);

    await new Promise((r) => setTimeout(r, 500));

    // Open default email client with pre-filled data
    const mailtoLink = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${fromEmail}\n\n${content}`)}`;
    window.location.href = mailtoLink;

    await new Promise((r) => setTimeout(r, 600));
    setLocalStatus("sent");
    setLocalMsg("> EMAIL CLIENT OPENED. Please send from your email app. ✓");
    setFromEmail("");
    setSubject("");
    setContent("");
    setTimeout(() => {
      setLocalStatus("idle");
      setLocalMsg(null);
    }, 3000);
  };

  return (
    <div className="h-full">
      <div className="border-b px-5 py-4 md:px-6" style={{ borderColor: "#1E1E3A" }}>
        <div className="flex items-center justify-between gap-3">
          <div className="font-os text-[12px] tracking-[0.2em] text-[hsl(var(--neon-cyan))]">
            SECURE CHANNEL <span className="text-[hsl(var(--neon-green))] animate-blink">ESTABLISHED</span>
          </div>
          <div className="font-mono text-[11px] text-[hsl(var(--text-secondary))]">AES-256 · uplink stable</div>
        </div>
      </div>

      <div className="grid h-[calc(100%-64px)] grid-cols-1 md:grid-cols-[40%_1px_1fr]">
        {/* Left */}
        <div className="p-5 md:p-6" style={{ background: "rgba(0,0,0,0.30)" }}>
          <div className="font-os text-[12px] tracking-[0.18em] text-[hsl(var(--text-primary))]">
            DIRECT CONNECTIONS
          </div>

          <div className="mt-4 space-y-3">
            <SocialCard
              title="GitHub"
              handle="github.com/rashedmahmud"
              color="hsl(var(--text-primary))"
              icon={<Github className="h-5 w-5 text-[hsl(var(--text-primary))]" />}
              onClick={() => window.open(GITHUB_URL, "_blank", "noopener,noreferrer")}
            />
            <SocialCard
              title="LinkedIn"
              handle="linkedin.com/in/rashedmahmud"
              color="#0A66C2"
              icon={<Linkedin className="h-5 w-5 text-[#0A66C2]" />}
              onClick={() => window.open(LINKEDIN_URL, "_blank", "noopener,noreferrer")}
            />
            <SocialCard
              title="Email"
              handle={EMAIL}
              color="hsl(var(--neon-cyan))"
              icon={<Mail className="h-5 w-5 text-[hsl(var(--neon-cyan))]" />}
              onClick={() => window.open(`mailto:${EMAIL}`, "_blank", "noopener,noreferrer")}
            />
          </div>

          <div className="mt-5 space-y-2 font-mono text-[12px]">
            <div className="flex items-center gap-2 text-[hsl(var(--neon-green))]">
              <span className="h-2 w-2 rounded-full bg-[hsl(var(--neon-green))] animate-pulse-dot" />
              AVAILABLE FOR PROJECTS
            </div>
            <div className="flex items-center gap-2 text-[hsl(var(--neon-green))]">
              <span className="h-2 w-2 rounded-full bg-[hsl(var(--neon-green))] animate-pulse-dot" />
              OPEN TO COLLABORATION
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden md:block" style={{ background: "rgba(0,255,255,0.35)" }} />

        {/* Right */}
        <div className="p-5 md:p-6">
          <div className="font-os text-[12px] tracking-[0.18em] text-[hsl(var(--text-primary))]">SEND MESSAGE</div>

          <div className="mt-4 space-y-4">
            <Field label="> FROM:" value={fromEmail} onChange={setFromEmail} placeholder="your@email.com" />
            <Field label="> SUBJECT:" value={subject} onChange={setSubject} placeholder="Project / Collaboration / Hello" />
            <FieldArea label="> MESSAGE:" value={content} onChange={setContent} placeholder="Type your message..." />
          </div>

          <div className="mt-4">
            <button
              type="button"
              onClick={onSend}
              disabled={!canSend || localStatus === "sending"}
              className={cn(
                "w-full rounded-xl border py-3 font-display text-xs tracking-[0.28em] transition-all duration-200",
                "disabled:opacity-60 disabled:cursor-not-allowed",
              )}
              style={{
                color: "hsl(var(--neon-cyan))",
                borderColor: "hsl(var(--neon-cyan))",
                background: "transparent",
                boxShadow: localStatus === "sending" ? "0 0 24px rgba(0,255,255,0.18)" : "0 0 18px rgba(0,255,255,0.10)",
              }}
            >
              {localStatus === "sending" ? (
                <span className="inline-flex items-center gap-2">
                  &gt; TRANSMITTING<span className="animate-blink">_</span>
                </span>
              ) : (
                <span>&gt; TRANSMIT MESSAGE_</span>
              )}
            </button>

            {localMsg ? (
              <div className="mt-3 rounded-lg border bg-black/25 p-3 font-mono text-[12px]" style={{ borderColor: "#1E1E3A" }}>
                <div className={cn(localStatus === "sent" ? "text-[hsl(var(--neon-green))]" : "text-[hsl(var(--neon-pink))]")}>
                  {localMsg}
                </div>
              </div>
            ) : null}
          </div>

          <div className="mt-4 font-mono text-[11px] text-[hsl(var(--text-secondary))]">
            Messages are stored securely in the system log. No spam—only signal.
          </div>
        </div>
      </div>
    </div>
  );
});

function Field(props: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <div>
      <div className="font-mono text-[11px] text-[hsl(var(--neon-green))]">{props.label}</div>
      <input
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        placeholder={props.placeholder}
        className={cn(
          "mt-1 w-full rounded-md border px-4 py-3 font-mono text-[13px]",
          "bg-black/40 text-[hsl(var(--text-primary))] placeholder:text-[hsl(var(--text-secondary))]",
          "focus:outline-none",
        )}
        style={{
          borderColor: "#1E1E3A",
        }}
        onFocus={(e) => e.currentTarget.classList.add("neon-focus")}
        onBlur={(e) => e.currentTarget.classList.remove("neon-focus")}
      />
    </div>
  );
}

function FieldArea(props: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <div>
      <div className="font-mono text-[11px] text-[hsl(var(--neon-green))]">{props.label}</div>
      <textarea
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        placeholder={props.placeholder}
        className={cn(
          "mt-1 w-full resize-y rounded-md border px-4 py-3 font-mono text-[13px]",
          "bg-black/40 text-[hsl(var(--text-primary))] placeholder:text-[hsl(var(--text-secondary))]",
          "focus:outline-none",
        )}
        style={{
          borderColor: "#1E1E3A",
          minHeight: 120,
        }}
        onFocus={(e) => e.currentTarget.classList.add("neon-focus")}
        onBlur={(e) => e.currentTarget.classList.remove("neon-focus")}
      />
    </div>
  );
}
