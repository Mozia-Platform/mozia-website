import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

// The approved icon plus "Mozia" set in Manrope 800 (spec §1: on dark surfaces, never a
// recoloured wordmark).
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5 rounded-sm text-ink-1", className)}
      aria-label="Mozia home"
    >
      <Image src="/brand/mozia-icon.svg" alt="" width={30} height={28} unoptimized priority />
      <span className="text-[1.3125rem] leading-none font-extrabold tracking-[-0.02em]">Mozia</span>
    </Link>
  );
}
