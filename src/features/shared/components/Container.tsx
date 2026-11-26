import { cn } from "@/lib/utils";

// Spec §4: 1200px content width, 24px gutters (16px on mobile).
export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1248px] px-4 sm:px-6", className)}>{children}</div>;
}
