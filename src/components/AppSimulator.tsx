"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Plus,
  QrCode,
  Landmark,
  CheckCircle2,
  Clock,
  RefreshCw,
} from "lucide-react";

type ForeignCode = "USD" | "GBP" | "EUR" | "SGD" | "AED";
type Direction = "from-india" | "to-india";

interface ForeignCorridor {
  code: ForeignCode;
  symbol: string;
  inrPerUnit: number; // how many INR = 1 unit of foreign currency
  bankExample: string;
  eta: string;
  flag: string;
}

const FOREIGN_CORRIDORS: Record<ForeignCode, ForeignCorridor> = {
  USD: {
    code: "USD",
    symbol: "$",
    inrPerUnit: 84.42,
    bankExample: "Chase Checking •••• 4821",
    eta: "1m 54s",
    flag: "US",
  },
  GBP: {
    code: "GBP",
    symbol: "£",
    inrPerUnit: 106.95,
    bankExample: "Monzo FasterPay •••• 3310",
    eta: "1m 46s",
    flag: "UK",
  },
  EUR: {
    code: "EUR",
    symbol: "€",
    inrPerUnit: 91.35,
    bankExample: "N26 SEPA Instant •••• 1094",
    eta: "2m 04s",
    flag: "EU",
  },
  SGD: {
    code: "SGD",
    symbol: "S$",
    inrPerUnit: 62.95,
    bankExample: "DBS FAST •••• 7742",
    eta: "1m 49s",
    flag: "SG",
  },
  AED: {
    code: "AED",
    symbol: "AED ",
    inrPerUnit: 22.98,
    bankExample: "Emirates NBD •••• 9012",
    eta: "1m 38s",
    flag: "AE",
  },
};

const SETTLEMENT_STEPS = [
  { label: "Funds verified", time: "00:04" },
  { label: "Live FX rate locked", time: "00:18" },
  { label: "Delivered to recipient bank", time: "01:48" },
];

