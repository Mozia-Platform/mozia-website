import { Status } from "@/components/ui/status";
import { siteConfig } from "@/lib/config";

// SDK availability, matched to the registries (npm, pub.dev, the SwiftPM tag, Maven Central).
// All are published and installable now; the source repositories open at public launch.
// Source: mozia-docs sdks/index.md.
const sdks: {
  name: string;
  pkg?: string;
  npm?: string;
  status: "npm" | "registry" | "pending" | "rest";
  registry?: string;
  version?: string;
  install?: string;
}[] = [
  { name: "JavaScript", pkg: "@mozia/js", npm: siteConfig.npm.js, status: "npm", version: "0.4.0" },
  { name: "React Native", pkg: "@mozia/react-native", npm: siteConfig.npm.reactNative, status: "npm", version: "0.3.0" },
  { name: "Flutter", pkg: "mozia_flutter", npm: siteConfig.registries.flutter, status: "registry", registry: "pub.dev", version: "1.1.0", install: "flutter pub add mozia_flutter" },
  { name: "iOS (Swift)", pkg: "Mozia-Platform/mozia-ios", npm: siteConfig.registries.ios, status: "registry", registry: "SwiftPM", version: "1.1.0", install: "from: \"1.1.0\" (Swift Package Manager)" },
  { name: "Android (Kotlin)", pkg: "io.github.mozia-platform:mozia-android", npm: siteConfig.registries.android, status: "registry", registry: "Maven Central", version: "1.1.0", install: "io.github.mozia-platform:mozia-android:1.1.0" },
  { name: "CLI", pkg: "mozia-cli", npm: siteConfig.npm.cli, status: "npm", version: "0.2.0", install: "npm install -g mozia-cli" },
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
        Android 1.1.0 fixes a record-receipt null-pointer error. It is a source-compatible
        update; re-resolve dependencies and rebuild to pick it up.
      </p>
    </div>
  );
}
