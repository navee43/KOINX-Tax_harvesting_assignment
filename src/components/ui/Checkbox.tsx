import { useRef, useEffect } from "react";
import { cn } from "../../utils";

interface CheckboxProps {
  checked: boolean;
  indeterminate?: boolean;
  onChange: () => void;
  id?: string;
  className?: string;
  "aria-label"?: string;
}

export function Checkbox({
  checked,
  indeterminate = false,
  onChange,
  id,
  className,
  "aria-label": ariaLabel,
}: CheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate && !checked;
    }
  }, [indeterminate, checked]);

  const isActive = checked || (indeterminate && !checked);

  return (
    <label
      htmlFor={id}
      className={cn("inline-flex items-center cursor-pointer", className)}
      aria-label={ariaLabel}
    >
      <input
        ref={inputRef}
        type="checkbox"
        id={id}
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <span
        className={cn(
          "flex h-[17px] w-[17px] items-center justify-center rounded-[4px] transition-all duration-150 flex-shrink-0",
          isActive
            ? "bg-[var(--color-accent)] border-transparent"
            : "bg-transparent border-2 border-[var(--color-border-strong)]"
        )}
      >
        {checked && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <polyline
              points="1,4 3.5,6.5 9,1"
              stroke="white"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
        {indeterminate && !checked && (
          <svg width="9" height="2" viewBox="0 0 9 2" fill="none">
            <line
              x1="0.5"
              y1="1"
              x2="8.5"
              y2="1"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </span>
    </label>
  );
}
