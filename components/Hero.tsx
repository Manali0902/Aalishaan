"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Hero() {
  const statsRef = useRef<HTMLDivElement>(null);
  const countersAnimated = useRef(false);

  useEffect(() => {
    if (!statsRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !countersAnimated.current) {
            countersAnimated.current = true;
            animateCounters();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  function animateCounters() {
    const counters = document.querySelectorAll<HTMLSpanElement>("[data-count]");
    counters.forEach((counter) => {
      const target = parseInt(counter.dataset.count || "0");
      const duration = 2000;
      const startTime = performance.now();

      function updateCount(currentTime: number) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        counter.textContent = Math.floor(eased * target).toString();
        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          counter.textContent = target.toString();
        }
      }
      requestAnimationFrame(updateCount);
    });
  }

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const headerHeight =
        document.getElementById("site-header")?.offsetHeight || 70;
      window.scrollTo({ top: el.offsetTop - headerHeight, behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-dvh flex items-center justify-center overflow-hidden" id="home">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-wedding.png"
          alt="Luxurious wedding decoration"
          fill
          className="object-cover animate-[heroZoom_20s_ease-in-out_infinite_alternate] scale-105"
          priority
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,10,10,0.7) 0%, rgba(10,10,10,0.4) 40%, rgba(10,10,10,0.6) 70%, rgba(10,10,10,0.95) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-[1] text-center px-5 pt-24 pb-16 max-w-[760px] md:px-8">
        <div className="inline-block px-6 py-2 text-[0.7rem] font-medium tracking-[3px] uppercase text-gold-300 border border-gold-300/25 rounded-[40px] mb-6 backdrop-blur-sm bg-gold-300/5 animate-fade-in-up animate-fade-in-up-delay-1">
          Premium Event Management
        </div>

        <h1 className="font-heading text-[clamp(2.4rem,8vw,4.5rem)] font-normal text-text-light leading-[1.15] mb-5 animate-fade-in-up animate-fade-in-up-delay-2">
          Crafting <span className="gold-gradient-text">Unforgettable</span>{" "}
          Moments
        </h1>

        <p className="text-[clamp(0.9rem,2.5vw,1.1rem)] text-text-light/70 leading-relaxed max-w-[540px] mx-auto mb-8 animate-fade-in-up animate-fade-in-up-delay-3">
          From grand weddings to intimate celebrations — we bring your vision to
          life with elegance, precision, and a touch of magic.
        </p>

        <div className="flex gap-3.5 justify-center flex-wrap animate-fade-in-up animate-fade-in-up-delay-4">
          <button
            onClick={() => scrollToSection("services")}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium tracking-wide bg-gradient-to-br from-gold-400 via-gold-200 to-gold-500 text-dark-900 shadow-[0_4px_30px_rgba(212,160,48,0.15)] hover:-translate-y-0.5 hover:shadow-[0_8px_50px_rgba(212,160,48,0.25)] transition-all duration-400"
            style={{ transitionTimingFunction: "var(--ease-out)" }}
          >
            Our Services
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium tracking-wide border border-gold-300/40 text-gold-300 backdrop-blur-sm hover:bg-gold-300/10 hover:border-gold-300 hover:-translate-y-0.5 transition-all duration-400"
            style={{ transitionTimingFunction: "var(--ease-out)" }}
          >
            Get in Touch
          </button>
        </div>

        <div
          ref={statsRef}
          className="flex justify-center items-center gap-6 mt-14 animate-fade-in-up animate-fade-in-up-delay-5 md:gap-10"
        >
          <div className="text-center">
            <span className="font-heading text-[clamp(1.8rem,5vw,2.6rem)] font-semibold gold-gradient-text" data-count="500">0</span>
            <span className="font-heading text-[clamp(1.4rem,4vw,2rem)] gold-gradient-text">+</span>
            <span className="block text-[0.7rem] text-text-light/50 tracking-wider uppercase mt-1">Events Managed</span>
          </div>
          <div className="w-px h-10 bg-gold-300/20" />
          <div className="text-center">
            <span className="font-heading text-[clamp(1.8rem,5vw,2.6rem)] font-semibold gold-gradient-text" data-count="15">0</span>
            <span className="font-heading text-[clamp(1.4rem,4vw,2rem)] gold-gradient-text">+</span>
            <span className="block text-[0.7rem] text-text-light/50 tracking-wider uppercase mt-1">Years Experience</span>
          </div>
          <div className="w-px h-10 bg-gold-300/20" />
          <div className="text-center">
            <span className="font-heading text-[clamp(1.8rem,5vw,2.6rem)] font-semibold gold-gradient-text" data-count="1">0</span>
            <span className="block text-[0.7rem] text-text-light/50 tracking-wider uppercase mt-1">Guinness Record</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-[1] animate-fade-in-up animate-fade-in-up-delay-6">
        <div className="w-px h-10 bg-gradient-to-b from-gold-300 to-transparent animate-[scrollLineAnim_2s_ease-in-out_infinite]" />
        <span className="text-[0.6rem] text-text-light/40 tracking-[3px] uppercase">
          Scroll
        </span>
      </div>
    </section>
  );
}
