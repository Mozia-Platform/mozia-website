// NON-ACTIVE PREVIEW — NOT imported by the site, SEO metadata, or scripts/check-versions.mjs.
//
// This is the EXACT promotion the Mozia Platform 1.5.0 (Lifecycle Hooks) release will apply to
// release-manifest.ts. It is deliberately a separate file: the site and the version-consistency
// guard read ONLY release-manifest.ts, so this file changes nothing about the published website.
// DO NOT import it and DO NOT advertise 1.5.0 as available while it lives here. At release time,
// copy these values into release-manifest.ts (keeping its authoritative header), set `asOf` and the
// final Core release SHA, then re-run `npm run check`.
//
// Promotion diff from the active manifest (release-manifest.ts):
//   core.version        1.4.0 -> 1.5.0
//   core.sha            70e9e2c -> <final v1.5.0 release SHA>
//                       (lifecycle-hooks candidate feat/core-1.5.0-lifecycle-hooks @ c9e1c11)
//   core.tag            v1.4.0 -> v1.5.0
//   cli.version         0.4.0 -> 0.5.0
//   javascript.version  0.6.0 -> 0.7.0
//   reactNative         0.4.0  (unchanged — lifecycle hooks are server-only)
//   flutter/ios/android unchanged (1.2.1 / 1.2.0 / 1.2.0)
//   features.lifecycleHooks  planned -> beta
//   compatibility.upgradeFrom 1.3.0 -> 1.4.0
export const releaseManifestNext = {
  asOf: "TBD-AT-RELEASE",
  core: {
    version: "1.5.0",
    sha: "TBD-FINAL-RELEASE-SHA",
    repo: "Mozia-Platform/mozia-core",
    tag: "v1.5.0",
  },
  cli: { name: "mozia-cli", version: "0.5.0", registry: "npm" },
  sdks: {
    javascript: { name: "@mozia/js", version: "0.7.0", registry: "npm" },
    reactNative: { name: "@mozia/react-native", version: "0.4.0", registry: "npm" },
    flutter: { name: "mozia_flutter", version: "1.2.1", registry: "pub.dev" },
    ios: { name: "mozia-ios", version: "1.2.0", registry: "SwiftPM" },
    android: {
      name: "io.github.mozia-platform:mozia-android",
      version: "1.2.0",
      registry: "Maven Central",
    },
  },
  compatibility: {
    databases: ["PostgreSQL 16", "MySQL 8.4", "MariaDB 10.11", "MariaDB 11.4"],
    php: ["8.2", "8.4"],
    matrixCells: 8,
    upgradeFrom: "1.4.0",
    rollback: "destructive",
  },
  features: {
    push: "beta",
    realtime: "beta",
    search: "available-limited",
    webhooks: "beta",
    lifecycleHooks: "beta",
    cloudFunctions: "planned",
    cloud: "planned",
  },
} as const;
