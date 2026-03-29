"use client";

import Reveal from "./Reveal";

const BRANDS = [
  "JITO",
  "Volkswagen",
  "TATA",
  "Acropolis",
  "Totall Hospital",
];

export default function Brands() {
  // Duplicate arrays to create identical seamless loop
  const scrollItems = [...BRANDS, ...BRANDS, ...BRANDS];

  return (
    <section className="py-12 md:py-16 bg-cream border-y border-gold-300/10 overflow-hidden relative">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-10 mb-8 text-center">
        <Reveal>
          <span className="inline-block text-[0.65rem] font-medium tracking-[4px] uppercase text-gold-400">
            Trusted By The Best
          </span>
        </Reveal>
      </div>

      {/* Infinite scrolling container */}
      <div className="relative w-full overflow-hidden flex [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex shrink-0 w-max animate-[infiniteScroll_30s_linear_infinite] hover:[animation-play-state:paused] gap-12 sm:gap-20 md:gap-24 opacity-70">
          {scrollItems.map((brand, i) => (
            <div
              key={`${brand}-${i}`}
              className="flex items-center justify-center grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-400"
            >
              <span className="font-heading text-2xl md:text-3xl font-semibold tracking-wider text-text-dark whitespace-nowrap">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
