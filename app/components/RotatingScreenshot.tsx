"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const images = [
  { src: "/images/transactions.png",      alt: "Transactions view"  },
  { src: "/images/category_expenses.png", alt: "Category expenses"  },
  { src: "/images/currencies_list.png",   alt: "Currencies list"    },
  { src: "/images/sync_with_cloud.png",   alt: "Cloud sync"         },
];

export function RotatingScreenshot() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % images.length), 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative flex justify-center md:justify-end">
      <div className="relative w-60 sm:w-72">

        {/* Ghost cards behind — purely decorative, no blur */}
        <div
          aria-hidden
          className="absolute inset-0 rounded-[2.5rem] opacity-30"
          style={{ transform: "rotate(5deg) scale(0.96) translateY(10px)", zIndex: 0 }}
        >
          <Image
            src={images[(index + 1) % images.length].src}
            alt=""
            fill
            className="rounded-[2.5rem] object-cover"
          />
        </div>
        <div
          aria-hidden
          className="absolute inset-0 rounded-[2.5rem] opacity-15"
          style={{ transform: "rotate(9deg) scale(0.92) translateY(18px)", zIndex: 0 }}
        >
          <Image
            src={images[(index + 2) % images.length].src}
            alt=""
            fill
            className="rounded-[2.5rem] object-cover"
          />
        </div>

        {/* All images stacked — crossfade via opacity only, no exit gap */}
        <div className="relative" style={{ zIndex: 1 }}>
          {images.map((img, i) => (
            <div
              key={img.src}
              className="transition-opacity duration-500 ease-in-out"
              style={{
                position: i === 0 ? "relative" : "absolute",
                inset: 0,
                opacity: i === index ? 1 : 0,
                pointerEvents: i === index ? "auto" : "none",
              }}
            >
              <Image
                src={img.src}
                alt={i === index ? img.alt : ""}
                width={320}
                height={652}
                className="w-60 rounded-[2.5rem] drop-shadow-2xl sm:w-72"
              />
            </div>
          ))}
        </div>

        {/* Dot indicators */}
        <div className="mt-5 flex justify-center gap-1.5" style={{ position: "relative", zIndex: 2 }}>
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Show screenshot ${i + 1}`}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: i === index ? 20 : 6,
                backgroundColor: i === index ? "#0f172a" : "rgba(0,0,0,0.2)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
