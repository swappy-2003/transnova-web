"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Globe2 } from "lucide-react";

interface Hub {
  id: string;
  city: string;
  country: string;
  currency: string;
  eta: string;
  x: number;
  y: number;
  cx: number;
  cy: number;
  useCase: string;
}

// India origin coordinates on the 520x380 globe projection
const INDIA_HUB = { x: 325, y: 192, label: "India Hub (INR)" };

const GLOBAL_HUBS: Hub[] = [
  {
    id: "us",
    city: "New York",
    country: "United States",
    currency: "USD",
    eta: "1m 54s",
    x: 132,
    y: 132,
    cx: 225,
    cy: 75,
    useCase: "Tuition, SaaS vendors & US payroll",
  },
  {
    id: "uk",
    city: "London",
    country: "United Kingdom",
    currency: "GBP",
    eta: "1m 46s",
    x: 230,
    y: 108,
    cx: 278,
    cy: 86,
    useCase: "UK Faster Payments & family support",
  },
  {
    id: "eu",
    city: "Frankfurt",
    country: "Eurozone",
    currency: "EUR",
    eta: "2m 04s",
    x: 256,
    y: 118,
    cx: 292,
    cy: 102,
    useCase: "SEPA Instant & European suppliers",
  },
  {
    id: "ae",
    city: "Dubai",
    country: "UAE",
    currency: "AED",
    eta: "1m 38s",
    x: 294,
    y: 184,
    cx: 310,
    cy: 158,
    useCase: "GCC trade & expat settlements",
  },
  {
    id: "sg",
    city: "Singapore",
    country: "Singapore",
    currency: "SGD",
    eta: "1m 49s",
    x: 378,
    y: 236,
    cx: 356,
    cy: 196,
    useCase: "APAC treasury & FAST bank payouts",
  },
];

// Subtle dot-matrix points representing landmasses on the globe
const LAND_DOTS: [number, number][] = [
  // North America
  [102, 110], [116, 108], [130, 114], [142, 122], [112, 124], [126, 130],
  [138, 138], [118, 142], [130, 148], [108, 152],
  // South America
  [148, 206], [160, 214], [168, 228], [156, 236], [164, 252], [158, 268],
  // Europe
  [222, 102], [234, 100], [246, 104], [258, 108], [240, 116], [254, 120],
  [268, 114], [232, 124],
  // Africa
  [234, 166], [248, 164], [262, 170], [244, 182], [258, 188], [270, 198],
  [254, 210], [264, 224], [258, 240],
  // Middle East & India
  [284, 166], [296, 174], [304, 184], [318, 176], [330, 182], [322, 196],
  [334, 194], [326, 208],
  // East & Southeast Asia
  [348, 144], [364, 142], [378, 150], [360, 162], [374, 168], [388, 164],
  [364, 186], [378, 204], [372, 224], [386, 238],
  // Australia
  [392, 268], [406, 272], [398, 284], [412, 286],
];

