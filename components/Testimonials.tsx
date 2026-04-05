"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          size={16}
          className="text-[#C9A84C] fill-[#C9A84C]"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, next]);

  const handleManualNav = (index: number) => {
    setActive(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 12000);
  };

  return (
    <section
      id="testimonials"
      className="bg-[#F4F7FC] py-20 lg:py-32"
      aria-labelledby="testimonials-heading"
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
            Client Stories
          </motion.span>

          <motion.h2
            id="testimonials-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A2744]"
          >
            What Our Clients{" "}
            <span className="relative inline-block">
              Say
              <span
                className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#C9A84C] rounded"
                aria-hidden="true"
              />
            </span>
          </motion.h2>
        </div>

        {/* Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Cards */}
          <div
            className="relative overflow-hidden rounded-2xl"
            aria-live="polite"
            aria-atomic="true"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {TESTIMONIALS[active] && (
                  <article
                    className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg border border-gray-100 relative"
                    aria-labelledby={`testimonial-author-${TESTIMONIALS[active].id}`}
                  >
                    {/* Quote icon */}
                    <div
                      className="absolute top-8 right-8 opacity-10"
                      aria-hidden="true"
                    >
                      <Quote size={64} className="text-[#C9A84C]" />
                    </div>

                    {/* Stars */}
                    <div className="mb-6">
                      <StarRating count={TESTIMONIALS[active].rating} />
                    </div>

                    {/* Quote text */}
                    <blockquote className="text-[#1A2744] text-lg lg:text-xl leading-relaxed mb-8 relative z-10">
                      &ldquo;{TESTIMONIALS[active].quote}&rdquo;
                    </blockquote>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      {/* Avatar */}
                      <div
                        className="w-14 h-14 rounded-full bg-[#0A1628] flex items-center justify-center flex-shrink-0"
                        aria-hidden="true"
                      >
                        <span className="font-heading font-bold text-[#C9A84C] text-lg">
                          {TESTIMONIALS[active].initials}
                        </span>
                      </div>

                      <div>
                        <div
                          id={`testimonial-author-${TESTIMONIALS[active].id}`}
                          className="font-heading font-bold text-[#1A2744] text-base"
                        >
                          {TESTIMONIALS[active].author}
                        </div>
                        <div className="text-[#C9A84C] text-sm font-medium">
                          {TESTIMONIALS[active].company}
                        </div>
                        <div className="text-[#94A3B8] text-xs">
                          {TESTIMONIALS[active].industry}
                        </div>
                      </div>

                      {/* Separator */}
                      <div
                        className="ml-auto hidden sm:block w-px h-12 bg-gray-200"
                        aria-hidden="true"
                      />

                      {/* Counter */}
                      <div className="hidden sm:block text-right">
                        <div className="text-[#C9A84C] font-bold text-2xl font-heading">
                          {active + 1}
                          <span className="text-[#94A3B8] text-base font-normal">
                            /{TESTIMONIALS.length}
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => handleManualNav((active - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              className="w-10 h-10 rounded-full border border-[#C9A84C]/30 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0A1628] transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>

            {/* Dot indicators */}
            <div className="flex gap-2" role="tablist" aria-label="Testimonial navigation">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => handleManualNav(i)}
                  role="tab"
                  aria-selected={active === i}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`transition-all duration-300 rounded-full ${
                    active === i
                      ? "w-8 h-2.5 bg-[#C9A84C]"
                      : "w-2.5 h-2.5 bg-[#C9A84C]/30 hover:bg-[#C9A84C]/60"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => handleManualNav((active + 1) % TESTIMONIALS.length)}
              className="w-10 h-10 rounded-full border border-[#C9A84C]/30 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0A1628] transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
