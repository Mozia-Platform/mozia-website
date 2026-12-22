import { Database, LayoutDashboard, LockKeyhole, Upload, type LucideIcon } from "lucide-react";
import { Status } from "@/components/ui/status";
import { Container } from "@/features/shared/components/Container";
import { Reveal, RevealGroup, RevealItem } from "@/features/shared/components/Reveal";
import { releaseManifest } from "@/lib/release-manifest";

const coreVersion = releaseManifest.core.version;

// Rendered from the single-source manifest so the home page can never drift from it (the
// reason Webhooks once showed "Planned" here while the manifest said beta). Beta features are
// shown with the Core version that FIRST shipped them — never the latest release number.
const F = releaseManifest.features;
const betaFeatures = [F.realtime, F.push, F.webhooks, F.lifecycleHooks, F.functions, F.advancedRecordAuth]
  .filter((f) => f.status === "beta")
  .sort((a, b) => ("introduced" in a && "introduced" in b ? a.introduced.localeCompare(b.introduced, undefined, { numeric: true }) : 0));
// Not in self-hosted Core: the disabled legacy runtime and the separate, planned hosted product.
const notInCore = [F.legacyCloudCode, F.cloud];

// What Mozia Core 1.7.1 ships. Source: mozia-docs guide/features.md.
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
        <Reveal className="max-w-[44rem]">
          <h2 id="features-title" className="t-h2 text-ink-1">
            What&apos;s in Mozia Core {coreVersion}
          </h2>
          <p className="t-lede mt-4 text-ink-2">
            The pieces most apps need on day one, behind one REST API, running on a server you
            own.
          </p>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2 lg:mt-16">
          {groups.map((group, i) => (
            <RevealItem key={group.title} index={i} className="border-t border-line pt-6">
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
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-14 grid overflow-hidden rounded-lg border border-line bg-surface md:grid-cols-2 lg:mt-16">
          <div className="p-6 sm:p-7">
            <h3 className="text-base font-bold text-ink-1">In beta</h3>
            <ul className="mt-4 space-y-5">
              {betaFeatures.map((f) => (
                <li key={f.label}>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h4 className="font-semibold text-ink-1">{f.label}</h4>
                    <Status tone="beta">Beta</Status>
                    <span className="text-[0.8125rem] text-ink-3">Introduced in Core {f.introduced}</span>
                  </div>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-2">{f.note}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-line p-6 sm:p-7 md:border-t-0 md:border-l">
            <h3 className="text-base font-bold text-ink-1">Not in Core {coreVersion}</h3>
            <ul className="mt-3 space-y-3">
              {notInCore.map((f) => (
                <li key={f.label} className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[0.9375rem] text-ink-1">{f.label}</span>
                  <Status tone="excluded">{f.status === "disabled" ? "Disabled" : "Planned"}</Status>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[0.8125rem] text-ink-3">
              Legacy in-process Cloud Code is refused by the API and the client SDKs. It is not the
              external Lifecycle Hooks or the OSS Functions Runtime, which ship in beta. Mozia Cloud
              is a separate hosted product, coming soon.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
