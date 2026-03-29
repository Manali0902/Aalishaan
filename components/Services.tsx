"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

const SERVICES = [
  {
    title: "Weddings",
    desc: "From intimate ceremonies to grand celebrations, we craft dream weddings with meticulous attention to every detail.",
    img: "/images/hero-wedding.png",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    title: "Corporate Events",
    desc: "Professional event solutions for conferences, galas, product launches, and corporate milestones.",
    img: "/images/service-corporate.png",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  },
  {
    title: "Baby Showers",
    desc: "Charming and heartwarming celebrations for life's most precious beginnings, styled to perfection.",
    img: "/images/service-babyshower.png",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    title: "Cultural Nights",
    desc: "Vibrant cultural celebrations featuring traditional performances, stunning décor, and unforgettable festivities.",
    img: "/images/service-cultural.png",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    ),
  },
  {
    title: "Inaugurations",
    desc: "Grand openings and ceremonial events managed with sophistication and impactful presentation.",
    img: "/images/service-inauguration.png",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 15l-2-4h4l-2 4z" />
        <path d="M5 21h14" />
        <path d="M12 3v12" />
        <circle cx="12" cy="3" r="1" />
      </svg>
    ),
  },
  {
    title: "Anchoring",
    desc: "Professional hosting and anchoring services that keep your audience engaged and the energy high throughout.",
    img: "/images/service-anchoring.png",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <line x1="12" y1="19" x2="12" y2="23" />
        <line x1="8" y1="23" x2="16" y2="23" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section
      className="py-20 md:py-24 lg:py-30 relative"
      id="services"
      style={{
        background: "linear-gradient(180deg, #faf8f5 0%, #f5ede0 50%, #faf8f5 100%)",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-10">
        {/* Header */}
        <div className="text-center max-w-[640px] mx-auto mb-12">
          <SectionTag>What We Offer</SectionTag>
          <h2 className="font-heading text-[clamp(2rem,5vw,3rem)] font-normal text-text-dark leading-tight mb-4">
            Our <span className="gold-gradient-text">Services</span>
          </h2>
          <span className="metallic-line" />
          <p className="text-[0.95rem] text-text-body leading-relaxed mt-4">
            Every event is a story waiting to be told. We specialize in creating
            bespoke celebrations that reflect your unique style and leave lasting
            impressions.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={i * 100}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>

        {/* Explore More Button */}
        <div className="mt-16 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium tracking-wide bg-gradient-to-br from-gold-400 via-gold-200 to-gold-500 text-dark-900 shadow-[0_4px_30px_rgba(212,160,48,0.15)] hover:-translate-y-0.5 hover:shadow-[0_8px_50px_rgba(212,160,48,0.25)] transition-all duration-400"
            style={{ transitionTimingFunction: "var(--ease-out)" }}
          >
            Explore More Services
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

function ServiceCard({
  service,
}: {
  service: (typeof SERVICES)[number];
}) {
  return (
    <div
      className="bg-white rounded-[20px] overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-gold-300/8 hover:-translate-y-1.5 hover:shadow-[0_4px_30px_rgba(212,160,48,0.15)] hover:border-gold-300/20 transition-all duration-500 group"
      style={{ transitionTimingFunction: "var(--ease-out)" }}
    >
      <div className="relative h-[200px] lg:h-[220px] overflow-hidden">
        <Image
          src={service.img}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.08]"
          style={{ transitionTimingFunction: "var(--ease-out)" }}
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, transparent 40%, rgba(10,10,10,0.4) 100%)",
          }}
        />
      </div>
      <div className="p-6">
        <div className="w-12 h-12 rounded-[14px] bg-gradient-to-br from-gold-300/8 to-gold-200/4 border border-gold-300/15 flex items-center justify-center text-gold-400 mb-4">
          {service.icon}
        </div>
        <h3 className="font-heading text-[1.35rem] font-medium text-text-dark mb-2">
          {service.title}
        </h3>
        <p className="text-[0.88rem] text-text-body leading-relaxed">
          {service.desc}
        </p>
      </div>
    </div>
  );
}

export function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block text-xs font-medium tracking-[3px] uppercase text-gold-400 mb-3 relative px-5 before:content-[''] before:absolute before:top-1/2 before:left-[-16px] before:w-[30px] before:h-px before:bg-gradient-to-r before:from-gold-400 before:to-gold-200 after:content-[''] after:absolute after:top-1/2 after:right-[-16px] after:w-[30px] after:h-px after:bg-gradient-to-r after:from-gold-200 after:to-gold-400">
      {children}
    </span>
  );
}