export function IndiaToGlobal() {
  const [activeHub, setActiveHub] = useState<Hub>(GLOBAL_HUBS[0]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="overflow-hidden rounded-[28px] border border-[#E1E3DE] bg-[#F6F8F6] p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Editorial Thesis */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0C8] px-3 py-1 font-[family-name:var(--font-source-code)] text-[11px] font-bold text-[#231B00]">
              <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
              INDIA-FIRST LAUNCHPAD
            </span>

            <h2 className="mt-4 font-[family-name:var(--font-mulish)] text-3xl font-extrabold tracking-tight text-[#101310] sm:text-4xl">
              Built in India first.{" "}
              <span className="text-[#006D3C]">Connected to the world.</span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#454844]">
              India is the world’s largest cross-border payment market. We
              engineered Transnova around India’s instant domestic rails
              first—so individuals and businesses can send money from India to
              global bank accounts in minutes, and receive globally just as
              fast.
            </p>

            {/* Interactive Corridor Selector */}
            <div className="mt-6">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#757873]">
                Select live corridor from India
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {GLOBAL_HUBS.map((hub) => {
                  const selected = hub.id === activeHub.id;
                  return (
                    <button
                      key={hub.id}
                      type="button"
                      onClick={() => setActiveHub(hub)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#101310] text-white"
                          : "border border-[#E1E3DE] bg-white text-[#454844] hover:border-[#101310] hover:text-[#101310]"
                      }`}
                    >
                      IN → {hub.currency}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Route Card */}
            <div className="mt-6 rounded-2xl border border-[#E1E3DE] bg-white p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-[family-name:var(--font-mulish)] text-sm font-extrabold text-[#101310]">
                    India → {activeHub.city}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#12B76A]" aria-hidden="true" />
                </div>
                <span className="rounded-full bg-[#C2FFD1] px-2.5 py-0.5 font-[family-name:var(--font-source-code)] text-[11px] font-bold text-[#00210E] tabular-nums">
                  {activeHub.eta}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-[#454844]">
                {activeHub.useCase} · Direct local bank settlement in{" "}
                <span className="font-semibold text-[#101310]">
                  {activeHub.currency}
                </span>
                .
              </p>
            </div>
          </div>

          {/* Right Graphical Interactive Globe */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[24px] bg-[#101310] p-4 sm:p-6 text-white shadow-[0_20px_50px_rgba(16,19,16,0.16)]">
              <div className="flex items-center justify-between px-2 pb-2">
                <span className="font-[family-name:var(--font-source-code)] text-[11px] text-[#C5C7C2]">
                  ORIGIN: INDIA (INR)
                </span>
                <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-source-code)] text-[11px] text-[#12B76A]">
                  <span className="h-2 w-2 rounded-full bg-[#12B76A] live-pulse" />
                  GLOBAL MESH ACTIVE
                </span>
              </div>

              <svg
                viewBox="0 0 520 350"
                className="w-full h-auto select-none"
                role="img"
                aria-label="Interactive globe visualization showing instant payment routes from India to global financial hubs"
              >
                <defs>
                  <radialGradient id="globeGlow" cx="55%" cy="52%" r="50%">
                    <stop offset="0%" stopColor="#12B76A" stopOpacity="0.18" />
                    <stop offset="70%" stopColor="#12B76A" stopOpacity="0.03" />
                    <stop offset="100%" stopColor="#101310" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Ambient Globe Sphere */}
                <circle cx="260" cy="175" r="158" fill="url(#globeGlow)" />
                <circle
                  cx="260"
                  cy="175"
                  r="156"
                  fill="none"
                  stroke="#2E312E"
                  strokeWidth="1.2"
                />

                {/* Latitude & Longitude Grid */}
                <ellipse
                  cx="260"
                  cy="175"
                  rx="156"
                  ry="52"
                  fill="none"
                  stroke="#2E312E"
                  strokeWidth="0.75"
                  strokeDasharray="3 4"
                />
                <ellipse
                  cx="260"
                  cy="175"
                  rx="156"
                  ry="106"
                  fill="none"
                  stroke="#2E312E"
                  strokeWidth="0.75"
                  strokeDasharray="3 4"
                />
                <ellipse
                  cx="260"
                  cy="175"
                  rx="76"
                  ry="156"
                  fill="none"
                  stroke="#2E312E"
                  strokeWidth="0.75"
                  strokeDasharray="3 4"
                />
                <line
                  x1="260"
                  y1="19"
                  x2="260"
                  y2="331"
                  stroke="#2E312E"
                  strokeWidth="0.75"
                />
                <line
                  x1="104"
                  y1="175"
                  x2="416"
                  y2="175"
                  stroke="#2E312E"
                  strokeWidth="0.75"
                />

                {/* Dot-Matrix Continents */}
                {LAND_DOTS.map(([dx, dy], i) => (
                  <circle
                    key={i}
                    cx={dx}
                    cy={dy}
                    r="2.1"
                    fill="#383C38"
                  />
                ))}

                {/* Payment Arcs from India to Global Hubs */}
                {GLOBAL_HUBS.map((hub) => {
                  const isSelected = hub.id === activeHub.id;
                  const pathD = `M ${INDIA_HUB.x} ${INDIA_HUB.y} Q ${hub.cx} ${hub.cy} ${hub.x} ${hub.y}`;
                  return (
                    <g key={hub.id}>
                      {/* Base curve */}
                      <path
                        d={pathD}
                        fill="none"
                        stroke={isSelected ? "#12B76A" : "#2E4F3D"}
                        strokeWidth={isSelected ? "2.4" : "1.2"}
                        strokeLinecap="round"
                      />

                      {/* Animated pulse traveling from India to destination */}
                      {isSelected && (
                        <motion.path
                          d={pathD}
                          fill="none"
                          stroke="#FFD84D"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeDasharray="12 180"
                          initial={{ strokeDashoffset: 192 }}
                          animate={{ strokeDashoffset: 0 }}
                          transition={{
                            duration: 1.8,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                      )}

                      {/* Destination node */}
                      <g
                        onClick={() => setActiveHub(hub)}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={hub.x}
                          cy={hub.y}
                          r={isSelected ? 7 : 4.5}
                          fill={isSelected ? "#12B76A" : "#101310"}
                          stroke="#12B76A"
                          strokeWidth="2"
                        />
                        <text
                          x={hub.x}
                          y={hub.y - 11}
                          textAnchor="middle"
                          fill={isSelected ? "#FFFFFF" : "#C5C7C2"}
                          fontSize="10"
                          fontWeight={isSelected ? "700" : "500"}
                          fontFamily="var(--font-source-code)"
                        >
                          {hub.currency}
                        </text>
                      </g>
                    </g>
                  );
                })}

                {/* India Origin Beacon */}
                <circle
                  cx={INDIA_HUB.x}
                  cy={INDIA_HUB.y}
                  r="14"
                  fill="#FFD84D"
                  fillOpacity="0.2"
                />
                <circle
                  cx={INDIA_HUB.x}
                  cy={INDIA_HUB.y}
                  r="6.5"
                  fill="#FFD84D"
                  stroke="#101310"
                  strokeWidth="2"
                />
                <text
                  x={INDIA_HUB.x}
                  y={INDIA_HUB.y + 22}
                  textAnchor="middle"
                  fill="#FFD84D"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--font-source-code)"
                >
                  INDIA (ORIGIN)
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
