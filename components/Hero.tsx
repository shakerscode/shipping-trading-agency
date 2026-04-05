"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown, Clock, MapPin, Headphones } from "lucide-react";
import { PEXELS_IMAGES } from "@/lib/constants";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const highlights = [
  { icon: Clock, label: "24 Years", sub: "Of Trusted Service" },
  { icon: MapPin, label: "All Major Ports", sub: "Coverage Nationwide" },
  { icon: Headphones, label: "24/7 Operations", sub: "Always Available" },
];

export default function Hero() {
  const handleScroll = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col"
      aria-label="Hero section"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={PEXELS_IMAGES.hero}
          alt="Large cargo ship navigating the open sea — Mother Shipping & Trading Agency"
          fill
          priority
          quality={85}
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Base dark overlay */}
        <div className="absolute inset-0 bg-black/60" />
        {/* Directional overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/80 via-[#0A1628]/50 to-[#0A1628]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/70 via-transparent to-[#0A1628]/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col justify-center flex-1 pt-24 pb-16 lg:pt-32">
          <div className="max-w-3xl">
            {/* Badge */}
            <motion.div
              initial="hidden"
              animate="visible"
              custom={0.1}
              variants={fadeInUp}
              className="inline-flex items-center gap-3 mb-6"
            >
              <div className="h-px w-8 bg-[#C9A84C]" aria-hidden="true" />
              <span className="text-[#C9A84C] text-xs font-semibold tracking-[0.3em] uppercase">
                Trusted Since 2001
              </span>
              <div className="h-px w-8 bg-[#C9A84C]" aria-hidden="true" />
            </motion.div>

            {/* H1 */}
            <motion.h1
              initial="hidden"
              animate="visible"
              custom={0.2}
              variants={fadeInUp}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight text-shadow-lg mb-6"
            >
              Bangladesh&apos;s Most{" "}
              <span className="text-[#C9A84C] relative">
                Reliable
                <span
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#C9A84C]/50 rounded"
                  aria-hidden="true"
                />
              </span>
              <br className="hidden sm:block" />
              Shipping &amp; Cargo Agency
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial="hidden"
              animate="visible"
              custom={0.35}
              variants={fadeInUp}
              className="text-white/80 text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl"
            >
              Facilitating the safe and efficient movement of goods across all
              major ports of Bangladesh for over 24 years. Government-compliant,
              multi-port operations you can count on.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial="hidden"
              animate="visible"
              custom={0.5}
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={() => handleScroll("#services")}
                className="btn-gold text-base px-8 py-4 rounded font-semibold inline-flex items-center justify-center gap-2"
                aria-label="Explore our services"
              >
                Explore Services
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
              <button
                onClick={() => handleScroll("#contact")}
                className="btn-outline-white text-base px-8 py-4 rounded font-semibold inline-flex items-center justify-center gap-2"
                aria-label="Contact us"
              >
                Contact Us
              </button>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex justify-center pb-8"
        >
          <button
            onClick={() => handleScroll("#services")}
            className="flex flex-col items-center gap-2 text-white/50 hover:text-white/80 transition-colors group"
            aria-label="Scroll down to services"
          >
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <ChevronDown
              size={20}
              className="animate-bounce-slow"
              aria-hidden="true"
            />
          </button>
        </motion.div>
      </div>

      {/* Bottom Highlight Strip */}
      <div className="relative z-10 bg-[#0A1628]/90 backdrop-blur-sm border-t border-[#C9A84C]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 divide-x divide-[#C9A84C]/20">
            {highlights.map(({ icon: Icon, label, sub }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.15, duration: 0.6 }}
                className="flex flex-col sm:flex-row items-center sm:items-start gap-3 py-5 px-4 sm:px-8"
              >
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-full bg-[#C9A84C]/15 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <Icon size={18} className="text-[#C9A84C]" />
                </div>
                <div className="text-center sm:text-left">
                  <div className="text-white font-heading font-bold text-base sm:text-lg leading-tight">
                    {label}
                  </div>
                  <div className="text-white/50 text-xs sm:text-sm">{sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
