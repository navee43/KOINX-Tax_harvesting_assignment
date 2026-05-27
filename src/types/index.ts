// ─── Holding Types ────────────────────────────────────────────────────────────
export interface GainEntry {
  balance: number;
  gain: number;
}

export interface Holding {
  id: number;
  coin: string;
  coinName: string;
  logo: string;
  currentPrice: number;
  totalHolding: number;
  averageBuyPrice: number;
  stcg: GainEntry;
  ltcg: GainEntry;
}

// ─── Capital Gains Types ──────────────────────────────────────────────────────
export interface GainCategory {
  profits: number;
  losses: number;
}

export interface CapitalGainsData {
  stcg: GainCategory;
  ltcg: GainCategory;
}

export interface CapitalGainsResponse {
  capitalGains: CapitalGainsData;
}

export interface HoldingsResponse {
  holdings: Holding[];
}

// ─── Harvesting Calculation Types ─────────────────────────────────────────────
export interface HarvestGains {
  stcg: number;
  ltcg: number;
}

export interface AfterHarvestingResult {
  stcg: GainCategory;
  ltcg: GainCategory;
  totalRealized: number;
  savings: number;
}

// ─── Theme ────────────────────────────────────────────────────────────────────
export type Theme = "dark" | "light";
