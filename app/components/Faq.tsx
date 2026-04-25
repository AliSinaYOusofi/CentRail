"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeUp } from "./motion";

const FAQS = [
  {
    q: "How is my monthly \"Spent\" amount calculated?",
    a: "It combines three sources: expenses you logged under any category this month, money sent in transactions, and recurring payments whose due date has already passed this month (prorated for daily and weekly frequencies).",
  },
  {
    q: "What happens when I go over my budget?",
    a: "The progress bar turns red and the remaining balance shows a negative \"Over\" amount. No data is deleted — you can raise your budget at any time by tapping the budget card.",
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
    a: "Tap the budget card on the Home screen. If no budget exists you will see a \"Set Monthly Budget\" prompt. Each budget is tied to a calendar month — changing it mid-month updates the current month only.",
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
    q: "What does \"Delete Account\" do?",
    a: "It permanently erases your account and all associated data — budgets, expenses, transactions, and recurrings. This cannot be undone. Export any data you need before proceeding.",
  },
] as const;

function ChevronDown({ open }: { open: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0 text-slate-400"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      animate={{ rotate: open ? 180 : 0 }}
      transition={{ duration: 0.22, ease: "easeInOut" }}
    >
      <path d="M6 9l6 6 6-6" />
    </motion.svg>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl bg-slate-100/80 overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        aria-expanded={open}
      >
        <span className="text-[15px] font-semibold text-slate-900 leading-snug">
          {q}
        </span>
        <ChevronDown open={open} />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
          >
            <p className="px-6 pb-5 text-sm leading-relaxed text-slate-500">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FaqSection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <FadeUp className="mb-12 text-center">
          <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            Frequently asked questions
          </h2>
        </FadeUp>

        <FadeUp>
          <div className="flex flex-col gap-3">
            {FAQS.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
