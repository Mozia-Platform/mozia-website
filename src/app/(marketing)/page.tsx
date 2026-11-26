import { HeroSection } from "@/features/home/sections/HeroSection";
import { FeaturesSection } from "@/features/home/sections/FeaturesSection";
import { GetStartedSection } from "@/features/home/sections/GetStartedSection";
import { ClientsSection } from "@/features/home/sections/ClientsSection";

export default function MarketingPage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <GetStartedSection />
      <ClientsSection />
    </>
  );
}
