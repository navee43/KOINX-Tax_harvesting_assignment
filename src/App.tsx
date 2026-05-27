import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "./context/ThemeContext";
import { HarvestingProvider } from "./context/HarvestingContext";
import { Navbar } from "./components/layout/Navbar";
import { TaxHarvestingPage } from "./pages/TaxHarvestingPage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 2, refetchOnWindowFocus: false },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <HarvestingProvider>
          <div className="min-h-screen" style={{ background: "var(--color-bg)", transition: "background 0.2s ease" }}>
            <Navbar />
            <TaxHarvestingPage />
          </div>
        </HarvestingProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
