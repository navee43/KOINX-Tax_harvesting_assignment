import type { AfterHarvestingResult } from "../../types";
import { formatCurrency } from "../../utils";
import { GainRow } from "./GainRow";
import { CardSkeleton } from "../ui/Spinner";

interface AfterHarvestingCardProps {
  result?: AfterHarvestingResult | null;
  isLoading: boolean;
}

export function AfterHarvestingCard({ result, isLoading }: AfterHarvestingCardProps) {
  if (isLoading) return <CardSkeleton />;

  const stcgNet = (result?.stcg.profits ?? 0) - (result?.stcg.losses ?? 0);
  const ltcgNet = (result?.ltcg.profits ?? 0) - (result?.ltcg.losses ?? 0);
  const total = result?.totalRealized ?? 0;
  const savings = result?.savings ?? 0;

  return (
    <div
      className="flex-1 min-w-0 rounded-2xl p-6 relative overflow-hidden animate-fade-in"
      style={{
        background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 55%, #1e3a8a 100%)",
      }}
    >
      {/* Decorative orbs */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: -40, right: -40, width: 140, height: 140,
          borderRadius: "50%", background: "rgba(255,255,255,0.06)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: -24, left: "45%", width: 100, height: 100,
          borderRadius: "50%", background: "rgba(255,255,255,0.04)",
        }}
      />

      <h3 className="text-base font-bold text-white mb-5 relative">After Harvesting</h3>

      <table className="w-full border-collapse relative">
        <thead>
          <tr>
            <th className="w-2/5 pb-3" />
            <th className="pb-3 text-right text-xs font-semibold tracking-wide uppercase" style={{ color: "rgba(255,255,255,0.55)" }}>
              Short-term
            </th>
            <th className="pb-3 pl-4 text-right text-xs font-semibold tracking-wide uppercase" style={{ color: "rgba(255,255,255,0.55)" }}>
              Long-term
            </th>
          </tr>
        </thead>
        <tbody>
          <GainRow
            label="Profits"
            stValue={result?.stcg.profits ?? 0}
            ltValue={result?.ltcg.profits ?? 0}
            light
          />
          <GainRow
            label="Losses"
            stValue={result?.stcg.losses ?? 0}
            ltValue={result?.ltcg.losses ?? 0}
            isNegativeLabeled
            light
          />
          <GainRow
            label="Net Capital Gains"
            stValue={stcgNet}
            ltValue={ltcgNet}
            isBold
            light
          />
        </tbody>
      </table>

      <div
        className="mt-5 pt-5 flex flex-wrap items-baseline gap-2 relative"
        style={{ borderTop: "2px solid rgba(255,255,255,0.2)" }}
      >
        <span className="text-sm font-semibold" style={{ color: "rgba(255,255,255,0.8)" }}>
          Realised Capital Gains:
        </span>
        <span
          className="text-2xl font-extrabold text-white"
          style={{ letterSpacing: "-0.03em" }}
        >
          {formatCurrency(total)}
        </span>
      </div>

      {savings > 0 && (
        <div
          className="mt-4 flex items-center gap-2.5 rounded-xl px-4 py-3 relative"
          style={{
            background: "rgba(255,255,255,0.15)",
            backdropFilter: "blur(6px)",
            border: "1px solid rgba(255,255,255,0.2)",
          }}
        >
          <span className="text-lg">🎉</span>
          <span className="text-sm text-white font-medium">
            You're going to save{" "}
            <span className="font-extrabold text-base">{formatCurrency(savings)}</span>
          </span>
        </div>
      )}
    </div>
  );
}
