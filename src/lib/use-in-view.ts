"use client";

import { useEffect, useRef, useState } from "react";

// A tiny IntersectionObserver hook — the "lightweight browser API" the scroll reveals and the
// architecture animation run on, instead of an animation library. It reports when an element has
// first entered the viewport and then disconnects (reveals fire once). If IntersectionObserver is
// unavailable, it reports visible immediately, so content is never withheld.
export function useInView<T extends HTMLElement = HTMLDivElement>(options?: {
  amount?: number;
  rootMargin?: string;
}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Subscribing to an external event source (IntersectionObserver), not deriving state from
    // props — the set-state-in-effect warning does not apply to this pattern.
    /* eslint-disable react-hooks/set-state-in-effect */
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: options?.amount ?? 0.2, rootMargin: options?.rootMargin ?? "0px 0px -10% 0px" },
    );
    io.observe(el);
    /* eslint-enable react-hooks/set-state-in-effect */
    return () => io.disconnect();
  }, [options?.amount, options?.rootMargin]);

  return { ref, inView };
}
