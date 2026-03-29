"use client";

import Image from "next/image";
import Link from "next/link";
import { SocialIcon } from "./Header";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Achievements", href: "/achievements" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const SERVICE_LINKS = [
  "Weddings",
  "Corporate Events",
  "Baby Showers",
  "Cultural Nights",
  "Inaugurations",
  "Anchoring",
];

const socialMediaLinks = [
  { name: "Instagram", href: "https://www.instagram.com/aalishaan_events" },
  { name: "Facebook", href: "https://www.facebook.com/people/Aalishaan-Events-Entertainment/61575945446495/#" },
  { name: "YouTube", href: "https://www.youtube.com/@Aalishaan_events" },
  { name: "WhatsApp", href: "https://wa.me/919039510593?text=Hey,%20I%20wanted%20to%20enquire%20about%20your%20services" },
];

export default function Footer() {

  return (
    <footer className="bg-[#080808] relative overflow-hidden">
      {/* Gold line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent opacity-40" />

      <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-10">
        {/* Top */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 pt-16 pb-10">
          {/* Brand */}
          <div className="max-w-[280px]">
            <div className="flex items-center gap-2">
              <Image
                src="/images/logo-tree-large.jpg"
                alt="Aalishaan Events & Entertainment"
                width={60}
                height={60}
                className="rounded-lg mb-4"
              />
              <Image
                src="/images/logo-text.jpg"
                alt="Aalishaan Events & Entertainment"
                width={200}
                height={50}
                className="rounded-lg mb-4"
              />
            </div>
            <p className="text-[0.88rem] text-text-muted leading-relaxed mb-5">
              Crafting unforgettable moments,
              <br />
              one celebration at a time.
            </p>
            <div className="flex gap-3">
              {socialMediaLinks.map((socialMedia) => (
                <a
                  key={socialMedia.name}
                  href={socialMedia.href}
                  target="_blank"
                  aria-label={socialMedia.name}
                  className="w-9 h-9 rounded-[10px] bg-gold-300/5 border border-gold-300/10 flex items-center justify-center text-gold-400 hover:bg-gold-400 hover:text-dark-900 hover:border-gold-400 transition-all duration-300"
                  style={{ transitionTimingFunction: "var(--ease-out)" }}
                >
                  <SocialIcon name={socialMedia.name} size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-medium text-gold-200 mb-4">
              Quick Links
            </h4>
            {QUICK_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="block text-[0.85rem] text-text-muted py-1 hover:text-gold-300 hover:translate-x-1 transition-all duration-300 text-left"
                style={{ transitionTimingFunction: "var(--ease-out)" }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg font-medium text-gold-200 mb-4">
              Services
            </h4>
            {SERVICE_LINKS.map((s) => (
              <Link
                key={s}
                href="/services"
                className="block text-[0.85rem] text-text-muted py-1 hover:text-gold-300 hover:translate-x-1 transition-all duration-300 text-left"
                style={{ transitionTimingFunction: "var(--ease-out)" }}
              >
                {s}
              </Link>
            ))}
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-medium text-gold-200 mb-4">
              Contact
            </h4>
            <p className="text-[0.85rem] text-text-muted leading-relaxed mb-2">
              <a href="tel:+919131959138" target="_blank" className="hover:text-gold-300 hover:underline transition-colors">+91 91319 59138</a>, <a href="tel:+919039510593" className="hover:text-gold-300 hover:underline transition-colors">+91 90395 10593</a>
            </p>
            <p className="text-[0.85rem] text-text-muted leading-relaxed mb-2">
              <a href="mailto:aalishaanentertainment@gmail.com" target="_blank" className="hover:text-gold-300 hover:underline transition-colors">aalishaanentertainment@gmail.com</a>
            </p>
            <p className="text-[0.85rem] text-text-muted leading-relaxed">
              <a href="https://maps.app.goo.gl/N4MmwGrAd71QNrH27" target="_blank" rel="noopener noreferrer" className="hover:text-gold-300 hover:underline transition-colors">
                212, Ratanmani Complex, New Palasia, Indore, India
              </a>
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gold-300/8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-center">
          <p className="text-xs text-text-muted/50">
            © 2026 Aalishaan Events & Entertainment. All Rights Reserved.
          </p>
          <p className="text-[0.72rem] text-gold-300/30">
            Crafted with ♥ in India
          </p>
        </div>
      </div>
    </footer>
  );
}
