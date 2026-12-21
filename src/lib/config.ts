// The website and the documentation share one origin: this site at /, the VitePress docs
// (Mozia-Platform/mozia-docs, built with DOCS_BASE=/docs/) at /docs/. Docs links are
// same-origin paths, reachable as soon as both are deployed.
//
// Launch switch: every Mozia repository is private until public launch. While
// `launch.sourcePublic` is false, nothing on the site may present GitHub source as
// reachable: those mentions render as plain text (see LaunchLink). Flip it at launch.
import { releaseManifest } from "@/lib/release-manifest";

const coreRepoUrl = `https://github.com/${releaseManifest.core.repo}`;

export const siteConfig = {
  url: "https://mozia.zossia.com",
  name: "Mozia",
  tagline: "Your Backend. Your Database. Your Hosting.",
  description:
    "Mozia is an open-source, self-hosted Backend-as-a-Service built on Laravel: apps, collections, typed records, authentication, file storage and a REST API — on your own server and your own PostgreSQL, MySQL or MariaDB.",
  owner: "Mokhlas Hussein",
  contactEmail: "contact@imokhles.com",
  maintenanceEta: "Back in a few hours",
  launch: {
    sourcePublic: true,
    // A verified, active sponsorship page. Empty until one exists: the Sponsor page then
    // says that no funding channel is open yet, and no sponsor button is shown.
    sponsorUrl: "",
  },
  launchNotice: "Source code opens at public launch.",
  // Public measurement IDs, set at build time by deploy/assemble.sh (the same values are
  // written into public/mz/measure.js). Empty means no analytics or advertising tag exists
  // on the site, and the Privacy page says so.
  measurement: {
    gtmId: process.env.NEXT_PUBLIC_MZ_GTM_ID ?? "",
    ads: process.env.NEXT_PUBLIC_MZ_ADS === "1",
  },
  // Same-origin documentation paths.
  docs: {
    home: "/docs/",
    quickStart: "/docs/guide/quick-start",
    exampleApp: "/docs/guide/example-app",
    features: "/docs/guide/features",
    sdks: "/docs/sdks/",
    cli: "/docs/sdks/cli",
    platformReleases: "/docs/guide/compatibility#mozia-platform-releases",
  },
  // GitHub source. Rendered as links only when launch.sourcePublic is true.
  // The current-release tag comes from the release manifest (single source of truth).
  links: {
    github: coreRepoUrl,
    release: `${coreRepoUrl}/releases/tag/${releaseManifest.core.tag}`,
    examples: "https://github.com/Mozia-Platform/mozia-examples",
  },
  // Public npm pages: reachable now, independent of the launch switch.
  npm: {
    cli: "https://www.npmjs.com/package/mozia-cli",
    js: "https://www.npmjs.com/package/@mozia/js",
    reactNative: "https://www.npmjs.com/package/@mozia/react-native",
  },
  // Native SDK registry pages: each points at the package's published listing.
  registries: {
    flutter: "https://pub.dev/packages/mozia_flutter",
    ios: "https://github.com/Mozia-Platform/mozia-ios",
    android: "https://central.sonatype.com/artifact/io.github.mozia-platform/mozia-android",
  },
  coreCloneUrl: `${coreRepoUrl}.git`,
} as const;

export const sourceIsPublic: boolean = siteConfig.launch.sourcePublic;
export const sponsorIsActive: boolean = siteConfig.launch.sponsorUrl.length > 0;
export const analyticsIsActive: boolean = /^GTM-[A-Z0-9]{4,12}$/.test(siteConfig.measurement.gtmId);
export const adsAreActive: boolean = analyticsIsActive && siteConfig.measurement.ads;

/** An absolute URL on the production origin, for canonical links, sitemaps and Open Graph. */
export function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.url).toString();
}
