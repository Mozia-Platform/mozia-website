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
    "Example data models for Mozia Core 1.1: the collections, access rules and realtime queries you would set up for a blog, a chat app, a store and more.",
  path: "/examples/",
});

// Illustrative data models. They are not published sample apps: the only worked example
// is the one in the docs (siteConfig.docs.exampleApp).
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
    description: "Products, carts and orders. Payment processing is not part of Core 1.1.",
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
          Data models that fit Mozia Core 1.1: the collections you would create and the access
          you would grant. They are illustrations, not published sample apps.
        </p>
      </PageHeader>

      <Container className="py-16 lg:py-20">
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
