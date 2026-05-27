import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export function Navbar() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header
      className="sticky top-0 z-50 flex h-14 items-center justify-between px-5 md:px-8"
      style={{
        background: "var(--color-header-bg)",
        borderBottom: "1px solid var(--color-border)",
        backdropFilter: "blur(12px)",
      }}
    >
      {/* Logo */}
      <div className="flex items-center select-none">
        <span className="text-xl font-extrabold tracking-tight" style={{ letterSpacing: "-0.04em" }}>
          <span style={{ color: "#2563eb" }}>Koin</span>
          <span style={{ color: "#f59e0b" }}>X</span>
        </span>
        <span className="text-[10px] font-semibold" style={{ color: "#f59e0b", marginTop: "-10px" }}>
          ®
        </span>
      </div>

      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="btn-ghost"
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      >
        {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
        <span className="hidden sm:inline">{isDark ? "Light" : "Dark"}</span>
      </button>
    </header>
  );
}
