import { CodeBlock } from "@/components/ui/code-block";
import { Container } from "@/features/shared/components/Container";
import { Reveal, RevealGroup, RevealItem } from "@/features/shared/components/Reveal";
import { siteConfig, sourceIsPublic } from "@/lib/config";

// Condensed from the Quick Start (mozia-docs guide/quick-start.md, steps 1–5).
const steps: { title: string; body: React.ReactNode; code: string; label: string; copyEvent?: string }[] = [
  {
    title: "Build the image from source",
    body: (
      <>
        There is no published image, so you build it. PHP, Composer and Node run inside the
        build; you only need Docker and git.
        {!sourceIsPublic && (
          <> The repository is private until public launch, so the clone URL works from then.</>
        )}
      </>
    ),
    code: `git clone --branch v1.4.0 ${siteConfig.coreCloneUrl}
cd mozia-core
docker build --file Dockerfile --tag mozia-core:local .`,
    label: "the build commands",
    copyEvent: "core",
  },
  {
    title: "Start PostgreSQL 16",
    body: "Core 1.7.1 supports PostgreSQL 16, MySQL 8.4 and MariaDB 10.11 and 11.4, on PHP 8.2 and 8.4. Redis and S3-compatible storage are optional; a file cache and local disk work without them.",
    code: `docker network create mozia-net

docker run -d --name mozia-pg --network mozia-net \\
  -e POSTGRES_DB=mozia -e POSTGRES_USER=mozia \\
  -e POSTGRES_PASSWORD=change-me-postgres \\
  postgres:16-alpine

# wait until PostgreSQL accepts connections
until docker exec mozia-pg pg_isready -U mozia -d mozia; do sleep 2; done`,
    label: "the PostgreSQL commands",
  },
  {
    title: "Run Mozia and migrate",
    body: (
      <>
        Generate an <code>APP_KEY</code> and store it with your secrets backup now. A restore
        needs the original key, and nothing recovers encrypted data without it. Run{" "}
        <code>artisan</code> as <code>www-data</code>, the user the app runs as, so the files
        it writes stay writable by the app.
      </>
    ),
    code: `export APP_KEY="base64:$(openssl rand -base64 32)"

docker run -d --name mozia-app --network mozia-net \\
  -p 127.0.0.1:8080:80 \\
  -e APP_ENV=production -e APP_DEBUG=false \\
  -e "APP_KEY=\${APP_KEY}" -e APP_URL=http://127.0.0.1:8080 \\
  -e DB_CONNECTION=pgsql -e DB_HOST=mozia-pg -e DB_PORT=5432 \\
  -e DB_DATABASE=mozia -e DB_USERNAME=mozia \\
  -e DB_PASSWORD=change-me-postgres \\
  -e CACHE_STORE=file -e SESSION_DRIVER=file \\
  -e QUEUE_CONNECTION=sync -e BROADCAST_CONNECTION=log \\
  -e FILESYSTEM_DISK=local \\
  mozia-core:local

docker exec -u www-data mozia-app php artisan migrate --force`,
    label: "the run and migrate commands",
  },
  {
    title: "Create the first administrator",
    body: (
      <>
        Dashboard registration is off on a new install, and there is no default account. Create
        the first one once, from the server&apos;s shell, then sign in at{" "}
        <code>http://127.0.0.1:8080/login</code> and create your first app.
      </>
    ),
    code: `export ADMIN_PASSWORD="Choose-A-Long-One-$(openssl rand -hex 6)!"

printf '%s\\n' "$ADMIN_PASSWORD" | \\
  docker exec -i -u www-data mozia-app php artisan mozia:bootstrap-admin \\
  --name="Your Name" --email="you@your-domain.com" --password-stdin`,
    label: "the administrator command",
  },
];

export function GetStartedSection() {
  return (
    <section
      id="get-started"
      aria-labelledby="get-started-title"
      className="border-y border-divider bg-bg-alt py-20 lg:py-30"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-end lg:gap-16">
          <Reveal className="max-w-[44rem]">
            <h2 id="get-started-title" className="t-h2 text-ink-1">
              Self-host Mozia Core
            </h2>
            <p className="t-lede mt-4 text-ink-2">
              Four steps from a clean machine to a signed-in dashboard, following Core&apos;s
              Quick Start.
            </p>
          </Reveal>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2 text-[0.9375rem]">
            <dt className="font-semibold text-ink-1">You need</dt>
            <dd className="text-ink-2">Docker (or PHP 8.2+) and PostgreSQL, MySQL or MariaDB</dd>
            <dt className="font-semibold text-ink-1">Optional</dt>
            <dd className="text-ink-2">Redis, S3-compatible storage, Laravel Reverb for realtime</dd>
          </dl>
        </div>

        <RevealGroup as="ol" className="mt-12 space-y-10 lg:mt-16 lg:space-y-12">
          {steps.map((step, i) => (
            <RevealItem
              key={step.title}
              index={i}
              as="li"
              className="grid gap-5 border-t border-line pt-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12"
            >
              <div className="flex gap-4">
                <span
                  className="font-mono text-[0.9375rem] leading-[1.9] font-medium text-brand-300"
                  aria-hidden
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="t-h3 text-ink-1">
                    <span className="sr-only">Step {i + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">{step.body}</p>
                </div>
              </div>
              <CodeBlock code={step.code} lang="sh" title="shell" copyLabel={step.label} copyEvent={step.copyEvent} />
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal as="div" className="mt-12 max-w-[44rem]">
          <p className="text-[0.9375rem] leading-relaxed text-ink-2">
            Next, generate a public client key in the dashboard under Settings → Security &amp;
            Keys and connect the SDK. The full Quick Start also covers collections, access rules
            and file uploads.{" "}
            <a
              href={siteConfig.docs.quickStart}
              className="mz-link"
              data-mz-event="click_get_started"
              data-mz-placement="get_started_section"
            >
              Read the Quick Start
            </a>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
