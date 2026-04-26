"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import Image from "next/image";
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
  { label: "Why",          id: "why"          },
  { label: "Features",     id: "features"     },
  { label: "How it works", id: "how-it-works" },
  { label: "Compare",      id: "compare"      },
  { label: "FAQ",          id: "faq"          },
];

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const offset = 80;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
}

export function ScrollNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  // Scrolled pill state
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Active section via IntersectionObserver
  useEffect(() => {
    const visible = new Set<string>();

    const observers = NAV_LINKS.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) visible.add(id);
          else visible.delete(id);
          // Pick the topmost visible section
          const first = NAV_LINKS.find(({ id: sid }) => visible.has(sid));
          setActiveId(first?.id ?? null);
        },
        { threshold: 0.25 }
      );
      obs.observe(el);
      return obs;
    });

    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu on outside click
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-navbar]")) setMenuOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [menuOpen]);

  // Close menu when user scrolls
  useEffect(() => {
    const handler = () => { if (menuOpen) setMenuOpen(false); };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [menuOpen]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center pointer-events-none"
    >
      <motion.div
        data-navbar
        initial={false}
        animate={menuOpen ? "open" : scrolled ? "scrolled" : "top"}
        variants={{
          top: {
            marginTop: 0,
            width: "100%",
            paddingLeft: 24,
            paddingRight: 24,
            paddingTop: 18,
            paddingBottom: 18,
            borderRadius: 0,
            background: "rgba(255,255,255,0)",
            boxShadow: "none",
          },
          open: {
            marginTop: 12,
            width: "min(360px, 92vw)",
            paddingLeft: 16,
            paddingRight: 16,
            paddingTop: 10,
            paddingBottom: 10,
            borderRadius: 24,
            background: "rgba(255,255,255,0.98)",
            boxShadow: "0 4px 32px rgba(0,0,0,0.10), 0 0 0 1px rgba(0,0,0,0.07)",
          },
          scrolled: {
            marginTop: 12,
            width: "min(720px, 92vw)",
            paddingLeft: 16,
            paddingRight: 16,
            paddingTop: 8,
            paddingBottom: 8,
            borderRadius: 9999,
            background: "rgba(255,255,255,0.97)",
            boxShadow: "0 1px 28px rgba(0,0,0,0.07), 0 0 0 1px rgba(0,0,0,0.08)",
          },
        }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        className="max-w-6xl pointer-events-auto"
      >
        {/* ── Top bar ─────────────────────────────────────────────── */}
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Image
            src="/logo/logo.PNG"
            alt="CentRail"
            width={36}
            height={36}
            className="h-9 w-auto object-contain select-none rounded-xl"
            priority
          />

          {/* Desktop nav links */}
          <motion.div
            initial={{ columnGap: 4 }}
            animate={{ columnGap: scrolled ? 2 : 4 }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className="hidden md:flex items-center"
          >
            {NAV_LINKS.map(({ label, id }) => {
              const isActive = activeId === id;
              return (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className="relative rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-200"
                  style={{ color: isActive ? "#0f172a" : "#64748b" }}
                  onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.color = "#0f172a"; }}
                  onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.color = "#64748b"; }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: "rgba(0,0,0,0.06)",
                        backdropFilter: "blur(8px)",
                        WebkitBackdropFilter: "blur(8px)",
                        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.6), 0 1px 3px rgba(0,0,0,0.06)",
                      }}
                      transition={{ type: "spring", stiffness: 380, damping: 36 }}
                    />
                  )}
                  <span className="relative">{label}</span>
                </button>
              );
            })}
          </motion.div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* CTA — always visible */}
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

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="relative flex md:hidden h-9 w-9 items-center justify-center rounded-full transition-colors"
              style={{ background: "rgba(0,0,0,0.06)" }}
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="absolute h-[1.5px] w-4 rounded-full bg-slate-800"
                style={{ top: "calc(50% - 3px)" }}
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="absolute h-[1.5px] w-4 rounded-full bg-slate-800"
                style={{ top: "calc(50% + 3px)" }}
              />
            </button>
          </div>
        </div>

        {/* ── Mobile dropdown ─────────────────────────────────────── */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="overflow-hidden md:hidden"
            >
              <div className="flex flex-col gap-1 pb-2 pt-3">
                {NAV_LINKS.map(({ label, id }, i) => {
                  const isActive = activeId === id;
                  return (
                    <motion.button
                      key={id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04, type: "spring", stiffness: 320, damping: 28 }}
                      onClick={() => { scrollToSection(id); setMenuOpen(false); }}
                      className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors"
                      style={{
                        color: isActive ? "#0f172a" : "#64748b",
                        background: isActive ? "rgba(0,0,0,0.05)" : "transparent",
                      }}
                    >
                      <span>{label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="mobile-active-dot"
                          className="h-1.5 w-1.5 rounded-full bg-slate-900"
                        />
                      )}
                    </motion.button>
                  );
                })}
                <div className="mt-2 border-t border-black/5 pt-3">
                  <a
                    href="#"
                    onClick={() => setMenuOpen(false)}
                    className="flex w-full items-center justify-center rounded-xl py-3 text-sm font-semibold text-white"
                    style={{ background: "#0f172a" }}
                  >
                    Get the app
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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
