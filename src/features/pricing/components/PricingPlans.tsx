import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Status } from "@/components/ui/status";

const coreFacts = [
  "Apache-2.0 licence",
  "Deploy on your own infrastructure",
  "Full control of the server and your data",
  "You pay your own infrastructure costs: servers, database, storage and bandwidth",
  "No Mozia subscription needed",
];

const cloudFacts = [
  "Not available yet, and nothing to sign up for",
  "Pricing hasn't been announced",
  "No launch date has been announced",
  "Separate from self-hosted Mozia Core",
];

export function PricingPlans() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <section
        aria-labelledby="plan-core"
        className="flex flex-col rounded-xl border border-line bg-surface p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="plan-core" className="text-lg font-bold text-ink-1">
            Mozia Core
          </h2>
          <Status tone="available">Available now</Status>
        </div>
        <p className="t-h1 mt-5 text-off-white">Free &amp; Open Source</p>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-2">
          The open-source server you install and run on your own infrastructure.
        </p>
        <ul className="mt-7 space-y-3 border-t border-line pt-7">
          {coreFacts.map((fact) => (
            <li key={fact} className="flex gap-3 text-[0.9375rem] leading-snug text-ink-1">
              <Check className="mt-0.5 size-[18px] shrink-0 text-brand-300" strokeWidth={2} aria-hidden />
              {fact}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-8">
          <Link href="/#get-started" className={buttonVariants({ className: "w-full sm:w-auto" })}>
            Self-host Mozia Core
          </Link>
        </div>
      </section>

      <section
        id="cloud"
        aria-labelledby="plan-cloud"
        className="flex flex-col rounded-xl border border-dashed border-line p-6 sm:p-8"
      >
        <h2 id="plan-cloud" className="text-lg leading-[1.6] font-bold text-ink-1">
          Mozia Cloud
        </h2>
        <p className="t-h1 mt-5 text-ink-1">Coming soon</p>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-2">
          A hosted way to use Mozia without managing your own server.
        </p>
        <ul className="mt-7 space-y-3 border-t border-line pt-7">
          {cloudFacts.map((fact) => (
            <li key={fact} className="flex gap-3 text-[0.9375rem] leading-snug text-ink-2">
              <Minus className="mt-0.5 size-[18px] shrink-0 text-ink-3" strokeWidth={2} aria-hidden />
              {fact}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
