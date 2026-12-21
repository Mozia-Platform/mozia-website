#!/usr/bin/env node
// Version-consistency guard.
//
// Fails the build when a CURRENT-release claim in the site source (or, with paths passed,
// the built static export) diverges from the single source of truth,
// src/lib/release-manifest.ts.
//
// It deliberately does NOT flag every version-shaped number. Historical, minimum-supported
// and migration-source references are legitimate and are left alone:
//   - "upgrade from 1.2.0", "migrate from ...", "rollback" context  -> migration source
//   - PHP 8.2 / 8.4, PostgreSQL 16, MySQL 8.4, MariaDB 10.11 / 11.4  -> supported runtimes
//   - dependency versions in package.json / lockfiles                -> not product claims
//
// What it checks:
//   1. "(Mozia )Core X.Y[.Z]" in prose must match the manifest Core major.minor,
//      unless the line is clearly a migration-source / changelog reference.
//   2. A published package name followed by a version ("@mozia/js 0.5.0",
//      "mozia-cli 0.3.0", "mozia_flutter 1.2.1", ...) must match the manifest version.
//
// Usage:
//   node scripts/check-versions.mjs [path ...]   (default: src + README.md)
// Exit 0 = consistent, 1 = at least one divergence.

import { readFileSync, readdirSync, statSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join, relative, extname } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");

const { releaseManifest: M } = await import(
  pathToFileURL(join(root, "src/lib/release-manifest.ts")).href
);

const coreMajorMinor = M.core.version.split(".").slice(0, 2).join(".");

// Published package name -> expected current version.
const pkgVersions = new Map([
  [M.cli.name, M.cli.version],
  ...Object.values(M.sdks).map((s) => [s.name, s.version]),
]);

const SCAN_EXT = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".md", ".mdx", ".json", ".html"]);
const SKIP_DIR = new Set(["node_modules", ".next", ".git", "out"]);

function collect(target, acc) {
  const st = statSync(target);
  if (st.isDirectory()) {
    for (const entry of readdirSync(target)) {
      // Skip build/vendor dirs when they appear nested; an explicitly passed root
      // (e.g. `out`) is still scanned.
      if (SKIP_DIR.has(entry)) continue;
      collect(join(target, entry), acc);
    }
  } else if (SCAN_EXT.has(extname(target))) {
    acc.push(target);
  }
}

const inputs =
  process.argv.slice(2).length > 0
    ? process.argv.slice(2).map((p) => join(process.cwd(), p))
    : [join(root, "src"), join(root, "README.md")];

const files = [];
for (const input of inputs) {
  try {
    collect(input, files);
  } catch {
    // Skip a path that does not exist (e.g. README.md absent, or an export dir not built).
  }
}

// A line is a legitimate non-current reference when it talks about upgrading/migrating
// from an older release, or is explicitly marked as historical.
const MIGRATION_CONTEXT = /upgrade|migrat|rollback|changelog|previous|historical|release-manifest/i;
// "Core X.Y" but not a decimal like "Core 2.4" inside unrelated prose: require a Mozia-ish
// subject nearby. We anchor on the literal word "Core".
const CORE_CLAIM = /\bCore (\d+\.\d+(?:\.\d+)?)/g;

const problems = [];

for (const file of files) {
  let text;
  try {
    text = readFileSync(file, "utf8");
  } catch {
    continue;
  }
  const rel = relative(root, file);
  const lines = text.split("\n");

  lines.forEach((line, i) => {
    const lineNo = i + 1;

    // (1) Core marketing version.
    for (const match of line.matchAll(CORE_CLAIM)) {
      const found = match[1];
      const foundMajorMinor = found.split(".").slice(0, 2).join(".");
      if (foundMajorMinor !== coreMajorMinor && !MIGRATION_CONTEXT.test(line)) {
        problems.push(
          `${rel}:${lineNo}  Core ${found} — expected Core ${M.core.version} (manifest)`,
        );
      }
    }

    // (2) Published package versions.
    for (const [name, version] of pkgVersions) {
      // name followed by optional separators then a semver.
      const re = new RegExp(
        `${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[^0-9]{0,12}?(\\d+\\.\\d+\\.\\d+)`,
        "g",
      );
      for (const match of line.matchAll(re)) {
        if (match[1] !== version && !MIGRATION_CONTEXT.test(line)) {
          problems.push(
            `${rel}:${lineNo}  ${name} ${match[1]} — expected ${version} (manifest)`,
          );
        }
      }
    }
  });
}

