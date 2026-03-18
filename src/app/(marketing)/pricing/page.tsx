"use client";

import { Container } from "@/features/shared/components/Container";
import { PricingHero } from "@/features/pricing/components/PricingHero";
import { PricingCards } from "@/features/pricing/components/PricingCards";
import { ComparisonTable } from "@/features/pricing/components/ComparisonTable";
import { PricingFAQ } from "@/features/pricing/components/PricingFAQ";

export default function PricingPage() {
  return (
    <div className="py-24">
      <Container>
        <PricingHero />
        <PricingCards />
        <ComparisonTable />
        <PricingFAQ />
      </Container>
    </div>
  );
}
