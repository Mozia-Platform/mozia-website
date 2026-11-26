import { cn } from "@/lib/utils";

type Tone = "beta" | "available" | "excluded";

const dot: Record<Tone, string> = {
  beta: "bg-warning",
  available: "bg-success",
  excluded: "",
};

// Spec §5 status: a dot plus a word. "Not included" is a neutral badge, never a success colour.
export function Status({
  tone,
  children,
  className,
}: {
  tone: Tone;
  children: React.ReactNode;
  className?: string;
}) {
  if (tone === "excluded") {
    return (
      <span
        className={cn(
          "inline-flex items-center rounded-sm border border-line px-2 py-0.5 text-[0.8125rem] font-medium whitespace-nowrap text-ink-2",
          className,
        )}
      >
        {children}
      </span>
    );
  }
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold whitespace-nowrap text-ink-1",
        className,
      )}
    >
      <span className={cn("size-2 rounded-full", dot[tone])} aria-hidden />
      {children}
    </span>
  );
}
