"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { PEXELS_IMAGES } from "@/lib/constants";

const differentiators = [
  "Licensed with BIWTA, CPA, and NBR — full regulatory compliance",
  "Operations across Chittagong, Mongla, Payra, and all inland ports",
  "Dedicated customs clearance team with zero compliance incidents",
  "Multi-industry expertise: garments, steel, FMCG, chemicals, cement",
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-white py-20 lg:py-32 overflow-hidden"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src={PEXELS_IMAGES.port}
                alt="Aerial view of a major Bangladesh port facility managed by MSTA"
                fill
                quality={85}
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/40 to-transparent" />
            </div>

            {/* Gold frame accent */}
            <div
              className="absolute -bottom-4 -right-4 w-full h-full border-2 border-[#C9A84C]/30 rounded-lg pointer-events-none"
              aria-hidden="true"
            />

            {/* Floating stat card */}
            <div className="absolute -bottom-6 -left-6 lg:-left-10 bg-[#0A1628] text-white px-6 py-5 rounded-lg shadow-xl border border-[#C9A84C]/20">
              <div className="text-[#C9A84C] font-heading font-bold text-3xl">
                2001
              </div>
              <div className="text-white/70 text-sm">Established</div>
              <div className="text-xs text-[#C9A84C]/80 mt-1">
                24 years of service
              </div>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="pt-6 lg:pt-0"
          >
            {/* Badge */}
            <span className="section-badge mb-4 block">About MSTA</span>

            {/* Heading */}
            <h2
              id="about-heading"
              className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A2744] mb-6 leading-tight"
            >
              24 Years of Navigating{" "}
              <span className="text-[#C9A84C]">Bangladesh&apos;s Waters</span>
            </h2>

            {/* Body */}
            <div className="space-y-4 text-[#64748B] leading-relaxed mb-8">
              <p>
                Founded in 2001, Mother Shipping &amp; Trading Agency (MSTA) has
                grown from a small Chittagong-based operation into one of
                Bangladesh&apos;s most trusted inland and cargo shipping
                agencies. Over two decades, we have built deep expertise in the
                country&apos;s complex waterway network and port ecosystems.
              </p>
              <p>
                Our mission is simple: facilitate the safe, efficient, and
                compliant movement of goods for every client we serve. Whether
                it&apos;s a single container or a fleet of bulk cargo vessels,
                we apply the same rigorous standards and personal attention to
                every shipment.
              </p>
              <p>
                We hold full government licensing with BIWTA, the Chittagong
                Port Authority, and the National Board of Revenue. This
                compliance infrastructure — combined with our team&apos;s deep
                local knowledge — means your cargo moves smoothly through
                Bangladesh&apos;s regulatory environment every time.
              </p>
            </div>

            {/* Checkmarks */}
            <ul className="space-y-3 mb-8" role="list">
              {differentiators.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    className="flex-shrink-0 w-5 h-5 rounded-full bg-[#C9A84C]/15 flex items-center justify-center mt-0.5"
                    aria-hidden="true"
                  >
                    <Check size={11} className="text-[#C9A84C]" />
                  </span>
                  <span className="text-[#64748B] text-sm">{item}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-gold inline-flex items-center gap-2 rounded"
            >
              Contact Our Team
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
