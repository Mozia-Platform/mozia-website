import { Status } from "@/components/ui/status";
import { siteConfig } from "@/lib/config";
import { releaseManifest } from "@/lib/release-manifest";

// SDK availability, matched to the registries (npm, pub.dev, the SwiftPM tag, Maven Central).
// All are published and installable now; the source repositories open at public launch.
// Versions come from the release manifest (single source of truth); Source: mozia-docs
// sdks/index.md.
const { sdks: m, cli, core } = releaseManifest;
const sdks: {
  name: string;
  pkg?: string;
  npm?: string;
  status: "npm" | "registry" | "pending" | "rest";
  registry?: string;
  version?: string;
  install?: string;
}[] = [
  { name: "JavaScript", pkg: m.javascript.name, npm: siteConfig.npm.js, status: "npm", version: m.javascript.version },
  { name: "React Native", pkg: m.reactNative.name, npm: siteConfig.npm.reactNative, status: "npm", version: m.reactNative.version },
  { name: "Flutter", pkg: m.flutter.name, npm: siteConfig.registries.flutter, status: "registry", registry: m.flutter.registry, version: m.flutter.version, install: `flutter pub add ${m.flutter.name}` },
  { name: "iOS (Swift)", pkg: "Mozia-Platform/mozia-ios", npm: siteConfig.registries.ios, status: "registry", registry: m.ios.registry, version: m.ios.version, install: `from: "${m.ios.version}" (Swift Package Manager)` },
  { name: "Android (Kotlin)", pkg: m.android.name, npm: siteConfig.registries.android, status: "registry", registry: m.android.registry, version: m.android.version, install: `${m.android.name}:${m.android.version}` },
  { name: "CLI", pkg: cli.name, npm: siteConfig.npm.cli, status: "npm", version: cli.version, install: `npm install -g ${cli.name}` },
  { name: "REST API", status: "rest" },
];

export function SdkTable() {
  return (
    <div>
      <div
        className="overflow-x-auto rounded-lg border border-line bg-surface"
        role="region"
        aria-label="SDK availability"
        tabIndex={0}
      >
      <table className="w-full min-w-[40rem] text-left text-[0.9375rem]">
        <thead>
          <tr className="border-b border-line bg-bg-alt text-sm text-ink-2">
            <th scope="col" className="h-11 px-4 font-semibold">
              Client
            </th>
            <th scope="col" className="h-11 px-4 font-semibold">
              Status
            </th>
            <th scope="col" className="h-11 px-4 font-semibold">
              Install
            </th>
          </tr>
        </thead>
        <tbody>
          {sdks.map((sdk) => (
            <tr key={sdk.name} className="border-b border-divider last:border-0">
              <th scope="row" className="px-4 py-3 font-semibold whitespace-nowrap text-ink-1">
                {sdk.name}
                {sdk.pkg && (
                  <div className="font-mono text-[0.8125rem] font-normal whitespace-nowrap text-ink-3">
                    {sdk.npm ? (
                      <a href={sdk.npm} target="_blank" rel="noopener noreferrer" className="mz-link">
                        {sdk.pkg}
                        <span className="sr-only"> on {sdk.registry ?? "npm"} (opens in a new tab)</span>
                      </a>
                    ) : (
                      sdk.pkg
                    )}
                  </div>
                )}
              </th>
              <td className="px-4 py-3">
                {sdk.status === "npm" && (
                  <Status tone="available">{sdk.version} — published on npm</Status>
                )}
                {sdk.status === "registry" && (
                  <Status tone="available">
                    {sdk.version} — published on {sdk.registry}
                  </Status>
                )}
                {sdk.status === "pending" && (
                  <span className="whitespace-nowrap text-ink-2">Distribution being finalized</span>
                )}
                {sdk.status === "rest" && <span className="text-ink-2">Any HTTP client</span>}
              </td>
              <td className="px-4 py-3">
                {sdk.status === "npm" || sdk.status === "registry" ? (
                  <span className="font-mono text-[0.8125rem] whitespace-nowrap text-ink-1">
                    {sdk.install ?? `npm install ${sdk.pkg}`}
                  </span>
                ) : (
                  <span className="text-ink-3">{sdk.status === "rest" ? "Nothing to install" : "Not yet"}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
        </table>
      </div>
      <p className="mt-3 text-[0.8125rem] text-ink-3">
        Each client keeps its own version and targets the same Mozia Core {core.version} REST API.
      </p>
    </div>
  );
}
