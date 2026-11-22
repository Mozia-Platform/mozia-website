"use client";

import { Container } from "@/features/shared/components/Container";
import { PricingHero } from "@/features/pricing/components/PricingHero";
import { PricingFAQ } from "@/features/pricing/components/PricingFAQ";

export default function PricingPage() {
  return (
    <div className="py-24">
      <Container>
        <PricingHero />
        <PricingFAQ />
      </Container>
    </div>
  );
}
