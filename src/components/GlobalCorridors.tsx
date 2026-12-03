"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const CORRIDOR_DATA = [
  {
    id: "us-in",
    route: "United States → India",
    short: "USD → INR",
    latency: "1m 48s",
    rail: "IMPS / UPI / NEFT",
    volumeShare: "High-growth diaspora & SaaS payroll",
  },
  {
    id: "uk-eu",
    route: "United Kingdom → Eurozone",
    short: "GBP → EUR",
    latency: "2m 05s",
    rail: "SEPA Instant",
    volumeShare: "Freelancers, contractors & SMBs",
  },
  {
    id: "sg-apac",
    route: "Singapore → Southeast Asia",
    short: "SGD → MYR / PHP / IDR",
    latency: "2m 12s",
    rail: "FAST / DuitNow / QRIS",
    volumeShare: "Regional treasury & family remittances",
  },
  {
    id: "ae-sa",
    route: "UAE → South Asia",
    short: "AED → INR / PKR",
    latency: "2m 18s",
    rail: "Local Instant Settlement",
    volumeShare: "Expat earners & cross-border trade",
  },
];

export function GlobalCorridors() {
  const [selected, setSelected] = useState(CORRIDOR_DATA[0]);

  return (
    <section id="corridors" className="bg-[#101310] py-24 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <span className="font-[family-name:var(--font-source-code)] text-xs font-semibold uppercase tracking-widest text-[#12B76A]">
              GLOBAL CORRIDORS
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-mulish)] text-3xl font-extrabold tracking-tight sm:text-4xl">
              Local speed, global reach.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#C5C7C2]">
              Transnova connects domestic instant-payment networks across major
              financial hubs so cross-border transfers feel like local ones.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#2E312E] pt-6">
              <div>
                <div className="font-[family-name:var(--font-mulish)] text-3xl font-extrabold text-[#12B76A] tabular-nums">
                  &lt; 3 min
                </div>
                <div className="mt-1 text-xs text-[#C5C7C2]">
                  Target end-to-end delivery
                </div>
              </div>
              <div>
                <div className="font-[family-name:var(--font-mulish)] text-3xl font-extrabold text-white tabular-nums">
                  24/7/365
                </div>
                <div className="mt-1 text-xs text-[#C5C7C2]">
                  Always-on settlement, including weekends
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[24px] border border-[#2E312E] bg-white/[0.03] p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {CORRIDOR_DATA.map((item) => {
                  const active = item.id === selected.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelected(item)}
                      className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                        active
                          ? "border-[#12B76A] bg-[#12B76A]/10"
                          : "border-[#2E312E] bg-transparent hover:border-[#454844]"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="font-[family-name:var(--font-source-code)] text-xs font-semibold text-[#12B76A]">
                          {item.short}
                        </span>
                        <span className="font-[family-name:var(--font-source-code)] text-xs text-[#C5C7C2] tabular-nums">
                          {item.latency}
                        </span>
                      </div>
                      <div className="mt-2 font-[family-name:var(--font-mulish)] text-sm font-bold text-white">
                        {item.route}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected corridor telemetry card */}
              <div className="mt-4 rounded-2xl border border-[#2E312E] bg-[#101310] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <span>{selected.route}</span>
                    <ArrowRight className="h-4 w-4 text-[#12B76A]" aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-[#12B76A]/15 px-3 py-1 font-[family-name:var(--font-source-code)] text-[11px] font-semibold text-[#12B76A]">
                    Avg. {selected.latency}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs">
                  <div>
                    <div className="text-[#757873]">Local Payout Network</div>
                    <div className="mt-1 font-[family-name:var(--font-source-code)] text-white">
                      {selected.rail}
                    </div>
                  </div>
                  <div>
                    <div className="text-[#757873]">Primary Demand Driver</div>
                    <div className="mt-1 text-[#C5C7C2]">
                      {selected.volumeShare}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
