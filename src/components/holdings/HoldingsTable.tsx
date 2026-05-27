import { useState, useMemo } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { Holding } from "../../types";
import { INITIAL_ROWS_VISIBLE, TABLE_HEADERS } from "../../constants";
import { useHarvesting } from "../../context/HarvestingContext";
import { Checkbox } from "../ui/Checkbox";
import { SkeletonRow } from "../ui/Spinner";
import { ErrorState } from "../ui/ErrorState";
import { HoldingRow } from "./HoldingRow";
import { HoldingMobileCard } from "./HoldingMobileCard";

interface HoldingsTableProps {
  holdings: Holding[];
  isLoading: boolean;
  isError: boolean;
}

// Sort: losses-heavy assets first (best harvesting candidates), then by total value desc
function sortHoldings(holdings: Holding[]): Holding[] {
  return [...holdings].sort((a, b) => {
    const aNet = a.stcg.gain + a.ltcg.gain;
    const bNet = b.stcg.gain + b.ltcg.gain;
    // Most negative net gain first (best to harvest)
    if (aNet !== bNet) return aNet - bNet;
    // Tie-break by total current value descending
    const aVal = a.currentPrice * a.totalHolding;
    const bVal = b.currentPrice * b.totalHolding;
    return bVal - aVal;
  });
}

export function HoldingsTable({ holdings, isLoading, isError }: HoldingsTableProps) {
  const [showAll, setShowAll] = useState(false);
  const { selectedIds, toggleSelection, selectAll, clearAll, isSelected, selectedCount } =
    useHarvesting();

  const sortedHoldings = useMemo(() => sortHoldings(holdings), [holdings]);

  const visibleHoldings = useMemo(
    () => (showAll ? sortedHoldings : sortedHoldings.slice(0, INITIAL_ROWS_VISIBLE)),
    [sortedHoldings, showAll]
  );

  const visibleIds = useMemo(() => visibleHoldings.map((h) => h.id), [visibleHoldings]);
  const allVisible = visibleIds.length > 0 && visibleIds.every((id) => selectedIds.has(id));
  const someVisible = visibleIds.some((id) => selectedIds.has(id)) && !allVisible;

  const handleSelectAll = () => {
    if (allVisible) {
      const next = new Set(selectedIds);
      visibleIds.forEach((id) => next.delete(id));
      clearAll();
      holdings
        .filter((h) => !visibleIds.includes(h.id) && selectedIds.has(h.id))
        .forEach((h) => toggleSelection(h.id));
    } else {
      selectAll([...selectedIds, ...visibleIds.filter((id) => !selectedIds.has(id))]);
    }
  };

  return (
    <div className="card overflow-hidden">
      {/* Table Header */}
      <div
        className="flex items-center justify-between px-5 py-4"
        style={{ borderBottom: "1px solid var(--color-border)" }}
      >
        <h2 className="text-base font-bold text-primary">Holdings</h2>
        {selectedCount > 0 && (
          <span
            className="text-xs font-semibold rounded-full px-3 py-1"
            style={{
              color: "var(--color-accent)",
              background: "rgba(37,99,235,0.1)",
            }}
          >
            {selectedCount} selected
          </span>
        )}
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full border-collapse" style={{ minWidth: 700 }}>
          <thead>
            <tr style={{ background: "var(--color-table-header)", borderBottom: "1px solid var(--color-border)" }}>
              <th className="px-4 py-3 w-11">
                <Checkbox
                  checked={allVisible}
                  indeterminate={someVisible}
                  onChange={handleSelectAll}
                  id="select-all-desktop"
                  aria-label="Select all visible holdings"
                />
              </th>
              {TABLE_HEADERS.map(({ label, align }) => (
                <th
                  key={label}
                  className="px-3 py-3 text-xs font-semibold tracking-wide uppercase"
                  style={{
                    textAlign: align,
                    color: "var(--color-text-muted)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading && Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)}
            {isError && (
              <tr>
                <td colSpan={7}>
                  <ErrorState />
                </td>
              </tr>
            )}
            {!isLoading &&
              !isError &&
              visibleHoldings.map((holding) => (
                <HoldingRow
                  key={holding.id}
                  holding={holding}
                  selected={isSelected(holding.id)}
                  onToggle={() => toggleSelection(holding.id)}
                />
              ))}
          </tbody>
        </table>
      </div>

      {/* Mobile List */}
      <div className="md:hidden">
        <div
          className="flex items-center gap-3 px-4 py-3"
          style={{ borderBottom: "1px solid var(--color-border)", background: "var(--color-table-header)" }}
        >
          <Checkbox
            checked={allVisible}
            indeterminate={someVisible}
            onChange={handleSelectAll}
            id="select-all-mobile"
            aria-label="Select all visible holdings"
          />
          <span className="text-xs font-semibold text-muted uppercase tracking-wide">
            Asset
          </span>
          <span className="ml-auto text-xs font-semibold text-muted uppercase tracking-wide">
            Holdings
          </span>
        </div>
        {!isLoading &&
          !isError &&
          visibleHoldings.map((holding) => (
            <HoldingMobileCard
              key={holding.id}
              holding={holding}
              selected={isSelected(holding.id)}
              onToggle={() => toggleSelection(holding.id)}
            />
          ))}
      </div>

      {/* View All / Less Toggle */}
      {!isLoading && !isError && holdings.length > INITIAL_ROWS_VISIBLE && (
        <div
          className="px-5 py-3.5"
          style={{ borderTop: "1px solid var(--color-border)" }}
        >
          <button
            onClick={() => setShowAll((v) => !v)}
            className="flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-75"
            style={{ color: "var(--color-accent)", background: "none", border: "none", cursor: "pointer", padding: 0, fontFamily: "inherit" }}
          >
            {showAll ? (
              <>
                <ChevronUp className="h-4 w-4" />
                View less
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4" />
                View all ({holdings.length} assets)
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
