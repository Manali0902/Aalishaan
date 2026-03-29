"use client";

import Link from "next/link";
import Reveal from "./Reveal";
import { SectionTag } from "./Services";

export default function Achievements() {
  return (
    <section
      className="py-20 md:py-24 lg:py-30 relative overflow-hidden"
      id="achievements"
      style={{
        background: "linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 100%)",
      }}
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, rgba(212,160,48,0.06) 0%, transparent 60%), radial-gradient(ellipse at 80% 30%, rgba(228,185,77,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-10 relative z-[1]">
        {/* Header */}
        <div className="text-center max-w-[640px] mx-auto mb-12">
          <SectionTag>Our Pride</SectionTag>
          <h2 className="font-heading text-[clamp(2rem,5vw,3rem)] font-normal text-text-light leading-tight mb-4">
            Our <span className="gold-gradient-text">Achievements</span>
          </h2>
          <span className="metallic-line" />
          <p className="text-[0.95rem] text-text-muted leading-relaxed mt-4">
            A legacy built on passion, excellence, and the relentless pursuit of
            creating extraordinary experiences.
          </p>
        </div>

        <div className="flex flex-col gap-8 lg:gap-10">
          {/* Guinness Record Card */}
          <Reveal>
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-gold-300/5 to-dark-700/90 border border-gold-300/15 p-8 sm:p-10 lg:p-14">
              <div className="absolute -top-24 -right-24 w-[300px] h-[300px] rounded-full bg-[radial-gradient(circle,rgba(228,185,77,0.08),transparent_70%)] pointer-events-none" />
              <div className="relative z-[1]">
                <div className="inline-flex items-center gap-2 px-5 py-2 text-[0.72rem] font-medium tracking-[2px] uppercase text-gold-300 border border-gold-300/20 rounded-full mb-5 bg-gold-300/5">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold-300">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  Guinness World Record
                </div>
                <h3 className="font-heading text-[clamp(1.8rem,5vw,2.4rem)] font-normal text-text-light mb-4">
                  World Record{" "}
                  <span className="gold-gradient-text">Holders</span>
                </h3>
                <p className="text-[0.92rem] text-text-muted leading-relaxed max-w-[560px] mb-6">
                  We are proud holders of the{" "}
                  <strong className="text-gold-200">Guinness World Record</strong> — a
                  testament to our passion for pushing boundaries and creating
                  events that redefine possibilities. This achievement reflects our
                  commitment to excellence on a global stage.
                </p>
                <div className="flex flex-wrap gap-4">
                  {[
                    { icon: "🏆", text: "Certified Record" },
                    { icon: "🌍", text: "Global Recognition" },
                    { icon: "⭐", text: "Industry First" },
                  ].map((item) => (
                    <div
                      key={item.text}
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-gold-300/5 border border-gold-300/10 text-sm text-gold-200"
                    >
                      <span className="text-base">{item.icon}</span>
                      {item.text}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            {[
              {
                number: "500+",
                title: "Successful Events",
                desc: "From intimate gatherings to grand celebrations with thousands of guests.",
              },
              {
                number: "50+",
                title: "Cities Covered",
                desc: "Creating magic across cities, bringing our signature touch everywhere.",
              },
              {
                number: "15+",
                title: "Years of Legacy",
                desc: "Over a decade of crafting unforgettable moments and beautiful memories.",
              },
              {
                number: "25+",
                title: "Industry Awards",
                desc: "Recognized by industry bodies for excellence in event management.",
              },
            ].map((stat, i) => (
              <Reveal key={stat.title} delay={(i + 1) * 100}>
                <div
                  className="bg-white/[0.03] border border-gold-300/10 rounded-[18px] p-5 sm:p-6 text-center hover:bg-gold-300/5 hover:border-gold-300/20 hover:-translate-y-1 transition-all duration-400"
                  style={{ transitionTimingFunction: "var(--ease-out)" }}
                >
                  <div className="font-heading text-[clamp(2rem,6vw,2.8rem)] font-semibold leading-none mb-2 gold-gradient-text">
                    {stat.number}
                  </div>
                  <div className="text-[0.82rem] font-medium text-gold-200 tracking-wide mb-1.5">
                    {stat.title}
                  </div>
                  <p className="text-xs text-text-muted leading-snug">
                    {stat.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Explore More Button */}
        <div className="mt-16 text-center">
          <Link
            href="/achievements"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium tracking-wide border border-gold-300/40 text-gold-300 backdrop-blur-sm hover:bg-gold-300/10 hover:border-gold-300 hover:-translate-y-0.5 transition-all duration-400"
            style={{ transitionTimingFunction: "var(--ease-out)" }}
          >
            View More Achievements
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
