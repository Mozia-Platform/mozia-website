import Link from "next/link";
import { siteConfig, sourceIsPublic } from "@/lib/config";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { navItems } from "./nav-items";

const linkClass = "py-1.5 text-sm font-medium text-ink-2 transition-colors hover:text-ink-1";
const smallLinkClass = "rounded-sm underline-offset-4 transition-colors hover:text-ink-1 hover:underline";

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

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-12 gap-y-2 sm:flex sm:max-w-[34rem] sm:flex-wrap sm:justify-end sm:gap-x-8"
          >
            <Link
              href="/#get-started"
              className={linkClass}
              data-mz-event="click_get_started"
              data-mz-placement="footer"
            >
              Get started
            </Link>
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass}>
                {item.label}
              </Link>
            ))}
            <a href={siteConfig.docs.home} className={linkClass}>
              Docs
            </a>
            <Link href="/roadmap/" className={linkClass}>
              Roadmap
            </Link>
            <Link href="/community/" className={linkClass}>
              Community
            </Link>
            <Link href="/support/" className={linkClass}>
              Support
            </Link>
            <Link href="/sponsor/" className={linkClass}>
              Sponsor
            </Link>
            {sourceIsPublic && (
              <a href={siteConfig.links.github} className={linkClass}>
                GitHub
              </a>
            )}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/8 pt-6 text-[0.8125rem] text-ink-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1">
            <p>Self-host with Mozia Core. Mozia Cloud is coming soon.</p>
            {!sourceIsPublic && <p>{siteConfig.launchNotice}</p>}
          </div>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <li>
              <Link href="/privacy/" className={smallLinkClass}>
                Privacy
              </Link>
            </li>
            <li>
              <a href={`mailto:${siteConfig.contactEmail}`} className={smallLinkClass}>
                {siteConfig.contactEmail}
              </a>
            </li>
            {/* Shown by public/mz/measure.js only when there is an optional tracker to choose. */}
            <li>
              <button type="button" data-mz-consent-open hidden className={smallLinkClass}>
                Cookie preferences
              </button>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
