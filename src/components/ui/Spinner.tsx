import { cn } from "../../utils";

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = { sm: "h-4 w-4", md: "h-6 w-6", lg: "h-10 w-10" };
const borderMap = { sm: "border-2", md: "border-2", lg: "border-[3px]" };

export function Spinner({ size = "md", className }: SpinnerProps) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={cn(
        "animate-spin rounded-full border-transparent",
        sizeMap[size],
        borderMap[size],
        "border-t-[var(--color-accent)]",
        className
      )}
    />
  );
}

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message = "Loading data..." }: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <Spinner size="lg" />
      <p className="text-muted text-sm font-medium animate-pulse-soft">{message}</p>
    </div>
  );
}

export function SkeletonRow() {
  return (
    <tr className="border-b border-[var(--color-border)] animate-pulse">
      {Array.from({ length: 7 }).map((_, i) => (
        <td key={i} className="px-4 py-4">
          <div
            className="h-4 rounded bg-[var(--color-border-strong)]"
            style={{ width: i === 0 ? 16 : i === 1 ? 140 : 80 }}
          />
        </td>
      ))}
    </tr>
  );
}

export function CardSkeleton() {
  return (
    <div className="card p-6 flex-1 animate-pulse">
      <div className="h-5 w-32 rounded bg-[var(--color-border-strong)] mb-5" />
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="flex justify-between mb-3">
          <div className="h-4 w-20 rounded bg-[var(--color-border-strong)]" />
          <div className="h-4 w-16 rounded bg-[var(--color-border-strong)]" />
          <div className="h-4 w-16 rounded bg-[var(--color-border-strong)]" />
        </div>
      ))}
    </div>
  );
}
