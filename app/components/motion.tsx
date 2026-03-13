"use client";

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
