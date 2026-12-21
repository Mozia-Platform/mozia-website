// Single source of truth for the CURRENT published Mozia versions.
//
// This mirrors the authoritative release manifest (Mozia-Platform release process).
// When a component ships a new release, update it HERE and the site, SEO metadata and
// the scripts/check-versions.mjs guard all follow. Do NOT hard-code a current-release
// version anywhere else.
//
// What this file governs: the version that is live on each registry right now.
// What it does NOT govern (keep those literal where they appear): minimum-supported
// runtimes (PHP, database engines), migration-source versions, and historical or
// changelog references.
export const releaseManifest = {
  asOf: "2026-12-21",
  core: {
    version: "1.7.0",
    sha: "d50aa53",
    repo: "Mozia-Platform/mozia-core",
    // The git tag the Quick Start clones and the release page links to.
    tag: "v1.7.0",
  },
  cli: { name: "mozia-cli", version: "0.7.0", registry: "npm" },
  sdks: {
    javascript: { name: "@mozia/js", version: "0.9.0", registry: "npm" },
    reactNative: { name: "@mozia/react-native", version: "0.4.0", registry: "npm" },
    flutter: { name: "mozia_flutter", version: "1.2.1", registry: "pub.dev" },
    ios: { name: "mozia-ios", version: "1.2.0", registry: "SwiftPM" },
    android: {
      name: "io.github.mozia-platform:mozia-android",
      version: "1.2.0",
      registry: "Maven Central",
    },
  },
  // Minimum-supported runtimes and qualified database engines. These are ranges the
  // current Core release supports, not "current versions" — treated separately by the
  // version-consistency check.
  compatibility: {
    databases: ["PostgreSQL 16", "MySQL 8.4", "MariaDB 10.11", "MariaDB 11.4"],
    php: ["8.2", "8.4"],
    matrixCells: 8,
    upgradeFrom: "1.4.0",
    rollback: "destructive",
  },
  // Feature availability. "beta" ships but is disabled by default; "planned" is not in
  // Core yet. The site must not advertise a "planned" feature as released.
  features: {
    push: "beta",
    realtime: "beta",
    search: "available-limited",
    webhooks: "beta",
    lifecycleHooks: "beta",
    functions: "beta",
    cloudFunctions: "planned",
    cloud: "planned",
  },
} as const;

export type ReleaseManifest = typeof releaseManifest;

/** A short human label for an SDK/CLI entry, e.g. "@mozia/js 0.9.0". */
export function pkgLabel(entry: { name: string; version: string }): string {
  return `${entry.name} ${entry.version}`;
}
