import { Fragment, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CopyButton } from "./copy-button";

export type Lang = "js" | "sh";

/** A run of code that is either plain (no class) or a highlighted token. */
export type Token = { text: string; cls?: string };

// A small, dependency-free highlighter for the few snippets on the site. It colours
// comments, strings, keywords and numbers with the navy code palette from the spec.
const patterns: Record<Lang, RegExp> = {
  js: /(\/\/[^\n]*)|('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*")|\b(import|from|const|let|await|new|async|return|export)\b|\b(\d+)\b/g,
  sh: /((?:^|(?<=\s))#[^\n]*)|('(?:[^'\n])*'|"(?:[^"\\\n]|\\.)*")|(\$\{?[A-Z_][A-Z0-9_]*\}?)|(?<=\s)(--?[a-z][\w-]*)/g,
};

const tokenClass = {
  js: ["text-[var(--mz-code-comment)]", "text-[var(--mz-code-string)]", "text-[var(--mz-code-keyword)]", "text-[var(--mz-code-number)]"],
  sh: ["text-[var(--mz-code-comment)]", "text-[var(--mz-code-string)]", "text-[var(--mz-code-number)]", "text-[var(--mz-code-keyword)]"],
};

/**
 * Split code into plain and highlighted runs. Shared by the static CodeBlock and the hero
 * terminal's typing animation, so both colour identically; the animation reveals these tokens
 * character by character while keeping each token's colour.
 */
export function tokenize(code: string, lang: Lang): Token[] {
  const out: Token[] = [];
  const re = new RegExp(patterns[lang].source, "gm");
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(code)) !== null) {
    if (m[0].length === 0) {
      re.lastIndex++;
      continue;
    }
    if (m.index > last) out.push({ text: code.slice(last, m.index) });
    const group = m.slice(1).findIndex((g) => g !== undefined);
    out.push({ text: m[0], cls: tokenClass[lang][group] });
    last = m.index + m[0].length;
  }
  if (last < code.length) out.push({ text: code.slice(last) });
  return out;
}

function highlight(code: string, lang: Lang): ReactNode[] {
  return tokenize(code, lang).map((t, i) =>
    t.cls ? (
      <span key={i} className={t.cls}>
        {t.text}
      </span>
    ) : (
      t.text
    ),
  );
}

interface CodeBlockProps {
  code: string;
  lang: Lang;
  title?: ReactNode;
  className?: string;
  /** Accessible name of the copy action, e.g. "Copy the PostgreSQL command". */
  copyLabel?: string;
  /** Marks the copy as an install command of this type for measurement ("core", "cli", "sdk"). */
  copyEvent?: string;
}

export function CodeBlock({ code, lang, title, className, copyLabel, copyEvent }: CodeBlockProps) {
  return (
    <figure
      className={cn(
        "min-w-0 overflow-hidden rounded-lg border border-line bg-code-bg",
        className,
      )}
    >
      <figcaption className="flex min-h-11 items-center justify-between gap-3 border-b border-white/8 py-1.5 pr-1.5 pl-4">
        <span className="truncate font-mono text-[0.8125rem] text-ink-3">{title}</span>
        <CopyButton text={code} label={copyLabel} measureAs={copyEvent} />
      </figcaption>
      <pre
        tabIndex={0}
        className="overflow-x-auto p-4 font-mono text-[0.8125rem] leading-[1.7] text-[var(--mz-code-text)] sm:p-5 sm:text-[0.875rem]"
      >
        <code>
          {highlight(code, lang).map((node, i) => (
            <Fragment key={i}>{node}</Fragment>
          ))}
        </code>
      </pre>
    </figure>
  );
}
