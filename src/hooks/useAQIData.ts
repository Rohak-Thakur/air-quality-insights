import { useQuery } from "@tanstack/react-query";
import { fetchLocalAQIData, LocalAQIData } from "@/services/localAqiService";

export const useAQIData = () => {
  return useQuery<LocalAQIData, Error>({
    queryKey: ["aqi-local"],
    queryFn: fetchLocalAQIData,
    refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
    staleTime: 2 * 60 * 1000, // Consider data stale after 2 minutes
    retry: 2,
  });
};