"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
  /** Install-command type reported as copy_install_command by public/mz/measure.js. */
  measureAs?: string;
}

export function CopyButton({ text, label = "Copy code", className, measureAs }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard is unavailable (insecure context or denied); the code stays selectable.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      data-mz-copy={measureAs}
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-sm px-2 text-[0.8125rem] font-medium text-ink-2 transition-colors duration-150 ease-out hover:bg-white/8 hover:text-ink-1",
        className,
      )}
    >
      {copied ? (
        <Check className="size-4 text-success" aria-hidden />
      ) : (
        <Copy className="size-4" aria-hidden />
      )}
      <span>{copied ? "Copied" : "Copy"}</span>
      <span className="sr-only"> {label}</span>
    </button>
  );
}
