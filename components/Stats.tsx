"use client";

import { useEffect, useRef, useState } from "react";
import { STATS } from "@/lib/constants";

function useCountUp(target: number, duration = 2000, isActive: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isActive) return;

    const startTime = performance.now();
    const startValue = 0;

    const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

    const frame = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutQuart(progress);
      const current = Math.round(
        startValue + (target - startValue) * easedProgress
      );

      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(frame);
      }
    };

    requestAnimationFrame(frame);
  }, [target, duration, isActive]);

  return count;
}

function StatCard({
  stat,
  isActive,
  index,
}: {
  stat: (typeof STATS)[0];
  isActive: boolean;
  index: number;
}) {
  const count = useCountUp(stat.value, 2000 + index * 200, isActive);

  return (
    <div
      className="relative group text-center px-6 py-10 border-r border-[#C9A84C]/15 last:border-r-0"
      role="figure"
      aria-label={`${stat.label}: ${stat.value}${stat.suffix}`}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        aria-hidden="true"
      />

      <div className="mb-2">
        <span
          className="font-heading text-5xl lg:text-6xl font-bold text-[#C9A84C] tabular-nums"
          aria-label={`${count}${stat.suffix}`}
        >
          {count.toLocaleString()}
          {stat.suffix}
        </span>
      </div>
      <div className="text-white font-semibold text-lg mb-1">{stat.label}</div>
      <div className="text-[#94A3B8] text-sm">{stat.description}</div>
    </div>
  );
}

export default function Stats() {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="bg-[#0A1628] relative overflow-hidden"
      aria-labelledby="stats-heading"
    >
      {/* Gold top border */}
      <div
        className="h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent"
        aria-hidden="true"
      />

      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, #C9A84C 0%, transparent 50%), radial-gradient(circle at 80% 50%, #1E3A5F 0%, transparent 50%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="stats-heading" className="sr-only">
          Company Statistics
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} isActive={isVisible} index={i} />
          ))}
        </div>
      </div>

      {/* Gold bottom border */}
      <div
        className="h-px bg-gradient-to-r from-transparent via-[#C9A84C]/50 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
