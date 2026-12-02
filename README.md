# Aurum & Chit storefront

React 18, Vite, Tailwind CSS, React Router, Ant Design, TanStack React Query, axios.

```
npm install
cp .env.example .env.local   # then fill in your values
npm run dev
```

## Structure
```
src/
  api/          axios client + interceptors, rate API calls
  admin/        admin area: layout, pages, login (lazy-loaded)
  components/
    layout/     Header, Footer, MobileNav, RateTicker, Layout
    product/    ProductCard
    cart/       OrderSummary
  config/       env.js, nav.js (menu), rates.js (fallbacks and constants)
  context/      StoreContext (cart, wishlist, user, filters)
  data/         products.js
  hooks/        useRates (React Query)
  pages/        one file per route
  providers/    AppProviders (Query, antd theme, Router, Store)
  routes/       AppRoutes
  services/     ratesService (conversion), razorpay (checkout)
  utils/        pricing, imageProtection
```
Imports use the `@/` alias for `src/`.

## Notes
- There is no backend. Razorpay opens with only the public key, so payments are not verified on a server.
  Before taking real money, add server-side order creation and signature verification.
- Image protection blocks right-click save, dragging and long-press save. It cannot stop screenshots or
  developer tools.
- See `docs/LIVE_RATES.md` for the rate APIs.
