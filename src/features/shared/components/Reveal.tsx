"use client";

import { createElement } from "react";
import { useInView } from "@/lib/use-in-view";
import { useMounted } from "@/lib/use-mounted";
import { viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

// One-time scroll reveals, CSS-driven (globals.css) and triggered by a tiny IntersectionObserver.
// No animation library is shipped.
//
// Resilience: the hidden state is NOT the default. An element is fully visible until the component
// has mounted and added `mz-anim`; only then does CSS hide it for the reveal. So if JavaScript is
// off, or the bundle never loads, or hydration/script init fails, the element is simply left
// visible — content is never trapped behind an animation that never runs. The initial client
// render matches the server (no `mz-anim`), so there is no hydration mismatch; `mz-anim` is added
// in an effect, after hydration. Reveals use transform + opacity only, so nothing reflows (no CLS).

type Tag = "div" | "section" | "ul" | "ol" | "li" | "dl";

/** A single element that fades and rises into view once. */
export function Reveal({
  children,
  className,
  as = "div",
  delay,
}: {
  children: React.ReactNode;
  className?: string;
  as?: Tag;
  delay?: number;
}) {
  const mounted = useMounted();
  const { ref, inView } = useInView<HTMLElement>(viewportOnce);
  return createElement(
    as,
    {
      ref,
      className: cn("mz-sr", mounted && "mz-anim", inView && "is-visible", className),
      style: delay ? { transitionDelay: `${delay}s` } : undefined,
    },
    children,
  );
}

/** A container whose direct <RevealItem> children reveal in a short staggered sequence, once. */
export function RevealGroup({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: Tag;
}) {
  const mounted = useMounted();
  const { ref, inView } = useInView<HTMLElement>(viewportOnce);
  return createElement(
    as,
    { ref, className: cn("mz-sr-group", mounted && "mz-anim", inView && "is-visible", className) },
    children,
  );
}

/** A child of RevealGroup. Its timing comes from the parent via the --i stagger index. */
export function RevealItem({
  children,
  className,
  as = "div",
  index = 0,
}: {
  children: React.ReactNode;
  className?: string;
  as?: Tag;
  index?: number;
}) {
  return createElement(
    as,
    { className: cn("mz-sr-item", className), style: { "--i": index } as React.CSSProperties },
    children,
  );
}
