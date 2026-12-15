# Minestone showroom website

A showroom website (not a shop): visitors browse the collections, see indicative prices from live gold rates, and then visit, call or WhatsApp the shop. There is no cart, checkout, sign-up or admin area.

## Run it
    npm install
    npm run dev

## Change shop details
Edit `src/config/shop.js` (phone, WhatsApp number, address, opening hours, map link).

## Change the pieces
Edit `src/data/products.js`. Category images for the home page are in `src/data/collections.js`.

## Photos
Showroom photos are in `public/images/` (`shop-1.jpg`, `shop-2.jpg`). Replace them with higher-resolution originals when you have them.

## Look
Light theme: warm pearl (page), mist grey-blue and sand (alternate bands), steel (brand colour, buttons, video band, footer) and champagne/brass gold trims. Colours are defined in `tailwind.config.js`. Frosted glass cards use the `.glass` and `.glass-steel` classes in `src/index.css`.

## Laptop story
The scroll-scrubbed laptop section on the home page (`LaptopStory` in `src/pages/HomePage.jsx`) steps through four slides as you scroll. Edit the `STEPS` array to change the words.

## Live rates
See `docs/LIVE_RATES.md` and `.env.example`.
