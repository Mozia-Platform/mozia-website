import type { Metadata } from "next";
import { Container } from "@/features/shared/components/Container";
import { PricingHero } from "@/features/pricing/components/PricingHero";
import { PricingPlans } from "@/features/pricing/components/PricingPlans";
import { PricingFAQ } from "@/features/pricing/components/PricingFAQ";
import { JsonLd } from "@/features/shared/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description:
    "Mozia Core is free and open source under Apache-2.0; you pay only for your own infrastructure. Mozia Cloud, a hosted option, is coming soon.",
  path: "/pricing/",
});

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Pricing", path: "/pricing/" }])} />
      <PricingHero />
      <Container className="py-16 lg:py-20">
        <PricingPlans />
      </Container>
      <Container className="pb-20 lg:pb-30">
        <PricingFAQ />
      </Container>
    </>
  );
}
