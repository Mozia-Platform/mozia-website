import type { Metadata } from "next";
import { absoluteUrl, siteConfig, sourceIsPublic } from "@/lib/config";
import { releaseManifest } from "@/lib/release-manifest";

// Metadata and structured data for the marketing pages. Every value here is something the
// site can back up: no ratings, reviews, user counts or prices beyond "free".

export const socialImage = {
  url: "/brand/mozia-social.png",
  width: 1200,
  height: 630,
  alt: "Mozia — Your Backend. Your Database. Your Hosting.",
};

/** Per-page metadata: a unique title and description, the canonical URL and social cards. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: "en_GB",
      url: path,
      title: `${title} — ${siteConfig.name}`,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${siteConfig.name}`,
      description,
      images: [socialImage.url],
    },
  };
}

const organizationId = absoluteUrl("/#organization");

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/apple-icon.png"),
    email: siteConfig.contactEmail,
    founder: { "@type": "Person", name: siteConfig.owner },
    ...(sourceIsPublic ? { sameAs: ["https://github.com/Mozia-Platform"] } : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: siteConfig.name,
    url: absoluteUrl("/"),
    description: siteConfig.description,
    inLanguage: "en-GB",
    publisher: { "@id": organizationId },
  };
}

export function softwareJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Mozia Core",
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: "Backend-as-a-Service",
    operatingSystem: "Linux (Docker), or any OS with PHP 8.2+ and PostgreSQL 16, MySQL 8.4 or MariaDB 10.11/11.4",
    softwareVersion: releaseManifest.core.version,
    description: siteConfig.description,
    url: absoluteUrl("/"),
    license: "https://www.apache.org/licenses/LICENSE-2.0",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@id": organizationId },
  };
}

export function sourceCodeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: "Mozia Core",
    codeRepository: siteConfig.links.github,
    programmingLanguage: ["PHP", "TypeScript"],
    runtimePlatform: "PHP 8.2+",
    license: "https://www.apache.org/licenses/LICENSE-2.0",
    version: releaseManifest.core.version,
    publisher: { "@id": organizationId },
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
