import { HeroSection } from "@/features/home/sections/HeroSection";
import { CoreValueSection } from "@/features/home/sections/CoreValueSection";
import { FeaturesGridSection } from "@/features/home/sections/FeaturesGridSection";
import { DevToolsSection } from "@/features/home/sections/DevToolsSection";
import { CodeExampleSection } from "@/features/home/sections/CodeExampleSection";
import { ArchitectureSection } from "@/features/home/sections/ArchitectureSection";
import { CTASection } from "@/features/home/sections/CTASection";

export default function MarketingPage() {
  return (
    <main>
      <HeroSection />
      <CoreValueSection />
      <FeaturesGridSection />
      <DevToolsSection />
      <CodeExampleSection />
      <ArchitectureSection />
      <CTASection />
    </main>
  );
}
