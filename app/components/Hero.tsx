import React from "react";
import Image from "next/image";
import { Colors } from "@/constants/colors";
import {
  HeroFadeUp,
  HeroFadeIn,
  FloatingPhone,
  ScrollNavbar,
  CTAButton,
} from "./motion";

function Pill({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center gap-2 rounded-full px-4 py-2.5${className ? ` ${className}` : ""}`}
      style={{
        backgroundColor: "rgba(255, 255, 255, 0.68)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        border: "1px solid rgba(255, 255, 255, 0.55)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.07), inset 0 1px 0 rgba(255,255,255,0.95)",
      }}
    >
      <span style={{ color: "#f59e0b", fontSize: "11px" }}>✦</span>
      <span className="whitespace-nowrap text-[13px] font-medium" style={{ color: "#0f172a" }}>
        {children}
      </span>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-white">

      {/* Dashboard backdrop — dark stage for the phone */}
      <HeroFadeIn delay={0.6}>
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-60 right-60 top-[64%] overflow-hidden rounded-[28px] sm:left-40 sm:right-40"
          style={{ backgroundColor: "#0d1117" }}
        >
          {/* Amber glow — top-left, spending warmth */}
          <div
            className="absolute -left-20 -top-20 h-80 w-80 rounded-full blur-[90px]"
            style={{ backgroundColor: "#f59e0b", opacity: 0.22 }}
          />
          {/* Emerald glow — top-right, growth/savings */}
          <div
            className="absolute -right-16 -top-10 h-72 w-72 rounded-full blur-[80px]"
            style={{ backgroundColor: "#10b981", opacity: 0.18 }}
          />
          {/* Indigo glow — bottom-center, analytics depth */}
          <div
            className="absolute bottom-0 left-1/2 h-60 w-96 -translate-x-1/2 rounded-full blur-[80px]"
            style={{ backgroundColor: "#6366f1", opacity: 0.16 }}
          />

          {/* Abstract sparkline — upward trend at atmospheric opacity */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 600 220"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M0,180 C80,165 140,140 200,115 S310,65 390,40 S520,14 600,8"
              stroke="white"
              strokeWidth="1.5"
              opacity="0.07"
              strokeLinecap="round"
            />
            <path
              d="M0,200 C100,188 170,168 240,148 S360,108 440,82 S560,44 600,32"
              stroke="white"
              strokeWidth="1"
              opacity="0.04"
              strokeLinecap="round"
            />
          </svg>

          {/* Dot grid — dashboard texture */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.18) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
              opacity: 0.35,
            }}
          />
        </div>
      </HeroFadeIn>

      {/* Scroll-aware navbar */}
      <ScrollNavbar />

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 pb-0 pt-28 text-center sm:pt-32">

        {/* Badge */}
        <HeroFadeUp delay={0.05}>
          <p
            className="text-sm font-medium"
            style={{ color: Colors.light.textMuted }}
          >
            #1 Finance App &ensp;4.8 ★&ensp; across 300+ reviews
          </p>
        </HeroFadeUp>

        {/* Headline */}
        <HeroFadeUp delay={0.15}>
          <h1
            className="mt-5 text-[72px] font-black leading-[0.95] tracking-normal sm:text-[80px] md:text-[96px]"
            style={{ color: Colors.light.text }}
          >
            Know exactly
            <br />
            where it goes.
          </h1>
        </HeroFadeUp>

        {/* Sub-headline */}
        <HeroFadeUp delay={0.25}>
          <p
            className="mt-5 max-w-md text-base leading-relaxed sm:text-lg"
            style={{ color: Colors.light.textSecondary }}
          >
            CentRail auto-categorizes every expense and gives you honest
            insights into where your money really goes.
          </p>
        </HeroFadeUp>

        {/* CTAs */}
        <HeroFadeUp delay={0.35}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {/* App Store */}
            <CTAButton
              href="#"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg"
              style={{
                backgroundColor: Colors.light.primary,
                boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
              }}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.15-2.22 1.3-2.2 3.88.03 3.06 2.69 4.08 2.72 4.09-.03.07-.42 1.44-1.38 2.61M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11Z" />
              </svg>
              App Store
              <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </CTAButton>

            {/* Waitlist */}
            <CTAButton
              href="#"
              className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold"
              style={{
                borderColor: Colors.light.border,
                color: Colors.light.text,
              }}
            >
              Join the waitlist
            </CTAButton>
          </div>
        </HeroFadeUp>

        {/* iPhone 17 Pro mockup + floating bubbles */}
        <div className="relative mt-14 w-full">

          {/* Phone — centered; bubbles anchor off its edges */}
          <div className="relative mx-auto w-fit">

            {/* Left — 3 pills: close / recessed / close; alternating rotation */}
            <HeroFadeUp delay={0.42} className="absolute right-full top-8 mr-4 hidden lg:block">
              <Pill className="-rotate-[2deg]">Where did my money go?</Pill>
            </HeroFadeUp>
            <HeroFadeUp delay={0.54} className="absolute right-full top-52 mr-11 hidden lg:block">
              <Pill className="rotate-[1.5deg]">Am I on budget?</Pill>
            </HeroFadeUp>
            <HeroFadeUp delay={0.67} className="absolute right-full top-80 mr-5 hidden lg:block">
              <Pill className="-rotate-[1deg]">Track what Alex owes me</Pill>
            </HeroFadeUp>

            {/* Right — 2 pills only; asymmetric weight keeps left dominant */}
            <HeroFadeUp delay={0.48} className="absolute left-full top-24 ml-5 hidden lg:block">
              <Pill className="rotate-[2.5deg]">Compare with last month</Pill>
            </HeroFadeUp>
            <HeroFadeUp delay={0.61} className="absolute left-full top-64 ml-9 hidden lg:block">
              <Pill className="-rotate-[1.5deg]">How are my subscriptions?</Pill>
            </HeroFadeUp>

            <FloatingPhone>
              <Image
                src="/images/iphone-17-mockup-1777109138377.png"
                alt="CentRail app — home dashboard"
                width={320}
                height={652}
                priority
                className="w-65 drop-shadow-2xl sm:w-75"
              />
            </FloatingPhone>
          </div>
        </div>

        {/* Summary card — sits on the colorful backdrop below the phone */}
        <HeroFadeUp delay={0.85} className="mt-8 hidden pb-20 sm:block">
          <div
            className="rounded-3xl px-7 py-6 shadow-2xl"
            style={{
              backgroundColor: "white",
              border: "1px solid rgba(0,0,0,0.09)",
              width: 380,
            }}
          >
            <div className="mb-5 flex items-center gap-2.5">
              <span style={{ color: "#f59e0b", fontSize: "13px" }}>✦</span>
              <span
                className="text-base font-bold"
                style={{ color: "#0a0a0a" }}
              >
                This month at a glance
              </span>
            </div>
            <div className="space-y-3.5">
              {(
                [
                  { dot: "#3b82f6", text: "Monthly spend down 12% vs last month" },
                  { dot: "#10b981", text: "Budget on track for 4 of 5 categories" },
                  { dot: "#f59e0b", text: "17 recurring subscriptions tracked" },
                  { dot: "#8b5cf6", text: "Biggest mover: Food & Dining (+18%)" },
                ] as const
              ).map(({ dot, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: dot }}
                  />
                  <p
                    className="text-sm leading-snug"
                    style={{ color: "#46464b" }}
                  >
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </HeroFadeUp>
      </div>
    </section>
  );
}
