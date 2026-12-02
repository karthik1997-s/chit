# Live rates

| What | API | Key needed | Used for |
|---|---|---|---|
| Gold and silver spot (USD per troy ounce) | gold-api.com `GET /price/XAU` and `/price/XAG` | No | 24K, 22K, 18K, rose gold, silver 999 and 92.5 |
| USD to INR | Frankfurter `GET /v2/rate/usd/inr` | No | Converting spot prices to rupees |
| Diamond | None free | - | Set `VITE_DIAMOND_RATE_PER_CARAT` yourself |

## How the price is built
rupees per gram = ounce price / 31.1034768 x USD/INR x (1 + import duty) x (1 + premium)

22K = 24K x 0.916, 18K = 24K x 0.75, silver 92.5 = silver 999 x 0.925.

Indian gold and silver import duty has been about 15% since 13 May 2026 (about 6% before), so the default
`VITE_METAL_IMPORT_DUTY_PCT` is 15. Spot-based rates can still differ from your local board rate by a
percent or two. Set `VITE_METAL_PREMIUM_PCT` until they match your jeweller association rate.

## Code
- `src/api/client.js`: axios instance factory with the request and response interceptors.
- `src/api/ratesApi.js`: the two API calls, with sanity checks on the values.
- `src/services/ratesService.js`: the conversion maths.
- `src/hooks/useRates.js`: React Query hook (refetch every minute, retries, fallback values).
- `src/config/rates.js`: fallback rates shown when the APIs cannot be reached ("OFFLINE RATES" tag).

## Limits
Free rate services can change terms, be rate limited, or go down. For a production store use a paid
provider with an SLA, and call it from a server so the key stays private.
