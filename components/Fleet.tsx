"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { FLEET_ITEMS, PEXELS_IMAGES } from "@/lib/constants";

export default function Fleet() {
  return (
    <section
      id="fleet"
      className="bg-[#F4F7FC] py-20 lg:py-32"
      aria-labelledby="fleet-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="section-badge mb-4 block"
          >
            Our Capabilities
          </motion.span>

          <motion.h2
            id="fleet-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A2744]"
          >
            Our{" "}
            <span className="relative inline-block">
              Operations
              <span
                className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#C9A84C] rounded"
                aria-hidden="true"
              />
            </span>
          </motion.h2>
        </div>

        {/* Fleet Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FLEET_ITEMS.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-500 group"
              aria-labelledby={`fleet-title-${item.id}`}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={PEXELS_IMAGES[item.imageKey]}
                  alt={`${item.title} — MSTA operations`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Gold top bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 bg-[#C9A84C]"
                  aria-hidden="true"
                />
              </div>

              {/* Content */}
              <div className="p-7">
                <h3
                  id={`fleet-title-${item.id}`}
                  className="font-heading font-bold text-[#1A2744] text-xl mb-3 group-hover:text-[#C9A84C] transition-colors"
                >
                  {item.title}
                </h3>
                <p className="text-[#64748B] text-sm leading-relaxed mb-5">
                  {item.description}
                </p>

                {/* Specs */}
                <ul className="space-y-2" role="list">
                  {item.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2.5">
                      <span
                        className="w-4 h-4 rounded-full bg-[#C9A84C]/15 flex items-center justify-center flex-shrink-0"
                        aria-hidden="true"
                      >
                        <Check size={9} className="text-[#C9A84C]" />
                      </span>
                      <span className="text-[#64748B] text-xs">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
