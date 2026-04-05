"use client";

import {
  Ship,
  Anchor,
  Package,
  FileText,
  Layers,
  Clipboard,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, React.ComponentType<any>> = {
  Ship,
  Anchor,
  Package,
  FileText,
  Layers,
  Clipboard,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#F4F7FC] py-20 lg:py-32"
      aria-labelledby="services-heading"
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
            What We Do
          </motion.span>

          <motion.h2
            id="services-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A2744] mb-4"
          >
            Our Comprehensive{" "}
            <span className="relative inline-block">
              Services
              <span
                className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#C9A84C] rounded"
                aria-hidden="true"
              />
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[#94A3B8] text-lg max-w-2xl mx-auto"
          >
            From port agency to customs clearance, we provide end-to-end
            logistics solutions tailored for Bangladesh&apos;s unique maritime
            landscape.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.article
                key={service.id}
                variants={cardVariants}
                className="service-card group cursor-pointer"
                aria-labelledby={`service-title-${service.id}`}
              >
                {/* Icon */}
                <div className="mb-5">
                  <div
                    className="w-14 h-14 rounded-full bg-[#C9A84C]/10 flex items-center justify-center group-hover:bg-[#C9A84C]/20 transition-colors duration-300"
                    aria-hidden="true"
                  >
                    {Icon && (
                      <Icon
                        size={24}
                        className="text-[#C9A84C]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </div>

                {/* Title */}
                <h3
                  id={`service-title-${service.id}`}
                  className="font-heading text-xl font-bold text-[#1A2744] mb-3 group-hover:text-[#C9A84C] transition-colors duration-300"
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-[#94A3B8] text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Long description on hover — visible content */}
                <p className="text-[#64748B] text-xs leading-relaxed mb-5 hidden group-hover:block">
                  {service.longDescription}
                </p>

                {/* Link */}
                <div className="flex items-center gap-2 text-[#C9A84C] text-sm font-semibold group-hover:gap-3 transition-all duration-300">
                  <span>Learn More</span>
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-14"
        >
          <p className="text-[#64748B] mb-4">
            Need a custom shipping solution for your business?
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-outline-gold inline-flex items-center gap-2"
          >
            Discuss Your Requirements
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
