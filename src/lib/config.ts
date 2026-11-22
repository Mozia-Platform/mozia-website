// Core's documentation ships in the Core repository (docs-site/) and is the canonical
// reference. The former GitHub Pages host (mozia-platform.github.io/mozia-docs) is not
// deployed, so nothing links there.
export const siteConfig = {
  maintenance: false,
  maintenanceEta: "Back in a few hours",
  links: {
    docs: "https://github.com/Mozia-Platform/mozia-core/tree/main/docs-site",
    github: "https://github.com/Mozia-Platform/mozia-core",
    exampleApp:
      "https://github.com/Mozia-Platform/mozia-core/blob/main/docs-site/guide/example-app.md",
    features:
      "https://github.com/Mozia-Platform/mozia-core/blob/main/docs-site/guide/features.md",
    sdks: "https://github.com/Mozia-Platform/mozia-core/tree/main/docs-site/sdks",
  },
} as const;
