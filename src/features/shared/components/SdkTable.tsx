import { Status } from "@/components/ui/status";

// SDK availability, matched to the registries. Source: Core docs-site/sdks/index.md.
const sdks: { name: string; pkg?: string; status: "npm" | "pending" | "rest"; version?: string; install?: string }[] = [
  { name: "JavaScript", pkg: "@mozia/js", status: "npm", version: "0.3.0" },
  { name: "React Native", pkg: "@mozia/react-native", status: "npm", version: "0.2.0" },
  { name: "Flutter", status: "pending" },
  { name: "iOS (Swift)", status: "pending" },
  { name: "Android (Kotlin)", status: "pending" },
  { name: "CLI", pkg: "mozia-cli", status: "npm", version: "0.2.0", install: "npm install -g mozia-cli" },
  { name: "REST API", status: "rest" },
];

export function SdkTable() {
  return (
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
                {sdk.pkg && <div className="font-mono text-[0.8125rem] font-normal whitespace-nowrap text-ink-3">{sdk.pkg}</div>}
              </th>
              <td className="px-4 py-3">
                {sdk.status === "npm" && <Status tone="available">{sdk.version} on npm</Status>}
                {sdk.status === "pending" && (
                  <span className="whitespace-nowrap text-ink-2">Distribution being finalized</span>
                )}
                {sdk.status === "rest" && <span className="text-ink-2">Any HTTP client</span>}
              </td>
              <td className="px-4 py-3">
                {sdk.status === "npm" ? (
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
  );
}
