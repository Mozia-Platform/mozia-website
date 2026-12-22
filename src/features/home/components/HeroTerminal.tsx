"use client";

import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import { tokenize, type Lang, type Token } from "@/components/ui/code-block";
import { CopyButton } from "@/components/ui/copy-button";
import { cn } from "@/lib/utils";

// useLayoutEffect on the client, useEffect on the server (React warns otherwise). We need the
// layout variant so the switch from full code (what the server rendered) to an empty line that
// then types happens BEFORE the browser paints — the viewer never sees a flash of full code.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type Phase = "static" | "typing" | "done";

interface HeroTerminalProps {
  /** The exact code shown and copied. The copy action always copies this in full. */
  code: string;
  lang: Lang;
  title: string;
  copyLabel: string;
  copyEvent?: string;
  /** An illustrative result, shown after typing. Never the output of a real request. */
  response: string;
  className?: string;
}

/**
 * Render the full code every time, colouring each token, but make the not-yet-typed characters
 * transparent (opacity-0) instead of omitting them. The text always occupies its final box, so the
 * terminal never changes height while typing — no layout shift (CLS). The caret is placed at the
 * boundary between the typed and untyped text.
 */
function renderCode(tokens: Token[], shown: number, showCaret: boolean) {
  const out: React.ReactNode[] = [];
  const caret = <span key="caret" className="mz-caret" aria-hidden />;
  let count = 0;
  let caretDone = false;
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    const start = count;
    const end = start + t.text.length;
    if (end <= shown) {
      out.push(t.cls ? <span key={i} className={t.cls}>{t.text}</span> : <Fragment key={i}>{t.text}</Fragment>);
    } else if (start >= shown) {
      if (showCaret && !caretDone) {
        out.push(caret);
        caretDone = true;
      }
      out.push(
        <span key={i} className={cn(t.cls, "opacity-0")}>
          {t.text}
        </span>,
      );
    } else {
      const cut = shown - start;
      out.push(
        <span key={i} className={t.cls || undefined}>
          {t.text.slice(0, cut)}
          {showCaret && !caretDone ? <span className="mz-caret" aria-hidden /> : null}
          <span className="opacity-0">{t.text.slice(cut)}</span>
        </span>,
      );
      caretDone = true;
    }
    count = end;
  }
  if (showCaret && !caretDone) out.push(caret);
  return out;
}

export function HeroTerminal({ code, lang, title, copyLabel, copyEvent, response, className }: HeroTerminalProps) {
  const tokens = tokenize(code, lang);
  const total = code.length;

  // Initial render (server + first client paint) shows the full code: it is the accessible,
  // copyable fallback and matches the server HTML, so there is no hydration mismatch.
  const [phase, setPhase] = useState<Phase>("static");
  const [shown, setShown] = useState(total);
  const raf = useRef<number | null>(null);

  useIsoLayoutEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      // Respect the user's setting: no typing, the result is shown at rest.
      setPhase("done");
      return;
    }

    // Start from an empty line (set before paint) and type at a steady rate.
    setShown(0);
    setPhase("typing");
    const DURATION = Math.min(1600, Math.max(900, total * 1.6)); // ms, snappy but legible
    let start: number | null = null;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min(1, (ts - start) / DURATION);
      const n = Math.round(progress * total);
      setShown(n);
      if (progress < 1) {
        raf.current = requestAnimationFrame(step);
      } else {
        setPhase("done");
      }
    };
    raf.current = requestAnimationFrame(step);
    return () => {
      if (raf.current !== null) cancelAnimationFrame(raf.current);
    };
    // Run once on mount.
  }, []);

  const isTyping = phase === "typing";
  // Visible at rest (SSR "static" and after "done"); hidden only while actively typing. So a
  // hydration/script failure (phase stays "static") leaves the illustrative response shown, and
  // useLayoutEffect flips to "typing" before first paint so there's no flash when JS does run.
  const resultVisible = phase !== "typing";

  return (
    <figure
      className={cn("min-w-0 overflow-hidden rounded-lg border border-line bg-code-bg", className)}
    >
      <figcaption className="flex min-h-11 items-center justify-between gap-3 border-b border-white/8 py-1.5 pr-1.5 pl-4">
        <span className="flex items-center gap-2 truncate font-mono text-[0.8125rem] text-ink-3">
          <span aria-hidden className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </span>
          <span className="truncate">{title}</span>
        </span>
        <CopyButton text={code} label={copyLabel} measureAs={copyEvent} />
      </figcaption>

      {/* The full code, always present for screen readers and for no-JS / reduced-motion. */}
      <pre className="sr-only">{code}</pre>

      {/* The visual code. aria-hidden because the sr-only block above carries the real content;
          this one may be mid-type and is decorative. */}
      <pre
        aria-hidden
        tabIndex={phase === "done" ? 0 : -1}
        className="overflow-x-auto p-4 font-mono text-[0.8125rem] leading-[1.7] text-[var(--mz-code-text)] sm:p-5 sm:text-[0.875rem]"
      >
        <code>{renderCode(tokens, phase === "static" ? total : shown, isTyping)}</code>
      </pre>

      {/* Illustrative response. Rendered at full height from the start (opacity only) so it never
          shifts the layout, and labelled so it can't be mistaken for a real request. */}
      <div className="border-t border-white/8 px-4 py-3 sm:px-5" aria-hidden={!resultVisible}>
        <div
          className={cn(
            "flex items-center gap-2 font-mono text-[0.75rem] text-ink-3 transition-opacity duration-300 ease-out",
            resultVisible ? "opacity-100" : "opacity-0",
          )}
        >
          <span className="size-1.5 rounded-full bg-success" aria-hidden />
          Illustrative response — this demo runs no request
        </div>
        <pre
          className={cn(
            "mt-1.5 overflow-x-auto font-mono text-[0.75rem] leading-[1.6] text-ink-2 transition-opacity duration-300 ease-out sm:text-[0.8125rem]",
            resultVisible ? "opacity-100" : "opacity-0",
          )}
        >
          <code>{response}</code>
        </pre>
      </div>
    </figure>
  );
}
