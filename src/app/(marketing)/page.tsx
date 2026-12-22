import type { Metadata } from "next";
import { HeroSection } from "@/features/home/sections/HeroSection";
import { FeaturesSection } from "@/features/home/sections/FeaturesSection";
import { ArchitectureSection } from "@/features/home/sections/ArchitectureSection";
import { DashboardSection } from "@/features/home/sections/DashboardSection";
import { GetStartedSection } from "@/features/home/sections/GetStartedSection";
import { ClientsSection } from "@/features/home/sections/ClientsSection";
import { JsonLd } from "@/features/shared/components/JsonLd";
import { siteConfig } from "@/lib/config";
import { organizationJsonLd, pageMetadata, softwareJsonLd, websiteJsonLd } from "@/lib/seo";

const home = pageMetadata({
  title: "Open-source, self-hosted Backend-as-a-Service",
  description: siteConfig.description,
  path: "/",
});

export const metadata: Metadata = {
  ...home,
  // The home page uses the full title, without the "— Mozia" template suffix.
  title: { absolute: "Mozia — Open-source, self-hosted Backend-as-a-Service" },
};

export default function MarketingPage() {
  return (
    <>
      <JsonLd data={[organizationJsonLd(), websiteJsonLd(), softwareJsonLd()]} />
      <HeroSection />
      <FeaturesSection />
      <ArchitectureSection />
      <DashboardSection />
      <GetStartedSection />
      <ClientsSection />
    </>
  );
}