// (3) Feature-claim consistency (maturity vs introduction version). Prevents a released
//     feature from being described as Planned/unavailable, and stops a historical
//     introduction version from being overwritten by the latest release number.
const cmpSemver = (a, b) => {
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    if ((pa[i] ?? 0) !== (pb[i] ?? 0)) return (pa[i] ?? 0) - (pb[i] ?? 0);
  }
  return 0;
};
const RELEASED = new Set(["stable", "beta", "available-limited"]);
// VERIFIED release history: the Core version that FIRST shipped each feature, cross-checked
// against the Core CHANGELOG / release tags (not derived from the current manifest version).
// The guard pins the manifest's introduction versions to these facts, so a historical value
// can never be silently changed or overwritten by the latest release number.
const RELEASE_HISTORY = {
  realtime: "1.0.0",
  search: "1.0.0",
  push: "1.3.0",
  webhooks: "1.4.0",
  lifecycleHooks: "1.5.0",
  functions: "1.6.0",
  advancedRecordAuth: "1.7.0",
};
const features = M.features ?? {};
const newInRelease = [...(M.newInRelease ?? [])].sort();
const introducedThisRelease = [];
for (const [key, want] of Object.entries(RELEASE_HISTORY)) {
  const got = features[key]?.introduced;
  if (got !== want) {
    problems.push(
      `release-manifest features.${key}: introduced ${got ?? "(missing)"} — expected ${want} per verified release history`,
    );
  }
}
for (const [key, f] of Object.entries(features)) {
  const where = `release-manifest features.${key}`;
  if (f.introduced !== undefined) {
    if (!/^\d+\.\d+\.\d+$/.test(f.introduced)) {
      problems.push(`${where}: introduced "${f.introduced}" is not a semver`);
    } else {
      if (cmpSemver(f.introduced, M.core.version) > 0) {
        problems.push(`${where}: introduced ${f.introduced} is ahead of the current Core ${M.core.version}`);
      }
      if (cmpSemver(f.introduced, M.core.version) === 0) introducedThisRelease.push(key);
    }
    if (f.status === "planned") {
      problems.push(`${where}: has introduced ${f.introduced} but status "planned" — a released feature cannot be Planned`);
    }
  }
  if ((f.status === "planned" || f.status === "disabled") && f.introduced !== undefined) {
    problems.push(`${where}: status "${f.status}" must not carry an introduced version`);
  }
  if (RELEASED.has(f.status) && f.introduced === undefined) {
    problems.push(`${where}: released status "${f.status}" must declare an introduced version`);
  }
}
// The set of features introduced in the current release must equal the declared newInRelease.
const gotNew = introducedThisRelease.sort();
if (JSON.stringify(gotNew) !== JSON.stringify(newInRelease)) {
  problems.push(
    `release-manifest: features introduced in Core ${M.core.version} are [${gotNew.join(", ")}] ` +
      `but newInRelease is [${newInRelease.join(", ")}] — a historical introduction version may ` +
      `have been overwritten by the latest release, or newInRelease is out of date`,
  );
}

if (problems.length > 0) {
  console.error("check-versions: FAILED — stale current-release references:");
  for (const p of problems) console.error(`  ${p}`);
  console.error(
    `\nUpdate the copy to match src/lib/release-manifest.ts, or (for a genuine ` +
      `historical/migration reference) phrase it with upgrade/migration context.`,
  );
  process.exit(1);
}

console.log(
  `check-versions: OK — ${files.length} files consistent with Core ${M.core.version} ` +
    `(js ${M.sdks.javascript.version}, rn ${M.sdks.reactNative.version}, ` +
    `flutter ${M.sdks.flutter.version}, ios ${M.sdks.ios.version}, ` +
    `android ${M.sdks.android.version}, cli ${M.cli.version}).`,
);
