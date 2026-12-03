"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wallet,
  QrCode,
  FileCheck2,
  CheckCircle2,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";

type ScreenKey = "wallet" | "qr" | "receipt";

const SCREENS: {
  key: ScreenKey;
  num: string;
  title: string;
  subtitle: string;
  icon: typeof Wallet;
}[] = [
  {
    key: "wallet",
    num: "01",
    title: "Multi-Currency Wallet",
    subtitle:
      "Hold INR alongside global balances and switch corridors in a single tap with live rates.",
    icon: Wallet,
  },
  {
    key: "qr",
    num: "02",
    title: "Instant Scan & Pay",
    subtitle:
      "Pay any Transnova handle or QR code globally in seconds—no IBANs or routing codes required.",
    icon: QrCode,
  },
  {
    key: "receipt",
    num: "03",
    title: "Audit-Ready Settlement Receipt",
    subtitle:
      "Every transfer generates a timestamped receipt with locked FX rate and exact bank delivery proof.",
    icon: FileCheck2,
  },
];

export function ProductShowcase() {
  const [active, setActive] = useState<ScreenKey>("receipt");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText("TXN-89412-IND-US").catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left Interactive Tab Selector */}
        <div className="lg:col-span-6">
          <span className="font-[family-name:var(--font-source-code)] text-xs font-semibold uppercase tracking-widest text-[#006D3C]">
            INSIDE THE APP
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-mulish)] text-3xl font-extrabold tracking-tight text-[#101310] sm:text-4xl">
            Designed for clarity at every step.
          </h2>
          <p className="mt-3 text-sm text-[#454844]">
            Explore the core surfaces of the Transnova mobile app—built for
            everyday speed and institutional-grade transparency.
          </p>

          <div
            role="tablist"
            aria-label="Transnova app screens"
            className="mt-8 space-y-3"
          >
            {SCREENS.map((screen) => {
              const Icon = screen.icon;
              const isSelected = active === screen.key;
              return (
                <button
                  key={screen.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActive(screen.key)}
                  className={`flex w-full items-start gap-4 rounded-[20px] border p-5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#101310] bg-[#101310] text-white shadow-[0_12px_32px_rgba(16,19,16,0.12)]"
                      : "border-[#E1E3DE] bg-[#F6F8F6] text-[#101310] hover:border-[#101310]/40"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      isSelected
                        ? "bg-[#12B76A] text-[#101310]"
                        : "bg-white border border-[#E1E3DE] text-[#006D3C]"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-[family-name:var(--font-source-code)] text-[11px] font-semibold ${
                          isSelected ? "text-[#12B76A]" : "text-[#757873]"
                        }`}
                      >
                        {screen.num}
                      </span>
                      <h3 className="font-[family-name:var(--font-mulish)] text-base font-extrabold">
                        {screen.title}
                      </h3>
                    </div>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        isSelected ? "text-[#C5C7C2]" : "text-[#454844]"
                      }`}
                    >
                      {screen.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Interactive Phone Screen Preview */}
        <div className="lg:col-span-6">
          <div className="mx-auto w-full max-w-[380px] rounded-[36px] border-[1.5px] border-[#E1E3DE] bg-[#F6F8F6] p-4 shadow-[0_24px_64px_rgba(16,19,16,0.1)]">
            <div className="rounded-[28px] border border-[#E1E3DE] bg-white p-5 min-h-[430px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {active === "wallet" && (
                  <motion.div
                    key="wallet"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-[family-name:var(--font-mulish)] text-base font-extrabold text-[#101310]">
                        Your Wallets
                      </span>
                      <span className="rounded-full bg-[#C2FFD1] px-2.5 py-0.5 font-[family-name:var(--font-source-code)] text-[10px] font-bold text-[#00210E]">
                        ACTIVE
                      </span>
                    </div>

                    <div className="rounded-2xl bg-[#12B76A] p-4 text-[#101310]">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#00210E]/80">
                        Total Global Value
                      </div>
                      <div className="mt-1 font-[family-name:var(--font-mulish)] text-2xl font-extrabold tabular-nums">
                        ₹10,48,200.00
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        { code: "INR", name: "Indian Rupee", bal: "₹6,24,500", tag: "Primary" },
                        { code: "USD", name: "US Dollar", bal: "$3,850.00", tag: "US Rail" },
                        { code: "GBP", name: "British Pound", bal: "£920.00", tag: "UK Rail" },
                      ].map((w) => (
                        <div
                          key={w.code}
                          className="flex items-center justify-between rounded-2xl border border-[#E1E3DE] bg-[#F6F8F6] px-4 py-3"
                        >
                          <div>
                            <div className="text-xs font-bold text-[#101310]">
                              {w.code} · {w.name}
                            </div>
                            <div className="font-[family-name:var(--font-source-code)] text-[10px] text-[#757873]">
                              {w.tag}
                            </div>
                          </div>
                          <div className="font-[family-name:var(--font-source-code)] text-sm font-bold text-[#101310] tabular-nums">
                            {w.bal}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {active === "qr" && (
                  <motion.div
                    key="qr"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col items-center text-center py-2"
                  >
                    <span className="rounded-full bg-[#FFF0C8] px-3 py-1 font-[family-name:var(--font-source-code)] text-[11px] font-bold text-[#231B00]">
                      INSTANT PEER PAY
                    </span>
                    <h4 className="mt-3 font-[family-name:var(--font-mulish)] text-lg font-extrabold text-[#101310]">
                      @aarav.transnova
                    </h4>
                    <p className="mt-1 text-xs text-[#757873]">
                      Scan to pay in INR, USD, EUR, or GBP
                    </p>

                    {/* Crisp geometric QR representation */}
                    <div className="mt-5 rounded-[24px] border-2 border-[#101310] bg-white p-5">
                      <div className="grid grid-cols-5 gap-2">
                        {[
                          1, 1, 1, 0, 1,
                          1, 0, 1, 1, 0,
                          1, 1, 0, 1, 1,
                          0, 1, 1, 0, 1,
                          1, 0, 1, 1, 1,
                        ].map((filled, idx) => (
                          <div
                            key={idx}
                            className={`h-5 w-5 rounded-[4px] ${
                              idx === 12
                                ? "bg-[#12B76A]"
                                : filled
                                ? "bg-[#101310]"
                                : "bg-[#F0F1EC]"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 w-full rounded-2xl bg-[#F6F8F6] border border-[#E1E3DE] px-4 py-3 flex items-center justify-between text-xs">
                      <span className="text-[#454844]">Settlement time</span>
                      <span className="font-[family-name:var(--font-source-code)] font-bold text-[#006D3C]">
                        &lt; 5 seconds
                      </span>
                    </div>
                  </motion.div>
                )}

                {active === "receipt" && (
                  <motion.div
                    key="receipt"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle2
                          className="h-5 w-5 text-[#12B76A]"
                          aria-hidden="true"
                        />
                        <span className="text-xs font-bold uppercase tracking-wider text-[#006D3C]">
                          Settled Globally
                        </span>
                      </div>
                      <span className="font-[family-name:var(--font-source-code)] text-[11px] text-[#757873]">
                        1m 48s
                      </span>
                    </div>

                    <div className="rounded-2xl bg-[#101310] p-4 text-white">
                      <div className="text-[11px] text-[#C5C7C2]">
                        Delivered to Chase Checking •••• 4821
                      </div>
                      <div className="mt-1 flex items-baseline justify-between">
                        <span className="font-[family-name:var(--font-mulish)] text-2xl font-extrabold text-[#12B76A] tabular-nums">
                          $1,003.32
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-[#12B76A]"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <div className="space-y-2.5 rounded-2xl border border-[#E1E3DE] bg-[#F6F8F6] p-4 text-xs">
                      <div className="flex justify-between">
                        <span className="text-[#757873]">Amount Sent</span>
                        <span className="font-[family-name:var(--font-source-code)] font-semibold text-[#101310] tabular-nums">
                          ₹85,000.00
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#757873]">Locked Rate</span>
                        <span className="font-[family-name:var(--font-source-code)] font-semibold text-[#006D3C] tabular-nums">
                          1 USD = ₹84.42
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#757873]">Flat Fee</span>
                        <span className="font-[family-name:var(--font-source-code)] font-semibold text-[#101310] tabular-nums">
                          ₹298.00 (0.35%)
                        </span>
                      </div>
                      <div className="flex justify-between border-t border-[#E1E3DE] pt-2">
                        <span className="text-[#757873]">FX Markup</span>
                        <span className="font-[family-name:var(--font-source-code)] font-bold text-[#006D3C]">
                          0.00%
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-[#E1E3DE] bg-white py-2.5 font-[family-name:var(--font-source-code)] text-xs font-semibold text-[#101310] hover:bg-[#F6F8F6] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#12B76A]" aria-hidden="true" />
                          Copied TXN-89412-IND-US
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          TXN-89412-IND-US
                        </>
                      )}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-4 text-center font-[family-name:var(--font-source-code)] text-[10px] text-[#757873]">
                TRANSNOVA MOBILE · LIVE PREVIEW
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
