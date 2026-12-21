import { ChevronDown } from "lucide-react";
import { sourceIsPublic } from "@/lib/config";

const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: "What's the difference between Mozia Core and Mozia Cloud?",
    a: "Mozia Core is the open-source server you install and run on your own infrastructure, and it is available now. Mozia Cloud is a planned hosted service: a way to use Mozia without managing your own server. It isn't available yet, and its pricing and launch date haven't been announced.",
  },
  {
    q: "How much does Mozia Core cost?",
    a: "There is no licence fee and no Mozia subscription: Core is free under the Apache License 2.0. Running it isn't free, though. You pay your own infrastructure costs, such as servers, the database, storage and bandwidth, to whichever providers you choose.",
  },
  {
    q: "How much will Mozia Cloud cost?",
    a: "Pricing hasn't been announced, and neither has a launch date. Until then there is nothing to buy or sign up for.",
  },
  {
    q: "What do I need to run Mozia Core?",
    a: "Docker to build and run the image, or PHP 8.2 or 8.4 without Docker, plus a database. Core 1.7.1 supports PostgreSQL 16, MySQL 8.4 and MariaDB 10.11 and 11.4. The 1.7.1 release was qualified on PostgreSQL 16 with PHP 8.2 and 8.4; MySQL 8.4 and MariaDB were qualified in earlier 1.x releases and not re-run for 1.7.1. Redis, S3-compatible storage and a Pusher-protocol server such as Laravel Reverb are optional. Reverb is needed only for realtime, which is in Beta. Push notifications are also in Beta (experimental).",
  },
  {
    q: "Can I use Mozia Core commercially?",
    a: "Yes. The Apache License 2.0 lets you use, modify and redistribute Core, including commercially, as long as you follow its terms, such as keeping the licence and notice files.",
  },
  {
    q: "Where do I get support?",
    a: sourceIsPublic
      ? "There is no paid support plan. Questions and bug reports go to the issue tracker of the repository concerned."
      : "There is no paid support plan. Once the repositories are public at launch, questions and bug reports go to the issue tracker of the repository concerned.",
  },
];

export function PricingFAQ() {
  return (
    <section aria-labelledby="faq-title" className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
      <h2 id="faq-title" className="t-h2 text-ink-1">
        Questions
      </h2>
      <div className="border-t border-line">
        {faqs.map((faq, i) => (
          <details key={faq.q} className="group border-b border-line" open={i === 0}>
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-semibold text-ink-1 transition-colors hover:text-brand-200 [&::-webkit-details-marker]:hidden">
              {faq.q}
              <ChevronDown
                className="size-5 shrink-0 text-ink-3 transition-transform duration-200 group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <p className="max-w-[40rem] pb-5 text-[0.9375rem] leading-relaxed text-ink-2">{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
