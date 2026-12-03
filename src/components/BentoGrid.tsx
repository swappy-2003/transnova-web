"use client";

import { useState } from "react";
import { Pause, Play, QrCode, ShieldCheck } from "lucide-react";

const RECENT_PAYOUTS = [
  { recipient: "Aarav M. · HDFC Bank", amount: "+₹84,250", time: "1m 42s" },
  { recipient: "Elena K. · N26 SEPA", amount: "+€920.00", time: "2m 05s" },
  { recipient: "Liam R. · Monzo UK", amount: "+£785.00", time: "1m 51s" },
  { recipient: "Wei T. · DBS FAST", amount: "+S$1,340", time: "2m 12s" },
];

export function BentoGrid() {
  const [compareAmount, setCompareAmount] = useState(5000);
  const [isPaused, setIsPaused] = useState(false);

  const traditionalFee = Math.round(compareAmount * 0.052);
  const transnovaFee = Math.max(2, Math.round(compareAmount * 0.0035));
  const saved = traditionalFee - transnovaFee;

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-[family-name:var(--font-source-code)] text-xs font-semibold uppercase tracking-widest text-[#006D3C]">
            THE INFRASTRUCTURE ADVANTAGE
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-mulish)] text-3xl font-extrabold tracking-tight text-[#101310] sm:text-4xl">
            Built to replace 5-day wires.
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#454844]">
          Legacy cross-border transfers route through slow correspondent chains
          and hidden spreads. Transnova delivers directly to local banks in
          minutes.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {/* Card 1: Wide Obsidian Comparison Slider */}
        <div className="md:col-span-7 rounded-[24px] bg-[#101310] p-6 sm:p-8 text-white flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="rounded-full border border-[#2E312E] px-3 py-1 font-[family-name:var(--font-source-code)] text-[11px] text-[#C5C7C2]">
                COST & SPEED BENCHMARK
              </span>
              <span className="rounded-full bg-[#FFD84D] px-3 py-1 text-xs font-bold text-[#231B00] tabular-nums">
                Save ~${saved.toLocaleString()}
              </span>
            </div>

            <h3 className="mt-5 font-[family-name:var(--font-mulish)] text-2xl font-extrabold tracking-tight">
              Traditional wires take 3–5 days. Transnova takes minutes.
            </h3>

            <div className="mt-6">
              <div className="flex items-center justify-between text-xs text-[#C5C7C2]">
                <label htmlFor="compare-slider">Transfer Volume</label>
                <span className="font-[family-name:var(--font-source-code)] text-base font-semibold text-white tabular-nums">
                  ${compareAmount.toLocaleString()}
                </span>
              </div>
              <input
                id="compare-slider"
                type="range"
                min={500}
                max={25000}
                step={500}
                value={compareAmount}
                onChange={(e) => setCompareAmount(Number(e.target.value))}
                className="mt-2 w-full accent-[#12B76A] cursor-pointer"
              />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#2E312E] bg-white/5 p-4">
              <div className="text-xs text-[#C5C7C2]">Traditional Bank Wire</div>
              <div className="mt-1 font-[family-name:var(--font-mulish)] text-xl font-extrabold text-white tabular-nums">
                ~${traditionalFee.toLocaleString()} in fees & FX
              </div>
              <div className="mt-1 font-[family-name:var(--font-source-code)] text-[11px] text-[#C5C7C2]">
                3–5 business days
              </div>
            </div>

            <div className="rounded-2xl border border-[#12B76A]/40 bg-[#12B76A]/15 p-4">
              <div className="text-xs font-semibold text-[#C2FFD1]">
                Transnova Instant Rail
              </div>
              <div className="mt-1 font-[family-name:var(--font-mulish)] text-xl font-extrabold text-[#12B76A] tabular-nums">
                ${transnovaFee.toLocaleString()} flat fee
              </div>
              <div className="mt-1 font-[family-name:var(--font-source-code)] text-[11px] text-[#C2FFD1]">
                ~2 minutes average
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Vibrant Green Live Payout Feed with WCAG Pause/Play */}
        <div className="md:col-span-5 rounded-[24px] bg-[#12B76A] p-6 sm:p-8 text-[#101310] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-[family-name:var(--font-source-code)] text-[11px] font-bold uppercase tracking-wider text-[#00210E]">
              LOCAL BANK PAYOUTS
            </span>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Play live payout feed" : "Pause live payout feed"}
              className="inline-flex items-center gap-1 rounded-full bg-[#101310] px-2.5 py-1 text-[11px] font-semibold text-white cursor-pointer"
            >
              {isPaused ? (
                <>
                  <Play className="h-3 w-3 text-[#12B76A]" aria-hidden="true" />
                  Play
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3 text-[#12B76A]" aria-hidden="true" />
                  Pause
                </>
              )}
            </button>
          </div>

          <h3 className="mt-4 font-[family-name:var(--font-mulish)] text-2xl font-extrabold tracking-tight">
            Direct to local banks & mobile wallets.
          </h3>

          <div className="mt-5 space-y-2">
            {RECENT_PAYOUTS.map((item, idx) => (
              <div
                key={item.recipient}
                className={`flex items-center justify-between rounded-2xl bg-white/90 px-3.5 py-2.5 transition-transform duration-300 ${
                  !isPaused && idx === 0 ? "scale-[1.01]" : ""
                }`}
              >
                <div>
                  <div className="text-xs font-bold text-[#101310]">
                    {item.recipient}
                  </div>
                  <div className="font-[family-name:var(--font-source-code)] text-[10px] text-[#454844]">
                    Settled in {item.time}
                  </div>
                </div>
                <span className="font-[family-name:var(--font-source-code)] text-xs font-bold text-[#006D3C] tabular-nums">
                  {item.amount}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Card 3: Scan & Pay */}
        <div className="md:col-span-5 rounded-[24px] border border-[#E1E3DE] bg-[#F6F8F6] p-6 sm:p-8 flex flex-col justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#101310] text-[#12B76A]">
            <QrCode className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="mt-6">
            <h3 className="font-[family-name:var(--font-mulish)] text-xl font-extrabold text-[#101310]">
              Scan, tap, settled.
            </h3>
            <p className="mt-2 text-sm text-[#454844] leading-relaxed">
              Send to any Transnova handle or QR code in seconds, or cash out
              straight to a local bank account across supported corridors.
            </p>
          </div>
        </div>

        {/* Card 4: Exact Amount Guarantee */}
        <div className="md:col-span-7 rounded-[24px] border border-[#E1E3DE] bg-[#F6F8F6] p-6 sm:p-8 flex flex-col justify-between sm:flex-row sm:items-center gap-6">
          <div className="max-w-md">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0C8] px-3 py-1 text-[11px] font-bold text-[#231B00]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Exact-Amount Guarantee
            </span>
            <h3 className="mt-3 font-[family-name:var(--font-mulish)] text-xl font-extrabold text-[#101310]">
              What you see is what they receive.
            </h3>
            <p className="mt-2 text-sm text-[#454844] leading-relaxed">
              Zero surprise intermediary bank deductions. Every transfer locks
              the exact payout amount and delivery window before you confirm.
            </p>
          </div>

          <div className="shrink-0 rounded-2xl border border-[#E1E3DE] bg-white p-4 text-right">
            <div className="text-[11px] font-medium text-[#757873]">
              Guaranteed Payout
            </div>
            <div className="mt-1 font-[family-name:var(--font-mulish)] text-2xl font-extrabold text-[#006D3C] tabular-nums">
              100.0%
            </div>
            <div className="mt-0.5 font-[family-name:var(--font-source-code)] text-[10px] text-[#757873]">
              RATE LOCKED
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
