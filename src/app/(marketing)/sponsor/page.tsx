import type { Metadata } from "next";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/features/shared/components/Container";
import { JsonLd } from "@/features/shared/components/JsonLd";
import { PageHeader } from "@/features/shared/components/PageHeader";
import { siteConfig, sponsorIsActive } from "@/lib/config";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Sponsor Mozia",
  description:
    "Mozia Core is free and open source under Apache-2.0. Sponsorship is optional and funds development, documentation and maintenance. It buys no features or support terms.",
  path: "/sponsor/",
});

const funds = [
  {
    term: "Development",
    detail: "Time to fix bugs, review contributions and ship the next Core releases.",
  },
  {
    term: "Documentation",
    detail: "Keeping guides, API references and examples accurate for every release.",
  },
  {
    term: "Maintenance",
    detail: "Security updates, dependency upgrades, CI and the infrastructure that tests Mozia.",
  },
];

const terms = [
  "Mozia Core stays open source under the Apache License 2.0, whether or not you sponsor.",
  "Sponsorship is optional. Every feature of Core is available to everyone.",
  "A sponsorship doesn't buy features, priority support, a service level or any other entitlement.",
  "Any sponsor benefit will be listed here before it is offered. None are offered today.",
  "Sponsors are named publicly only with their permission. No sponsor is listed until one exists.",
];

// Both options point at the verified platform; a separate one-time channel is used only when
// the main platform offers monthly sponsorship alone.
const options = [
  {
    title: "Monthly",
    detail: "A recurring amount you choose. It lets the maintainer plan releases and maintenance ahead.",
    href: siteConfig.launch.sponsorUrl,
    cta: "Sponsor monthly",
    placement: "sponsor_monthly",
    primary: true,
  },
  {
    title: "One-time",
    detail: "A single contribution, for a release you relied on or a bug that got fixed.",
    href: siteConfig.launch.sponsorOneTimeUrl || siteConfig.launch.sponsorUrl,
    cta: "Give once",
    placement: "sponsor_one_time",
    primary: false,
  },
];

export default function SponsorPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Sponsor", path: "/sponsor/" }])} />
      <PageHeader title="Sponsor Mozia">
        <p>
          Mozia is built and maintained by {siteConfig.owner}. If Mozia is useful to you or your
          organization, a sponsorship helps keep it moving.
        </p>
      </PageHeader>

      <Container className="py-16 lg:py-20">
        <div className="rounded-lg border border-line bg-surface p-6 sm:p-7">
          {sponsorIsActive ? (
            <>
              <h2 className="text-base font-bold text-ink-1">Become a sponsor</h2>
              <p className="mt-2 max-w-[44rem] text-[0.9375rem] leading-relaxed text-ink-2">
                Payments are handled by the sponsorship platform. Mozia never sees your card or
                bank details, and you can stop a monthly sponsorship there at any time.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {options.map((o) => (
                  <div key={o.title} className="rounded-md border border-line p-5">
                    <h3 className="font-semibold text-ink-1">{o.title}</h3>
                    <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-2">{o.detail}</p>
                    <a
                      href={o.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${buttonVariants({ variant: o.primary ? "primary" : "secondary" })} mt-4`}
                      data-mz-placement={o.placement}
                    >
                      {o.cta}
                    </a>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <h2 className="text-base font-bold text-ink-1">Sponsorship isn&apos;t open yet</h2>
              <p className="mt-2 max-w-[44rem] text-[0.9375rem] leading-relaxed text-ink-2">
                The sponsorship channel is being set up, and this page will link to it once it
                is active. It will offer monthly and one-time support. Organizations that want to
                support Mozia can write to{" "}
                <a href={`mailto:${siteConfig.contactEmail}`} className="mz-link">
                  {siteConfig.contactEmail}
                </a>
                .
              </p>
            </>
          )}
        </div>

        <section aria-labelledby="funds-title" className="mt-16 lg:mt-20">
          <h2 id="funds-title" className="t-h2 text-ink-1">
            What sponsorship pays for
          </h2>
          <dl className="mt-8 grid gap-x-16 gap-y-8 border-t border-line pt-8 md:grid-cols-3">
            {funds.map((item) => (
              <div key={item.term}>
                <dt className="font-semibold text-ink-1">{item.term}</dt>
                <dd className="mt-1 text-[0.9375rem] leading-relaxed text-ink-2">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="terms-title" className="mt-16 border-t border-line pt-16 lg:mt-20 lg:pt-20">
          <h2 id="terms-title" className="t-h2 text-ink-1">
            What sponsorship doesn&apos;t change
          </h2>
          <ul className="mt-8 max-w-[44rem] list-disc space-y-3 pl-5 text-[0.9375rem] leading-relaxed text-ink-2 marker:text-ink-3">
            {terms.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="mt-8 max-w-[44rem] text-[0.9375rem] leading-relaxed text-ink-2">
            You can also help without paying: try Mozia, report what breaks, and tell others
            about it.{" "}
            <a href={siteConfig.docs.quickStart} className="mz-link" data-mz-event="click_get_started" data-mz-placement="sponsor_page">
              Start with the Quick Start
            </a>
          </p>
        </section>
      </Container>
    </>
  );
}