export function AppSimulator() {
  const [direction, setDirection] = useState<Direction>("from-india");
  const [amountStr, setAmountStr] = useState("85000");
  const [foreign, setForeign] = useState<ForeignCode>("USD");
  const [simState, setSimState] = useState<"idle" | "running" | "done">("idle");
  const [activeStep, setActiveStep] = useState(0);

  const corridor = FOREIGN_CORRIDORS[foreign];
  const numericAmount = Math.max(0, Number.parseFloat(amountStr) || 0);

  const handleDirectionChange = (next: Direction) => {
    setDirection(next);
    setSimState("idle");
    setAmountStr(next === "from-india" ? "85000" : "1000");
  };

  // Calculations based on direction
  const isFromIndia = direction === "from-india";
  const sendSymbol = isFromIndia ? "₹" : corridor.symbol;
  const sendCode = isFromIndia ? "INR" : corridor.code;
  const receiveSymbol = isFromIndia ? corridor.symbol : "₹";
  const receiveCode = isFromIndia ? corridor.code : "INR";

  const flatFee =
    numericAmount > 0
      ? isFromIndia
        ? Math.max(120, Number((numericAmount * 0.0035).toFixed(0)))
        : Math.max(1.5, Number((numericAmount * 0.0035).toFixed(2)))
      : 0;

  const netSend = Math.max(0, numericAmount - flatFee);
  const receiveAmount = isFromIndia
    ? netSend / corridor.inrPerUnit
    : netSend * corridor.inrPerUnit;

  const rateText = isFromIndia
    ? `1 ${corridor.code} = ₹${corridor.inrPerUnit.toFixed(2)}`
    : `1 ${corridor.code} = ₹${corridor.inrPerUnit.toFixed(2)}`;

  const destinationBank = isFromIndia
    ? corridor.bankExample
    : "HDFC / UPI Instant •••• 8410";

  useEffect(() => {
    if (simState !== "running") return;
    setActiveStep(0);
    const t1 = setTimeout(() => setActiveStep(1), 650);
    const t2 = setTimeout(() => setActiveStep(2), 1400);
    const t3 = setTimeout(() => setSimState("done"), 2150);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [simState]);

  const handleSimulate = () => {
    if (numericAmount <= 0) return;
    setSimState("running");
  };

  const handleReset = () => {
    setSimState("idle");
    setActiveStep(0);
  };

  return (
    <div
      id="simulator"
      className="relative mx-auto w-full max-w-[404px] rounded-[34px] border-[1.5px] border-[#E1E3DE] bg-white p-3.5 shadow-[0_24px_64px_rgba(16,19,16,0.12)]"
    >
      {/* Top device status bar */}
      <div className="mb-3 flex items-center justify-between px-3 pt-1">
        <span className="font-[family-name:var(--font-source-code)] text-[11px] font-medium text-[#757873]">
          09:41
        </span>
        <div className="flex items-center gap-1.5 rounded-full bg-[#F6F8F6] px-2.5 py-0.5 border border-[#E1E3DE]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#12B76A] live-pulse" />
          <span className="font-[family-name:var(--font-source-code)] text-[10px] font-medium text-[#101310]">
            LIVE ESTIMATE
          </span>
        </div>
        <span className="font-[family-name:var(--font-source-code)] text-[11px] font-medium text-[#757873]">
          {sendCode} → {receiveCode}
        </span>
      </div>

      {/* Hero Green Balance Card */}
      <div className="rounded-[22px] bg-[#12B76A] p-4 text-[#101310]">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#00210E]/80">
            {isFromIndia ? "India Global Wallet" : "Global Balance"}
          </span>
          <span className="rounded-full bg-[#FFD84D] px-2.5 py-0.5 text-[10px] font-bold text-[#231B00]">
            0% FX Markup
          </span>
        </div>
        <div className="mt-1.5 font-[family-name:var(--font-mulish)] text-3xl font-extrabold tracking-tight tabular-nums text-[#101310]">
          {isFromIndia ? "₹10,48,200" : "$12,480.00"}
        </div>

        {/* Quick Action Pills matching Flutter App */}
        <div className="mt-4 grid grid-cols-4 gap-1.5">
          {[
            { icon: ArrowUpRight, label: "Send" },
            { icon: Plus, label: "Add" },
            { icon: QrCode, label: "Scan" },
            { icon: Landmark, label: "Bank" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-1 rounded-2xl bg-[#101310] py-2 text-white"
            >
              <Icon className="h-3.5 w-3.5 text-[#12B76A]" aria-hidden="true" />
              <span className="text-[10px] font-semibold">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* India-First Direction Toggle */}
      <div
        role="tablist"
        aria-label="Transfer direction"
        className="mt-3 grid grid-cols-2 gap-1 rounded-full border border-[#E1E3DE] bg-[#F6F8F6] p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={isFromIndia}
          onClick={() => handleDirectionChange("from-india")}
          className={`rounded-full py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
            isFromIndia
              ? "bg-[#101310] text-white"
              : "text-[#454844] hover:text-[#101310]"
          }`}
        >
          From India (INR)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={!isFromIndia}
          onClick={() => handleDirectionChange("to-india")}
          className={`rounded-full py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
            !isFromIndia
              ? "bg-[#101310] text-white"
              : "text-[#454844] hover:text-[#101310]"
          }`}
        >
          To India (INR)
        </button>
      </div>

      {/* Interactive Transfer Calculator / Settlement Simulation */}
      <div className="mt-2.5 rounded-[22px] border border-[#E1E3DE] bg-[#F6F8F6] p-4">
        <AnimatePresence mode="wait">
          {simState === "idle" ? (
            <motion.div
              key="calculator"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              {/* You send */}
              <div className="rounded-2xl border border-[#E1E3DE] bg-white p-3">
                <div className="flex items-center justify-between text-[11px] font-medium text-[#757873]">
                  <label htmlFor="sim-amount">You send</label>
                  <span className="font-[family-name:var(--font-source-code)]">
                    {sendCode}
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <div className="flex items-baseline gap-1">
                    <span className="font-[family-name:var(--font-mulish)] text-xl font-extrabold text-[#101310]">
                      {sendSymbol}
                    </span>
                    <input
                      id="sim-amount"
                      type="text"
                      inputMode="decimal"
                      value={amountStr}
                      onChange={(e) => {
                        const val = e.target.value.replace(/[^0-9.]/g, "");
                        setAmountStr(val);
                      }}
                      aria-label={`Amount to send in ${sendCode}`}
                      className="w-32 bg-transparent font-[family-name:var(--font-mulish)] text-2xl font-extrabold text-[#101310] tabular-nums focus:outline-none"
                    />
                  </div>
                  {isFromIndia ? (
                    <span className="rounded-full bg-[#F0F1EC] px-3 py-1 text-xs font-bold text-[#101310]">
                      IN · UPI/Bank
                    </span>
                  ) : (
                    <select
                      aria-label="Source currency"
                      value={foreign}
                      onChange={(e) => setForeign(e.target.value as ForeignCode)}
                      className="rounded-full border border-[#E1E3DE] bg-[#F6F8F6] px-3 py-1 text-xs font-bold text-[#101310] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#12B76A]"
                    >
                      {(Object.keys(FOREIGN_CORRIDORS) as ForeignCode[]).map((code) => (
                        <option key={code} value={code}>
                          {FOREIGN_CORRIDORS[code].flag} · {code}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </div>

              {/* Rate & Fee breakdown */}
              <div className="my-2.5 space-y-1 px-2 text-[11px]">
                <div className="flex items-center justify-between text-[#454844]">
                  <span>Transparent flat fee (0.35%)</span>
                  <span className="font-[family-name:var(--font-source-code)] font-medium text-[#101310] tabular-nums">
                    -{sendSymbol}
                    {flatFee.toLocaleString("en-US", {
                      maximumFractionDigits: isFromIndia ? 0 : 2,
                    })}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#454844]">
                  <span>Live mid-market rate</span>
                  <span className="font-[family-name:var(--font-source-code)] font-medium text-[#006D3C] tabular-nums">
                    {rateText}
                  </span>
                </div>
              </div>

              {/* Recipient gets */}
              <div className="rounded-2xl border border-[#E1E3DE] bg-white p-3">
                <div className="flex items-center justify-between text-[11px] font-medium text-[#757873]">
                  <span>Recipient gets</span>
                  <span className="inline-flex items-center gap-1 font-[family-name:var(--font-source-code)] text-[#006D3C]">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    ~{corridor.eta}
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <div className="font-[family-name:var(--font-mulish)] text-2xl font-extrabold text-[#101310] tabular-nums truncate">
                    {receiveSymbol}
                    {receiveAmount.toLocaleString("en-US", {
                      maximumFractionDigits: isFromIndia ? 2 : 0,
                    })}
                  </div>
                  {isFromIndia ? (
                    <select
                      aria-label="Destination currency"
                      value={foreign}
                      onChange={(e) => setForeign(e.target.value as ForeignCode)}
                      className="rounded-full border border-[#E1E3DE] bg-[#F6F8F6] px-3 py-1 text-xs font-bold text-[#101310] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#12B76A]"
                    >
                      {(Object.keys(FOREIGN_CORRIDORS) as ForeignCode[]).map((code) => (
                        <option key={code} value={code}>
                          {FOREIGN_CORRIDORS[code].flag} · {code}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span className="rounded-full bg-[#F0F1EC] px-3 py-1 text-xs font-bold text-[#101310]">
                      IN · INR
                    </span>
                  )}
                </div>
                <div className="mt-1.5 text-[11px] text-[#757873]">
                  Direct to {destinationBank}
                </div>
              </div>

              <button
                type="button"
                onClick={handleSimulate}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#101310] py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.01] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12B76A]"
              >
                Simulate 2-Min Transfer
                <ArrowUpRight className="h-4 w-4 text-[#12B76A]" aria-hidden="true" />
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="timeline"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="py-1"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#757873]">
                    {simState === "done" ? "Settlement Complete" : "Settling Globally"}
                  </span>
                  <div className="font-[family-name:var(--font-mulish)] text-xl font-extrabold text-[#101310] tabular-nums">
                    {receiveSymbol}
                    {receiveAmount.toLocaleString("en-US", {
                      maximumFractionDigits: isFromIndia ? 2 : 0,
                    })}
                  </div>
                </div>
                <span
                  className={`rounded-full px-3 py-1 font-[family-name:var(--font-source-code)] text-[11px] font-semibold ${
                    simState === "done"
                      ? "bg-[#C2FFD1] text-[#00210E]"
                      : "bg-[#FFF0C8] text-[#231B00]"
                  }`}
                >
                  {simState === "done" ? "DELIVERED" : "IN FLIGHT"}
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {SETTLEMENT_STEPS.map((step, idx) => {
                  const completed = simState === "done" || idx < activeStep;
                  const current = simState === "running" && idx === activeStep;
                  return (
                    <div
                      key={step.label}
                      className="flex items-center justify-between rounded-xl border border-[#E1E3DE] bg-white px-3 py-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <CheckCircle2
                          className={`h-4 w-4 transition-colors ${
                            completed
                              ? "text-[#12B76A]"
                              : current
                              ? "text-[#FFD84D]"
                              : "text-[#C5C7C2]"
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={`text-xs font-medium ${
                            completed || current
                              ? "text-[#101310]"
                              : "text-[#757873]"
                          }`}
                        >
                          {step.label}
                        </span>
                      </div>
                      <span className="font-[family-name:var(--font-source-code)] text-[11px] text-[#757873] tabular-nums">
                        {completed ? step.time : "..."}
                      </span>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-full border border-[#E1E3DE] bg-white py-2.5 text-xs font-semibold text-[#101310] transition-colors hover:bg-[#F0F1EC] cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Run Another Estimate
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
