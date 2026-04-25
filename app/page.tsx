import type { Metadata } from "next";
import { HeroSection } from "./components/Hero";
import { FeatureShowcase } from "./components/FeatureShowcase";
import { FeaturesDeepDive } from "./components/FeaturesDeepDive";
import { FadeUp, ScaleUp } from "./components/motion";
import { FaqSection } from "./components/Faq";

export const metadata: Metadata = {
  title: "CentRail – Track every cent, every route.",
  description:
    "CentRail is a mobile-first expense tracker that auto-categorizes your spending, tracks every customer transaction, and gives you clear insights into where your money really goes.",
};

/* ─── Page ────────────────────────────────────────────────────────────── */

export default function Page() {
  const currentYear = new Date().getFullYear();

  return (
    <main className="min-h-screen overflow-x-hidden">
      {/* ── Hero ────────────────────────────────────────────────────── */}
      <HeroSection />

      {/* ── Feature Showcase ────────────────────────────────────── */}
      <FeatureShowcase />

      {/* ── Features Deep Dive ──────────────────────────────────── */}
      <FeaturesDeepDive />

      

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <FaqSection />

      {/* ── CTA banner ──────────────────────────────────────────────── */}
      
    </main>
  );
}
