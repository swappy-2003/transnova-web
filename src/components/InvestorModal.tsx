"use client";

import { useEffect, useRef, useState } from "react";
import { X, CheckCircle2 } from "lucide-react";

interface InvestorModalProps {
  open: boolean;
  onClose: () => void;
}

export function InvestorModal({ open, onClose }: InvestorModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [firm, setFirm] = useState("");
  const [interest, setInterest] = useState("investor-deck");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback for browsers without native closedby="any" (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = "";
    }
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="investor-modal-title"
      onClose={handleClose}
      {...({ closedby: "any" } as Record<string, string>)}
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="rounded-full bg-[#C2FFD1] px-2.5 py-0.5 font-[family-name:var(--font-source-code)] text-[11px] font-semibold text-[#00210E]">
              TRANSNOVA BRIEF
            </span>
            <h1
              id="investor-modal-title"
              className="mt-2 font-[family-name:var(--font-mulish)] text-2xl font-extrabold text-[#101310]"
            >
              {submitted ? "Request received" : "Request Investor Brief"}
            </h1>
          </div>

          <form method="dialog">
            <button
              type="submit"
              aria-label="Close modal"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E1E3DE] text-[#454844] transition-colors hover:bg-[#F0F1EC] hover:text-[#101310] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-2xl border border-[#E1E3DE] bg-[#F6F8F6] p-5 text-center">
            <CheckCircle2
              className="mx-auto h-10 w-10 text-[#12B76A]"
              aria-hidden="true"
            />
            <p className="mt-3 text-sm font-semibold text-[#101310]">
              Thank you, {name || "partner"}.
            </p>
            <p className="mt-1 text-xs text-[#454844]">
              We’ve logged your request for{" "}
              <span className="font-medium text-[#101310]">{email}</span> and
              will share the deck & live sandbox walkthrough shortly.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-5 rounded-full bg-[#101310] px-6 py-2.5 text-xs font-semibold text-white cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="inv-name"
                className="block text-xs font-semibold text-[#101310]"
              >
                Full name <span aria-hidden="true">*</span>
              </label>
              <input
                id="inv-name"
                name="name"
                type="text"
                required
                autoFocus
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="mt-1.5 w-full rounded-xl border border-[#E1E3DE] bg-[#F6F8F6] px-3.5 py-2.5 text-base text-[#101310] focus:border-[#12B76A] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="inv-email"
                className="block text-xs font-semibold text-[#101310]"
              >
                Work email <span aria-hidden="true">*</span>
              </label>
              <input
                id="inv-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@fund.vc"
                className="mt-1.5 w-full rounded-xl border border-[#E1E3DE] bg-[#F6F8F6] px-3.5 py-2.5 text-base text-[#101310] focus:border-[#12B76A] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="inv-firm"
                className="block text-xs font-semibold text-[#101310]"
              >
                Fund / Organization
              </label>
              <input
                id="inv-firm"
                name="organization"
                type="text"
                autoComplete="organization"
                value={firm}
                onChange={(e) => setFirm(e.target.value)}
                placeholder="Horizon Ventures"
                className="mt-1.5 w-full rounded-xl border border-[#E1E3DE] bg-[#F6F8F6] px-3.5 py-2.5 text-base text-[#101310] focus:border-[#12B76A] focus:bg-white focus:outline-none"
              />
            </div>

            <fieldset>
              <legend className="text-xs font-semibold text-[#101310]">
                What would you like?
              </legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {[
                  { id: "investor-deck", label: "Investor Deck & Metrics" },
                  { id: "early-access", label: "Product Early Access" },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium cursor-pointer ${
                      interest === opt.id
                        ? "border-[#12B76A] bg-[#C2FFD1]/30 text-[#101310]"
                        : "border-[#E1E3DE] bg-[#F6F8F6] text-[#454844]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="interest"
                      value={opt.id}
                      checked={interest === opt.id}
                      onChange={() => setInterest(opt.id)}
                      className="accent-[#12B76A]"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <button
              type="submit"
              className="w-full rounded-full bg-[#101310] py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.01] active:scale-[0.98] cursor-pointer"
            >
              Send Request
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
