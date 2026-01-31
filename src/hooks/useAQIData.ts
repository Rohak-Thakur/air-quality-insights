import { useQuery } from "@tanstack/react-query";
import { fetchAQIData, AQIData } from "@/services/aqiService";

export const useAQIData = (city: string = "delhi") => {
  return useQuery<AQIData, Error>({
    queryKey: ["aqi", city],
    queryFn: () => fetchAQIData(city),
    refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
    staleTime: 2 * 60 * 1000, // Consider data stale after 2 minutes
    retry: 2,
  });
};
