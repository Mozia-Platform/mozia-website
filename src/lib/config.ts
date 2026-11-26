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
  // Used only when launch.sourcePublic is true. Core's documentation ships in the Core
  // repository (docs-site/); the former GitHub Pages docs host is not deployed.
  links: {
    docs: "https://github.com/Mozia-Platform/mozia-core/tree/main/docs-site",
    github: "https://github.com/Mozia-Platform/mozia-core",
    quickStart:
      "https://github.com/Mozia-Platform/mozia-core/blob/main/docs-site/guide/quick-start.md",
    exampleApp:
      "https://github.com/Mozia-Platform/mozia-core/blob/main/docs-site/guide/example-app.md",
    features:
      "https://github.com/Mozia-Platform/mozia-core/blob/main/docs-site/guide/features.md",
    sdks: "https://github.com/Mozia-Platform/mozia-core/tree/main/docs-site/sdks",
  },
  coreCloneUrl: "https://github.com/Mozia-Platform/mozia-core.git",
} as const;

export const sourceIsPublic: boolean = siteConfig.launch.sourcePublic;
