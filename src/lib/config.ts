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
    // Optional second channel for one-time support, when the main platform offers only
    // monthly sponsorship. Empty means one-time support goes through sponsorUrl as well.
    sponsorOneTimeUrl: "",
    // Organization Discussions, once the owner has enabled them. Empty: no link is shown.
    discussionsUrl: "https://github.com/orgs/Mozia-Platform/discussions",
  },
  launchNotice: "Source code opens at public launch.",
  // Public measurement IDs, set at build time by deploy/assemble.sh (the same values are
  // written into public/mz/measure.js). Empty means no analytics or advertising tag exists
  // on the site, and the Privacy page says so.
  measurement: {
    gtmId: process.env.NEXT_PUBLIC_MZ_GTM_ID ?? "",
    ads: process.env.NEXT_PUBLIC_MZ_ADS === "1",
  },
  // Community surfaces on GitHub. Rendered as links only when launch.sourcePublic is true.
  community: {
    issues: `${coreRepoUrl}/issues`,
    newBug: `${coreRepoUrl}/issues/new?template=bug_report.yml`,
    newFeature: `${coreRepoUrl}/issues/new?template=feature_request.yml`,
    support: "https://github.com/Mozia-Platform/.github/blob/main/SUPPORT.md",
    contributing: `${coreRepoUrl}/blob/main/CONTRIBUTING.md`,
    security: `${coreRepoUrl}/blob/main/SECURITY.md`,
    codeOfConduct: "https://github.com/Mozia-Platform/.github/blob/main/CODE_OF_CONDUCT.md",
    org: "https://github.com/Mozia-Platform",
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
// Sponsorship links may only point at a sponsorship platform over HTTPS. Anything else fails
// the build rather than shipping an unverified payment link.
const sponsorPlatform =
  /^https:\/\/(github\.com\/sponsors\/|opencollective\.com\/|ko-fi\.com\/|liberapay\.com\/|polar\.sh\/)[A-Za-z0-9._-]+\/?$/;
for (const url of [siteConfig.launch.sponsorUrl, siteConfig.launch.sponsorOneTimeUrl]) {
  if (url && !sponsorPlatform.test(url)) throw new Error(`Not a sponsorship platform URL: ${url}`);
}
if (siteConfig.launch.sponsorOneTimeUrl && !siteConfig.launch.sponsorUrl) {
  throw new Error("sponsorOneTimeUrl needs sponsorUrl: set the main sponsorship channel first");
}

export const sponsorIsActive: boolean = siteConfig.launch.sponsorUrl.length > 0;
export const discussionsAreOpen: boolean =
  sourceIsPublic && siteConfig.launch.discussionsUrl.startsWith("https://github.com/");
export const analyticsIsActive: boolean = /^GTM-[A-Z0-9]{4,12}$/.test(siteConfig.measurement.gtmId);
export const adsAreActive: boolean = analyticsIsActive && siteConfig.measurement.ads;

/** An absolute URL on the production origin, for canonical links, sitemaps and Open Graph. */
export function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.url).toString();
}
