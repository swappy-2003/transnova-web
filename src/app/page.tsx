"use client";

import { useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { ArrowUpRight, Zap } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { AppSimulator } from "@/components/AppSimulator";
import { RailsStrip } from "@/components/RailsStrip";
import { BentoGrid } from "@/components/BentoGrid";
import { ProductShowcase } from "@/components/ProductShowcase";
import { IndiaToGlobal } from "@/components/IndiaToGlobal";
import { UseCases } from "@/components/UseCases";
import { HowItWorks } from "@/components/HowItWorks";
import { ComparisonMatrix } from "@/components/ComparisonMatrix";
import { GlobalCorridors } from "@/components/GlobalCorridors";
import { TrustSection } from "@/components/TrustSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { InvestorModal } from "@/components/InvestorModal";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#101310]">
        <ScrollProgress />
        <Navbar onOpenInvestorModal={() => setModalOpen(true)} />

        <main>
          {/* Asymmetric Editorial Hero */}
          <section className="mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6 lg:pt-16">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              {/* Left Editorial Column */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-7"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E1E3DE] bg-[#FFF0C8] px-3.5 py-1.5 text-xs font-bold text-[#231B00]">
                  <Zap
                    className="h-3.5 w-3.5 fill-[#FFD84D] text-[#231B00]"
                    aria-hidden="true"
                  />
                  India-first global settlement in under 3 minutes
                </div>

                <h1 className="mt-6 font-[family-name:var(--font-mulish)] text-4xl font-black leading-[1.05] tracking-tight text-[#101310] sm:text-6xl lg:text-[64px]">
                  Move money across borders at the speed of a message.
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#454844] sm:text-lg">
                  Built in India first for the world. Send and receive money
                  globally with transparent flat fees, live mid-market rates, and
                  direct local bank payouts in minutes—not days.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#101310] px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12B76A]"
                  >
                    Book Investor Demo
                    <ArrowUpRight
                      className="h-4 w-4 text-[#12B76A]"
                      aria-hidden="true"
                    />
                  </button>
                  <a
                    href="#simulator"
                    className="inline-flex items-center rounded-full border border-[#E1E3DE] bg-[#F6F8F6] px-6 py-3.5 text-sm font-semibold text-[#101310] transition-colors hover:bg-[#F0F1EC]"
                  >
                    Try Live Estimator
                  </a>
                </div>

                {/* Investor Benchmark Strip */}
                <div className="mt-12 grid grid-cols-3 gap-4 border-t border-[#E1E3DE] pt-7">
                  <div>
                    <div className="font-[family-name:var(--font-mulish)] text-2xl font-extrabold text-[#101310] tabular-nums sm:text-3xl">
                      ~2.1m
                    </div>
                    <div className="mt-1 text-xs text-[#757873]">
                      Target delivery time
                    </div>
                  </div>
                  <div>
                    <div className="font-[family-name:var(--font-mulish)] text-2xl font-extrabold text-[#006D3C] tabular-nums sm:text-3xl">
                      0%
                    </div>
                    <div className="mt-1 text-xs text-[#757873]">
                      Hidden FX markup
                    </div>
                  </div>
                  <div>
                    <div className="font-[family-name:var(--font-mulish)] text-2xl font-extrabold text-[#101310] tabular-nums sm:text-3xl">
                      24/7
                    </div>
                    <div className="mt-1 text-xs text-[#757873]">
                      Instant local payouts
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right Interactive Product Viewport */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="lg:col-span-5"
              >
                <AppSimulator />
              </motion.div>
            </div>
          </section>

          <RailsStrip />
          <BentoGrid />
          <ProductShowcase />
          <IndiaToGlobal />
          <UseCases />
          <HowItWorks />
          <ComparisonMatrix />
          <GlobalCorridors />
          <TrustSection />
          <FaqSection />
        </main>

        <Footer onOpenInvestorModal={() => setModalOpen(true)} />
        <InvestorModal open={modalOpen} onClose={() => setModalOpen(false)} />
      </div>
    </MotionConfig>
  );
}
