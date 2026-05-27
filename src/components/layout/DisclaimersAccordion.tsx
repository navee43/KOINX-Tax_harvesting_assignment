import { useState } from "react";
import { Info, ChevronDown, ChevronUp } from "lucide-react";
import { DISCLAIMERS } from "../../constants";
import { cn } from "../../utils";

export function DisclaimersAccordion() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={cn(
        "rounded-xl overflow-hidden transition-all duration-200",
        "border"
      )}
      style={{
        background: "var(--color-disclaimer-bg)",
        borderColor: "var(--color-disclaimer-border)",
      }}
    >
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors"
        aria-expanded={open}
        aria-controls="disclaimers-content"
      >
        <Info className="h-4 w-4 flex-shrink-0" style={{ color: "var(--color-accent)" }} />
        <span className="flex-1 font-semibold text-sm text-primary">
          Important Notes &amp; Disclaimers
        </span>
        {open ? (
          <ChevronUp className="h-4 w-4" style={{ color: "var(--color-accent)" }} />
        ) : (
          <ChevronDown className="h-4 w-4" style={{ color: "var(--color-accent)" }} />
        )}
      </button>

      {open && (
        <div
          id="disclaimers-content"
          className="px-4 pb-4 animate-slide-down"
          style={{ borderTop: "1px solid var(--color-disclaimer-border)" }}
        >
          <ul className="mt-3 space-y-2.5 list-none pl-0">
            {DISCLAIMERS.map((text, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-secondary leading-relaxed">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ background: "var(--color-accent)" }} />
                {text}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
