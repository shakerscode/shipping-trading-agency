"use client";

import { motion } from "framer-motion";
import { PORTS } from "@/lib/constants";

const portTypeColors = {
  sea: { bg: "bg-blue-500/20", text: "text-blue-300", label: "Seaport" },
  river: { bg: "bg-emerald-500/20", text: "text-emerald-300", label: "River Port" },
  icd: { bg: "bg-purple-500/20", text: "text-purple-300", label: "Inland Depot" },
};

// Simplified Bangladesh SVG paths + port pin positions
const bangladeshPath =
  "M 150,20 L 200,30 L 250,50 L 280,80 L 290,120 L 270,160 L 250,180 L 240,210 L 220,240 L 200,260 L 180,270 L 160,260 L 140,250 L 120,230 L 100,210 L 80,180 L 70,150 L 60,120 L 80,90 L 100,60 L 130,30 Z";

const portPins: Record<string, { x: number; y: number }> = {
  chittagong: { x: 240, y: 190 },
  mongla: { x: 100, y: 200 },
  payra: { x: 140, y: 230 },
  "dhaka-icd": { x: 175, y: 120 },
  narayanganj: { x: 185, y: 130 },
  chandpur: { x: 200, y: 160 },
  barishal: { x: 155, y: 195 },
  sirajganj: { x: 145, y: 90 },
};

export default function Ports() {
  return (
    <section
      id="ports"
      className="bg-[#0A1628] py-20 lg:py-32"
      aria-labelledby="ports-heading"
    >
      {/* Top gold line */}
      <div
        className="h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent mb-20"
        aria-hidden="true"
      />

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
            Our Coverage
          </motion.span>

          <motion.h2
            id="ports-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
          >
            Ports We <span className="text-[#C9A84C]">Serve</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[#94A3B8] text-lg max-w-2xl mx-auto mt-4"
          >
            From the Bay of Bengal coastline to the deepest inland waterways,
            MSTA operates at every major port and terminal across Bangladesh.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Port Cards */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PORTS.map((port, i) => {
                const typeStyle = portTypeColors[port.type];
                return (
                  <motion.div
                    key={port.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className={`glass-card rounded-lg p-5 group hover:border-[#C9A84C]/40 transition-all duration-300 ${
                      port.isMain ? "border-[#C9A84C]/30" : ""
                    }`}
                    role="article"
                    aria-label={`${port.name} — ${port.region}`}
                  >
                    <div className="flex items-start gap-3">
                      {/* Anchor icon */}
                      <div
                        className="flex-shrink-0 w-9 h-9 rounded-full bg-[#C9A84C]/10 flex items-center justify-center mt-0.5"
                        aria-hidden="true"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#C9A84C"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <circle cx="12" cy="5" r="3" />
                          <line x1="12" y1="22" x2="12" y2="8" />
                          <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
                        </svg>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-heading font-semibold text-white text-sm group-hover:text-[#C9A84C] transition-colors truncate">
                            {port.name}
                          </h3>
                          {port.isMain && (
                            <span className="flex-shrink-0 text-[10px] px-1.5 py-0.5 bg-[#C9A84C]/20 text-[#C9A84C] rounded font-medium">
                              Main
                            </span>
                          )}
                        </div>
                        <div className="text-[#94A3B8] text-xs mb-2">
                          {port.region}
                        </div>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full ${typeStyle.bg} ${typeStyle.text} font-medium`}
                        >
                          {typeStyle.label}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="mt-6 flex flex-wrap gap-4">
              {Object.entries(portTypeColors).map(([type, style]) => (
                <div key={type} className="flex items-center gap-2">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${style.bg.replace("/20", "")}`}
                    aria-hidden="true"
                  />
                  <span className="text-[#94A3B8] text-xs">{style.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bangladesh Map SVG */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center"
            aria-label="Map of Bangladesh showing ports served by MSTA"
          >
            <div className="relative">
              <svg
                viewBox="0 0 360 300"
                className="w-full max-w-sm lg:max-w-md"
                aria-label="Bangladesh map with port locations"
                role="img"
              >
                {/* Map background glow */}
                <defs>
                  <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#1E3A5F" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#0A1628" stopOpacity="0" />
                  </radialGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Glow background */}
                <ellipse
                  cx="175"
                  cy="150"
                  rx="140"
                  ry="130"
                  fill="url(#mapGlow)"
                />

                {/* Bangladesh outline — simplified shape */}
                <path
                  d={bangladeshPath}
                  fill="#1E3A5F"
                  stroke="#C9A84C"
                  strokeWidth="1.5"
                  opacity="0.8"
                />

                {/* Grid lines (rivers suggestion) */}
                <path
                  d="M 170,60 Q 175,120 170,200 Q 155,220 140,240"
                  stroke="#2D5F8A"
                  strokeWidth="1"
                  fill="none"
                  opacity="0.6"
                  strokeDasharray="4,4"
                />
                <path
                  d="M 120,140 Q 150,150 200,145 Q 230,150 255,165"
                  stroke="#2D5F8A"
                  strokeWidth="1"
                  fill="none"
                  opacity="0.6"
                  strokeDasharray="4,4"
                />

                {/* Port pins */}
                {PORTS.map((port) => {
                  const pin = portPins[port.id];
                  if (!pin) return null;
                  return (
                    <g key={port.id} filter="url(#glow)">
                      {/* Pulse ring */}
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r="8"
                        fill="#C9A84C"
                        opacity="0.2"
                      >
                        <animate
                          attributeName="r"
                          values="6;12;6"
                          dur="3s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          values="0.3;0;0.3"
                          dur="3s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      {/* Pin dot */}
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r={port.isMain ? 6 : 4}
                        fill={port.isMain ? "#C9A84C" : "#E5C97A"}
                        stroke="#0A1628"
                        strokeWidth="1.5"
                      />
                      {/* Port label */}
                      <text
                        x={pin.x + 8}
                        y={pin.y + 4}
                        fontSize="8"
                        fill="#E5C97A"
                        fontFamily="sans-serif"
                        fontWeight="600"
                      >
                        {port.name.replace(" Port", "").replace(" ICD", "")}
                      </text>
                    </g>
                  );
                })}

                {/* Bay of Bengal label */}
                <text
                  x="200"
                  y="280"
                  fontSize="9"
                  fill="#94A3B8"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                  opacity="0.7"
                >
                  Bay of Bengal
                </text>
              </svg>

              {/* Map caption */}
              <p className="text-center text-[#94A3B8] text-xs mt-4">
                Port coverage across Bangladesh
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
