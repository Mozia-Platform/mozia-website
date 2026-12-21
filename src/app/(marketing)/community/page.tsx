import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/features/shared/components/Container";
import { JsonLd } from "@/features/shared/components/JsonLd";
import { LaunchLink } from "@/features/shared/components/LaunchLink";
import { PageHeader } from "@/features/shared/components/PageHeader";
import { discussionsAreOpen, siteConfig } from "@/lib/config";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Community",
  description:
    "Take part in Mozia: report bugs, improve the documentation and examples, contribute code, and follow the project on GitHub. Mozia Core is open source under Apache-2.0.",
  path: "/community/",
});

export default function CommunityPage() {
  const { community, docs } = siteConfig;

  const ways = [
    {
      term: "Try it and report what breaks",
      detail: (
        <>
          Run the{" "}
          <a href={docs.quickStart} className="mz-link" data-mz-event="click_get_started" data-mz-placement="community_page">
            Quick Start
          </a>{" "}
          and open an issue when something doesn&apos;t match the documentation.{" "}
          <LaunchLink href={community.newBug}>Report a bug</LaunchLink>
        </>
      ),
    },
    {
      term: "Improve the documentation",
      detail: (
        <>
          Every docs page has its source in the mozia-docs repository. Fixes to wording, examples
          and missing steps are welcome.{" "}
          <LaunchLink href="https://github.com/Mozia-Platform/mozia-docs">mozia-docs on GitHub</LaunchLink>
        </>
      ),
    },
    {
      term: "Build an example",
      detail: (
        <>
          The example apps cover every official SDK. A new example or a fix to an existing one
          helps the next person get started.{" "}
          <LaunchLink href={siteConfig.links.examples}>mozia-examples on GitHub</LaunchLink>
        </>
      ),
    },
    {
      term: "Contribute code",
      detail: (
        <>
          Read the contributing guide before opening a pull request, and keep each change
          focused.{" "}
          <LaunchLink href={community.contributing}>Contributing guide</LaunchLink>
        </>
      ),
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Community", path: "/community/" }])} />
      <PageHeader title="Community">
        <p>
          Mozia is built in the open on GitHub. Anyone can report a problem, improve the
          documentation or contribute code.
        </p>
      </PageHeader>

      <Container className="py-16 lg:py-20">
        <section aria-labelledby="ways-title">
          <h2 id="ways-title" className="t-h2 text-ink-1">
            Ways to take part
          </h2>
          <dl className="mt-8 grid gap-x-16 gap-y-8 border-t border-line pt-8 md:grid-cols-2">
            {ways.map((w) => (
              <div key={w.term}>
                <dt className="font-semibold text-ink-1">{w.term}</dt>
                <dd className="mt-1 text-[0.9375rem] leading-relaxed text-ink-2">{w.detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="where-title" className="mt-16 border-t border-line pt-16 lg:mt-20 lg:pt-20">
          <h2 id="where-title" className="t-h2 text-ink-1">
            Where the community meets
          </h2>
          <ul className="mt-8 max-w-[44rem] list-disc space-y-3 pl-5 text-[0.9375rem] leading-relaxed text-ink-2 marker:text-ink-3">
            <li>
              <LaunchLink href={community.org}>The Mozia Platform organization on GitHub</LaunchLink>
              : source, issues and releases for Core, the SDKs, the CLI, the docs and the examples.
            </li>
            {discussionsAreOpen && (
              <li>
                <LaunchLink href={siteConfig.launch.discussionsUrl}>GitHub Discussions</LaunchLink>:
                questions, ideas and projects built with Mozia.
              </li>
            )}
            <li>
              <Link href="/roadmap/" className="mz-link">
                The roadmap
              </Link>
              : what is planned next, and what won&apos;t change.
            </li>
          </ul>
        </section>

        <section aria-labelledby="rules-title" className="mt-16 border-t border-line pt-16 lg:mt-20 lg:pt-20">
          <h2 id="rules-title" className="t-h2 text-ink-1">
            Ground rules
          </h2>
          <p className="mt-4 max-w-[44rem] text-[0.9375rem] leading-relaxed text-ink-2">
            Everyone taking part follows the{" "}
            <LaunchLink href={community.codeOfConduct}>Code of Conduct</LaunchLink>. Security
            problems are reported privately under the{" "}
            <LaunchLink href={community.security}>security policy</LaunchLink>, never in public.
            For help, see{" "}
            <Link href="/support/" className="mz-link">
              Support
            </Link>
            ; to fund the work, see{" "}
            <Link href="/sponsor/" className="mz-link">
              Sponsor
            </Link>
            .
          </p>
        </section>
      </Container>
    </>
  );
}
