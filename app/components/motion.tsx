"use client";

import { useState, useEffect } from "react";
import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const defaultViewport = { once: true, margin: "-60px" } as const;

/* ── Shared spring configs ────────────────────────────────────────────── */

const smooth = { type: "spring", damping: 30, stiffness: 200 } as const;

/* ── Variant presets ──────────────────────────────────────────────────── */

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const slideRightVariants: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0 },
};

const scaleUpVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
};

/* ── Shared props ─────────────────────────────────────────────────────── */

interface AnimProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/* ── Hero-specific (plays on mount, not on scroll) ────────────────────── */

export function HeroFadeUp({ children, className, delay = 0 }: AnimProps) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeUpVariants}
      transition={{ ...smooth, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroSlideRight({ children, className, delay = 0 }: AnimProps) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={slideRightVariants}
      transition={{ ...smooth, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroFadeIn({ children, className, delay = 0 }: AnimProps) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeInVariants}
      transition={{ duration: 0.8, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Scroll-triggered wrappers ────────────────────────────────────────── */

export function SlideLeft({ children, className, delay = 0 }: AnimProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={defaultViewport}
      transition={{ ...smooth, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SlideRight({ children, className, delay = 0 }: AnimProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={defaultViewport}
      transition={{ ...smooth, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FadeUp({ children, className, delay = 0 }: AnimProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      variants={fadeUpVariants}
      transition={{ ...smooth, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FadeIn({ children, className, delay = 0 }: AnimProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      variants={fadeInVariants}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScaleUp({ children, className, delay = 0 }: AnimProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      variants={scaleUpVariants}
      transition={{ ...smooth, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Stagger container + children ─────────────────────────────────────── */

const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export function StaggerGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      variants={staggerContainer}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: Omit<AnimProps, "delay">) {
  return (
    <motion.div variants={fadeUpVariants} transition={smooth} className={className}>
      {children}
    </motion.div>
  );
}

/* ── Floating phone (continuous subtle animation) ─────────────────────── */

export function FloatingPhone({ children, className }: Omit<AnimProps, "delay">) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60, y: 10 }}
      animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
      transition={{
        opacity: { ...smooth, delay: 0.3 },
        x: { ...smooth, delay: 0.3 },
        y: {
          delay: 1.2,
          duration: 4,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeInOut",
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Navbar (slides down on mount) ────────────────────────────────────── */

export function NavbarReveal({ children, className }: Omit<AnimProps, "delay">) {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.nav>
  );
}

/* ── Scroll-aware sticky navbar ────────────────────────────────────────── */

const NAV_LINKS = [
  { label: "Features", href: "#" },
  { label: "How it works", href: "#" },
  { label: "Pricing", href: "#" },
];

export function ScrollNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center pointer-events-none"
    >
      <motion.div
        initial={false}
        animate={scrolled ? "scrolled" : "top"}
        variants={{
          top: {
            marginTop: 0,
            paddingLeft: 32,
            paddingRight: 32,
            paddingTop: 20,
            paddingBottom: 20,
            borderRadius: 0,
            background: "rgba(255,255,255,0)",
            boxShadow: "none",
          },
          scrolled: {
            marginTop: 12,
            paddingLeft: 22,
            paddingRight: 22,
            paddingTop: 10,
            paddingBottom: 10,
            borderRadius: 9999,
            background: "rgba(255,255,255,0.97)",
            boxShadow:
              "0 1px 28px rgba(0,0,0,0.07), 0 0 0 1px rgba(0,0,0,0.08)",
          },
        }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        className="w-full max-w-6xl pointer-events-auto"
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <span className="text-lg font-bold tracking-tight text-slate-900 select-none">
            Cent<span className="text-primary">Rail</span>
          </span>

          {/* Nav links — gap compresses on scroll */}
          <motion.div
            initial={{ columnGap: 28 }}
            animate={{ columnGap: scrolled ? 16 : 28 }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className="hidden md:flex items-center"
          >
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
              >
                {label}
              </a>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.a
            href="#"
            animate={
              scrolled
                ? { background: "#0f172a", color: "#ffffff" }
                : { background: "rgba(0,0,0,0.07)", color: "#0f172a" }
            }
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="rounded-full px-4 py-2 text-sm font-semibold"
          >
            Get the app
          </motion.a>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── CTA anchor with hover/tap scale ─────────────────────────────────── */

export function CTAButton({
  children,
  className,
  style,
  href,
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  href?: string;
}) {
  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className={className}
      style={style}
    >
      {children}
    </motion.a>
  );
}

/* ── Phone mockup stagger (mount-triggered) ───────────────────────────── */

export function StaggerPhone({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.12, delayChildren: 0.9 } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PhoneCard({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ type: "spring", damping: 28, stiffness: 180 }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
