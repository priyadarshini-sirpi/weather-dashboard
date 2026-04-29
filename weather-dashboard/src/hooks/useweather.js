import { useQuery } from "@tanstack/react-query";
import { fetchWeather } from "../api/weatherApi.js";

export function useWeather(city) {
  return useQuery({
    queryKey: ["weather", city],
    queryFn: () => fetchWeather(city),
    enabled: Boolean(city),
    staleTime: 30000,
    refetchInterval: 30000,
    retry: 1,
  });
}