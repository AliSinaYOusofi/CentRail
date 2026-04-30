import { Colors } from "@/constants/colors";
import { FadeUp, SlideRight } from "./motion";
import { CumulativeSpendChart, CategoryBreakdownChart } from "./ComparisonCharts";
import { categoryData } from "./comparison-data";

/* ── Left-column copy ─────────────────────────────────────────────────── */

const bullets = [
  {
    color: "#3b82f6",
    title: "Six comparison lenses",
    desc: "Overview, transactions, category shifts, recurring costs, biggest mover, and a cumulative sparkline — all in one view.",
  },
  {
    color: "#f59e0b",
    title: "Biggest mover, surfaced instantly",
    desc: "See which category changed the most in absolute and percentage terms — no manual digging required.",
  },
  {
    color: "#10b981",
    title: "Day-by-day sparkline",
    desc: "Two cumulative curves overlaid so you see exactly when one month overtook the other.",
  },
];

/* ── Shared card shell ────────────────────────────────────────────────── */

function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl p-5 sm:p-6 ${className}`}
      style={{
        backgroundColor: "#000000",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {children}
    </div>
  );
}

/* ── Top card: month selector + cumulative chart + stats ──────────────── */

const stats = [
  { label: "Total spent", value: "$3,210", delta: "+$370" },
  { label: "Transactions", value: "52",    delta: "+5"    },
  { label: "Daily avg",    value: "$107",  delta: "+$15"  },
];

function SpendCard() {
  return (
    <Card>
      {/* Card status dot */}
      <div className="mb-4 flex items-center gap-2">
        <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "#10b981" }} />
        <span className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.38)" }}>
          Monthly Comparison
        </span>
      </div>

      {/* Month chips */}
      <div className="mb-5 flex items-center gap-3">
        <div
          className="rounded-xl px-4 py-2 text-sm font-semibold"
          style={{
            backgroundColor: "rgba(255,255,255,0.08)",
            color: "rgba(255,255,255,0.55)",
          }}
        >
          Mar 2025
        </div>
        <span className="text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>
          vs
        </span>
        <div
          className="rounded-xl px-4 py-2 text-sm font-semibold"
          style={{
            backgroundColor: "rgba(255,255,255,0.1)",
            color: "rgba(255,255,255,0.9)",
            border: "1px solid rgba(255,255,255,0.2)",
          }}
        >
          Apr 2025
        </div>
        <div className="ml-auto flex items-center gap-1">
          <span className="text-xs font-bold" style={{ color: "rgba(255,255,255,0.7)" }}>↑ 13%</span>
          <span className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>vs prior</span>
        </div>
      </div>

      {/* Recharts cumulative area chart */}
      <div
        className="mb-5 overflow-hidden rounded-xl p-3 pb-2"
        style={{ backgroundColor: "rgba(255,255,255,0.03)" }}
      >
        <CumulativeSpendChart />
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-2">
        {stats.map(({ label, value, delta }) => (
          <div
            key={label}
            className="rounded-xl p-3 text-center"
            style={{ backgroundColor: "rgba(255,255,255,0.05)" }}
          >
            <p className="text-base font-bold sm:text-[17px]" style={{ color: "rgba(255,255,255,0.9)" }}>
              {value}
            </p>
            <p className="mt-0.5 text-[10px] leading-tight" style={{ color: "rgba(255,255,255,0.32)" }}>
              {label}
            </p>
            <p className="mt-0.5 text-[10px] font-semibold" style={{ color: "rgba(255,255,255,0.55)" }}>
              {delta}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}

/* ── Bottom card: category bar chart + biggest mover ─────────────────── */

function CategoryCard() {
  // Biggest mover = category with largest absolute delta between months
  const mover = [...categoryData].sort(
    (a, b) => Math.abs(b.april - b.march) - Math.abs(a.april - a.march),
  )[0];
  const diff = mover.april - mover.march;
  const pct = Math.round((diff / mover.march) * 100);

  return (
    <Card className="mt-4">
      {/* Recharts horizontal bar chart */}
      <CategoryBreakdownChart />

      {/* Divider */}
      <div className="my-4" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }} />

      {/* Biggest mover */}
      <div
        className="rounded-xl p-4"
        style={{
          backgroundColor: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div className="mb-2 flex items-center justify-between">
          <span
            className="text-[10px] font-bold uppercase tracking-widest"
            style={{ color: "rgba(255,255,255,0.45)" }}
          >
            Biggest mover
          </span>
          <span className="text-xs font-bold" style={{ color: "rgba(255,255,255,0.7)" }}>
            {diff > 0 ? "+" : ""}{pct}%
          </span>
        </div>
        <p className="mb-3 text-sm font-semibold" style={{ color: "rgba(255,255,255,0.85)" }}>
          {mover.name}
        </p>
        <div className="space-y-2">
          {[
            { label: "Mar", width: `${Math.round((mover.march / mover.april) * 90)}%`, color: "rgba(255,255,255,0.2)",  amount: `$${mover.march.toLocaleString()}` },
            { label: "Apr", width: "90%",                                               color: "rgba(255,255,255,0.8)", amount: `$${mover.april.toLocaleString()}` },
          ].map(({ label, width, color, amount }) => (
            <div key={label} className="flex items-center gap-3">
              <span className="w-6 shrink-0 text-[10px]" style={{ color: "rgba(255,255,255,0.32)" }}>
                {label}
              </span>
              <div
                className="flex-1 overflow-hidden rounded-full"
                style={{ backgroundColor: "rgba(255,255,255,0.07)", height: 5 }}
              >
                <div className="h-full rounded-full transition-all" style={{ width, backgroundColor: color }} />
              </div>
              <span
                className="w-14 shrink-0 text-right text-[11px] font-medium"
                style={{ color: label === "Apr" ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.35)" }}
              >
                {amount}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

/* ── Section ──────────────────────────────────────────────────────────── */

export function ComparisonDeepDive() {
  return (
    <section id="compare" className="bg-white px-4 py-6 sm:px-6 scroll-mt-20">
      <div
        className="mx-auto max-w-6xl rounded-3xl px-8 py-16 sm:px-14 sm:py-24"
        style={{ backgroundColor: Colors.light.glassBackground }}
      >
        <div className="grid items-start gap-16 md:grid-cols-2 md:gap-12">

          {/* Left — text, each piece animates in separately */}
          <div className="md:sticky md:top-24">
            <FadeUp delay={0}>
              <p
                className="mb-4 text-xs font-semibold uppercase tracking-widest"
                style={{ color: Colors.light.textMuted }}
              >
                Monthly comparison
              </p>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h2
                className="text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl"
                style={{ color: Colors.light.text }}
              >
                Not just totals.
                <br />
                <span style={{ color: Colors.light.textMuted }}>
                  Understand the shape.
                </span>
              </h2>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p
                className="mt-5 text-base leading-relaxed sm:text-lg"
                style={{ color: Colors.light.textSecondary }}
              >
                Most apps tell you what you spent. CentRail shows you how your
                spending changed — category by category, day by day, subscription
                by subscription.
              </p>
            </FadeUp>

            <div className="mt-9 space-y-6">
              {bullets.map((b, i) => (
                <FadeUp key={b.title} delay={0.3 + i * 0.1}>
                  <div className="flex items-start gap-4">
                    <div
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: b.color }}
                    />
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
                        {b.desc}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>

          {/* Right — live charts */}
          <SlideRight>
            <SpendCard />
            <CategoryCard />
          </SlideRight>

        </div>
      </div>
    </section>
  );
}
