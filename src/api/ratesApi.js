import { createClient } from './client';
import { env } from '@/config/env';

const rates = createClient('https://workspace.nebulaapi.com', {
  timeout: 10000,
  apiKey: env.nebulaApiKey,
});

export const fetchMetal = (metal) =>
  rates.get(`/${metal === 'silver' ? 'silver' : 'gold'}_price`, {
    params: { level: 'retail', city: env.nebulaCity },
  });
