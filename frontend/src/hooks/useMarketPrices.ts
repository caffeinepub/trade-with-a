import { useQuery } from '@tanstack/react-query';
import { fetchMarketData, type MarketDataResult } from '../services/marketDataService';

export function useMarketPrices() {
  return useQuery<MarketDataResult>({
    queryKey: ['marketPrices'],
    queryFn: fetchMarketData,
    refetchInterval: 15000, // Refresh every 15 seconds
    staleTime: 10000,       // Consider data stale after 10 seconds
    retry: 2,
    retryDelay: 3000,
  });
}
