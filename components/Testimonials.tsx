"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Link from "next/link";
import { SectionTag } from "./Services";

const TESTIMONIALS = [
  {
    text: "Aalishaan transformed our wedding into an absolute fairytale. Every detail was immaculate — the décor, the lighting, the coordination. Our guests are still talking about it!",
    name: "Priya & Arjun",
    role: "Wedding, Mumbai",
    initial: "P",
  },
  {
    text: "The corporate gala they organized for our company was nothing short of world-class. Professional, creative, and flawlessly executed. Highly recommend!",
    name: "Rajesh Mehta",
    role: "Corporate Gala, Delhi",
    initial: "R",
  },
  {
    text: "They handled our baby shower with so much love and creativity. The pastel theme, the attention to little details — everything was perfect beyond words.",
    name: "Sneha Kapoor",
    role: "Baby Shower, Pune",
    initial: "S",
  },
  {
    text: "Our Navratri cultural night was an absolute hit! The stage design, performances, and crowd management were all handled with exceptional finesse.",
    name: "Amit Patel",
    role: "Cultural Night, Ahmedabad",
    initial: "A",
  },
  {
    text: "The inauguration ceremony of our new office was grand yet elegant. Everything from the red carpet to the ribbon-cutting was executed to perfection.",
    name: "Neha Sharma",
    role: "Inauguration, Bangalore",
    initial: "N",
  },
];

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const autoSlideRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef(0);

  const goToSlide = useCallback((index: number) => {
    let idx = index;
    if (idx < 0) idx = TESTIMONIALS.length - 1;
    if (idx >= TESTIMONIALS.length) idx = 0;
    setCurrentSlide(idx);
  }, []);

  const resetAutoSlide = useCallback(() => {
    if (autoSlideRef.current) clearInterval(autoSlideRef.current);
    autoSlideRef.current = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 5000);
  }, [currentSlide, goToSlide]);

  useEffect(() => {
    autoSlideRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => {
      if (autoSlideRef.current) clearInterval(autoSlideRef.current);
    };
  }, []);

  const handlePrev = () => {
    goToSlide(currentSlide - 1);
    resetAutoSlide();
  };

  const handleNext = () => {
    goToSlide(currentSlide + 1);
    resetAutoSlide();
  };

  return (
    <section
      className="py-20 md:py-24 lg:py-30 relative"
      id="testimonials"
      style={{
        background: "linear-gradient(180deg, #f7f0e8 0%, #efe1cc 50%, #f7f0e8 100%)",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-10">
        {/* Header */}
        <div className="text-center max-w-[640px] mx-auto mb-12">
          <SectionTag>Client Love</SectionTag>
          <h2 className="font-heading text-[clamp(2rem,5vw,3rem)] font-normal text-text-dark leading-tight mb-4">
            What Our <span className="gold-gradient-text">Clients Say</span>
          </h2>
          <span className="metallic-line" />
          <p className="text-[0.95rem] text-text-body leading-relaxed mt-4">
            Every event we create begins with trust and ends with smiles.
            Here&apos;s what our clients have to say about their experience with
            us.
          </p>
        </div>

        {/* Carousel */}
        <div className="max-w-full overflow-hidden relative">
          <div
            ref={trackRef}
            className="flex transition-transform duration-600"
            style={{
              transform: `translateX(-${currentSlide * 100}%)`,
              transitionTimingFunction: "var(--ease-out)",
            }}
            onTouchStart={(e) => {
              touchStartX.current = e.changedTouches[0].screenX;
            }}
            onTouchEnd={(e) => {
              const diff = touchStartX.current - e.changedTouches[0].screenX;
              if (Math.abs(diff) > 50) {
                if (diff > 0) handleNext();
                else handlePrev();
              }
            }}
          >
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="min-w-full w-full flex-shrink-0 box-border"
              >
                <div className="bg-white rounded-[20px] p-8 sm:p-10 border border-gold-300/10 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
                  <div className="font-heading text-[4rem] leading-[0.8] gold-gradient-text mb-2">
                    &ldquo;
                  </div>
                  <p className="text-[0.95rem] leading-relaxed text-text-body mb-6 italic">
                    {t.text}
                  </p>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-gold-400 via-gold-200 to-gold-500 flex items-center justify-center font-heading text-xl font-semibold text-dark-900">
                      {t.initial}
                    </div>
                    <div>
                      <div className="font-medium text-text-dark text-[0.92rem]">
                        {t.name}
                      </div>
                      <div className="text-xs text-text-muted">{t.role}</div>
                    </div>
                  </div>
                  <div className="text-gold-400 text-[0.9rem] tracking-widest">
                    ★★★★★
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={handlePrev}
            className="w-11 h-11 rounded-full bg-white border border-gold-300/20 flex items-center justify-center text-gold-500 shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:bg-gold-400 hover:text-white hover:border-gold-400 transition-all duration-300"
            style={{ transitionTimingFunction: "var(--ease-out)" }}
            aria-label="Previous testimonial"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  goToSlide(i);
                  resetAutoSlide();
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === currentSlide
                    ? "w-6 bg-gold-400"
                    : "w-2 bg-gold-400/20"
                }`}
                style={{ transitionTimingFunction: "var(--ease-out)" }}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-11 h-11 rounded-full bg-white border border-gold-300/20 flex items-center justify-center text-gold-500 shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:bg-gold-400 hover:text-white hover:border-gold-400 transition-all duration-300"
            style={{ transitionTimingFunction: "var(--ease-out)" }}
            aria-label="Next testimonial"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* See More Button */}
        <div className="mt-16 text-center">
          <Link
            href="/testimonials"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium tracking-wide bg-white border border-gold-300/40 text-gold-500 shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:bg-gold-400 hover:text-white hover:border-gold-400 hover:-translate-y-0.5 transition-all duration-400"
            style={{ transitionTimingFunction: "var(--ease-out)" }}
          >
            See More Testimonials
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
