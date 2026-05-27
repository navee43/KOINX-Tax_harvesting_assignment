import { formatCurrency } from "../../utils";
import { cn } from "../../utils";

interface GainRowProps {
  label: string;
  stValue: number;
  ltValue: number;
  isBold?: boolean;
  isNegativeLabeled?: boolean; // shows "- $" format
  light?: boolean; // for the blue card
}

export function GainRow({
  label,
  stValue,
  ltValue,
  isBold = false,
  isNegativeLabeled = false,
  light = false,
}: GainRowProps) {
  const textBase = light ? "text-white/75" : "text-secondary";
  const textValue = light ? "text-white" : "text-primary";

  const format = (v: number) =>
    isNegativeLabeled ? formatCurrency(-Math.abs(v)) : formatCurrency(v);

  return (
    <tr
      style={isBold ? { borderTop: `1px solid ${light ? "rgba(255,255,255,0.15)" : "var(--color-border)"}` } : {}}
    >
      <td className={cn("py-2.5 pr-4 text-sm", isBold ? `font-semibold ${textValue}` : textBase)}>
        {label}
      </td>
      <td className={cn("py-2.5 text-right text-sm tabular-nums", isBold ? `font-bold ${textValue}` : textBase)}>
        {format(stValue)}
      </td>
      <td className={cn("py-2.5 pl-4 text-right text-sm tabular-nums", isBold ? `font-bold ${textValue}` : textBase)}>
        {format(ltValue)}
      </td>
    </tr>
  );
}
