import { useCapitalGains } from "../hooks/useCapitalGains";
import { useHoldings } from "../hooks/useHoldings";
import { useHarvestCalculation } from "../hooks/useHarvestCalculation";
import { useHarvesting } from "../context/HarvestingContext";
import { DisclaimersAccordion } from "../components/layout/DisclaimersAccordion";
import { HowItWorksPopover } from "../components/layout/HowItWorksPopover";
import { PreHarvestingCard } from "../components/cards/PreHarvestingCard";
import { AfterHarvestingCard } from "../components/cards/AfterHarvestingCard";
import { HoldingsTable } from "../components/holdings/HoldingsTable";

export function TaxHarvestingPage() {
  const { capitalGains, isLoading: gainsLoading } = useCapitalGains();
  const { holdings, isLoading: holdingsLoading, isError } = useHoldings();
  const { selectedIds } = useHarvesting();
  const harvestResult = useHarvestCalculation(capitalGains, holdings, selectedIds);

  return (
    <main className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 pb-20 pt-7">
      {/* Page Title */}
      <div className="flex items-center gap-4 mb-5">
        <h1
          className="text-xl font-extrabold text-primary"
          style={{ letterSpacing: "-0.025em" }}
        >
          Tax Harvesting
        </h1>
        <HowItWorksPopover />
      </div>

      {/* Disclaimers */}
      <div className="mb-6">
        <DisclaimersAccordion />
      </div>

      {/* Capital Gains Cards */}
      <div className="flex flex-col sm:flex-row gap-5 mb-6">
        <PreHarvestingCard gains={capitalGains} isLoading={gainsLoading} />
        <AfterHarvestingCard
          result={harvestResult}
          isLoading={gainsLoading}
        />
      </div>

      {/* Holdings Table */}
      <HoldingsTable
        holdings={holdings}
        isLoading={holdingsLoading}
        isError={isError}
      />

      {/* Footer Disclaimer */}
      <p className="text-center text-xs text-muted mt-6 leading-relaxed">
        Data is for illustrative purposes only.&nbsp;
        Consult a qualified tax advisor before making investment decisions.
      </p>
    </main>
  );
}
