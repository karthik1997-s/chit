# Admin area (/admin)

Style: orange accent, peach active menu item, grouped sidebar (collapsible), and a filter bar and table
modelled on the Salesai reference.

Open `/admin`. In demo mode the login is `admin@aurum.test` / `admin123`. Set `VITE_ADMIN_EMAIL` and
`VITE_ADMIN_PASSWORD` in `.env.local` to use your own.

| Page | Route | What it does |
|---|---|---|
| Overview | `/admin` | Stat cards, sales chart, top sellers, latest orders |
| Products | `/admin/products` | Search, filter, list or grid, stock bars, active switch, edit, delete |
| Add / edit | `/admin/products/new`, `/admin/products/:id/edit` | Product form with live price preview |
| Orders | `/admin/orders` | Search, filter, sort, export CSV |
| Live rates | `/admin/rates` | Current gold and silver rates, refresh |

## How data works (no backend)
- Products are stored in your browser (`localStorage`). Active products are copied into the storefront
  list, so changes appear on the store. "Reset catalog" restores the shipped products.
- Orders paid at checkout are saved in the same browser. Until then the admin shows clearly marked samples.
- Product images can be uploaded (JPG, PNG or WEBP, up to 5 MB each, up to 6 per product) or added by link.
  Uploaded photos are resized in the browser and saved as part of the product in this browser's storage,
  which holds roughly 5 MB in total. If it fills up, the admin shows a message and nothing is lost.
- Stock is an admin-only number for now; the storefront does not block sales at zero.

## Limits
- The login is a front-end gate: the credentials are inside the built JavaScript. It is not real security.
- Data lives in one browser. Other devices and customers will not see admin changes.
- For a real store, move products, orders and admin login to a backend and keep this UI.

## Code
`src/admin/` (AdminApp, layout, pages, components), `src/data/productStore.js`, `src/data/orderStore.js`.
The admin is lazy-loaded, so customers never download it.
