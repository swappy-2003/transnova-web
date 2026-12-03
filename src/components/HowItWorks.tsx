"use client";

const STEPS = [
  {
    num: "01",
    title: "Fund in Seconds",
    description:
      "Add money from your local bank account, debit card, or instant payment rail in a couple of taps.",
    tag: "~15s setup",
  },
  {
    num: "02",
    title: "Lock Your Live Rate",
    description:
      "See the exact recipient payout and transparent flat fee upfront. No hidden FX spreads or surprise deductions.",
    tag: "0% hidden markup",
  },
  {
    num: "03",
    title: "Delivered in Minutes",
    description:
      "Funds arrive directly in your recipient’s local bank account or mobile wallet—often faster than sending a text.",
    tag: "< 3 min delivery",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-y border-[#E1E3DE] bg-[#F6F8F6] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-[family-name:var(--font-source-code)] text-xs font-semibold uppercase tracking-widest text-[#006D3C]">
            HOW IT WORKS
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-mulish)] text-3xl font-extrabold tracking-tight text-[#101310] sm:text-4xl">
            From your pocket to their bank in three steps.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="group relative rounded-[24px] border border-[#E1E3DE] bg-white p-7 transition-colors hover:border-[#12B76A]"
            >
              <div className="flex items-center justify-between">
                <span className="font-[family-name:var(--font-source-code)] text-2xl font-bold text-[#12B76A]">
                  {step.num}
                </span>
                <span className="rounded-full bg-[#F0F1EC] px-3 py-1 font-[family-name:var(--font-source-code)] text-[11px] font-medium text-[#454844]">
                  {step.tag}
                </span>
              </div>
              <h3 className="mt-6 font-[family-name:var(--font-mulish)] text-xl font-extrabold text-[#101310]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#454844]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
