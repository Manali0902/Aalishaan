"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { SectionTag } from "./Services";

export default function About() {
  return (
    <section
      className="py-20 md:py-24 lg:py-30 relative"
      id="about"
      style={{
        background: "linear-gradient(180deg, #faf8f5 0%, #f5ede0 50%, #faf8f5 100%)",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Visual */}
          <Reveal className="relative flex justify-center lg:flex-shrink-0 lg:w-[380px]">
            <div className="relative w-[min(320px,85vw)] lg:w-[380px] aspect-square rounded-3xl overflow-hidden">
              <Image
                src="/images/logo-tree-large.jpg"
                alt="Aalishaan Events Tree Logo"
                fill
                className="object-cover"
              />
              <div className="absolute -inset-1 rounded-[28px] border border-gold-300/20 pointer-events-none" />
            </div>
            <div className="absolute -bottom-4 right-[10%] bg-gradient-to-br from-gold-400 via-gold-200 to-gold-500 rounded-2xl px-6 py-4 flex items-center gap-2.5 shadow-[0_8px_50px_rgba(212,160,48,0.25)]">
              <span className="font-heading text-[2rem] font-bold text-dark-900 leading-none">
                15+
              </span>
              <span className="text-[0.72rem] font-medium text-dark-700 leading-tight uppercase tracking-wide">
                Years of
                <br />
                Excellence
              </span>
            </div>
          </Reveal>

          {/* Content */}
          <Reveal delay={200} className="flex-1">
            <div className="text-left">
              <SectionTag>Who We Are</SectionTag>
            </div>
            <h2 className="font-heading text-[clamp(2rem,5vw,3rem)] font-normal text-text-dark leading-tight mb-4 text-left">
              About <span className="gold-gradient-text">Aalishaan</span>
            </h2>
            <span className="metallic-line metallic-line-left" />

            <p className="text-[0.92rem] text-text-body leading-relaxed mb-4 mt-6">
              <strong className="text-text-dark">
                Aalishaan Events & Entertainment
              </strong>{" "}
              is more than an event management company — we are architects of
              unforgettable experiences. With over 15 years of expertise, we have
              been transforming ordinary occasions into extraordinary
              celebrations.
            </p>
            <p className="text-[0.92rem] text-text-body leading-relaxed mb-4">
              Our name, &ldquo;Aalishaan,&rdquo; meaning &ldquo;grand and
              magnificent,&rdquo; perfectly captures our philosophy. Every event
              we undertake is infused with creativity, precision, and an
              unwavering commitment to excellence.
            </p>
            <p className="text-[0.92rem] text-text-body leading-relaxed mb-6">
              From dreamy weddings and corporate galas to cultural festivals and
              milestone celebrations, our team of passionate professionals brings
              a fresh perspective and impeccable execution to every project.
            </p>

            <div className="flex flex-col gap-4">
              {[
                {
                  title: "Creative Excellence",
                  desc: "Unique concepts tailored to your vision",
                },
                {
                  title: "Flawless Execution",
                  desc: "Meticulous planning down to every detail",
                },
                {
                  title: "Client First",
                  desc: "Your happiness is our ultimate reward",
                },
              ].map((value) => (
                <div
                  key={value.title}
                  className="flex items-start gap-3.5 p-4 rounded-[14px] bg-gold-300/4 border border-gold-300/8 hover:bg-gold-300/8 hover:border-gold-300/15 transition-all duration-300"
                  style={{ transitionTimingFunction: "var(--ease-out)" }}
                >
                  <span className="text-gold-400 text-lg mt-0.5">✦</span>
                  <div>
                    <h4 className="text-[0.92rem] font-medium text-text-dark mb-1">
                      {value.title}
                    </h4>
                    <p className="text-[0.82rem] text-text-body">
                      {value.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Learn More Button */}
            <div className="mt-10">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium tracking-wide bg-gradient-to-br from-gold-400 via-gold-200 to-gold-500 text-dark-900 shadow-[0_4px_30px_rgba(212,160,48,0.15)] hover:-translate-y-0.5 hover:shadow-[0_8px_50px_rgba(212,160,48,0.25)] transition-all duration-400"
                style={{ transitionTimingFunction: "var(--ease-out)" }}
              >
                Learn More About Us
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}
