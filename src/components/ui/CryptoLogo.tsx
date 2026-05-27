import { useState } from "react";
import { cn } from "../../utils";

interface CryptoLogoProps {
  src: string;
  alt: string;
  size?: number;
  className?: string;
}

// Generates a deterministic color from coin symbol
function symbolColor(symbol: string): string {
  const colors = [
    "#f97316", "#8b5cf6", "#06b6d4", "#10b981",
    "#f59e0b", "#ec4899", "#3b82f6", "#ef4444",
  ];
  let hash = 0;
  for (let i = 0; i < symbol.length; i++) hash = symbol.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}

export function CryptoLogo({ src, alt, size = 32, className }: CryptoLogoProps) {
  const [error, setError] = useState(false);
  const initials = alt.slice(0, 2).toUpperCase();
  const bg = symbolColor(alt);

  if (error) {
    return (
      <span
        className={cn("inline-flex items-center justify-center flex-shrink-0 rounded-full font-bold text-white", className)}
        style={{ width: size, height: size, background: bg, fontSize: size * 0.35 }}
      >
        {initials}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={cn("rounded-full flex-shrink-0 object-contain", className)}
      onError={() => setError(true)}
      loading="lazy"
    />
  );
}
