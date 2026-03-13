import type { Metadata } from "next";
import { colors } from "./constants";
import {
  HeroFadeUp,
  HeroFadeIn,
  FloatingPhone,
  NavbarReveal,
  FadeUp,
  ScaleUp,
  StaggerGrid,
  StaggerItem,
} from "./components/motion";

export const metadata: Metadata = {
  title: "CentRail – Track every cent, every route.",
  description:
    "CentRail is a mobile-first expense tracker that auto-categorizes your spending, tracks every customer transaction, and gives you clear insights into where your money really goes.",
};

/* ─── Data ────────────────────────────────────────────────────────────── */

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
      </svg>
    ),
    title: "Auto-categorization",
    description:
      'Type "coffee — $2" and CentRail instantly assigns a smart category. If it\'s unsure, you pick once — and it learns for next time.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
      </svg>
    ),
    title: "Per-customer tracking",
    description:
      "Create customers for people or businesses and log every transaction against them. See running totals, history, and multi-currency breakdowns in one view.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
      </svg>
    ),
    title: "Advanced insights",
    description:
      "Spending by category, trends over time, per-customer analytics — see exactly where every cent went with charts that actually make sense.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
      </svg>
    ),
    title: "Budgets & alerts",
    description:
      "Set spending limits per category and know when you're approaching them — before you blow past the budget.",
  },
];

const steps = [
  {
    num: "1",
    title: "Log an expense",
    description: 'Type "coffee — $2" and hit save. That\'s the entire workflow.',
  },
  {
    num: "2",
    title: "Auto-categorize",
    description:
      "CentRail matches your description to smart categories. Not sure? You pick once — we remember.",
  },
  {
    num: "3",
    title: "See your insights",
    description:
      "Open your dashboard to see where every cent went — by category, time, and customer.",
  },
];

const faqs = [
  {
    question: "Can I track multiple currencies?",
    answer:
      "Yes. Log transactions in any currency and CentRail normalizes them into your base currency using live exchange rates — with a manual override whenever you need it.",
  },
  {
    question: "What happens if auto-categorization is wrong?",
    answer:
      "Tap to change the category. CentRail learns from corrections, so it gets smarter with every expense you log.",
  },
  {
    question: "Will I see per-customer totals?",
    answer:
      "Absolutely. Each customer has their own history, totals, and spending trends so you can see exactly who you spend most with.",
  },
  {
    question: "Do I need to set up anything before I start?",
    answer:
      "No. Start logging immediately. Customize categories, budgets, and your base currency whenever you're ready.",
  },
];

/* ─── Components ──────────────────────────────────────────────────────── */

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="group relative rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
        {icon}
      </div>
      <h3 className="text-[15px] font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        {description}
      </p>
    </div>
  );
}

function StepCard({
  num,
  title,
  description,
  isLast,
}: {
  num: string;
  title: string;
  description: string;
  isLast: boolean;
}) {
  return (
    <div className="relative flex flex-col items-center text-center">
      <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-primary to-primary-dark text-lg font-bold text-white shadow-lg shadow-primary/30">
        {num}
      </div>
      {!isLast && (
        <div className="absolute left-1/2 top-12 hidden h-px w-[calc(100%+2rem)] -translate-x-1/2 translate-y-6 bg-linear-to-r from-transparent via-primary/20 to-transparent md:block" />
      )}
      <h3 className="mt-5 text-[15px] font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-500">
        {description}
      </p>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
      {children}
    </span>
  );
}

/* ─── Page ────────────────────────────────────────────────────────────── */

