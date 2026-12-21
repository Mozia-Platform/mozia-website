import type { Metadata } from "next";
import { Status } from "@/components/ui/status";
import { Container } from "@/features/shared/components/Container";
import { JsonLd } from "@/features/shared/components/JsonLd";
import { LaunchLink } from "@/features/shared/components/LaunchLink";
import { PageHeader } from "@/features/shared/components/PageHeader";
import { siteConfig } from "@/lib/config";
import { releaseManifest } from "@/lib/release-manifest";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const { core, features } = releaseManifest;

export const metadata: Metadata = pageMetadata({
  title: "Roadmap",
  description: `Where Mozia is heading after Core ${core.version}: stability and documentation during the feature freeze, BETA features working toward Stable, and Mozia Cloud as a separate, planned service. No dates are promised.`,
  path: "/roadmap/",
});

// Every BETA feature in the current release, from the release manifest.
const betaFeatures = Object.values(features).filter(
  (f): f is Extract<(typeof features)[keyof typeof features], { status: "beta" }> =>
    f.status === "beta",
);

const stages = [
  {
    term: "Now",
    title: `Feature freeze on Core ${core.version}`,
    detail:
      "No new Core features. The work is bug fixes, security updates, documentation, examples and answering the people who try Mozia.",
  },
  {
    term: "Next",
    title: "BETA features toward Stable",
    detail:
      "A BETA feature moves to Stable only after its behaviour, upgrade path and documentation have held up in real use. Each promotion is announced in the release notes of the version that makes it.",
  },
  {
    term: "Later",
    title: "Mozia Cloud",
    detail:
      "A hosted Mozia, run for you. It is separate from self-hosted Core and has no date, price or plan yet. Core keeps every capability it has today.",
  },
];

export default function RoadmapPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Roadmap", path: "/roadmap/" }])} />
      <PageHeader title="Roadmap">
        <p>
          What happens next with Mozia, in the order it is planned. This page states direction,
          not dates: nothing here is a delivery commitment.
        </p>
      </PageHeader>

      <Container className="py-16 lg:py-20">
        <ol className="grid gap-x-16 gap-y-10 md:grid-cols-3">
          {stages.map((stage) => (
            <li key={stage.term} className="border-t border-line pt-6">
              <p className="text-[0.8125rem] font-semibold text-ink-3">{stage.term}</p>
              <h2 className="mt-1 font-semibold text-ink-1">{stage.title}</h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">{stage.detail}</p>
            </li>
          ))}
        </ol>

        <section aria-labelledby="beta-title" className="mt-16 border-t border-line pt-16 lg:mt-20 lg:pt-20">
          <h2 id="beta-title" className="t-h2 text-ink-1">
            In BETA today
          </h2>
          <p className="mt-4 max-w-[44rem] text-[0.9375rem] leading-relaxed text-ink-2">
            These ship in Core {core.version} and work now. BETA means their APIs and behaviour can
            still change between releases. Reports from real use decide which become Stable
            first.
          </p>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {betaFeatures.map((f) => (
              <li key={f.label} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-baseline sm:gap-6">
                <Status tone="beta" className="sm:w-16">
                  BETA
                </Status>
                <div>
                  <p className="font-semibold text-ink-1">
                    {f.label}{" "}
                    <span className="text-[0.8125rem] font-normal text-ink-3">since {f.introduced}</span>
                  </p>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-2">{f.note}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[0.9375rem] leading-relaxed text-ink-2">
            The full status of every feature is in{" "}
            <a href={siteConfig.docs.features} className="mz-link">
              Supported features
            </a>
            .
          </p>
        </section>

        <section aria-labelledby="never-title" className="mt-16 border-t border-line pt-16 lg:mt-20 lg:pt-20">
          <h2 id="never-title" className="t-h2 text-ink-1">
            What won&apos;t change
          </h2>
          <ul className="mt-8 max-w-[44rem] list-disc space-y-3 pl-5 text-[0.9375rem] leading-relaxed text-ink-2 marker:text-ink-3">
            <li>Mozia Core stays open source under the Apache License 2.0.</li>
            <li>No Core capability moves behind a payment, a sponsorship or Mozia Cloud.</li>
            <li>Self-hosted Core never needs a Mozia-hosted service to run.</li>
          </ul>
        </section>

        <section aria-labelledby="shape-title" className="mt-16 border-t border-line pt-16 lg:mt-20 lg:pt-20">
          <h2 id="shape-title" className="t-h2 text-ink-1">
            Help shape it
          </h2>
          <p className="mt-4 max-w-[44rem] text-[0.9375rem] leading-relaxed text-ink-2">
            Bug reports and feature requests on GitHub are read when the next steps are planned.{" "}
            <LaunchLink href={siteConfig.community.newFeature}>Request a feature</LaunchLink>
          </p>
        </section>
      </Container>
    </>
  );
}
