"use client";

import { SectionTag } from "./Services";

const VIDEOS = [
  { poster: "/images/hero-wedding.png" },
  { poster: "/images/service-corporate.png" },
  { poster: "/images/service-cultural.png" },
  { poster: "/images/service-babyshower.png" },
];

export default function VideoCarousel() {
  const scrollItems = [...VIDEOS, ...VIDEOS, ...VIDEOS]; // Enough elements for a seamless loop

  return (
    <section className="py-20 md:py-24 lg:py-30 relative bg-[#0d0d0d] border-t border-gold-300/10 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-10 mb-12 text-center relative z-10">
        <SectionTag>Our Magic On Screen</SectionTag>
        <h2 className="font-heading text-[clamp(2rem,5vw,3rem)] font-normal text-text-light leading-tight">
          Captured <span className="gold-gradient-text">Moments</span>
        </h2>
        <span className="metallic-line" />
      </div>

      {/* Infinite scrolling video track */}
      <div className="relative w-full overflow-hidden flex [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
        <div className="flex shrink-0 w-max animate-[infiniteScroll_50s_linear_infinite] hover:[animation-play-state:paused] gap-6 lg:gap-8 px-3 lg:px-4">
          {scrollItems.map((video, i) => (
            <div
              key={i}
              className="relative w-[85vw] sm:w-[50vw] md:w-[400px] lg:w-[480px] aspect-video rounded-3xl overflow-hidden border border-gold-300/15 group shadow-[0_8px_30px_rgba(0,0,0,0.5)] bg-dark-800"
            >
              <video
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                autoPlay
                loop
                muted
                playsInline
                poster={video.poster}
              >
                {/* Placeholders for actual videos */}
                {/* <source src="/videos/your-video.mp4" type="video/mp4" /> */}
              </video>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/10 pointer-events-none">
                <div className="w-16 h-16 rounded-full bg-gold-300/10 border border-gold-300/30 backdrop-blur-md flex items-center justify-center text-gold-300 shadow-[0_4px_20px_rgba(228,185,77,0.2)]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="ml-1">
                    <polygon points="6 4 20 12 6 20 6 4" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
