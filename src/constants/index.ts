export const DISCLAIMERS = [
  "Tax-loss harvesting is currently not allowed under Indian tax regulations. Please consult your tax advisor before making any decisions.",
  "Tax harvesting does not apply to derivatives or futures. These are handled separately as business income under tax rules.",
  "Price and market value data is fetched from Coingecko, not from individual exchanges. As a result, values may slightly differ from the ones on your exchange.",
  "Some countries do not have a short-term / long-term bifurcation. For now, we are calculating everything as long-term.",
  "Only realized losses are considered for harvesting. Unrealized losses in held assets are not counted.",
];

export const INITIAL_ROWS_VISIBLE = 6;

export const THEME_STORAGE_KEY = "koinx_theme";

export const TABLE_HEADERS = [
  { label: "Asset", align: "left" as const },
  { label: "Holdings / Current Market Rate", align: "right" as const },
  { label: "Total Current Value", align: "right" as const },
  { label: "Short-term", align: "right" as const },
  { label: "Long-Term", align: "right" as const },
  { label: "Amount to Sell", align: "right" as const },
];
