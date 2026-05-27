import type { CapitalGainsData } from "../../types";
import { formatCurrency } from "../../utils";
import { GainRow } from "./GainRow";
import { CardSkeleton } from "../ui/Spinner";

interface PreHarvestingCardProps {
  gains?: CapitalGainsData;
  isLoading: boolean;
}

export function PreHarvestingCard({ gains, isLoading }: PreHarvestingCardProps) {
  if (isLoading) return <CardSkeleton />;

  const stcgNet = (gains?.stcg.profits ?? 0) - (gains?.stcg.losses ?? 0);
  const ltcgNet = (gains?.ltcg.profits ?? 0) - (gains?.ltcg.losses ?? 0);
  const total = stcgNet + ltcgNet;

  return (
    <div className="card flex-1 min-w-0 p-6 animate-fade-in">
      <h3 className="text-base font-bold text-primary mb-5">Pre Harvesting</h3>

      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="w-2/5 pb-3" />
            <th className="pb-3 text-right text-xs font-semibold text-muted tracking-wide uppercase">
              Short-term
            </th>
            <th className="pb-3 pl-4 text-right text-xs font-semibold text-muted tracking-wide uppercase">
              Long-term
            </th>
          </tr>
        </thead>
        <tbody>
          <GainRow
            label="Profits"
            stValue={gains?.stcg.profits ?? 0}
            ltValue={gains?.ltcg.profits ?? 0}
          />
          <GainRow
            label="Losses"
            stValue={gains?.stcg.losses ?? 0}
            ltValue={gains?.ltcg.losses ?? 0}
            isNegativeLabeled
          />
          <GainRow
            label="Net Capital Gains"
            stValue={stcgNet}
            ltValue={ltcgNet}
            isBold
          />
        </tbody>
      </table>

      <div
        className="mt-5 pt-5 flex flex-wrap items-baseline gap-2"
        style={{ borderTop: "2px solid var(--color-border)" }}
      >
        <span className="text-sm font-semibold text-secondary">
          Realised Capital Gains:
        </span>
        <span className="text-2xl font-extrabold text-primary tracking-tight" style={{ letterSpacing: "-0.03em" }}>
          {formatCurrency(total)}
        </span>
      </div>
    </div>
  );
}
