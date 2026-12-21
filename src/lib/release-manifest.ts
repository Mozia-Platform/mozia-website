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
    version: "1.7.1",
    sha: "39cf50b",
    repo: "Mozia-Platform/mozia-core",
    // The git tag the Quick Start clones and the release page links to.
    tag: "v1.7.1",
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
  // Feature maturity, kept SEPARATE from the current release version. Each entry tracks:
  //   status      "stable" | "beta" | "available-limited" | "planned" | "disabled"
  //   introduced  the Core version that FIRST shipped the feature (NOT the latest release)
  //   note        a short availability/configuration requirement
  // Rules enforced by scripts/check-versions.mjs:
  //   - a feature with `introduced` set is RELEASED, so its status may never be "planned";
  //   - `introduced` must be <= the current core.version;
  //   - the set of features whose `introduced` === core.version must equal `newInRelease`
  //     below — this stops a historical introduction version from being overwritten by the
  //     latest release number, and stops a genuinely new feature from being mislabelled.
  features: {
    realtime: { label: "Realtime LiveQuery", status: "beta", introduced: "1.0.0", note: "Best-effort; needs a Pusher-protocol server (e.g. Reverb)." },
    search: { label: "Search", status: "available-limited", introduced: "1.0.0", note: "Substring and limited regex; see Data." },
    push: { label: "Push notifications", status: "beta", introduced: "1.3.0", note: "Disabled by default; server-side only (needs a provider + server key)." },
    webhooks: { label: "Webhooks", status: "beta", introduced: "1.4.0", note: "Outbound HMAC-signed, SSRF-protected record-change delivery; at-least-once; server-side." },
    lifecycleHooks: { label: "Lifecycle Hooks", status: "beta", introduced: "1.5.0", note: "External, event-driven HTTP hooks; after-hooks at-least-once." },
    functions: { label: "OSS Functions Runtime", status: "beta", introduced: "1.6.0", note: "External/out-of-process (gVisor); disabled by default." },
    advancedRecordAuth: { label: "Advanced Record Authorization", status: "beta", introduced: "1.7.0", note: "Per-collection access_policy; opt-in / off by default." },
    // Legacy in-process Cloud Code is DISABLED (503 CLOUD_CODE_DISABLED) — NOT the same as the
    // external Lifecycle Hooks (1.5.0) or the OSS Functions Runtime (1.6.0), which DO ship.
    legacyCloudCode: { label: "Legacy in-process Cloud Code", status: "disabled", note: "Refused by the API and the client SDKs (503 CLOUD_CODE_DISABLED)." },
    // Mozia Cloud is a SEPARATE planned hosted product, distinct from self-hosted Core.
    cloud: { label: "Mozia Cloud", status: "planned", note: "Hosted Mozia; separate from self-hosted Core; coming soon." },
  },
  // Features whose `introduced` equals the current release. The guard requires this to match
  // exactly, so historical introduction versions can never be overwritten by the latest number.
  // 1.7.1 is a DX/security release — it introduces no new feature (the editor is a management UI
  // for the existing 1.7.0 access_policy), so this is empty.
  newInRelease: [],
} as const;

export type FeatureStatus = "stable" | "beta" | "available-limited" | "planned" | "disabled";

export type ReleaseManifest = typeof releaseManifest;

/** A short human label for an SDK/CLI entry, e.g. "@mozia/js 0.9.0". */
export function pkgLabel(entry: { name: string; version: string }): string {
  return `${entry.name} ${entry.version}`;
}
