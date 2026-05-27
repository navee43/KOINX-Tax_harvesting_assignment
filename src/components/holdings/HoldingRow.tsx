import type { Holding } from "../../types";
import { formatCurrency, formatCurrencyFull, formatCrypto, formatPrice, formatPriceFull, cn } from "../../utils";
import { Checkbox } from "../ui/Checkbox";
import { CryptoLogo } from "../ui/CryptoLogo";
import { GainDisplay } from "../ui/GainDisplay";
import { Tooltip } from "../ui/Tooltip";

interface HoldingRowProps {
  holding: Holding;
  selected: boolean;
  onToggle: () => void;
}

export function HoldingRow({ holding, selected, onToggle }: HoldingRowProps) {
  const totalCurrentValue = holding.currentPrice * holding.totalHolding;

  return (
    <tr
      className={cn("table-row-base", selected && "selected")}
      onClick={onToggle}
    >
      {/* Checkbox */}
      <td className="px-4 py-3.5" onClick={(e) => e.stopPropagation()}>
        <Checkbox
          checked={selected}
          onChange={onToggle}
          id={`row-${holding.id}`}
          aria-label={`Select ${holding.coinName}`}
        />
      </td>

      {/* Asset */}
      <td className="px-3 py-3.5">
        <div className="flex items-center gap-3">
          <CryptoLogo src={holding.logo} alt={holding.coin} size={34} />
          <div>
            <div className="text-sm font-bold text-primary leading-tight">{holding.coinName}</div>
            <div className="text-xs text-muted mt-0.5">{holding.coin}</div>
          </div>
        </div>
      </td>

      {/* Holdings / CMR */}
      <td className="px-3 py-3.5 text-right">
        <div className="text-sm font-semibold text-primary tabular-nums">
          {holding.totalHolding} {holding.coin}
        </div>
        <Tooltip content={`₹ ${formatPriceFull(holding.currentPrice)} / ${holding.coin}`}>
          <div className="text-xs text-muted mt-0.5 tabular-nums cursor-help inline-block underline decoration-dotted underline-offset-2">
            ₹ {formatPrice(holding.currentPrice)}/{holding.coin}
          </div>
        </Tooltip>
      </td>

      {/* Total Current Value */}
      <td className="px-3 py-3.5 text-right">
        <Tooltip content={`₹ ${formatPriceFull(totalCurrentValue)}`}>
          <div className="text-sm font-semibold text-primary tabular-nums cursor-help inline-block underline decoration-dotted underline-offset-2">
            {formatCurrency(totalCurrentValue, { compact: true })}
          </div>
        </Tooltip>
      </td>

      {/* Short-Term Gain */}
      <td className="px-3 py-3.5">
        <GainDisplay
          gain={holding.stcg.gain}
          balance={holding.stcg.balance}
          coin={holding.coin}
          fullGain={formatCurrencyFull(holding.stcg.gain)}
        />
      </td>

      {/* Long-Term Gain */}
      <td className="px-3 py-3.5">
        <GainDisplay
          gain={holding.ltcg.gain}
          balance={holding.ltcg.balance}
          coin={holding.coin}
          fullGain={formatCurrencyFull(holding.ltcg.gain)}
        />
      </td>

      {/* Amount to Sell */}
      <td className="px-4 py-3.5 text-right">
        {selected ? (
          <span
            className="text-sm font-semibold tabular-nums"
            style={{ color: "var(--color-accent)" }}
          >
            {formatCrypto(holding.totalHolding, holding.coin)}
          </span>
        ) : (
          <span className="text-muted text-base">—</span>
        )}
      </td>
    </tr>
  );
}
