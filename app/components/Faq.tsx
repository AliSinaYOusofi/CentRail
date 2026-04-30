"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeUp } from "./motion";

const FAQS = [
  {
    q: 'How is my monthly "Spent" amount calculated?',
    a: "It combines three sources: expenses you logged under any category this month, money sent in transactions, and recurring payments whose due date has already passed this month (prorated for daily and weekly frequencies).",
  },
  {
    q: "What happens when I go over my budget?",
    a: 'The progress bar turns red and the remaining balance shows a negative "Over" amount. No data is deleted — you can raise your budget at any time by tapping the budget card.',
  },
  {
    q: "How do recurring payments work?",
    a: "Daily recurrings count every day elapsed this month. Weekly ones count each weekly occurrence that has passed. Monthly recurrings count once if the payment day has passed. Yearly ones count only in the renewal month.",
  },
  {
    q: "Can I use multiple currencies?",
    a: "Yes. Each expense, transaction, and recurring can have its own currency. Set a default currency in Settings → Default Currency so new entries are pre-filled for you.",
  },
  {
    q: "How do I set or change my budget?",
    a: 'Tap the budget card on the Home screen. If no budget exists you will see a "Set Monthly Budget" prompt. Each budget is tied to a calendar month — changing it mid-month updates the current month only.',
  },
  {
    q: "What is the difference between Expenses and Transactions?",
    a: "Expenses are personal spending entries organised by category (food, transport, etc.). Transactions are money movements between you and a customer or contact — sent or received.",
  },
  {
    q: "How do I pause or stop a recurring payment?",
    a: "Open the Recurrings tab, tap the subscription, then choose Pause or Disable. Paused recurrings are excluded from all spending totals until you resume them.",
  },
  {
    q: "Will my data be lost if I sign out?",
    a: "No. All data is stored in the cloud and tied to your account. Sign back in at any time to restore everything.",
  },
  {
    q: 'What does "Delete Account" do?',
    a: "It permanently erases your account and all associated data — budgets, expenses, transactions, and recurrings. This cannot be undone. Export any data you need before proceeding.",
  },
] as const;

function PlusIcon({ open }: { open: boolean }) {
  return (
    <motion.div
      animate={{ rotate: open ? 45 : 0 }}
      transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white"
    >
      <svg
        viewBox="0 0 14 14"
        className="h-3.5 w-3.5 text-slate-500"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
      >
        <path d="M7 2v10M2 7h10" />
      </svg>
    </motion.div>
  );
}

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      className="border-t border-slate-100 last:border-b"
      initial={false}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="group flex w-full items-start gap-5 py-7 text-left"
        aria-expanded={open}
      >
        {/* Index number */}
        <span className="mt-1 shrink-0 font-mono text-[11px] font-medium tracking-wider text-slate-300 select-none">
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Question */}
        <span className="flex-1 text-[17px] font-semibold leading-snug text-slate-900 transition-colors duration-150 group-hover:text-black sm:text-[19px]">
          {q}
        </span>

        <PlusIcon open={open} />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: "hidden" }}
          >
            <p className="pb-8 pl-13 pr-12 text-[15px] leading-relaxed text-slate-500 sm:text-base">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FaqSection() {
  return (
    <section id="faq" className="bg-white py-24 sm:py-32 scroll-mt-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">

        {/* Header */}
        <FadeUp className="mb-16 sm:mb-20">
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-slate-400">
            FAQ
          </p>
          <h2 className="mt-4 text-5xl font-black tracking-tight text-slate-900 leading-[0.92] sm:text-6xl md:text-7xl">
            Frequently<br />asked questions
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-slate-500">
            Everything you need to know about CentRail. Can&apos;t find the answer?{" "}
            <a
              href="mailto:hello@centrail.app"
              className="underline underline-offset-2 decoration-slate-300 hover:decoration-slate-500 transition-colors"
            >
              Reach out to our team.
            </a>
          </p>
        </FadeUp>

        {/* Accordion — each item animates in individually */}
        <div>
          {FAQS.map((item, i) => (
            <FadeUp key={item.q} delay={i * 0.06}>
              <FaqItem q={item.q} a={item.a} index={i} />
            </FadeUp>
          ))}
        </div>

      </div>
    </section>
  );
}
