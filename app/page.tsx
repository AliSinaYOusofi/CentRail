import type { Metadata } from "next";
import { HeroSection } from "./components/Hero";
import { FeatureShowcase } from "./components/FeatureShowcase";
import { FeaturesDeepDive } from "./components/FeaturesDeepDive";
import { ProblemBar } from "./components/ProblemBar";
import { ComparisonDeepDive } from "./components/ComparisonDeepDive";
import { FaqSection } from "./components/Faq";
import { FinalCTA } from "./components/FinalCTA";

export const metadata: Metadata = {
  title: "CentRail – Track every cent, every route.",
  description:
    "CentRail is a mobile-first expense tracker that lets you log and categorize every expense, track customer transactions, and get clear insights into where your money really goes.",
};

/* ─── Page ────────────────────────────────────────────────────────────── */

export default function Page() {
  return (
    <main
      className="min-h-screen overflow-hidden bg-white"
      style={{ borderBottomLeftRadius: "2.5rem", borderBottomRightRadius: "2.5rem" }}
    >
      {/* ── Hero ────────────────────────────────────────────────────── */}
      <HeroSection />

      {/* ── Problem Bar ─────────────────────────────────────────── */}
      <ProblemBar />

      {/* ── Feature Showcase ────────────────────────────────────── */}
      <FeatureShowcase />

      {/* ── Features Deep Dive ──────────────────────────────────── */}
      <FeaturesDeepDive />

      

      {/* ── Comparison Deep-Dive ────────────────────────────────────── */}
      <ComparisonDeepDive />

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <FaqSection />

      {/* ── Final CTA ───────────────────────────────────────────────── */}
      <FinalCTA />
    </main>
  );
}
