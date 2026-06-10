import Image from "next/image";
import { FadeUp, ScaleUp, CTAButton } from "./motion";

const trust = [
  "Free to download",
  "Account required to sync",
  "Your data stays on your device until you sync it manually",
];

export function FinalCTA() {
  return (
    <section id="download" className="bg-white px-4 py-6 sm:px-6 scroll-mt-20">
      <ScaleUp>
        <div
          className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl px-8 py-20 sm:px-14 sm:py-28"
          style={{ backgroundColor: "#000000" }}
        >
          {/* Subtle radial glow — purely decorative */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(255,255,255,0.04) 0%, transparent 70%)",
            }}
          />

          {/* Decorative phone — category expenses, peeking bottom-right */}
          {/* <div
            aria-hidden
            className="pointer-events-none absolute bottom-40 right-10 z-0 hidden sm:block"
            style={{ transform: "rotate(12deg) translate(20%, 30%)" }}
          >
            <Image
              src="/images/category_expenses.png"
              alt=""
              width={280}
              height={560}
              className="w-52 rounded-[2.5rem] opacity-20 md:w-64"
            />
          </div> */}

          <div className="relative z-10 flex flex-col items-center text-center">

            {/* App icon */}
            <FadeUp delay={0.05}>
              <Image
                src="/logo/logo.PNG"
                alt="CentRail"
                width={72}
                height={72}
                className="mb-8 h-16 w-16 rounded-2xl object-contain shadow-xl sm:h-18 sm:w-18"
              />
            </FadeUp>

            {/* Headline */}
            <FadeUp delay={0.12}>
              <h2
                className="max-w-2xl text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl md:text-7xl"
                style={{ color: "rgba(255,255,255,0.95)" }}
              >
                Stop guessing.
                <br />
                <span style={{ color: "rgba(255,255,255,0.35)" }}>
                  Start knowing.
                </span>
              </h2>
            </FadeUp>

            {/* Sub-copy */}
            <FadeUp delay={0.2}>
              <p
                className="mt-6 max-w-md text-base leading-relaxed sm:text-lg"
                style={{ color: "rgba(255,255,255,0.42)" }}
              >
                Every expense logged your way, every trend surfaced, every month
                understood. CentRail turns your spending into something you can
                actually act on.
              </p>
            </FadeUp>

            {/* CTAs */}
            <FadeUp delay={0.28}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                {/* App Store — primary */}
                <CTAButton
                  href="https://apps.apple.com/app/centrail/id6760421151"
                  className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-black shadow-lg"
                  style={{
                    backgroundColor: "#ffffff",
                    boxShadow: "0 0 0 1px rgba(255,255,255,0.12), 0 8px 32px rgba(0,0,0,0.4)",
                  }}
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.15-2.22 1.3-2.2 3.88.03 3.06 2.69 4.08 2.72 4.09-.03.07-.42 1.44-1.38 2.61M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11Z" />
                  </svg>
                  Download on App Store
                </CTAButton>

                {/* Google Play — secondary */}
                {/* <CTAButton
                  href="#"
                  className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.08)",
                    color: "rgba(255,255,255,0.75)",
                    border: "1px solid rgba(255,255,255,0.12)",
                  }}
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor">
                    <path d="m3.18 23.76 9.45-9.45-2.15-2.15-7.3 11.6Zm14.72-10.63-3.03-1.75-2.42 2.42 2.42 2.43 3.06-1.77c.87-.51.87-1.82-.03-2.33ZM3 .37 12.6 9.97l-2.15 2.15L3 .37Zm8.75 9.85 2.94-2.94-3.03-1.74C10.78 5.03 9.5 5.54 9.5 6.5v10.97c0 .97 1.28 1.48 2.16.97l3.03-1.74-2.94-2.94-.97-.97.97-.57Z" />
                  </svg>
                  Get it on Google Play
                </CTAButton> */}
              </div>
            </FadeUp>

            {/* Trust signals */}
            <FadeUp delay={0.36}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                {trust.map((t) => (
                  <span
                    key={t}
                    className="flex items-center gap-1.5 text-[12px]"
                    style={{ color: "rgba(255,255,255,0.25)" }}
                  >
                    <svg viewBox="0 0 12 12" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 6l3 3 5-5" />
                    </svg>
                    {t}
                  </span>
                ))}
              </div>
            </FadeUp>

          </div>
        </div>
      </ScaleUp>
    </section>
  );
}
