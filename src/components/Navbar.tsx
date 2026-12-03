"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenInvestorModal: () => void;
}

const NAV_LINKS = [
  { href: "#use-cases", label: "Use Cases" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#corridors", label: "Corridors" },
  { href: "#security", label: "Security" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar({ onOpenInvestorModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-4 z-40 mx-auto max-w-6xl px-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="flex items-center justify-between rounded-full border border-[#E1E3DE] bg-white/85 px-4 py-2.5 backdrop-blur-md shadow-[0_8px_24px_rgba(16,19,16,0.06)]"
      >
        <a
          href="#"
          className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#12B76A] rounded-full"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#101310] text-[#12B76A]">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 12H19M19 12L13 6M19 12L13 18"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="font-[family-name:var(--font-mulish)] text-lg font-extrabold tracking-tight text-[#101310]">
            transnova
          </span>
        </a>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-[#454844]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[#101310]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#simulator"
            className="hidden sm:inline-flex items-center rounded-full px-3.5 py-2 text-xs font-semibold text-[#101310] transition-colors hover:bg-[#F0F1EC]"
          >
            Try Estimator
          </a>
          <button
            type="button"
            onClick={onOpenInvestorModal}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#101310] px-4 py-2 text-xs font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12B76A]"
          >
            Investor Brief
            <ArrowUpRight className="h-3.5 w-3.5 text-[#12B76A]" aria-hidden="true" />
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E1E3DE] bg-[#F6F8F6] text-[#101310] md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="mt-2 rounded-[24px] border border-[#E1E3DE] bg-white p-4 shadow-[0_16px_40px_rgba(16,19,16,0.12)] md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#101310] hover:bg-[#F6F8F6]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#simulator"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#006D3C] hover:bg-[#F6F8F6]"
            >
              Try Live Estimator
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
