import Link from "next/link";
import { Container } from "@/features/shared/components/Container";
import { SdkTable } from "@/features/shared/components/SdkTable";
import { siteConfig } from "@/lib/config";

export function ClientsSection() {
  return (
    <section aria-labelledby="clients-title" className="py-20 lg:py-30">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
          <div>
            <h2 id="clients-title" className="t-h2 text-ink-1">
              Connect from your app
            </h2>
            <p className="t-lede mt-4 text-ink-2">
              Use the JavaScript or React Native SDK today, manage Core from your terminal with the
              CLI, or call the REST API from any language.
            </p>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-2">
              The Flutter, iOS and Android SDKs exist, but their distribution is still being
              finalized, so there is nothing to install from a registry yet.
            </p>
            <a href={siteConfig.docs.sdks} className="mz-link mt-4 inline-block">
              SDK documentation
            </a>
          </div>
          <SdkTable />
        </div>

        <div className="mt-20 grid gap-6 border-t border-line pt-10 lg:mt-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <h2 className="t-h2 text-ink-1">Core today, Cloud later</h2>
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
        </div>
      </Container>
    </section>
  );
}
