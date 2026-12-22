import Link from "next/link";
import { Container } from "@/features/shared/components/Container";
import { Reveal } from "@/features/shared/components/Reveal";
import { SdkTable } from "@/features/shared/components/SdkTable";
import { SdkShowcase } from "@/features/home/components/SdkShowcase";
import { siteConfig } from "@/lib/config";

export function ClientsSection() {
  return (
    <section aria-labelledby="clients-title" className="py-20 lg:py-30">
      <Container>
        <Reveal className="max-w-[44rem]">
          <h2 id="clients-title" className="t-h2 text-ink-1">
            Connect from your app
          </h2>
          <p className="t-lede mt-4 text-ink-2">
            The same connect-and-query flow in every published client. Pick your language — the
            code and install command are the ones you&apos;ll actually use.
          </p>
        </Reveal>

        <Reveal className="mt-8 lg:mt-10" delay={0.05}>
          <SdkShowcase />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:mt-16 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
          <Reveal>
            <h3 className="t-h3 text-ink-1">Availability</h3>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-2">
              Every client is published and installable now, and each targets the same Mozia Core
              REST API.
            </p>
            <a href={siteConfig.docs.sdks} className="mz-link mt-4 inline-block">
              SDK documentation
            </a>
          </Reveal>
          <Reveal delay={0.05} className="min-w-0">
            <SdkTable />
          </Reveal>
        </div>

        <div className="mt-20 grid gap-6 border-t border-line pt-10 lg:mt-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <Reveal>
            <h2 className="t-h2 text-ink-1">Core today, Cloud later</h2>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="max-w-[40rem]">
              <p className="text-[1.0625rem] leading-relaxed text-ink-2">
                Mozia Core is free and open source: you run it and pay only for your own
                infrastructure. Mozia Cloud, a hosted way to use Mozia, is coming soon. Its pricing
                and launch date haven&apos;t been announced.
              </p>
              <Link href="/pricing/" className="mz-link mt-4 inline-block">
                How Core and Cloud differ
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
