"use client";

const RAILS = [
  { name: "UPI Instant", region: "India" },
  { name: "IMPS / NEFT", region: "India" },
  { name: "ACH & FedNow", region: "United States" },
  { name: "Faster Payments", region: "United Kingdom" },
  { name: "SEPA Instant", region: "Eurozone" },
  { name: "FAST", region: "Singapore" },
];

export function RailsStrip() {
  return (
    <section
      aria-label="Supported domestic payment networks"
      className="border-y border-[#E1E3DE] bg-[#F6F8F6] py-6"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <span className="font-[family-name:var(--font-source-code)] text-[11px] font-semibold uppercase tracking-widest text-[#757873] shrink-0">
            SETTLES INTO LOCAL RAILS
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            {RAILS.map((rail) => (
              <div
                key={rail.name}
                className="flex items-center gap-2 rounded-full border border-[#E1E3DE] bg-white px-3.5 py-1.5"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#12B76A]" />
                <span className="text-xs font-bold text-[#101310]">
                  {rail.name}
                </span>
                <span className="font-[family-name:var(--font-source-code)] text-[10px] text-[#757873]">
                  {rail.region}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
