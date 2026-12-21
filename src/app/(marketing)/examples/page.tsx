import type { Metadata } from "next";
import { Status } from "@/components/ui/status";
import { Container } from "@/features/shared/components/Container";
import { JsonLd } from "@/features/shared/components/JsonLd";
import { PageHeader } from "@/features/shared/components/PageHeader";
import { siteConfig } from "@/lib/config";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Examples",
  description:
    "Runnable example apps for every official Mozia SDK — Tasks on the web, React Native, Flutter, iOS and Android, plus a Secure Chat reference — pinned to the SDKs published with Mozia Core 1.7.1, with the data models behind them.",
  path: "/examples/",
});

// Published, runnable example apps (Mozia-Platform/mozia-examples), pinned to the SDKs of the
// published Core 1.7.1 ecosystem. "Qualified" distinguishes how far each was verified:
//   runtime = exercised end-to-end against a real Core; build = compiles/packages;
//   static  = type-checks / static analysis. Device and GUI runs are owner-operated.
const publishedApps = [
  { title: "Tasks — Web", sdk: "@mozia/js", level: "Runtime (browser acceptance)", tone: "available" as const },
  { title: "Tasks — React Native", sdk: "@mozia/react-native", level: "Build + unit; device run manual", tone: "available" as const },
  { title: "Tasks — Flutter", sdk: "mozia_flutter", level: "Static analysis; device run manual", tone: "available" as const },
  { title: "Tasks — iOS (SwiftUI)", sdk: "mozia-ios", level: "Build (compile); device run manual", tone: "available" as const },
  { title: "Tasks — Android (Compose)", sdk: "mozia-android", level: "Build (compile); device run manual", tone: "available" as const },
  { title: "Secure Chat — Electron", sdk: "@mozia/js", level: "Runtime contract + build — BETA", tone: "beta" as const },
  { title: "Secure Chat — React Native", sdk: "@mozia/react-native", level: "Runtime contract + build — BETA", tone: "beta" as const },
  { title: "Shared backend (provisioning)", sdk: "mozia-cli + @mozia/js", level: "Runtime (provisions the apps against local Core)", tone: "available" as const },
];

// Illustrative data models behind the apps: the collections and access you would set up.
const examples = [
  {
    title: "Blog",
    description: "Posts and comments, with drafts readable only by their author.",
    collections: ["posts", "comments"],
    access: "Grant app users read access to posts; a record ACL keeps each draft private to its author.",
    realtime: "New comments on a post",
  },
  {
    title: "Chat app",
    description: "Rooms and messages, where only members can read a room.",
    collections: ["rooms", "messages"],
    access: "Record ACLs limit each room and its messages to the room's members.",
    realtime: "New messages in a room",
  },
  {
    title: "Catalog and orders",
    description: "Products, carts and orders. Payment processing is not part of Mozia Core.",
    collections: ["products", "cart_items", "orders"],
    access: "Products are readable by every app user; each order is readable only by the user who placed it.",
    realtime: "Order status changes",
  },
  {
    title: "Social network",
    description: "Profiles, posts, likes and follows.",
    collections: ["profiles", "posts", "likes", "follows"],
    access: "Signed-in users read profiles and posts; record ACLs let only the author edit their own.",
    realtime: "New posts and likes",
  },
];

export default function ExamplesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Examples", path: "/examples/" }])} />
      <PageHeader title="Examples">
        <p>
          Runnable example apps for every official Mozia SDK, built on the published Mozia Core
          1.7.1 — plus the data models behind them. The source is public on{" "}
          <a
            href={siteConfig.links.examples}
            className="mz-link"
            data-mz-event="click_get_started"
            data-mz-placement="examples_repo"
          >
            GitHub
          </a>
          .
        </p>
      </PageHeader>

      <Container className="py-16 lg:py-20">
        <h2 className="t-h3 text-ink-1">Published example apps</h2>
        <p className="mt-2 max-w-[44rem] text-[0.9375rem] leading-relaxed text-ink-2">
          Each app is pinned to the SDKs published with Core 1.7.1, unchanged since Core 1.7.0.
          Runtime and live-contract acceptance last ran against Core 1.7.0; Core 1.7.1 changed no
          API or schema. The level shows how far each app was verified automatically — <strong>runtime</strong> (exercised against a real Core),{" "}
          <strong>build</strong> (compiles or packages) or <strong>static</strong> (type-check /
          analysis). Device, emulator and desktop-GUI runs are owner-operated acceptance.
        </p>
        <ul className="mt-6 border-t border-line">
          {publishedApps.map((app) => (
            <li
              key={app.title}
              className="grid gap-2 border-b border-line py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6"
            >
              <div>
                <span className="font-semibold text-ink-1">{app.title}</span>
                <span className="ml-2 font-mono text-[0.8125rem] text-ink-2">{app.sdk}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[0.875rem] text-ink-2">{app.level}</span>
                {app.tone === "beta" ? <Status tone="beta">Beta</Status> : null}
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-[44rem] text-[0.9375rem] leading-relaxed text-ink-2">
          Secure Chat is a <strong>BETA reference implementation</strong>: it is secure only when the
          Core <code>messages</code> collection is provisioned with the{" "}
          <code>access_policy</code> — not by upgrading Core alone. The older trusted-relay chat is
          deprecated and is not part of the recommended setup.
        </p>

        <h2 className="t-h3 mt-14 text-ink-1">Data models</h2>
        <p className="mt-2 max-w-[44rem] text-[0.9375rem] leading-relaxed text-ink-2">
          The collections and access rules these and other apps are built on.
        </p>
        <ul className="border-t border-line">
          {examples.map((ex) => (
            <li
              key={ex.title}
              className="grid gap-5 border-b border-line py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 lg:py-10"
            >
              <div>
                <h2 className="t-h3 text-ink-1">{ex.title}</h2>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">{ex.description}</p>
              </div>
              <dl className="grid gap-x-6 gap-y-3 text-[0.9375rem] sm:grid-cols-[7rem_minmax(0,1fr)]">
                <dt className="font-semibold text-ink-1">Collections</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {ex.collections.map((c) => (
                    <span
                      key={c}
                      className="rounded-sm border border-line bg-surface px-2 py-0.5 font-mono text-[0.8125rem] text-ink-1"
                    >
                      {c}
                    </span>
                  ))}
                </dd>
                <dt className="font-semibold text-ink-1">Access</dt>
                <dd className="leading-relaxed text-ink-2">{ex.access}</dd>
                <dt className="font-semibold text-ink-1">Realtime</dt>
                <dd className="flex flex-wrap items-center gap-x-3 gap-y-1 text-ink-2">
                  <span>Live query on {ex.realtime.charAt(0).toLowerCase() + ex.realtime.slice(1)}</span>
                  <Status tone="beta">Beta</Status>
                </dd>
              </dl>
            </li>
          ))}
        </ul>

        <p className="mt-10 max-w-[44rem] text-[0.9375rem] leading-relaxed text-ink-2">
          Realtime needs a Pusher-protocol server such as Laravel Reverb.{" "}
          <a
            href={siteConfig.docs.exampleApp}
            className="mz-link"
            data-mz-event="click_get_started"
            data-mz-placement="examples"
          >
            Follow the runnable example app in the docs
          </a>
        </p>
      </Container>
    </>
  );
}
