import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/config";

// The website's own pages. The documentation publishes its sitemap at /docs/sitemap.xml;
// robots.txt (written by deploy/assemble.sh) lists both once indexing is switched on.
export const dynamic = "force-static";

const pages: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/examples/", priority: 0.7 },
  { path: "/pricing/", priority: 0.6 },
  { path: "/open-source/", priority: 0.7 },
  { path: "/roadmap/", priority: 0.5 },
  { path: "/community/", priority: 0.5 },
  { path: "/support/", priority: 0.5 },
  { path: "/sponsor/", priority: 0.4 },
  { path: "/privacy/", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, priority }) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly",
    priority,
  }));
}