export default function Page() {
  const currentYear = new Date().getFullYear();

  return (
    <main className="min-h-screen overflow-x-hidden">
      {/* ── Hero ────────────────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-dark text-white">
        <HeroFadeIn delay={0.1}>
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]"
          />
        </HeroFadeIn>
        <HeroFadeIn delay={0.3}>
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-0 right-0 h-[300px] w-[400px] rounded-full bg-primary/10 blur-[100px]"
          />
        </HeroFadeIn>

        <NavbarReveal className="absolute top-0 left-0 z-50 w-full">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
            <span className="text-lg font-bold tracking-tight text-white">
              Cent<span className="text-primary">Rail</span>
            </span>
            <a
              href="#"
              className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Get the app
            </a>
          </div>
        </NavbarReveal>

        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-5 pb-20 pt-32 sm:px-8 sm:pb-28 sm:pt-40 md:flex-row md:items-center md:gap-16 md:pb-32 md:pt-44">
          {/* copy */}
          <div className="max-w-xl text-center md:text-left">
            <HeroFadeUp delay={0.15}>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                Mobile-first expense tracking
              </div>
            </HeroFadeUp>

            <HeroFadeUp delay={0.3}>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
                Track every cent,
                <br />
                <span className="bg-linear-to-r from-primary to-primary-light bg-clip-text text-transparent">
                  every route.
                </span>
              </h1>
            </HeroFadeUp>

            <HeroFadeUp delay={0.45}>
              <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
                CentRail auto-categorizes your spending, tracks every customer
                transaction, and gives you clear insights into where your money
                really goes.
              </p>
            </HeroFadeUp>

            <HeroFadeUp delay={0.6}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
                <a
                  href="#"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-all hover:brightness-110 hover:shadow-xl hover:shadow-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
                >
                  Get started
                  <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-sm font-medium text-slate-400 transition hover:text-white"
                >
                  View app screens &rarr;
                </a>
              </div>
            </HeroFadeUp>
          </div>

          {/* phone mockup */}
          <FloatingPhone className="w-full max-w-xs shrink-0 sm:max-w-sm md:max-w-[340px]">
            <div className="relative rounded-[2.5rem] border border-white/10 bg-linear-to-b from-white/8 to-white/2 p-3 shadow-2xl shadow-black/40 backdrop-blur-xl">
              <div className="mx-auto mb-4 h-6 w-28 rounded-full bg-black/60" />
              <div className="rounded-4xl bg-dark-card p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-400">
                    Today&apos;s expenses
                  </span>
                  <span className="rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-semibold text-primary">
                    3 logged
                  </span>
                </div>

                <div className="space-y-2.5">
                  <div className="rounded-xl bg-white/6 p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-white">Coffee</p>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          Auto &rarr; Food &amp; Drink
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-white">$2.00</span>
                    </div>
                  </div>

                  <div className="rounded-xl bg-white/6 p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-white">Ride to client</p>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          &euro;18 &rarr; $19.40 &middot; Transport
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-white">&euro;18</span>
                    </div>
                  </div>

                  <div className="rounded-xl bg-white/6 p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-white">Acme Studio</p>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          Customer &middot; 4 this month
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-white">$240</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-white/4 p-3">
                  <div className="text-center">
                    <p className="text-[10px] text-slate-500">Week</p>
                    <p className="text-sm font-bold text-white">$186</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] text-slate-500">Top cat.</p>
                    <p className="text-sm font-bold text-primary">Food</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] text-slate-500">Budgets</p>
                    <p className="text-sm font-bold text-emerald-400">3/4</p>
                  </div>
                </div>

                <div className="mt-4 flex items-end justify-between gap-1 px-1">
                  {[35, 50, 28, 65, 45, 72, 40].map((h, i) => (
                    <div
                      key={i}
                      className="w-full rounded-t-sm"
                      style={{
                        height: `${h}px`,
                        background:
                          i === 5
                            ? `linear-gradient(to top, ${colors.primary}, ${colors.primaryLight})`
                            : "rgba(255,255,255,0.06)",
                      }}
                    />
                  ))}
                </div>
                <div className="mt-1.5 flex justify-between px-1 text-[9px] text-slate-600">
                  {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                    <span key={i} className={i === 5 ? "text-primary" : ""}>
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FloatingPhone>
        </div>
      </section>

      {/* ── Features ────────────────────────────────────────────────── */}
      <section className="relative bg-slate-50 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <FadeUp className="mb-12 max-w-2xl">
            <SectionLabel>Features</SectionLabel>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Designed for the way you actually spend
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-500">
              Less friction at every step — faster entry, smarter
              categorization, richer context per customer, and clear, honest
              insights.
            </p>
          </FadeUp>

          <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <StaggerItem key={f.title}>
                <FeatureCard
                  icon={f.icon}
                  title={f.title}
                  description={f.description}
                />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ── How it works ────────────────────────────────────────────── */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <FadeUp className="mb-14 text-center">
            <SectionLabel>How it works</SectionLabel>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Three steps. Every cent tracked.
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-slate-500">
              A workflow so simple it becomes second nature.
            </p>
          </FadeUp>

          <StaggerGrid className="grid gap-12 md:grid-cols-3 md:gap-8">
            {steps.map((s, i) => (
              <StaggerItem key={s.num}>
                <StepCard
                  num={s.num}
                  title={s.title}
                  description={s.description}
                  isLast={i === steps.length - 1}
                />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ── Multi-currency / power users ────────────────────────────── */}
      <section className="relative overflow-hidden bg-dark py-20 text-white sm:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[100px]"
        />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <FadeUp className="mx-auto max-w-2xl text-center">
            <SectionLabel>Multi-currency</SectionLabel>
            <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
              Built for precise, multi-currency insights
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Real-world spending rarely happens in one currency. Log
              transactions in whatever currency they occur in — CentRail pulls
              live exchange rates (with a manual override when you need it) and
              normalizes everything into your base currency. Your charts, trends,
              and per-customer analytics stay accurate and comparable on a
              single, consistent scale.
            </p>
          </FadeUp>

          <StaggerGrid className="mx-auto mt-12 grid max-w-3xl gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-3">
            {[
              { label: "Currencies supported", value: "160+" },
              { label: "Exchange rate source", value: "Live API" },
              { label: "Fallback", value: "Manual input" },
            ].map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="bg-white/3 px-6 py-8 text-center backdrop-blur-sm">
                  <p className="text-2xl font-bold text-primary">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <section className="bg-slate-50 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <FadeUp className="mb-12 max-w-2xl">
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Common questions, straight answers
            </h2>
          </FadeUp>

          <StaggerGrid className="grid gap-5 md:grid-cols-2">
            {faqs.map((item) => (
              <StaggerItem key={item.question}>
                <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
                  <h3 className="text-[15px] font-semibold text-slate-900">
                    {item.question}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-500">
                    {item.answer}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* ── CTA banner ──────────────────────────────────────────────── */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <ScaleUp>
            <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-primary to-primary-darker px-6 py-16 text-center text-white shadow-xl shadow-primary/20 sm:px-12 sm:py-20">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-white/10 blur-3xl"
              />
              <h2 className="relative text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
                Ready to see where every cent goes?
              </h2>
              <p className="relative mx-auto mt-4 max-w-md text-base text-white/80">
                Start tracking in seconds — no setup required. CentRail learns as
                you go.
              </p>
              <a
                href="#"
                className="relative mt-8 inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-primary shadow-lg transition hover:shadow-xl hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
              >
                Get started — it&apos;s free
                <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </a>
            </div>
          </ScaleUp>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────────── */}
      <FadeUp>
        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-slate-400 sm:flex-row sm:px-8">
            <p>
              &copy; {currentYear}{" "}
              <span className="font-semibold text-slate-600">CentRail</span>. All
              rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="transition hover:text-slate-600">
                Privacy
              </a>
              <a href="#" className="transition hover:text-slate-600">
                Terms
              </a>
            </div>
          </div>
        </footer>
      </FadeUp>
    </main>
  );
}
