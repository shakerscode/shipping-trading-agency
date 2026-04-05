"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { PEXELS_IMAGES, COMPANY_INFO } from "@/lib/constants";

export default function CTA() {
  const handleScroll = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative py-24 lg:py-36 overflow-hidden"
      aria-labelledby="cta-heading"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={PEXELS_IMAGES.cargo}
          alt="Shipping containers at a Bangladesh port"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#0A1628]/85" />
        {/* Gold tint overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#C9A84C]/10 via-transparent to-[#1E3A5F]/50" />
      </div>

      {/* Gold border lines */}
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-badge mb-6 block"
        >
          Ready to Ship?
        </motion.span>

        <motion.h2
          id="cta-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
        >
          Ready to Ship with{" "}
          <span className="text-[#C9A84C]">Confidence?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-white/75 text-lg lg:text-xl leading-relaxed mb-10 max-w-2xl mx-auto"
        >
          Join over 500 companies that trust MSTA for reliable, compliant, and
          cost-effective cargo shipping across Bangladesh. Get your free quote
          today.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => handleScroll("#contact")}
            className="btn-gold text-base px-8 py-4 rounded font-semibold inline-flex items-center justify-center gap-2 group"
            aria-label="Get a free shipping quote"
          >
            Get a Free Quote
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>

          <a
            href={`tel:${COMPANY_INFO.phone.replace(/\s/g, "")}`}
            className="btn-outline-white text-base px-8 py-4 rounded font-semibold inline-flex items-center justify-center gap-2"
            aria-label={`Call us at ${COMPANY_INFO.phone}`}
          >
            <Phone size={16} aria-hidden="true" />
            Call Us Now
          </a>
        </motion.div>

        {/* Trust signals */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 flex flex-wrap justify-center gap-6 text-white/50 text-sm"
        >
          {["No commitment required", "Response within 24 hours", "24-year track record", "Government compliant"].map(
            (item) => (
              <span key={item} className="flex items-center gap-2">
                <span
                  className="w-1 h-1 rounded-full bg-[#C9A84C]"
                  aria-hidden="true"
                />
                {item}
              </span>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}
