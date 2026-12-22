import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/features/shared/components/Container";
import { HeroTerminal } from "@/features/home/components/HeroTerminal";
import { siteConfig } from "@/lib/config";

// Matches the @mozia/js 0.9.0 API (published on npm). Only a public client key belongs in client code.
const sdkSnippet = `import { Mozia } from '@mozia/js';

const mozia = new Mozia({
  serverURL: 'https://mozia.your-domain.com',
  appKey: 'YOUR_PUBLIC_CLIENT_KEY', // public key only
});

const appId = 1;        // apps and collections
const collectionId = 3; // are addressed by number

const { data } = await mozia.auth.login(appId, {
  email: 'user@example.com', password: 'secret',
});
const client = mozia.withSession(data.session_token);

await client.records.create(appId, collectionId, {
  title: 'Ship the beta', done: false, priority: 2,
});

const open = await client.records.query(appId, collectionId, {
  where: { done: false },
  order: '-priority',
  limit: 20,
});`;

// An illustrative result for the query above — hand-written to show the response shape, not the
// output of a real call. The HeroTerminal labels it as such; no request is ever made.
const sdkResponse = `{
  "data": [
    { "id": 12, "title": "Ship the beta", "done": false, "priority": 2 }
  ]
}`;

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-[linear-gradient(165deg,#051a47_0%,#051a47_35%,#0a1e5c_100%)]"
    >
      {/* Subtle brand-colored ambient motion: two slow-drifting glows, barely perceptible, off
          under prefers-reduced-motion. Purely decorative background. */}
      <div aria-hidden className="mz-hero-glow" />

      {/* The one diagonal: the M chevron's ~33deg edge. Decorative. */}
      <div aria-hidden className="mz-hero-cut left-[-12%] sm:left-[8%] xl:left-[40%]" />

      <Container className="relative pt-14 pb-20 sm:pt-20 sm:pb-24 xl:pt-24 xl:pb-28">
        <div className="grid items-center gap-12 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] xl:gap-14">
          <div className="mz-reveal">
            <h1 id="hero-title" className="t-display text-off-white">
              <span className="block">Your Backend.</span>
              <span className="block">Your Database.</span>
              <span className="block">Your Hosting.</span>
            </h1>
            <p className="t-lede mt-7 max-w-[36rem] text-ink-2">
              An open-source backend for your apps: collections and typed records,
              authentication, file storage and a REST API — running on your own server and your
              own PostgreSQL, MySQL or MariaDB.
            </p>
            <p className="mt-4 text-[0.9375rem] font-semibold text-ink-1">
              Self-host with Mozia Core. Mozia Cloud is coming soon.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#get-started"
                className={buttonVariants()}
                data-mz-event="click_get_started"
                data-mz-placement="hero"
              >
                Get started
              </Link>
              <a href={siteConfig.docs.home} className={buttonVariants({ variant: "secondary" })}>
                Documentation
              </a>
            </div>
          </div>

          <div className="mz-reveal-late min-w-0">
            <HeroTerminal
              code={sdkSnippet}
              response={sdkResponse}
              lang="js"
              title="app.ts · @mozia/js 0.9.0"
              copyLabel="the JavaScript SDK example"
              className="rounded-xl border-[#2b3f6b] shadow-[0_8px_24px_rgb(0_0_0/0.35)]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
