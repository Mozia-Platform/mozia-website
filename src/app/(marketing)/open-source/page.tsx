import type { Metadata } from "next";
import { Container } from "@/features/shared/components/Container";
import { LaunchLink } from "@/features/shared/components/LaunchLink";
import { PageHeader } from "@/features/shared/components/PageHeader";
import { SdkTable } from "@/features/shared/components/SdkTable";
import { JsonLd } from "@/features/shared/components/JsonLd";
import { siteConfig, sourceIsPublic } from "@/lib/config";
import { releaseManifest } from "@/lib/release-manifest";
import { breadcrumbJsonLd, pageMetadata, sourceCodeJsonLd } from "@/lib/seo";

const { core, cli, sdks } = releaseManifest;

export const metadata: Metadata = pageMetadata({
  title: "Open source",
  description:
    "Mozia Core is open source under the Apache License 2.0: what the licence lets you do, where the source lives, and which SDKs and tools are published.",
  path: "/open-source/",
});

const licence = [
  {
    term: "Use it",
    detail: "Run Core for any purpose, including commercial products and services.",
  },
  {
    term: "Change it",
    detail: "Modify the code to fit your deployment. You don't have to publish your changes.",
  },
  {
    term: "Redistribute it",
    detail: "Ship Core or your modified version. Keep the licence and NOTICE files, and mark the files you changed.",
  },
  {
    term: "Patent grant",
    detail: "Each contributor grants you a patent licence covering their contributions.",
  },
];

export default function OpenSourcePage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Open source", path: "/open-source/" }]),
          ...(sourceIsPublic ? [sourceCodeJsonLd()] : []),
        ]}
      />
      <PageHeader title="Open source">
        <p>
          Mozia Core is licensed under the Apache License 2.0. You can run it, change it and ship
          it, commercially or not, on infrastructure you control.
        </p>
      </PageHeader>

      <Container className="py-16 lg:py-20">
        <div className="rounded-lg border border-line bg-surface p-6 sm:p-7">
          <h2 className="text-base font-bold text-ink-1">Where the source is</h2>
          <p className="mt-2 max-w-[44rem] text-[0.9375rem] leading-relaxed text-ink-2">
            {sourceIsPublic ? (
              <>
                Mozia Core is developed on GitHub.{" "}
                <LaunchLink href={siteConfig.links.github}>View Mozia Core on GitHub</LaunchLink>
              </>
            ) : (
              <>
                The Mozia repositories are private for now. {siteConfig.launchNotice} Until then,
                issues and contributions can&apos;t be opened. The{" "}
                <a href={siteConfig.docs.home} className="mz-link">
                  documentation
                </a>{" "}
                is available now.
              </>
            )}
          </p>
        </div>

        <section aria-labelledby="licence-title" className="mt-16 lg:mt-20">
          <h2 id="licence-title" className="t-h2 text-ink-1">
            What the licence lets you do
          </h2>
          <dl className="mt-8 grid gap-x-16 gap-y-8 border-t border-line pt-8 md:grid-cols-2">
            {licence.map((item) => (
              <div key={item.term}>
                <dt className="font-semibold text-ink-1">{item.term}</dt>
                <dd className="mt-1 text-[0.9375rem] leading-relaxed text-ink-2">{item.detail}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-[0.8125rem] text-ink-3">
            A summary, not legal advice. The licence text in the repository is what applies.
          </p>
        </section>

        <section
          aria-labelledby="sdk-title"
          className="mt-16 grid gap-10 border-t border-line pt-16 lg:mt-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14 lg:pt-20"
        >
          <div>
            <h2 id="sdk-title" className="t-h2 text-ink-1">
              SDKs and tools
            </h2>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-2">
              <strong className="text-ink-1">Mozia Core {core.version}</strong> is the current
              release, introducing Advanced Record Authorization (per-collection{" "}
              <code>access_policy</code>, BETA and opt-in). Earlier 1.x releases added Realtime,
              Push, Webhooks, Lifecycle Hooks and the OSS Functions Runtime — all BETA.
              Published alongside it: the CLI {cli.version}, <code>@mozia/js</code>{" "}
              {sdks.javascript.version}, <code>@mozia/react-native</code> {sdks.reactNative.version},
              the Flutter SDK {sdks.flutter.version}, and the iOS and Android SDKs {sdks.ios.version}.
              Each component keeps its own version.{" "}
              <a href={siteConfig.docs.platformReleases} className="mz-link">
                Platform releases
              </a>
            </p>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-2">
              The JavaScript and React Native SDKs and the CLI are on npm, the Flutter SDK on
              pub.dev, the Android SDK on Maven Central, and the iOS SDK installs with Swift
              Package Manager from its <code>{sdks.ios.version}</code> tag. The REST API works with
              any HTTP client. The source is on GitHub, including the runnable example apps.
            </p>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-2">
              Push notifications are BETA and disabled by default; sending a push needs a server
              key, so the client SDKs refuse it locally with <code>CLIENT_UNSUPPORTED</code>. The
              external Lifecycle Hooks (1.5.0) and OSS Functions Runtime (1.6.0) ship in BETA; the
              separate <em>legacy in-process Cloud Code</em> stays disabled and is refused by the
              API and the SDKs.
            </p>
          </div>
          <SdkTable />
        </section>
      </Container>
    </>
  );
}
