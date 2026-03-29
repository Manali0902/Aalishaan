"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Achievements", href: "/achievements" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile nav is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-400 ${
        scrolled
          ? "bg-dark-900/92 backdrop-blur-xl shadow-[0_2px_30px_rgba(0,0,0,0.3)]"
          : "bg-transparent"
      }`}
      style={{ transitionTimingFunction: "var(--ease-out)" }}
    >
      <div className="flex items-center justify-between max-w-[1200px] mx-auto px-5 py-3.5 md:px-10">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 z-10">
          <Image
            src="/images/logo-tree.jpg"
            alt="Aalishaan Logo"
            width={40}
            height={40}
            className="rounded-lg object-cover border border-gold-300/30"
          />
          <div className="flex flex-col">
            <span className="text-left font-heading text-xl font-semibold leading-tight gold-gradient-text">
              Aalishaan
            </span>
            <span className="text-[0.55rem] tracking-[2px] uppercase text-text-muted font-normal">
              Events & Entertainment
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 text-sm font-normal rounded-full transition-all duration-300 relative ${
                  isActive
                    ? "text-gold-300"
                    : "text-text-muted hover:text-gold-300"
                }`}
                style={{ transitionTimingFunction: "var(--ease-out)" }}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold-300" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Hamburger */}
        <button
          className="lg:hidden flex flex-col gap-[5px] p-2 z-10"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
        >
          <span
            className={`w-6 h-0.5 bg-gold-300 rounded transition-all duration-300 ${
              mobileOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
            style={{ transitionTimingFunction: "var(--ease-out)" }}
          />
          <span
            className={`w-6 h-0.5 bg-gold-300 rounded transition-all duration-300 ${
              mobileOpen ? "opacity-0 -translate-x-2.5" : ""
            }`}
            style={{ transitionTimingFunction: "var(--ease-out)" }}
          />
          <span
            className={`w-6 h-0.5 bg-gold-300 rounded transition-all duration-300 ${
              mobileOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
            style={{ transitionTimingFunction: "var(--ease-out)" }}
          />
        </button>
      </div>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[998] transition-all duration-400 ${
          mobileOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
        style={{ transitionTimingFunction: "var(--ease-out)" }}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Nav Drawer */}
      <nav
        className={`fixed top-0 right-0 w-[min(320px,85vw)] h-dvh bg-gradient-to-b from-[#0f0f0f] to-[#1a1510] z-[999] flex flex-col p-6 overflow-y-auto transition-transform duration-500 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ transitionTimingFunction: "var(--ease-out)" }}
      >
        <div className="flex items-center justify-between mb-10 pb-5 border-b border-gold-300/12">
          <Image
            src="/images/logo-tree.jpg"
            alt="Aalishaan"
            width={44}
            height={44}
            className="rounded-[10px] border border-gold-300/30"
          />
          <button
            onClick={() => setMobileOpen(false)}
            className="text-gold-300 text-3xl w-10 h-10 flex items-center justify-center rounded-full bg-gold-300/5"
            aria-label="Close menu"
          >
            ×
          </button>
        </div>

        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`block py-3.5 font-heading text-2xl font-normal border-b border-white/5 text-left transition-all duration-300 ${
                isActive
                  ? "text-gold-300 pl-2.5"
                  : "text-text-muted hover:text-gold-300 hover:pl-2.5"
              }`}
              style={{ transitionTimingFunction: "var(--ease-out)" }}
            >
              {item.label}
            </Link>
          );
        })}

        <div className="mt-auto pt-6 border-t border-gold-300/10">
          <p className="text-sm text-text-muted italic mb-4">
            Let&apos;s create magic together
          </p>
          <div className="flex gap-4">
            {["Instagram", "Facebook", "YouTube"].map((platform) => (
              <a
                key={platform}
                href="#"
                aria-label={platform}
                className="text-gold-400 hover:text-gold-200 transition-colors duration-300"
              >
                <SocialIcon name={platform} size={22} />
              </a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}

function SocialIcon({
  name,
  size = 20,
}: {
  name: string;
  size?: number;
}) {
  switch (name) {
    case "Instagram":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Facebook":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "YouTube":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.13C5.12 19.56 12 19.56 12 19.56s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
        </svg>
      );
    case "WhatsApp":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
        </svg>
      );
    default:
      return null;
  }
}

export { SocialIcon };
