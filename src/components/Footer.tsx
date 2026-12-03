"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";

interface FooterProps {
  onOpenInvestorModal: () => void;
}

export function Footer({ onOpenInvestorModal }: FooterProps) {
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleWaitlist = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!waitlistEmail.trim()) return;
    setJoined(true);
  };

  return (
    <footer id="investors" className="border-t border-[#E1E3DE] bg-[#101310] text-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full bg-[#FFD84D] px-3 py-1 text-xs font-bold text-[#231B00]">
              SEED / PRE-SEED INVESTORS & EARLY USERS
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-mulish)] text-3xl font-extrabold tracking-tight sm:text-5xl">
              Building the fastest cross-border money layer.
            </h2>
            <p className="mt-4 max-w-xl text-sm text-[#C5C7C2]">
              Join the waitlist for early corridor access, or request our
              investor brief and live product walkthrough.
            </p>
          </div>

          <div className="lg:col-span-5">
            {joined ? (
              <div
                role="status"
                aria-live="polite"
                className="flex items-center gap-2.5 rounded-2xl border border-[#12B76A]/40 bg-[#12B76A]/15 p-4 text-sm font-medium text-[#C2FFD1]"
              >
                <Check className="h-4 w-4 shrink-0 text-[#12B76A]" aria-hidden="true" />
                <span>You’re on the early access list ({waitlistEmail}).</span>
              </div>
            ) : (
              <form
                onSubmit={handleWaitlist}
                className="flex flex-col gap-2 sm:flex-row"
              >
                <label htmlFor="waitlist-email" className="sr-only">
                  Email address for early access
                </label>
                <input
                  id="waitlist-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Enter your email for waitlist"
                  value={waitlistEmail}
                  onChange={(e) => setWaitlistEmail(e.target.value)}
                  className="min-h-[48px] flex-1 rounded-full border border-[#2E312E] bg-white/5 px-5 text-sm text-white placeholder:text-[#757873] focus:border-[#12B76A] focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[48px] rounded-full bg-[#12B76A] px-6 text-sm font-bold text-[#101310] transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  Join Waitlist
                </button>
              </form>
            )}

            <div className="mt-3 flex items-center justify-between px-2">
              <span className="text-xs text-[#757873]">
                Representing a fund or strategic partner?
              </span>
              <button
                type="button"
                onClick={onOpenInvestorModal}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#12B76A] hover:underline cursor-pointer"
              >
                Request Investor Deck
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#2E312E] pt-8 text-xs text-[#757873] sm:flex-row sm:items-center">
          <div className="font-[family-name:var(--font-mulish)] text-sm font-extrabold text-white">
            transnova
          </div>
          <div>
            © {new Date().getFullYear()} Transnova Technologies. All rights
            reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
