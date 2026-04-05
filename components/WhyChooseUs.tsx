"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { WHY_REASONS, PEXELS_IMAGES } from "@/lib/constants";

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="bg-[#0A1628] py-20 lg:py-32 relative overflow-hidden"
      aria-labelledby="why-heading"
    >
      {/* Background image with low opacity */}
      <div className="absolute inset-0 opacity-10">
        <Image
          src={PEXELS_IMAGES.port}
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
          aria-hidden="true"
        />
      </div>

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/60 via-transparent to-[#0A1628]/60"
        aria-hidden="true"
      />

      {/* Decorative lines */}
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="section-badge mb-4 block"
          >
            Why MSTA
          </motion.span>

          <motion.h2
            id="why-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight"
          >
            Why Leading Companies{" "}
            <span className="text-[#C9A84C]">Choose MSTA</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 mx-auto w-20 h-0.5 bg-[#C9A84C]"
            aria-hidden="true"
          />
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {WHY_REASONS.map((reason, i) => (
            <motion.article
              key={reason.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card rounded-lg p-7 group hover:border-[#C9A84C]/40 transition-all duration-300"
              aria-labelledby={`reason-title-${reason.id}`}
            >
              {/* Number badge */}
              <div className="flex items-center gap-4 mb-5">
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-full border border-[#C9A84C]/40 flex items-center justify-center group-hover:border-[#C9A84C] group-hover:bg-[#C9A84C]/10 transition-all duration-300"
                  aria-hidden="true"
                >
                  <span className="font-heading font-bold text-[#C9A84C] text-sm">
                    {reason.number}
                  </span>
                </div>
                <div
                  className="flex-1 h-px bg-[#C9A84C]/20 group-hover:bg-[#C9A84C]/40 transition-colors"
                  aria-hidden="true"
                />
              </div>

              {/* Title */}
              <h3
                id={`reason-title-${reason.id}`}
                className="font-heading font-bold text-white text-lg mb-3 group-hover:text-[#C9A84C] transition-colors duration-300"
              >
                {reason.title}
              </h3>

              {/* Description */}
              <p className="text-[#94A3B8] text-sm leading-relaxed">
                {reason.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
