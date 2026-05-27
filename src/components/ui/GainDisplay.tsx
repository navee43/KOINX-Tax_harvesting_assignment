import { formatCurrency, formatCrypto, cn } from "../../utils";
import { Tooltip } from "./Tooltip";

interface GainDisplayProps {
  gain: number;
  balance: number;
  coin: string;
  className?: string;
  fullGain?: string;
}

export function GainDisplay({ gain, balance, coin, className, fullGain }: GainDisplayProps) {
  const isPositive = gain >= 0;
  return (
    <div className={cn("text-right", className)}>
      <Tooltip content={fullGain ?? formatCurrency(gain, { showSign: true })}>
        <div
          className={cn(
            "font-bold text-sm leading-tight cursor-help inline-block underline decoration-dotted underline-offset-2",
            isPositive ? "gain-positive" : "gain-negative"
          )}
        >
          {formatCurrency(gain, { showSign: true, compact: true })}
        </div>
      </Tooltip>
      <div className="text-muted text-xs mt-0.5">{formatCrypto(balance, coin)}</div>
    </div>
  );
}
