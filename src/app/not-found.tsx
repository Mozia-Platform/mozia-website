import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/features/shared/components/Container";
import { Footer } from "@/features/shared/components/Footer";
import { Navbar } from "@/features/shared/components/Navbar";
import { siteConfig } from "@/lib/config";

// Next.js adds <meta name="robots" content="noindex"> to the not-found page itself.
export const metadata: Metadata = {
  title: "Page not found",
};

// Exported as out/404.html; the server returns it with a 404 status for any missing path
// outside /docs/ (the docs have their own).
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-ink-1">
      <Navbar />
      <main id="main" className="flex-1">
        <Container className="py-24 lg:py-32">
          <p className="font-mono text-[0.9375rem] text-brand-300">404</p>
          <h1 className="t-h1 mt-3 text-ink-1">This page doesn&apos;t exist</h1>
          <p className="t-lede mt-4 max-w-[40rem] text-ink-2">
            The address may be mistyped, or the page may have moved. The documentation now lives
            under /docs/.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/" className={buttonVariants()}>
              Go to the home page
            </Link>
            <a href={siteConfig.docs.home} className={buttonVariants({ variant: "secondary" })}>
              Open the documentation
            </a>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
