import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

interface HarvestingContextValue {
  selectedIds: Set<number>;
  toggleSelection: (id: number) => void;
  selectAll: (ids: number[]) => void;
  clearAll: () => void;
  isSelected: (id: number) => boolean;
  selectedCount: number;
}

const HarvestingContext = createContext<HarvestingContextValue | null>(null);

export function HarvestingProvider({ children }: { children: ReactNode }) {
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  const toggleSelection = useCallback((id: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const selectAll = useCallback((ids: number[]) => {
    setSelectedIds(new Set(ids));
  }, []);

  const clearAll = useCallback(() => {
    setSelectedIds(new Set());
  }, []);

  const isSelected = useCallback(
    (id: number) => selectedIds.has(id),
    [selectedIds]
  );

  return (
    <HarvestingContext.Provider
      value={{
        selectedIds,
        toggleSelection,
        selectAll,
        clearAll,
        isSelected,
        selectedCount: selectedIds.size,
      }}
    >
      {children}
    </HarvestingContext.Provider>
  );
}

export function useHarvesting(): HarvestingContextValue {
  const ctx = useContext(HarvestingContext);
  if (!ctx) throw new Error("useHarvesting must be used within HarvestingProvider");
  return ctx;
}
