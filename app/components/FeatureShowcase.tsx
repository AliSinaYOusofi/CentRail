import Image from "next/image";
import { Colors } from "@/constants/colors";
import { FadeUp, SlideRight, StaggerGrid, StaggerItem, CTAButton } from "./motion";
import { RotatingScreenshot } from "./RotatingScreenshot";

/* ── Bullet feature data ──────────────────────────────────────────────── */

const bullets = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.6} className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
      </svg>
    ),
    iconBg: "#3b82f6",
    title: "Compare months side by side",
    description:
      "See the biggest movers, new categories, and cumulative spend curves to understand how your behaviour changes over time.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.6} className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
      </svg>
    ),
    iconBg: "#f59e0b",
    title: "Subscriptions, finally visible",
    description:
      "Dedicated recurring tracker with upcoming-payment alerts and a share-of-spend breakdown for every month.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.6} className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
      </svg>
    ),
    iconBg: "#10b981",
    title: "Money between people, sorted",
    description:
      "A full transaction ledger to track what friends or clients owe — with per-customer history and Excel export built in.",
  },
];

/* ── Feature card data ────────────────────────────────────────────────── */

const cards = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-7 w-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253M3 12c0 .778.099 1.533.284 2.253" />
      </svg>
    ),
    iconColor: "#3b82f6",
    title: "Multi-currency, built in.",
    description:
      "Log expenses in 150+ currencies with live exchange rates. A built-in converter and home-screen currency carousel keep everything in sync.",
    screenshot: "/images/currencies_list.png",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-7 w-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 0 0 4.5 4.5H18a3.75 3.75 0 0 0 1.332-7.257 3 3 0 0 0-3.758-3.848 5.25 5.25 0 0 0-10.233 2.33A4.502 4.502 0 0 0 2.25 15Z" />
      </svg>
    ),
    iconColor: "#6366f1",
    title: "Cloud sync, on your terms.",
    description:
      "Offline-first: all data lives on your device. Create an account and sync manually whenever you want — your data moves only when you say so.",
    screenshot: "/images/sync_with_cloud.png",
  },
];

/* ── Section ──────────────────────────────────────────────────────────── */

export function FeatureShowcase() {
  return (
    <section
      id="features"
      className="px-4 py-6 sm:px-6 scroll-mt-20"
      style={{ backgroundColor: 'white' }}
    >
      <div
        className="mx-auto max-w-6xl rounded-3xl py-16 sm:py-24 px-5 sm:px-12"
        style={{ backgroundColor: Colors.light.glassBackground }}
      >

        {/* ── Top: text left + phone right ── */}
        <div className="grid items-center gap-16 md:grid-cols-2 md:gap-12">

          {/* Left — text, each piece animates in separately */}
          <div>
            <FadeUp delay={0}>
              <h2
                className="text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl"
                style={{ color: Colors.light.text }}
              >
                The full loop of your finances — in one place.
              </h2>
            </FadeUp>

            <FadeUp delay={0.1}>
              <p
                className="mt-4 text-base leading-relaxed sm:text-lg"
                style={{ color: Colors.light.textSecondary }}
              >
                A personal finance app built with React Native / Expo. It covers
                logging expenses, watching trends, managing subscriptions, and
                comparing months to understand behaviour changes over time. It also
                handles the social side of money — tracking what people owe you and
                what you owe them.
              </p>
            </FadeUp>

            {/* Bullet features — each bullet staggers in */}
            <div className="mt-8 space-y-5">
              {bullets.map((b, i) => (
                <FadeUp key={i} delay={0.2 + i * 0.1}>
                  <div className="flex items-start gap-4">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-sm"
                      style={{ backgroundColor: b.iconBg }}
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
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md"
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

          {/* Right — rotating screenshot stack */}
          <SlideRight>
            <RotatingScreenshot />
          </SlideRight>
        </div>

        {/* ── Bottom: feature cards ── */}
        <StaggerGrid className="mt-16 grid gap-5 sm:grid-cols-2">
          {cards.map((c) => (
            <StaggerItem key={c.title}>
              <div
                className="rounded-3xl p-7"
                style={{
                  // backgroundColor: Colors.light.surfaceContainerLowest,
                  border: `1px solid ${Colors.light.borderLight}`,
                }}
              >
                {/* Icon */}
                <div
                  className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm"
                  style={{
                    backgroundColor: Colors.light.surfaceContainerLowest,
                    border: `1px solid ${Colors.light.border}`,
                    color: c.iconColor,
                  }}
                >
                  {c.icon}
                </div>

                <h3
                  className="text-lg font-bold leading-snug"
                  style={{ color: Colors.light.text }}
                >
                  {c.title}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: Colors.light.textMuted }}
                >
                  {c.description}
                </p>

                {/* {c.screenshot && (
                  <div className="mt-5 flex w-full justify-center overflow-hidden rounded-2xl">
                    <Image
                      src={c.screenshot}
                      alt={c.title}
                      width={300}
                      height={100}
                      className="w-1/2 object-cover"
                    />
                  </div>
                )} */}
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
