// Single launch switch. Every Mozia repository is private until public launch, and the
// Core documentation is not hosted publicly yet. While `launch.sourcePublic` is false,
// nothing on the site may present GitHub source or docs as reachable: those mentions
// render as plain text (see SourceStatus / LaunchLink). Flip it at launch.
export const siteConfig = {
  maintenance: false,
  maintenanceEta: "Back in a few hours",
  launch: {
    sourcePublic: false,
  },
  launchNotice: "Source code and documentation open at public launch.",
  // Used only when launch.sourcePublic is true. The documentation lives in
  // Mozia-Platform/mozia-docs; these point at its source on GitHub until a docs host is chosen.
  links: {
    docs: "https://github.com/Mozia-Platform/mozia-docs",
    github: "https://github.com/Mozia-Platform/mozia-core",
    quickStart:
      "https://github.com/Mozia-Platform/mozia-docs/blob/main/docs/guide/quick-start.md",
    exampleApp:
      "https://github.com/Mozia-Platform/mozia-docs/blob/main/docs/guide/example-app.md",
    features:
      "https://github.com/Mozia-Platform/mozia-docs/blob/main/docs/guide/features.md",
    sdks: "https://github.com/Mozia-Platform/mozia-docs/tree/main/docs/sdks",
  },
  coreCloneUrl: "https://github.com/Mozia-Platform/mozia-core.git",
} as const;

export const sourceIsPublic: boolean = siteConfig.launch.sourcePublic;
