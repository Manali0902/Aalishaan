"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { SectionTag } from "./Services";
import { SocialIcon } from "./Header";

export default function Contact() {
  const [formState, setFormState] = useState<"idle" | "sending" | "sent">(
    "idle"
  );

  const socialMediaLinks = [
    { name: "Instagram", href: "https://www.instagram.com/aalishaan_events" },
    { name: "Facebook", href: "https://www.facebook.com/people/Aalishaan-Events-Entertainment/61575945446495/#" },
    { name: "YouTube", href: "https://www.youtube.com/@Aalishaan_events" },
    { name: "WhatsApp", href: "https://wa.me/919039510593?text=Hey,%20I%20wanted%20to%20enquire%20about%20your%20services" },
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState("sending");

    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch("https://formsubmit.co/ajax/aalishaanentertainment@gmail.com", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      if (response.ok) {
        setFormState("sent");
        setTimeout(() => {
          setFormState("idle");
          (e.target as HTMLFormElement).reset();
        }, 2500);
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setFormState("idle");
      alert("Failed to send message. Please try again or contact us directly.");
    }
  };

  return (
    <section
      className="py-20 md:py-24 lg:py-30 relative"
      id="contact"
      style={{
        background: "linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 100%)",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-10">
        {/* Header */}
        <div className="text-center max-w-[640px] mx-auto mb-12">
          <SectionTag>Let&apos;s Connect</SectionTag>
          <h2 className="font-heading text-[clamp(2rem,5vw,3rem)] font-normal text-text-light leading-tight mb-4">
            Get in <span className="gold-gradient-text">Touch</span>
          </h2>
          <span className="metallic-line" />
          <p className="text-[0.95rem] text-text-muted leading-relaxed mt-4">
            Ready to create something extraordinary? Reach out to us and
            let&apos;s begin planning your next unforgettable event.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12">
          {/* Info */}
          <Reveal className="flex flex-col gap-4 lg:flex-shrink-0 lg:w-[360px]">
            {[
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                ),
                title: "Phone",
                value: (
                  <>
                    <a href="tel:+919131959138" target="_blank" className="hover:text-gold-300 hover:underline transition-colors">+91 91319 59138</a>,{" "}
                    <a href="tel:+919039510593" target="_blank" className="hover:text-gold-300 hover:underline transition-colors">+91 90395 10593</a>
                  </>
                ),
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                ),
                title: "Email",
                value: <a href="mailto:aalishaanentertainment@gmail.com" target="_blank" className="hover:text-gold-300 hover:underline transition-colors">aalishaanentertainment@gmail.com</a>,
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                ),
                title: "Office",
                value: (
                  <a href="https://maps.app.goo.gl/N4MmwGrAd71QNrH27" target="_blank" rel="noopener noreferrer" className="hover:text-gold-300 hover:underline transition-colors block leading-snug">
                    212, Ratanmani Complex, New Palasia, Indore, India
                  </a>
                ),
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                ),
                title: "Working Hours",
                value: "Mon - Sat: 10 AM — 7 PM",
              },
            ].map((info) => (
              <div
                key={info.title}
                className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-gold-300/8 hover:bg-gold-300/5 hover:border-gold-300/15 transition-all duration-300"
                style={{ transitionTimingFunction: "var(--ease-out)" }}
              >
                <div className="w-11 h-11 rounded-xl bg-gold-300/8 border border-gold-300/12 flex items-center justify-center text-gold-300 flex-shrink-0">
                  {info.icon}
                </div>
                <div>
                  <h4 className="text-[0.82rem] font-medium text-gold-200 mb-0.5">
                    {info.title}
                  </h4>
                  <p className="text-[0.88rem] text-text-muted">{info.value}</p>
                </div>
              </div>
            ))}

            {/* Social Links */}
            <div className="flex gap-3 mt-2">
              {socialMediaLinks.map(
                (socialMedia) => (
                  <a
                    key={socialMedia.name}
                    href={socialMedia.href}
                    target="_blank"
                    aria-label={socialMedia.name}
                    className="w-[42px] h-[42px] rounded-xl bg-gold-300/5 border border-gold-300/12 flex items-center justify-center text-gold-400 hover:bg-gold-400 hover:text-dark-900 hover:border-gold-400 hover:-translate-y-0.5 transition-all duration-300"
                    style={{ transitionTimingFunction: "var(--ease-out)" }}
                  >
                    <SocialIcon name={socialMedia.name} size={20} />
                  </a>
                )
              )}
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={200} className="flex-1">
            <form
              onSubmit={handleSubmit}
              className="bg-white/[0.03] border border-gold-300/10 rounded-3xl p-6 sm:p-8"
            >
              <input type="hidden" name="_subject" value="New Inquiry from Aalishaan Website" />
              <input type="hidden" name="_captcha" value="false" />

              <div className="mb-5">
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-gold-200 mb-2 tracking-wide"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Your name"
                  required
                  className="w-full px-[18px] py-3.5 rounded-xl border border-gold-300/12 bg-white/[0.04] text-text-light font-body text-[0.9rem] outline-none placeholder:text-text-muted/50 focus:border-gold-400 focus:bg-gold-300/4 focus:ring-[3px] focus:ring-gold-400/8 transition-all duration-300"
                  style={{ transitionTimingFunction: "var(--ease-out)" }}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-gold-200 mb-2 tracking-wide"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    placeholder="your@email.com"
                    required
                    className="w-full px-[18px] py-3.5 rounded-xl border border-gold-300/12 bg-white/[0.04] text-text-light font-body text-[0.9rem] outline-none placeholder:text-text-muted/50 focus:border-gold-400 focus:bg-gold-300/4 focus:ring-[3px] focus:ring-gold-400/8 transition-all duration-300"
                    style={{ transitionTimingFunction: "var(--ease-out)" }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-gold-200 mb-2 tracking-wide"
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="contact-phone"
                    name="phone"
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-[18px] py-3.5 rounded-xl border border-gold-300/12 bg-white/[0.04] text-text-light font-body text-[0.9rem] outline-none placeholder:text-text-muted/50 focus:border-gold-400 focus:bg-gold-300/4 focus:ring-[3px] focus:ring-gold-400/8 transition-all duration-300"
                    style={{ transitionTimingFunction: "var(--ease-out)" }}
                  />
                </div>
              </div>

              <div className="mb-5">
                <label
                  htmlFor="contact-event"
                  className="block text-sm font-medium text-gold-200 mb-2 tracking-wide"
                >
                  Event Type
                </label>
                <select
                  id="contact-event"
                  name="event"
                  className="select-gold w-full px-[18px] py-3.5 rounded-xl border border-gold-300/12 bg-white/[0.04] text-text-light font-body text-[0.9rem] outline-none focus:border-gold-400 focus:bg-gold-300/4 focus:ring-[3px] focus:ring-gold-400/8 transition-all duration-300"
                  style={{ transitionTimingFunction: "var(--ease-out)" }}
                >
                  <option value="">Select event type</option>
                  <option value="wedding">Wedding</option>
                  <option value="corporate">Corporate Event</option>
                  <option value="baby-shower">Baby Shower</option>
                  <option value="cultural">Cultural Night</option>
                  <option value="inauguration">Inauguration</option>
                  <option value="anchoring">Anchoring</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="mb-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-gold-200 mb-2 tracking-wide"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Tell us about your event..."
                  className="w-full px-[18px] py-3.5 rounded-xl border border-gold-300/12 bg-white/[0.04] text-text-light font-body text-[0.9rem] outline-none placeholder:text-text-muted/50 resize-y min-h-[100px] focus:border-gold-400 focus:bg-gold-300/4 focus:ring-[3px] focus:ring-gold-400/8 transition-all duration-300"
                  style={{ transitionTimingFunction: "var(--ease-out)" }}
                />
              </div>

              <button
                type="submit"
                disabled={formState !== "idle"}
                className={`w-full flex items-center justify-center gap-2 px-8 py-4 rounded-full text-[0.92rem] font-medium mt-2 transition-all duration-400 ${formState === "sent"
                  ? "bg-gradient-to-r from-emerald-400 to-emerald-500 text-white"
                  : "bg-gradient-to-br from-gold-400 via-gold-200 to-gold-500 text-dark-900 shadow-[0_4px_30px_rgba(212,160,48,0.15)] hover:-translate-y-0.5 hover:shadow-[0_8px_50px_rgba(212,160,48,0.25)]"
                  }`}
                style={{ transitionTimingFunction: "var(--ease-out)" }}
              >
                {formState === "idle" && (
                  <>
                    <span>Send Inquiry</span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </>
                )}
                {formState === "sending" && <span>Sending...</span>}
                {formState === "sent" && <span>✓ Sent Successfully!</span>}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
