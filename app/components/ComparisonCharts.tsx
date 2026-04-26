"use client";

import { categoryData } from "./comparison-data";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  BarChart,
  Bar,
  Cell,
  CartesianGrid,
} from "recharts";

/* ── Mock data — mirrors the RN app's real DB queries ──────────────────── */

// Daily cumulative spend (cents → dollars), 30 days
// March 2025: $2,840 total  |  April 2025: $3,210 total
const marchCumulative = [
   95,  95, 210, 310, 310,  490,  570,  570,  570,  780,
  860, 1020,1020,1180,1290, 1290, 1420, 1580, 1580, 1700,
 1820,1820,2010,2130,2280, 2280, 2450, 2620, 2750, 2840,
];

const aprilCumulative = [
  110, 110, 255, 380, 380,  600,  700,  700,  700,  920,
 1010,1190,1190,1380,1520, 1520, 1680, 1860, 1860, 2000,
 2140,2140,2360,2500,2680, 2680, 2870, 3060, 3170, 3210,
];

// April matched March's total ($2,840) on day 27 (cumulative = $2,870)
const CAUGHT_UP_DAY = 27;

const cumulativeData = marchCumulative.map((march, i) => ({
  day: i + 1,
  march,
  april: aprilCumulative[i],
}));

/* ── Shared tooltip ─────────────────────────────────────────────────────── */

function SpendTooltip({ active, payload, label }: {
  active?: boolean;
  payload?: { dataKey: string; value: number; color: string }[];
  label?: number;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-xl px-3 py-2 text-xs shadow-2xl"
      style={{
        backgroundColor: "#111111",
        border: "1px solid rgba(255,255,255,0.12)",
      }}
    >
      <p className="mb-1.5" style={{ color: "rgba(255,255,255,0.4)" }}>
        Day {label}
      </p>
      {payload.map((p) => (
        <p key={p.dataKey} className="font-semibold" style={{ color: p.color }}>
          {p.dataKey === "april" ? "Apr" : "Mar"}: ${p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
}

function CategoryTooltip({ active, payload, label }: {
  active?: boolean;
  payload?: { dataKey: string; value: number }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-xl px-3 py-2 text-xs shadow-2xl"
      style={{
        backgroundColor: "#111111",
        border: "1px solid rgba(255,255,255,0.12)",
      }}
    >
      <p className="mb-1.5 font-medium" style={{ color: "rgba(255,255,255,0.7)" }}>
        {label}
      </p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.dataKey === "april" ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.4)" }}>
          {p.dataKey === "april" ? "Apr" : "Mar"}: ${p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
}

/* ── Cumulative spend area chart ────────────────────────────────────────── */

export function CumulativeSpendChart() {
  return (
    <div className="w-full">
      {/* Legend */}
      <div className="mb-3 flex items-center gap-4">
        {[
          { color: "rgba(255,255,255,0.3)", label: "Mar 2025" },
          { color: "rgba(255,255,255,0.85)", label: "Apr 2025" },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className="h-px w-5 rounded-full" style={{ backgroundColor: color }} />
            <span className="text-[11px]" style={{ color: "rgba(255,255,255,0.38)" }}>
              {label}
            </span>
          </div>
        ))}
        <span className="ml-auto text-[10px]" style={{ color: "rgba(255,255,255,0.2)" }}>
          Cumulative spend
        </span>
      </div>

      <ResponsiveContainer width="100%" height={110}>
        <AreaChart data={cumulativeData} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="marchFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="rgba(255,255,255,0.08)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
            <linearGradient id="aprilFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="rgba(255,255,255,0.18)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="0"
            horizontal
            vertical={false}
            stroke="rgba(255,255,255,0.05)"
          />
          <XAxis dataKey="day" hide />
          <YAxis hide domain={[0, 3600]} />
          <Tooltip content={<SpendTooltip />} cursor={{ stroke: "rgba(255,255,255,0.08)", strokeWidth: 1 }} />

          {/* Dashed reference line — day April caught up to March total */}
          <ReferenceLine
            x={CAUGHT_UP_DAY}
            stroke="rgba(255,255,255,0.3)"
            strokeDasharray="3 3"
            strokeWidth={1}
          />

          {/* March */}
          <Area
            type="monotone"
            dataKey="march"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth={1.5}
            fill="url(#marchFill)"
            dot={false}
            activeDot={{ r: 3.5, fill: "rgba(255,255,255,0.5)", stroke: "none" }}
          />
          {/* April */}
          <Area
            type="monotone"
            dataKey="april"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth={1.5}
            fill="url(#aprilFill)"
            dot={false}
            activeDot={{ r: 3.5, fill: "rgba(255,255,255,0.9)", stroke: "none" }}
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* Axis labels */}
      <div className="mt-1 flex justify-between">
        <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.18)" }}>Day 1</span>
        <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.35)" }}>
          Apr matched Mar · day {CAUGHT_UP_DAY}
        </span>
        <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.18)" }}>Day 30</span>
      </div>
    </div>
  );
}

/* ── Category horizontal bar chart ─────────────────────────────────────── */

export function CategoryBreakdownChart() {
  return (
    <div className="w-full">
      <p
        className="mb-3 text-[10px] font-bold uppercase tracking-widest"
        style={{ color: "rgba(255,255,255,0.25)" }}
      >
        Spending by category
      </p>
      <ResponsiveContainer width="100%" height={148}>
        <BarChart
          data={categoryData}
          layout="vertical"
          margin={{ top: 0, right: 40, bottom: 0, left: 0 }}
          barCategoryGap="30%"
          barGap={2}
        >
          <XAxis type="number" hide domain={[0, 2200]} />
          <YAxis
            type="category"
            dataKey="name"
            width={90}
            tick={{ fill: "rgba(255,255,255,0.38)", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CategoryTooltip />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />

          {/* March bars */}
          <Bar dataKey="march" barSize={5} radius={[0, 3, 3, 0]}>
            {categoryData.map((entry) => (
              <Cell key={entry.name} fill="rgba(255,255,255,0.18)" />
            ))}
          </Bar>

          {/* April bars */}
          <Bar dataKey="april" barSize={5} radius={[0, 3, 3, 0]}>
            {categoryData.map((entry) => (
              <Cell key={entry.name} fill="rgba(255,255,255,0.75)" />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
