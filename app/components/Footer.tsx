import Image from "next/image";
import Link from "next/link";
import { AppStoreButtons } from "./AppStoreButtons";

const companyLinks = [
  { label: "Home",         href: "/#hero" },
  { label: "Features",     href: "/#features" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "FAQ",          href: "/#faq" },
  { label: "Privacy",      href: "/privacy" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black w-full overflow-hidden">

      {/* ── Wordmark ────────────────────────────────────────────────── */}
      <div className="px-4 pt-14 sm:pt-20 pb-0 text-center">
        <p
          className="font-black leading-[0.85] select-none"
          style={{ fontSize: "clamp(3.5rem, 17vw, 18rem)", letterSpacing: "-0.04em" }}
        >
          {/* "Cent" — solid fill */}
          <span className="text-white font-semibold">Cent</span>
          {/* "Rail" — outline only */}
          <span
            className="text-transparent"
            style={{ WebkitTextStroke: "2px rgba(255,255,255,0.55)" }}
          >
            Rail
          </span>
        </p>
      </div>

      {/* ── Logo + description + links ──────────────────────────────── */}
      <div className="border-t border-white/8 mt-10 px-6 sm:px-8 pt-10 pb-10 flex flex-col md:flex-row justify-between gap-10">

        {/* Left — logo + name + description + store buttons */}
        <div className="md:max-w-sm">
          <div className="flex items-center gap-3">
            <Image
              src="/logo/logo.PNG"
              alt="CentRail"
              width={40}
              height={40}
              className="h-10 w-auto object-contain rounded-xl"
            />
            <span className="font-semibold text-white text-base leading-tight tracking-tight">
              CentRail
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-white/40">
            Track every cent, every route. Log and categorize every expense,
            track customer transactions, and see exactly where your money
            really goes.
          </p>

          <div className="mt-6">
            <AppStoreButtons useMotion={false} />
          </div>
        </div>

        {/* Right — nav columns */}
        <div className="flex items-start gap-16 md:gap-24">
          <nav aria-label="Company">
            <h3 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/25 mb-5">
              Company
            </h3>
            <ul className="space-y-3.5">
              {companyLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-[14px] text-white/50 hover:text-white transition-colors duration-150"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/25 mb-5">
              Contact
            </h3>
            <div className="space-y-3.5">
              <p className="text-[12px] text-white/25 leading-relaxed">
                Questions? We&apos;re here to help.
              </p>
              <a
                href="mailto:support@centrail.app"
                className="text-[14px] text-white/50 hover:text-white transition-colors duration-150 block"
              >
                hello@centrail.app
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Copyright strip ─────────────────────────────────────────── */}
      <div className="border-t border-white/8 px-6 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-[12px] text-white/20">
          ©{year} CentRail. All Rights Reserved.
        </p>
        <div className="flex items-center gap-5">
          <Link href="/privacy" className="text-[12px] text-white/35 hover:text-white/60 transition-colors duration-150">
            Privacy
          </Link>
          <Link href="/terms" className="text-[12px] text-white/35 hover:text-white/60 transition-colors duration-150">
            Terms
          </Link>
        </div>
      </div>

    </footer>
  );
}
