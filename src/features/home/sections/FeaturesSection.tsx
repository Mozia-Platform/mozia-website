import { Database, LayoutDashboard, LockKeyhole, Upload, type LucideIcon } from "lucide-react";
import { Status } from "@/components/ui/status";
import { Container } from "@/features/shared/components/Container";
import { releaseManifest } from "@/lib/release-manifest";

const coreVersion = releaseManifest.core.version;

// What Mozia Core 1.3.0 ships. Source: mozia-docs guide/features.md.
const groups: {
  icon: LucideIcon;
  title: string;
  items: { term: string; detail: React.ReactNode }[];
}[] = [
  {
    icon: Database,
    title: "Store and query data",
    items: [
      {
        term: "Typed collections",
        detail: "Define fields and their types. Every record is validated against the collection's schema.",
      },
      {
        term: "Records over REST",
        detail: "Create, read, update and delete records from the SDK or any HTTP client.",
      },
      {
        term: "Parse-style queries",
        detail: (
          <>
            Filter with <code>$eq</code> <code>$ne</code> <code>$gt</code> <code>$gte</code>{" "}
            <code>$lt</code> <code>$lte</code> <code>$in</code> <code>$nin</code>{" "}
            <code>$regex</code> <code>$exists</code> <code>$and</code> <code>$or</code>, then
            order and page through results with cursors.
          </>
        ),
      },
    ],
  },
  {
    icon: LockKeyhole,
    title: "Control who sees what",
    items: [
      {
        term: "App-user auth",
        detail: "Sign-up, login and sessions for your application's own users.",
      },
      {
        term: "Closed by default",
        detail:
          "App users and public keys can't reach a new collection until you grant access. Record ACLs narrow it further, record by record.",
      },
      {
        term: "Public and secret keys",
        detail: "Public keys go in your apps. Secret keys stay on your servers.",
      },
    ],
  },
  {
    icon: Upload,
    title: "Handle files and events",
    items: [
      {
        term: "File uploads",
        detail: "Up to 50 MiB per file, private by default, on local disk or S3-compatible storage.",
      },
      {
        term: "Analytics events",
        detail: "Record events from your app into your own database.",
      },
    ],
  },
  {
    icon: LayoutDashboard,
    title: "Run and inspect it",
    items: [
      {
        term: "Dashboard",
        detail: "Manage apps, collections, records, app users and keys in the browser.",
      },
      {
        term: "DevTools",
        detail: (
          <>
            A query playground, API logs and record history. Off by default; turn them on with{" "}
            <code>MOZIA_DEVTOOLS_ENABLED</code>.
          </>
        ),
      },
      {
        term: "CLI",
        detail: "A command-line tool for Mozia; mozia-cli is published on npm.",
      },
    ],
  },
];

export function FeaturesSection() {
  return (
    <section id="features" aria-labelledby="features-title" className="py-20 lg:py-30">
      <Container>
        <div className="max-w-[44rem]">
          <h2 id="features-title" className="t-h2 text-ink-1">
            What&apos;s in Mozia Core {coreVersion}
          </h2>
          <p className="t-lede mt-4 text-ink-2">
            The pieces most apps need on day one, behind one REST API, running on a server you
            own.
          </p>
        </div>

        <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2 lg:mt-16">
          {groups.map((group) => (
            <div key={group.title} className="border-t border-line pt-6">
              <div className="flex items-center gap-3">
                <group.icon className="size-5 text-brand-300" strokeWidth={1.75} aria-hidden />
                <h3 className="t-h3 text-ink-1">{group.title}</h3>
              </div>
              <dl className="mt-5 space-y-4">
                {group.items.map((item) => (
                  <div key={item.term}>
                    <dt className="font-semibold text-ink-1">{item.term}</dt>
                    <dd className="mt-1 text-[0.9375rem] leading-relaxed text-ink-2">{item.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <div className="mt-14 grid overflow-hidden rounded-lg border border-line bg-surface md:grid-cols-2 lg:mt-16">
          <div className="p-6 sm:p-7">
            <h3 className="text-base font-bold text-ink-1">In beta</h3>
            <ul className="mt-4 space-y-5">
              <li>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h4 className="font-semibold text-ink-1">Realtime LiveQuery</h4>
                  <Status tone="beta">Beta</Status>
                </div>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-2">
                  Subscribe to query results and receive changes as they happen. It needs a
                  Pusher-protocol server such as Laravel Reverb; without one, Core reports realtime
                  as unavailable. Delivery is best effort, so reload from the API after a reconnect.
                </p>
              </li>
              <li>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h4 className="font-semibold text-ink-1">Push notifications</h4>
                  <Status tone="beta">Beta</Status>
                </div>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-2">
                  New in Core {coreVersion} and disabled by default. Sending requires a push
                  provider and a server key, so it runs from your server, not the client SDKs.
                </p>
              </li>
            </ul>
          </div>
          <div className="border-t border-line p-6 sm:p-7 md:border-t-0 md:border-l">
            <h3 className="text-base font-bold text-ink-1">Not in Core {coreVersion}</h3>
            <ul className="mt-3 space-y-3">
              <li className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[0.9375rem] text-ink-1">Cloud Code (functions and hooks)</span>
                <Status tone="excluded">Planned</Status>
              </li>
              <li className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[0.9375rem] text-ink-1">Webhooks</span>
                <Status tone="excluded">Planned</Status>
              </li>
            </ul>
            <p className="mt-3 text-[0.8125rem] text-ink-3">
              The API refuses Cloud Code, and the client SDKs refuse it locally.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
