import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// ─── Class Utility ─────────────────────────────────────────────────────────
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ─── Number Formatting ─────────────────────────────────────────────────────
export function formatCurrency(
  value: number,
  options: { showSign?: boolean; compact?: boolean } = {}
): string {
  const { showSign = false, compact = false } = options;
  const abs = Math.abs(value);

  let formatted: string;
  if (compact && abs >= 1_000_000) {
    formatted = `${(abs / 1_000_000).toFixed(2)}M`;
  } else if (compact && abs >= 1_000) {
    formatted = `${(abs / 1_000).toFixed(1)}K`;
  } else {
    formatted = abs.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  if (showSign) {
    return value >= 0 ? `+₹ ${formatted}` : `-₹ ${formatted}`;
  }
  return value < 0 ? `-₹ ${formatted}` : `₹ ${formatted}`;
}

// Full precise value, no compact
export function formatCurrencyFull(value: number): string {
  const abs = Math.abs(value);
  const formatted = abs.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return value < 0 ? `-₹ ${formatted}` : `₹ ${formatted}`;
}

export function formatCrypto(value: number, coin: string, decimals = 4): string {
  return `${Math.abs(value).toFixed(decimals)} ${coin}`;
}

export function formatPrice(value: number): string {
  return value.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

// Full precise price
export function formatPriceFull(value: number): string {
  return value.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 8,
  });
}

// ─── Gain Helpers ─────────────────────────────────────────────────────────
export function isPositive(value: number): boolean {
  return value >= 0;
}

export function gainClass(value: number): string {
  return value >= 0 ? "gain-positive" : "gain-negative";
}

// ─── Local Storage ────────────────────────────────────────────────────────
export function getStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function setStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Silently fail
  }
}
