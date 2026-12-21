import type { Metadata } from "next";
import { Container } from "@/features/shared/components/Container";
import { JsonLd } from "@/features/shared/components/JsonLd";
import { LaunchLink } from "@/features/shared/components/LaunchLink";
import { PageHeader } from "@/features/shared/components/PageHeader";
import { discussionsAreOpen, siteConfig } from "@/lib/config";
import { releaseManifest } from "@/lib/release-manifest";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Support",
  description:
    "How to get help with Mozia: the documentation, GitHub issues and private security reports. Help is community, best-effort support with no service level.",
  path: "/support/",
});

export default function SupportPage() {
  const { community, docs } = siteConfig;

  const routes = [
    {
      need: "Learn how something works",
      where: (
        <>
          The{" "}
          <a href={docs.home} className="mz-link">
            documentation
          </a>
          , starting with the{" "}
          <a href={docs.quickStart} className="mz-link" data-mz-event="click_get_started" data-mz-placement="support_page">
            Quick Start
          </a>
          .
        </>
      ),
    },
    {
      need: "Check what a release includes",
      where: (
        <>
          <a href={docs.features} className="mz-link">
            Supported features
          </a>{" "}
          and{" "}
          <a href={docs.platformReleases} className="mz-link">
            Platform releases
          </a>
          .
        </>
      ),
    },
    ...(discussionsAreOpen
      ? [
          {
            need: "Ask a question",
            where: <LaunchLink href={siteConfig.launch.discussionsUrl}>GitHub Discussions</LaunchLink>,
          },
        ]
      : []),
    {
      need: "Report a bug",
      where: (
        <>
          An issue in the affected repository.{" "}
          <LaunchLink href={community.newBug}>Open a bug report for Mozia Core</LaunchLink>
        </>
      ),
    },
    {
      need: "Suggest a feature",
      where: <LaunchLink href={community.newFeature}>Open a feature request</LaunchLink>,
    },
    {
      need: "Report a security vulnerability",
      where: (
        <>
          Privately, never in a public issue: follow the{" "}
          <LaunchLink href={community.security}>security policy</LaunchLink>.
        </>
      ),
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Support", path: "/support/" }])} />
      <PageHeader title="Support">
        <p>
          Mozia is open source and maintained by {siteConfig.owner}. Help comes from the
          documentation and from the community on GitHub.
        </p>
      </PageHeader>

      <Container className="py-16 lg:py-20">
        <div className="rounded-lg border border-line bg-surface p-6 sm:p-7">
          <h2 className="text-base font-bold text-ink-1">What to expect</h2>
          <p className="mt-2 max-w-[44rem] text-[0.9375rem] leading-relaxed text-ink-2">
            All help is best-effort. Mozia doesn&apos;t sell support contracts, and there is no
            service level or guaranteed response time. Sponsoring Mozia doesn&apos;t change that.
          </p>
        </div>

        <section aria-labelledby="routes-title" className="mt-16 lg:mt-20">
          <h2 id="routes-title" className="t-h2 text-ink-1">
            Where to go
          </h2>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {routes.map((r) => (
              <div key={r.need} className="grid gap-1 py-4 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-14">
                <dt className="font-semibold text-ink-1">{r.need}</dt>
                <dd className="text-[0.9375rem] leading-relaxed text-ink-2">{r.where}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="report-title" className="mt-16 border-t border-line pt-16 lg:mt-20 lg:pt-20">
          <h2 id="report-title" className="t-h2 text-ink-1">
            Writing a report that gets answered
          </h2>
          <ul className="mt-8 max-w-[44rem] list-disc space-y-3 pl-5 text-[0.9375rem] leading-relaxed text-ink-2 marker:text-ink-3">
            <li>Name the component and the version you run, for example Core {releaseManifest.core.version}.</li>
            <li>Say what you expected and what happened instead.</li>
            <li>Give the smallest set of steps that shows the problem.</li>
            <li>Remove keys, tokens, passwords and personal data from logs before you paste them.</li>
          </ul>
          <p className="mt-8 max-w-[44rem] text-[0.9375rem] leading-relaxed text-ink-2">
            Realtime, Push notifications, Webhooks, Lifecycle Hooks, the Functions Runtime and
            Advanced Record Authorization are BETA. Reports about them are especially useful.
          </p>
        </section>
      </Container>
    </>
  );
}
