"use client";

import { motion } from "framer-motion";

interface Props {
  className?: string;
  useMotion?: boolean;
}

export function AppStoreButtons({ className = "", useMotion = true }: Props) {
  const AppStoreButton = useMotion ? motion.a : "a";
  const GooglePlayButton = useMotion ? motion.div : "div";

  const appStoreProps = useMotion
    ? { whileHover: { scale: 1.05, y: -2 }, whileTap: { scale: 0.95 } }
    : {};

  return (
    <div className={`flex flex-col sm:flex-row gap-3 items-start ${className}`}>
      <AppStoreButton
        {...appStoreProps}
        href="https://apps.apple.com/app/centrail/id6760421151"
        className="flex items-center gap-3 px-5 py-3.5 bg-black text-white font-semibold hover:bg-slate-800 transition-colors border border-slate-700 rounded-xl"
      >
        <svg className="w-6 h-6 shrink-0" fill="currentColor" viewBox="0 0 384 512">
          <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
        </svg>
        <div className="text-left">
          <div className="text-[11px] leading-tight opacity-80">Download on the</div>
          <div className="text-base leading-tight mt-0.5">App Store</div>
        </div>
      </AppStoreButton>

      <GooglePlayButton className="relative flex items-center gap-3 px-5 py-3.5 bg-black text-white font-semibold opacity-50 grayscale cursor-not-allowed border border-slate-700 rounded-xl">
        <svg className="w-6 h-6 shrink-0" fill="currentColor" viewBox="0 0 24 24">
          <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
        </svg>
        <div className="text-left">
          <div className="text-[11px] leading-tight opacity-80">Get it on</div>
          <div className="text-base leading-tight mt-0.5">Google Play</div>
        </div>
        <span className="absolute top-1 right-1 bg-orange-500 text-white text-[8px] font-semibold px-1.5 py-0.5 rounded-full">
          Soon
        </span>
      </GooglePlayButton>
    </div>
  );
}
