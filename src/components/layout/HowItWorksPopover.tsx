import { useState, useRef, useEffect } from "react";
import { HelpCircle, X } from "lucide-react";

const STEPS = [
  {
    num: "01",
    title: "View Your Holdings",
    desc: "See all your crypto assets with their current market value, short-term and long-term unrealised gains/losses.",
  },
  {
    num: "02",
    title: "Select Assets to Harvest",
    desc: "Check the assets where you have losses. Selling these assets realises the loss, which can offset your gains.",
  },
  {
    num: "03",
    title: "See Your Tax Savings",
    desc: "The 'After Harvesting' card updates in real-time to show your reduced taxable capital gains and estimated savings.",
  },
  {
    num: "04",
    title: "Rebuy After 30 Days",
    desc: "To maintain portfolio exposure, you can repurchase the same asset after 30 days to avoid wash-sale rules.",
  },
];

export function HowItWorksPopover() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 text-sm font-medium transition-opacity hover:opacity-75"
        style={{
          color: "var(--color-accent)",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: 0,
          fontFamily: "inherit",
          borderBottom: "1px solid var(--color-accent)",
          paddingBottom: 1,
        }}
      >
        <HelpCircle className="h-3.5 w-3.5" />
        How it works?
      </button>

      {open && (
        <>
          {/* Backdrop blur on mobile */}
          <div
            className="fixed inset-0 z-40 md:hidden"
            style={{ background: "rgba(0,0,0,0.4)" }}
            onClick={() => setOpen(false)}
          />

          <div
            className="absolute left-0 top-8 z-50 w-80 rounded-2xl p-5 shadow-2xl animate-fade-in"
            style={{
              background: "var(--color-card)",
              border: "1px solid var(--color-border)",
              boxShadow: "0 16px 48px rgba(0,0,0,0.2)",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-primary">How Tax Harvesting Works</h3>
              <button
                onClick={() => setOpen(false)}
                className="text-muted hover:text-primary transition-colors"
                style={{ background: "none", border: "none", cursor: "pointer", padding: 2 }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Steps */}
            <ol className="space-y-4 list-none p-0 m-0">
              {STEPS.map((step) => (
                <li key={step.num} className="flex gap-3">
                  <span
                    className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold text-white"
                    style={{ background: "var(--color-accent)", fontSize: 10 }}
                  >
                    {step.num}
                  </span>
                  <div>
                    <div className="text-xs font-bold text-primary mb-0.5">{step.title}</div>
                    <div className="text-xs text-secondary leading-relaxed">{step.desc}</div>
                  </div>
                </li>
              ))}
            </ol>

            {/* Footer note */}
            <div
              className="mt-4 rounded-lg px-3 py-2 text-xs text-secondary leading-relaxed"
              style={{ background: "var(--color-bg-secondary)" }}
            >
              💡 Tax harvesting only applies to <strong>realised losses</strong>. Consult a tax advisor before making decisions.
            </div>
          </div>
        </>
      )}
    </div>
  );
}
