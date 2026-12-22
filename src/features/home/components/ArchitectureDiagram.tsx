"use client";

import { Database, KeyRound, Server, Smartphone } from "lucide-react";
import { useInView } from "@/lib/use-in-view";
import { useMounted } from "@/lib/use-mounted";
import { cn } from "@/lib/utils";

// An accurate picture of one request: a web or mobile app sends a REST call carrying a public app
// key and an app-user session; Mozia Core validates it, applies record ACLs and reads or writes
// your database; a JSON response returns. On the first scroll into view the nodes reveal and a
// single pulse travels out (request) then back (response) — one orchestrated moment, not a loop.
// All motion is CSS (globals.css: .mz-arch-*), gated by the .in-view class this sets and by the
// global prefers-reduced-motion block, so no animation library is shipped and reduced motion shows
// the rail static with its direction marked.
const NODES = [
  { icon: Smartphone, title: "Your apps", detail: "Web, mobile or any HTTP client" },
  { icon: KeyRound, title: "Authenticated request", detail: "Public app key + app-user session" },
  { icon: Server, title: "Mozia Core", detail: "REST API · schema validation · record ACLs" },
  { icon: Database, title: "Your database", detail: "PostgreSQL, MySQL or MariaDB" },
];

export function ArchitectureDiagram() {
  const { ref, inView } = useInView<HTMLDivElement>({ amount: 0.4 });
  // Nodes are visible by default; the hidden/animated state is applied only after mount (mz-anim),
  // so a hydration/script failure leaves the diagram fully readable.
  const mounted = useMounted();

  return (
    <div
      ref={ref}
      className={cn(
        "mz-arch rounded-xl border border-line bg-surface p-5 sm:p-7",
        mounted && "mz-anim",
        inView && "in-view",
      )}
    >
      <div className="relative grid gap-4 lg:grid-cols-4 lg:gap-5">
        {/* The rail behind the nodes, with the two travelling pulses (CSS). */}
        <div aria-hidden className="mz-arch-rail">
          <span className="mz-arch-pulse mz-arch-pulse--req" />
          <span className="mz-arch-pulse mz-arch-pulse--res" />
        </div>

        {NODES.map((node, i) => (
          <div
            key={node.title}
            className="mz-arch-node relative flex items-start gap-3 rounded-lg border border-line bg-code-bg p-4 pl-5 lg:flex-col lg:items-center lg:gap-2 lg:pt-5 lg:pl-4 lg:text-center"
            style={{ "--i": i } as React.CSSProperties}
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-brand/15 text-brand-300">
              <node.icon className="size-5" strokeWidth={1.75} aria-hidden />
            </span>
            <div className="min-w-0">
              <h3 className="text-[0.9375rem] font-semibold text-ink-1">{node.title}</h3>
              <p className="mt-0.5 text-[0.8125rem] leading-relaxed text-ink-3">{node.detail}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.8125rem] text-ink-3">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-brand-300" aria-hidden /> Request
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-success" aria-hidden /> JSON response
        </span>
        <span className="text-ink-3/80">
          Everything runs on infrastructure you own — no hosted service is involved.
        </span>
      </p>
    </div>
  );
}
