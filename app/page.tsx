import { HeroSection } from "./components/Hero";
import { FeatureShowcase } from "./components/FeatureShowcase";
import { Benefits } from "./components/Benefits";
import { Pricing } from "./components/Pricing";
import { FaqSection } from "./components/Faq";
import { FinalCTA } from "./components/FinalCTA";

export default function Page() {
  return (
    <main className="landing">
      <HeroSection />
      <Benefits />
      <FeatureShowcase />
      <Pricing />
      <FaqSection />
      <FinalCTA />
    </main>
  );
}
