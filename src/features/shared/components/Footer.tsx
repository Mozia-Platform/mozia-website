import Link from "next/link";
import { siteConfig, sourceIsPublic } from "@/lib/config";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { navItems } from "./nav-items";

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-navy">
      <Container className="py-14 sm:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-[0.9375rem] font-semibold text-ink-1">
              Your Backend. Your Database. Your Hosting.
            </p>
            <p className="mt-2 text-sm text-ink-2">
              Mozia Core is open source under the Apache License 2.0.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2 sm:flex sm:gap-8">
            <Link href="/#get-started" className="py-1.5 text-sm font-medium text-ink-2 transition-colors hover:text-ink-1">
              Get started
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-1.5 text-sm font-medium text-ink-2 transition-colors hover:text-ink-1"
              >
                {item.label}
              </Link>
            ))}
            {sourceIsPublic && (
              <>
                <a href={siteConfig.links.docs} className="py-1.5 text-sm font-medium text-ink-2 transition-colors hover:text-ink-1">
                  Docs
                </a>
                <a href={siteConfig.links.github} className="py-1.5 text-sm font-medium text-ink-2 transition-colors hover:text-ink-1">
                  GitHub
                </a>
              </>
            )}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/8 pt-6 text-[0.8125rem] text-ink-3 sm:flex-row sm:justify-between">
          <p>Self-host with Mozia Core. Mozia Cloud is coming soon.</p>
          {!sourceIsPublic && <p>{siteConfig.launchNotice}</p>}
        </div>
      </Container>
    </footer>
  );
}
