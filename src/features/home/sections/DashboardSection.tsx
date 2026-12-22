import Image from "next/image";
import { Container } from "@/features/shared/components/Container";
import { Reveal, RevealGroup, RevealItem } from "@/features/shared/components/Reveal";

// The dashboard that ships with Mozia Core, shown with its own authentic screenshots (the same
// images the documentation uses). Restrained reveal and depth only — no fabricated screens, data
// or features. The attention highlight on the records view points at a real part of the UI: the
// per-record ACL column.
const secondary = [
  {
    src: "/images/collection-schema.png",
    alt: "The Mozia dashboard editing a collection schema: the posts collection with title (string, required), views (number) and published (boolean) fields.",
    title: "Typed schemas",
    caption: "Define fields and types; every write is validated against them.",
  },
  {
    src: "/images/dashboard-home.png",
    alt: "The Mozia dashboard home for a self-hosted server, with an empty state inviting you to create your first app.",
    title: "Your apps",
    caption: "Each app owns its collections, app users, files and keys.",
  },
];

export function DashboardSection() {
  return (
    <section aria-labelledby="dashboard-title" className="py-20 lg:py-30">
      <Container>
        <Reveal className="max-w-[44rem]">
          <h2 id="dashboard-title" className="t-h2 text-ink-1">
            See it running
          </h2>
          <p className="t-lede mt-4 text-ink-2">
            Core ships with a dashboard to manage apps, collections, records, app users and keys —
            in your browser, on your own server. These are its real screens.
          </p>
        </Reveal>

        <Reveal className="mt-10 lg:mt-14">
          <figure className="mz-depth group overflow-hidden rounded-xl border border-line bg-surface">
            <div className="relative">
              <Image
                src="/images/records-table.png"
                alt="The Mozia dashboard records view for the notes collection: three records with typed body, done, priority and title columns, each row marked with a Restricted ACL badge."
                width={1440}
                height={900}
                sizes="(min-width: 1280px) 1120px, (min-width: 768px) 90vw, 100vw"
                className="h-auto w-full"
              />
              {/* Attention highlight over the real ACL column (the "Restricted" badges) — the
                  overlay only points, it invents no data. Percentages are relative to the image,
                  so the ring tracks the column as the screenshot scales. */}
              <div
                aria-hidden
                className="pointer-events-none absolute right-[16%] top-[30%] h-[17%] w-[10%] rounded-md ring-2 ring-brand-300/80 ring-offset-0"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute right-[15%] top-[calc(30%-1.75rem)] rounded-sm bg-brand px-2 py-0.5 text-[0.75rem] font-semibold text-off-white shadow"
              >
                Record-level ACLs
              </span>
            </div>
            <figcaption className="border-t border-line px-5 py-4 text-[0.9375rem] text-ink-2">
              <span className="font-semibold text-ink-1">Records, closed by default.</span> Every
              row shows its access rule; you grant and narrow reads and writes record by record.
            </figcaption>
          </figure>
        </Reveal>

        <RevealGroup className="mt-6 grid gap-6 md:grid-cols-2 lg:mt-8">
          {secondary.map((shot) => (
            <RevealItem key={shot.src}>
              <figure className="mz-depth group h-full overflow-hidden rounded-xl border border-line bg-surface">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={1440}
                  height={900}
                  sizes="(min-width: 768px) 46vw, 100vw"
                  className="h-auto w-full"
                />
                <figcaption className="border-t border-line px-5 py-4">
                  <span className="block font-semibold text-ink-1">{shot.title}</span>
                  <span className="mt-0.5 block text-[0.9375rem] text-ink-2">{shot.caption}</span>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
