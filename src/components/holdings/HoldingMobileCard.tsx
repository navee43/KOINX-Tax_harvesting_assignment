import type { Holding } from "../../types";
import { formatCurrency, formatCurrencyFull, cn } from "../../utils";
import { Checkbox } from "../ui/Checkbox";
import { CryptoLogo } from "../ui/CryptoLogo";
import { GainDisplay } from "../ui/GainDisplay";

interface HoldingMobileCardProps {
  holding: Holding;
  selected: boolean;
  onToggle: () => void;
}

export function HoldingMobileCard({ holding, selected, onToggle }: HoldingMobileCardProps) {
  const totalCurrentValue = holding.currentPrice * holding.totalHolding;

  return (
    <div
      className={cn(
        "px-4 py-4 cursor-pointer transition-colors duration-150",
        "border-b border-[var(--color-border)]",
        selected ? "bg-[var(--color-row-selected)]" : "hover:bg-[var(--color-row-hover)]"
      )}
      onClick={onToggle}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <div className="mt-1" onClick={(e) => e.stopPropagation()}>
          <Checkbox
            checked={selected}
            onChange={onToggle}
            id={`mob-${holding.id}`}
            aria-label={`Select ${holding.coinName}`}
          />
        </div>

        <div className="flex-1 min-w-0">
          {/* Top row: Asset + Holdings */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <CryptoLogo src={holding.logo} alt={holding.coin} size={28} />
              <div>
                <div className="text-sm font-bold text-primary leading-tight">{holding.coinName}</div>
                <div className="text-xs text-muted">{holding.coin}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold text-primary tabular-nums">
                {holding.totalHolding} {holding.coin}
              </div>
              <div className="text-xs text-muted tabular-nums">
                {formatCurrency(totalCurrentValue, { compact: true })}
              </div>
            </div>
          </div>

          {/* Bottom row: gains */}
          <div className="mt-3 flex items-start justify-between">
            <div>
              <div className="text-[10px] text-muted mb-1 font-medium uppercase tracking-wide">Short-term</div>
              <GainDisplay
                gain={holding.stcg.gain}
                balance={holding.stcg.balance}
                coin={holding.coin}
                fullGain={formatCurrencyFull(holding.stcg.gain)}
              />
            </div>
            <div>
              <div className="text-[10px] text-muted mb-1 font-medium uppercase tracking-wide text-right">Long-term</div>
              <GainDisplay
                gain={holding.ltcg.gain}
                balance={holding.ltcg.balance}
                coin={holding.coin}
                fullGain={formatCurrencyFull(holding.ltcg.gain)}
              />
            </div>
            {selected && (
              <div>
                <div className="text-[10px] text-muted mb-1 font-medium uppercase tracking-wide text-right">To Sell</div>
                <div
                  className="text-sm font-semibold tabular-nums text-right"
                  style={{ color: "var(--color-accent)" }}
                >
                  {holding.totalHolding} {holding.coin}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
