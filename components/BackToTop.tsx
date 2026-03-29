"use client";

import { useState, useEffect } from "react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-6 right-6 w-[46px] h-[46px] rounded-full bg-gradient-to-br from-gold-400 via-gold-200 to-gold-500 text-dark-900 flex items-center justify-center shadow-[0_4px_30px_rgba(212,160,48,0.15)] z-[100] transition-all duration-400 ${
        visible
          ? "opacity-100 visible translate-y-0"
          : "opacity-0 invisible translate-y-5"
      } hover:-translate-y-1 hover:shadow-[0_8px_50px_rgba(212,160,48,0.25)]`}
      style={{ transitionTimingFunction: "var(--ease-out)" }}
      aria-label="Back to top"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <polyline points="18 15 12 9 6 15" />
      </svg>
    </button>
  );
}
