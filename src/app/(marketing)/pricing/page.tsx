import type { Metadata } from "next";
import { Container } from "@/features/shared/components/Container";
import { PricingHero } from "@/features/pricing/components/PricingHero";
import { PricingPlans } from "@/features/pricing/components/PricingPlans";
import { PricingFAQ } from "@/features/pricing/components/PricingFAQ";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Mozia Core is free and open source under Apache-2.0; you pay only for your own infrastructure. Mozia Cloud is coming soon.",
};

export default function PricingPage() {
  return (
    <>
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
