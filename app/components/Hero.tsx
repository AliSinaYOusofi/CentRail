import Image from "next/image";
import { Colors } from "@/constants/colors";
import {
  HeroFadeUp,
  HeroFadeIn,
  FloatingPhone,
  ScrollNavbar,
  CTAButton,
} from "./motion";

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-white">

      {/* Colorful split backdrop — sits behind phone bottom half */}
      <HeroFadeIn delay={0.6}>
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-40 right-40 top-[54%] overflow-hidden rounded-[28px] sm:left-40 sm:right-40"
        >
          {/* Left — muted steel blue */}
          <div
            className="absolute bottom-0 left-0 top-0 w-2/3"
            style={{ backgroundColor: "#6e808f" }}
          />
          {/* Right — muted olive green */}
          <div
            className="absolute bottom-0 right-0 top-0 w-1/2"
            style={{ backgroundColor: "#68775a" }}
          />
          {/* Soft bloom accents */}
          <div
            aria-hidden
            className="absolute -left-10 top-10 h-48 w-48 rounded-full blur-[60px]"
            style={{ backgroundColor: "#8ba0b0", opacity: 0.7 }}
          />
          <div
            aria-hidden
            className="absolute -right-10 top-16 h-48 w-48 rounded-full blur-[60px]"
            style={{ backgroundColor: "#7d9060", opacity: 0.7 }}
          />
          <div
            aria-hidden
            className="absolute bottom-0 left-1/4 h-32 w-64 rounded-full blur-[50px]"
            style={{ backgroundColor: "#91a5b5", opacity: 0.5 }}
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

        {/* iPhone 17 Pro mockup */}
        <div className="mt-14 flex justify-center">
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
    </section>
  );
}
