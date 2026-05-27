import { useMemo } from "react";
import type { CapitalGainsData, Holding, AfterHarvestingResult } from "../types";

export function useHarvestCalculation(
  preGains: CapitalGainsData | undefined,
  holdings: Holding[],
  selectedIds: Set<number>
): AfterHarvestingResult | null {
  return useMemo(() => {
    if (!preGains) return null;

    let harvestedStcg = 0;
    let harvestedLtcg = 0;

    holdings.forEach((holding) => {
      if (selectedIds.has(holding.id)) {
        harvestedStcg += holding.stcg.gain;
        harvestedLtcg += holding.ltcg.gain;
      }
    });

    // Adjust profits and losses based on harvested gains
    const stcgProfits = preGains.stcg.profits + Math.max(0, harvestedStcg);
    const stcgLosses = preGains.stcg.losses + Math.max(0, -harvestedStcg);
    const ltcgProfits = preGains.ltcg.profits + Math.max(0, harvestedLtcg);
    const ltcgLosses = preGains.ltcg.losses + Math.max(0, -harvestedLtcg);

    const stcgNet = stcgProfits - stcgLosses;
    const ltcgNet = ltcgProfits - ltcgLosses;
    const totalRealized = stcgNet + ltcgNet;

    const preTotal =
      preGains.stcg.profits -
      preGains.stcg.losses +
      preGains.ltcg.profits -
      preGains.ltcg.losses;

    const savings = preTotal - totalRealized;

    return {
      stcg: { profits: stcgProfits, losses: stcgLosses },
      ltcg: { profits: ltcgProfits, losses: ltcgLosses },
      totalRealized,
      savings,
    };
  }, [preGains, holdings, selectedIds]);
}
