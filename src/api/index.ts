import { MOCK_CAPITAL_GAINS, MOCK_HOLDINGS } from "../data/mockData";
import type { CapitalGainsResponse, HoldingsResponse } from "../types";

const SIMULATED_DELAY = 600;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchCapitalGains(): Promise<CapitalGainsResponse> {
  await delay(SIMULATED_DELAY);
  return { capitalGains: MOCK_CAPITAL_GAINS };
}

export async function fetchHoldings(): Promise<HoldingsResponse> {
  await delay(SIMULATED_DELAY + 200);
  return { holdings: MOCK_HOLDINGS };
}
