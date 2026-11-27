"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

declare global {
  interface Window {
    mzMeasure?: { page: () => void };
  }
}

// Loads the shared consent and measurement layer (public/mz/measure.js, also used by the
// docs) and reports client-side route changes to it. The layer records the first page
// itself and ignores repeats, so a page is never counted twice.
export function Measure() {
  const pathname = usePathname();

  useEffect(() => {
    window.mzMeasure?.page();
  }, [pathname]);

  return <Script src="/mz/measure.js" strategy="afterInteractive" />;
}
