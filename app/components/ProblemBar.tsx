"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const items = [
  {
    num: "01",
    before: "Where did ",
    em: "all my money",
    after: " go this month?",
  },
  {
    num: "02",
    before: "Still paying for subscriptions ",
    em: "I forgot I had",
    after: ".",
  },
  {
    num: "03",
    before: "Every month looks the same — until it's ",
    em: "quietly worse",
    after: ".",
  },
  {
    num: "04",
    before: "Money between friends always turns into ",
    em: "awkward math",
    after: ".",
  },
];

function PainItem({
  num,
  before,
  em,
  after,
  index,
}: {
  num: string;
  before: string;
  em: string;
  after: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.65,
        delay: index * 0.1,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className="border-b border-white/[0.07] py-10 sm:py-12"
    >
      <div className="flex items-baseline gap-6 sm:gap-10">
        <span className="shrink-0 font-mono text-[11px] tracking-wider text-white/20 select-none">
          {num}
        </span>
        <p className="text-[26px] font-semibold leading-snug text-white/40 sm:text-[34px] md:text-[46px] md:leading-[1.15]">
          {before}
          <span className="font-black text-white">{em}</span>
          {after}
        </p>
      </div>
    </motion.div>
  );
}

export function ProblemBar() {
  const pivotRef = useRef<HTMLDivElement>(null);
  const pivotInView = useInView(pivotRef, { once: true, margin: "-60px" });

  return (
    <section
      id="why"
      className="bg-[#0a0a0a] px-4 py-20 sm:px-6 sm:py-28 scroll-mt-20 mt-20"
    >
      <div className="mx-auto max-w-5xl">

        {/* Label */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/30 sm:text-[34px] md:text-[46px] md:leading-[1.15]"
        >
          Sound familiar?
        </motion.p>

        {/* Pain-point list */}
        <div className="border-t border-white/[0.07]">
          {items.map((item, i) => (
            <PainItem key={item.num} {...item} index={i} />
          ))}
        </div>

        {/* Pivot line */}
        <motion.div
          ref={pivotRef}
          initial={{ opacity: 0, y: 16 }}
          animate={pivotInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 flex items-center gap-5"
        >
          <div className="h-px flex-1 bg-white/[0.07]" />
          <p className="text-sm text-white/35">
            CentRail answers every one of these — clearly and instantly.
          </p>
          <div className="h-px flex-1 bg-white/[0.07]" />
        </motion.div>

      </div>
    </section>
  );
}
