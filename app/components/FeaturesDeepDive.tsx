import Image from "next/image";
import { Colors } from "@/constants/colors";
import { FadeUp, SlideRight, CTAButton } from "./motion";

const bullets = [
  {
    iconBg: "#3b82f6",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.7} className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9.776c.112-.017.227-.026.344-.026h15.812c.117 0 .232.009.344.026m-16.5 0a2.25 2.25 0 0 0-1.883 2.542l.857 6a2.25 2.25 0 0 0 2.227 1.932H19.05a2.25 2.25 0 0 0 2.227-1.932l.857-6a2.25 2.25 0 0 0-1.883-2.542m-16.5 0V6A2.25 2.25 0 0 1 6 3.75h3.879a1.5 1.5 0 0 1 1.06.44l2.122 2.12a1.5 1.5 0 0 0 1.06.44H18A2.25 2.25 0 0 1 20.25 9v.776" />
      </svg>
    ),
    title: "Instant expense logging",
    description:
      "Pick a category, enter an amount — logged in seconds. Every expense goes exactly where you put it.",
  },
  {
    iconBg: "#111111",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.7} className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
      </svg>
    ),
    title: "Trends you can act on",
    description:
      "Monthly comparisons, biggest movers, and cumulative spend curves make patterns impossible to miss.",
  },
  {
    iconBg: "linear-gradient(135deg,#f59e0b,#ef4444,#8b5cf6)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.7} className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
      </svg>
    ),
    title: "Budgets that hold",
    description:
      "Live progress per category with a warning banner the moment you're close to your limit.",
  },
];

export function FeaturesDeepDive() {
  return (
    <section id="how-it-works" className="overflow-visible bg-white px-4 pb-24 sm:px-6 scroll-mt-20">

      {/* Headline — sits above the card on white */}
      <FadeUp className="pb-12 pt-20 text-center">
        <h2
          className="text-4xl font-black tracking-tight sm:text-5xl md:text-[64px] md:leading-none"
          style={{ color: Colors.light.text }}
        >
          Your money, finally
          <br />
          making sense.
        </h2>
      </FadeUp>

      {/* Card */}
      <div
        className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl"
        style={{ backgroundColor: Colors.light.glassBackground }}
      >
        <div className="grid items-end md:grid-cols-2 md:min-h-130">

          {/* Left — text content, each piece animates in separately */}
          <div className="p-8 sm:p-12 md:p-14">
            <FadeUp delay={0}>
              <h3
                className="text-xl font-bold leading-snug sm:text-2xl"
                style={{ color: Colors.light.text }}
              >
                Become the most aware person in the room
              </h3>
            </FadeUp>

            <FadeUp delay={0.1}>
              <p
                className="mt-3 text-sm leading-relaxed sm:text-base"
                style={{ color: Colors.light.textSecondary }}
              >
                Every expense logged your way, every trend surfaced, every subscription
                tracked — all in one app that gives you the full picture.
              </p>
            </FadeUp>

            {/* Bullets */}
            <div className="mt-8 space-y-6">
              {bullets.map((b, i) => (
                <FadeUp key={i} delay={0.2 + i * 0.1}>
                  <div className="flex items-start gap-4">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-sm"
                      style={{ background: b.iconBg }}
                    >
                      {b.icon}
                    </div>
                    <div>
                      <p
                        className="text-[15px] font-semibold"
                        style={{ color: Colors.light.text }}
                      >
                        {b.title}
                      </p>
                      <p
                        className="mt-0.5 text-sm leading-relaxed"
                        style={{ color: Colors.light.textMuted }}
                      >
                        {b.description}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>

            {/* CTA */}
            <FadeUp delay={0.55}>
              <div className="mt-10">
                <CTAButton
                  href="#"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                  style={{
                    backgroundColor: Colors.light.primary,
                    boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
                  }}
                >
                  Get the app
                  <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </CTAButton>
              </div>
            </FadeUp>
          </div>

          {/* Right — two phones */}
          <SlideRight className="relative h-full w-full  overflow-hidden">
            {/* Back phone — monthly comparison */}
            <div
              className="absolute z-10"
              style={{
                bottom: "20%",
                right: "-48%",
                transform: "rotate(-38deg)",
                transformOrigin: "bottom center",
              }}
            >
              <Image
                src="/images/monthly_comparison.png"
                alt=""
                aria-hidden
                width={340}
                height={694}
                className="w-72 opacity-75 rounded-[2.5rem]"
              />
            </div>

            {/* Front phone — home dashboard */}
            <div
              className="absolute z-20"
              style={{
                bottom: "-10%",
                right: "20%",
                transform: "rotate(-20deg)",
                transformOrigin: "bottom center",
              }}
            >
              <Image
                src="/images/home_page_dark.png"
                alt="CentRail app dashboard"
                width={380}
                height={776}
                className="w-80 rounded-[2.5rem]"
              />
            </div>
          </SlideRight>
        </div>
      </div>
    </section>
  );
}
