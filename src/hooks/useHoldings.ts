import { useQuery } from "@tanstack/react-query";
import { fetchHoldings } from "../api";
import type { Holding } from "../types";

export function useHoldings() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["holdings"],
    queryFn: fetchHoldings,
    staleTime: 5 * 60 * 1000,
  });

  const holdings: Holding[] = data?.holdings ?? [];

  return { holdings, isLoading, isError, error };
}
