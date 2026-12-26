import { useQuery } from '@tanstack/react-query';
import { getLiveRates } from '@/services/ratesService';
import { FALLBACK_RATES } from '@/config/rates';
import { env } from '@/config/env';
import { setCurrentRates } from '@/utils/pricing';

export const RATES_KEY = ['rates'];
const STORE = 'nebula-rates';

// The last result is saved so a page reload does not spend another API credit.
const saved = (() => { try { return JSON.parse(localStorage.getItem(STORE)); } catch { return null; } })();
if (saved) setCurrentRates(saved);

export function useRates() {
  const q = useQuery({
    queryKey: RATES_KEY,
    queryFn: async () => {
      const rates = await getLiveRates();
      try { localStorage.setItem(STORE, JSON.stringify(rates)); } catch { /* storage blocked */ }
      return rates;
    },
    initialData: saved || undefined,
    initialDataUpdatedAt: saved?.updatedAt,
    staleTime: env.ratesRefreshMs,
    refetchInterval: env.ratesRefreshMs,
    refetchOnWindowFocus: false,
    retry: false,
  });
  return { rates: q.data || FALLBACK_RATES, isLive: Boolean(q.data), isLoading: q.isLoading, updatedAt: q.data?.updatedAt || null };
}
