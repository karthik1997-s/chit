import { useQuery } from '@tanstack/react-query';
import { getLiveRates } from '@/services/ratesService';
import { FALLBACK_RATES } from '@/config/rates';
import { env } from '@/config/env';

export const RATES_KEY = ['rates'];

// Live gold, silver and rate data, refreshed on a timer. Falls back to FALLBACK_RATES if the APIs fail.
export function useRates() {
  const q = useQuery({
    queryKey: RATES_KEY,
    queryFn: getLiveRates,
    refetchInterval: env.ratesRefreshMs,
    staleTime: env.ratesRefreshMs / 2,
    retry: 2,
    retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 8000),
  });

  return {
    rates: q.data || FALLBACK_RATES,
    isLive: Boolean(q.data),
    isLoading: q.isLoading,
    isStale: q.isError && Boolean(q.data), // last refresh failed, showing the previous live value
    isFallback: !q.data && !q.isLoading,
    updatedAt: q.data?.updatedAt || null,
  };
}
