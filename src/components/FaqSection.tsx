"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "How fast do Transnova transfers actually arrive?",
    a: "Most transfers settle into the recipient's local bank account or mobile wallet in under 3 minutes—24 hours a day, including weekends and bank holidays.",
  },
  {
    q: "Are there any hidden FX markups or correspondent bank fees?",
    a: "Never. You see the live mid-market rate, our transparent flat fee, and the exact amount your recipient will receive before you confirm. What you send is what they get.",
  },
  {
    q: "Why is Transnova launching India-first?",
    a: "India is the world's largest cross-border payment market with mature instant domestic rails. Starting in India lets us solve high-frequency tuition, family, freelancer, and SMB flows before expanding corridor-by-corridor.",
  },
  {
    q: "How does Transnova handle security and compliance?",
    a: "Every user completes automated KYC verification, and every transfer passes real-time AML/sanctions screening and bank-grade TLS 1.3 encryption.",
  },
  {
    q: "How can investors or early partners get access?",
    a: "Click 'Investor Brief' in the top bar to request our pitch deck, unit-economics overview, and a live sandbox walkthrough.",
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-[#E1E3DE] bg-[#F6F8F6] py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <span className="font-[family-name:var(--font-source-code)] text-xs font-semibold uppercase tracking-widest text-[#006D3C]">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-mulish)] text-3xl font-extrabold tracking-tight text-[#101310] sm:text-4xl">
            Clear answers, zero fine print.
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-[#E1E3DE] bg-white overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                >
                  <span className="font-[family-name:var(--font-mulish)] text-base font-bold text-[#101310]">
                    {item.q}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F6F8F6] border border-[#E1E3DE] text-[#101310]">
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-[#454844]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
