"use client";

import { motion } from "framer-motion";
import { INDUSTRIES } from "@/lib/constants";

export default function Partners() {
  return (
    <section
      className="bg-white py-12 border-y border-gray-100"
      aria-labelledby="partners-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          id="partners-heading"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-[#94A3B8] text-sm font-semibold tracking-widest uppercase mb-8"
        >
          Trusted by Industries Across Bangladesh
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center items-center gap-3 lg:gap-4"
          role="list"
          aria-label="Industries we serve"
        >
          {INDUSTRIES.map((industry, i) => (
            <motion.div
              key={industry}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              role="listitem"
            >
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-200 bg-[#F4F7FC] text-[#1A2744] text-sm font-semibold hover:border-[#C9A84C]/40 hover:bg-[#C9A84C]/5 hover:text-[#C9A84C] transition-all duration-300 cursor-default">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] flex-shrink-0"
                  aria-hidden="true"
                />
                {industry}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="mt-10 flex items-center gap-4">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gray-200" />
          <p className="text-[#C9A84C] text-xs font-semibold tracking-widest uppercase whitespace-nowrap">
            24+ Years · 500+ Clients · 8 Ports
          </p>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gray-200" />
        </div>
      </div>
    </section>
  );
}
