import type { Metadata } from "next";
import { Container } from "@/features/shared/components/Container";
import { JsonLd } from "@/features/shared/components/JsonLd";
import { PageHeader } from "@/features/shared/components/PageHeader";
import { adsAreActive, analyticsIsActive, siteConfig } from "@/lib/config";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy",
  description:
    "What mozia.zossia.com and its documentation collect, what is stored in your browser, which third parties are involved, and how to change your choices.",
  path: "/privacy/",
});

// Describes what this site actually does. When a measurement ID is configured at build time
// (see siteConfig.measurement), the analytics and advertising sections switch to describe it.
const lastUpdated = "27 November 2026";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-line pt-10">
      <h2 id={id} className="t-h3 text-ink-1">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[0.9375rem] leading-relaxed text-ink-2 [&_code]:font-mono [&_code]:text-[0.875rem] [&_code]:text-ink-1 [&_li]:ml-5 [&_li]:list-disc [&_li]:marker:text-ink-3 [&_ul]:space-y-2">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPage() {
  const email = (
    <a href={`mailto:${siteConfig.contactEmail}`} className="mz-link">
      {siteConfig.contactEmail}
    </a>
  );

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Privacy policy", path: "/privacy/" }])} />
      <PageHeader title="Privacy policy">
        <p>
          This policy covers mozia.zossia.com, including the documentation under /docs/. It does
          not cover Mozia Core installations: data in an app you build with Mozia is controlled
          by whoever runs that server.
        </p>
      </PageHeader>

      <Container className="max-w-[52rem] space-y-10 py-16 lg:py-20">
        <p className="text-[0.8125rem] text-ink-3">Last updated {lastUpdated}.</p>

        <Section id="who" title="Who is responsible">
          <p>
            The site is run by {siteConfig.owner}, who created Mozia. For anything about this
            policy or your data, write to {email}.
          </p>
        </Section>

        <Section id="hosting" title="Hosting and server logs">
          <p>
            The site is a set of static pages served by InMotion Hosting. Like any web server, it
            records each request in access logs: your IP address, the date and time, the page or
            file requested, the referring page and your browser&apos;s user agent. The host also
            runs a web application firewall that may log or block requests that look malicious.
          </p>
          <p>
            These logs are used to keep the site running and secure. They are not used for
            analytics or advertising, and they are kept for as long as the hosting
            provider&apos;s log rotation keeps them.
          </p>
        </Section>

        <Section id="storage" title="Cookies and browser storage">
          <p>The site sets no cookies of its own. It stores these items in your browser:</p>
          <ul>
            <li>
              <code>mz_consent</code> (local storage): your analytics choice, so you are asked
              only once. It is written only when there is something to choose, and it expires
              after 12 months.
            </li>
            <li>
              <code>mz_attribution</code> (session storage): the page you arrived on and any
              campaign parameters in its address (<code>utm_source</code> and similar). It is
              written only after you allow analytics, and it is deleted when you close the
              browser.
            </li>
            <li>
              <code>vitepress-theme-appearance</code> (local storage, documentation only): your
              light or dark theme choice.
            </li>
            <li>
              <code>vitepress:local-search-filter</code> (session storage) and{" "}
              <code>vitepress:local-search-detailed-list</code> (local storage), documentation
              only: the documentation search box&apos;s current text and display setting. Search
              runs entirely in your browser and is not sent to a server.
            </li>
          </ul>
          <p>
            These are needed for the site to work as you would expect, and none of them are
            sent to anyone.
          </p>
        </Section>

        <Section id="analytics" title="Analytics">
          {analyticsIsActive ? (
            <>
              <p>
                With your permission, the site uses Google Tag Manager and Google Analytics 4,
                provided by Google, to learn which pages and documentation help developers.
                Nothing from Google loads until you choose &ldquo;Allow analytics&rdquo; in the
                banner. If you decline, no analytics script runs.
              </p>
              <p>
                When allowed, Google Analytics sets its own cookies (<code>_ga</code> and{" "}
                <code>_ga_*</code>) and receives the pages you view, the links and buttons you
                use on this site (for example copying an install command or opening the npm
                page), documentation search terms, your browser and device type, and an
                approximate location that Google derives from your IP address. Page addresses,
                including the page you came from, are sent without query strings, except campaign
                parameters. Search terms that
                look like keys, tokens or email addresses are replaced with{" "}
                <code>[redacted]</code> before they are sent.
              </p>
              <p>
                Google processes this data under its own terms; see{" "}
                <a href="https://policies.google.com/privacy" className="mz-link" rel="noopener noreferrer">
                  Google&apos;s privacy policy
                </a>
                . Withdrawing consent stops further collection and removes the Google Analytics
                cookies from this site.
              </p>
            </>
          ) : (
            <p>
              No analytics tool is active on this site. If one is added, it will stay off until
              you allow it, and this policy will be updated to describe it before it is switched
              on.
            </p>
          )}
        </Section>

        <Section id="advertising" title="Advertising">
          {adsAreActive ? (
            <p>
              With your separate permission for advertising measurement, the site may tell
              advertising platforms such as Google Ads, Meta and X that a visit came from one of
              Mozia&apos;s ads and which actions followed it, so Mozia can see whether its ads
              work. Without that permission, no advertising tag runs. Mozia shows no ads on this
              site.
            </p>
          ) : (
            <p>
              The site shows no ads and runs no advertising or remarketing tags. If Mozia starts
              measuring its own ad campaigns, those tags will need your separate permission, and
              this policy will be updated first.
            </p>
          )}
        </Section>

        <Section id="third-parties" title="Third-party content and links">
          <ul>
            <li>
              The website serves its fonts itself. The documentation loads the Manrope and
              JetBrains Mono fonts from Bunny Fonts (fonts.bunny.net), which receives your IP
              address and browser details when the font files are requested. See{" "}
              <a href="https://bunny.net/privacy/" className="mz-link" rel="noopener noreferrer">
                Bunny&apos;s privacy policy
              </a>
              .
            </li>
            <li>
              Links to GitHub, npm and other sites take you to services with their own privacy
              policies.
            </li>
            <li>
              If a sponsorship platform is linked from the Sponsor page, payments happen on that
              platform under its terms. Mozia does not receive your card or bank details.
            </li>
          </ul>
        </Section>

        <Section id="email" title="Email">
          <p>
            If you write to {email}, your message and address are kept to answer you and for as
            long as the conversation is useful. They are not added to a mailing list.
          </p>
        </Section>

        <Section id="choices" title="Your choices and rights">
          <ul>
            <li>
              You can change your analytics choice at any time with &ldquo;Cookie
              preferences&rdquo; in the site footer, when an analytics tool is active.
            </li>
            <li>You can clear this site&apos;s storage in your browser settings.</li>
            <li>
              Depending on where you live, you may have the right to access, correct or delete
              personal data about you, or to object to its use. Write to {email}.
            </li>
          </ul>
        </Section>

        <Section id="changes" title="Changes to this policy">
          <p>
            When the site starts or stops using a service that affects your privacy, this page
            is updated first, and the date at the top changes.
          </p>
        </Section>

        <p>
          <button type="button" data-mz-consent-open hidden className="mz-link">
            Open cookie preferences
          </button>
        </p>
      </Container>
    </>
  );
}
