import React, { Component, type ReactNode } from "react";
import { AlertTriangle, RefreshCcw, Terminal } from "lucide-react";

interface ErrorInfo {
  componentStack: string | null;
}

interface Props {
  children: ReactNode;
  fallback?: (error: Error, errorInfo: ErrorInfo, reset: () => void) => ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

/**
 * Error Boundary component for RashedOS
 * Catches React component errors and displays cyberpunk-themed error screen
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: { componentStack: string }) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
    this.setState({ errorInfo: { componentStack: errorInfo.componentStack } });
  }

  resetError = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError && this.state.error) {
      if (this.props.fallback) {
        return this.props.fallback(
          this.state.error,
          this.state.errorInfo ?? { componentStack: null },
          this.resetError,
        );
      }

      return (
        <DefaultErrorFallback
          error={this.state.error}
          errorInfo={this.state.errorInfo}
          reset={this.resetError}
        />
      );
    }

    return this.props.children;
  }
}

/** Default cyberpunk-themed error screen */
function DefaultErrorFallback(props: {
  error: Error;
  errorInfo: ErrorInfo | null;
  reset: () => void;
}) {
  const { error, errorInfo, reset } = props;

  return (
    <div
      className="flex h-screen w-full items-center justify-center overflow-hidden"
      style={{ background: "hsl(var(--bg-void))" }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 600px at 20% 10%, rgba(255,0,110,0.14), transparent 60%), radial-gradient(900px 600px at 85% 60%, rgba(255,0,110,0.12), transparent 62%)",
        }}
      />

      <div className="relative z-10 w-[min(920px,92vw)] rounded-2xl border p-6 sm:p-8">
        <div
          className="absolute inset-0 rounded-2xl"
          style={{
            background: "rgba(13,13,26,0.85)",
            backdropFilter: "blur(16px) saturate(170%)",
            borderColor: "hsl(var(--neon-pink))",
          }}
        />

        <div className="relative space-y-6">
          {/* Header */}
          <div className="flex items-center gap-4">
            <div
              className="grid h-14 w-14 place-items-center rounded-lg border"
              style={{
                borderColor: "hsl(var(--neon-pink))",
                background: "rgba(255,0,110,0.12)",
                boxShadow: "var(--glow-pink)",
              }}
            >
              <AlertTriangle className="h-7 w-7" style={{ color: "hsl(var(--neon-pink))" }} />
            </div>

            <div>
              <div
                className="font-display text-2xl"
                style={{
                  color: "hsl(var(--neon-pink))",
                  textShadow: "0 0 18px rgba(255,0,110,0.25)",
                }}
              >
                SYSTEM ERROR
              </div>
              <div className="font-os text-xs tracking-[0.2em] text-[hsl(var(--text-secondary))]">
                RASHEDOS v1.0 — CRITICAL EXCEPTION
              </div>
            </div>
          </div>

          {/* Error message */}
          <div
            className="rounded-xl border bg-black/40 p-4"
            style={{ borderColor: "rgba(255,0,110,0.35)" }}
          >
            <div className="flex items-start gap-3">
              <Terminal className="mt-1 h-5 w-5 shrink-0 text-[hsl(var(--neon-pink))]" />
              <div className="min-w-0 flex-1">
                <div className="font-mono text-xs text-[hsl(var(--neon-pink))] opacity-90">
                  &gt; EXCEPTION_TRACE:
                </div>
                <div className="mt-2 font-mono text-sm text-[hsl(var(--text-primary))]">
                  {error.message}
                </div>
              </div>
            </div>

            {errorInfo?.componentStack && (
              <details className="mt-4">
                <summary className="cursor-pointer font-mono text-xs text-[hsl(var(--text-secondary))] opacity-90 hover:opacity-100">
                  &gt; SHOW_STACK_TRACE
                </summary>
                <pre className="mt-3 overflow-auto rounded-lg bg-black/35 p-3 font-mono text-[11px] leading-relaxed text-[hsl(var(--text-secondary))]">
                  {errorInfo.componentStack}
                </pre>
              </details>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="flex items-center gap-2 rounded-xl border px-5 py-3 font-display text-xs tracking-[0.28em] transition-all duration-200"
              style={{
                color: "hsl(var(--neon-cyan))",
                borderColor: "hsl(var(--neon-cyan))",
                background: "transparent",
                boxShadow: "0 0 18px rgba(0,255,255,0.10)",
              }}
            >
              <RefreshCcw className="h-4 w-4" />
              RETRY_RENDER
            </button>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="flex items-center gap-2 rounded-xl border px-5 py-3 font-display text-xs tracking-[0.28em] transition-all duration-200"
              style={{
                color: "hsl(var(--neon-pink))",
                borderColor: "rgba(255,0,110,0.35)",
                background: "rgba(255,0,110,0.08)",
              }}
            >
              <Terminal className="h-4 w-4" />
              REBOOT_SYSTEM
            </button>
          </div>

          {/* Footer */}
          <div className="border-t pt-4" style={{ borderColor: "rgba(255,0,110,0.15)" }}>
            <div className="font-mono text-xs text-[hsl(var(--text-secondary))]">
              &gt; If the error persists, check the browser console for more details.
            </div>
            <div className="mt-2 font-mono text-xs text-[hsl(var(--text-secondary))] opacity-70">
              &gt; Error caught by ErrorBoundary.tsx
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
