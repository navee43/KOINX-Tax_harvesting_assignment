import { useQuery } from "@tanstack/react-query";
import { fetchCapitalGains } from "../api";
import type { CapitalGainsData } from "../types";

export function useCapitalGains() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["capitalGains"],
    queryFn: fetchCapitalGains,
    staleTime: 5 * 60 * 1000,
  });

  const capitalGains: CapitalGainsData | undefined = data?.capitalGains;

  return { capitalGains, isLoading, isError, error };
}
