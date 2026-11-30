# Razorpay setup

## Fastest way to see the payment window
Create `.env.local` in the project root with `VITE_RAZORPAY_KEY_ID=rzp_test_YourKeyId`, run `npm run dev`, add an item,
log in, fill the address and press Pay. The Razorpay window opens. This quick mode does not verify the payment on a
server, so use the full setup below for real orders.

## Full setup (recommended)

1. Create a Razorpay account and open the Dashboard in **Test Mode**.
2. Settings > API Keys > Generate Test Key. Copy the Key Id and Key Secret.
3. Copy `.env.example` to `.env` and paste the keys. Never commit `.env` or put the secret in `src/`.
4. Run `npm install`, then `npm run dev:all` (site on :5173, API on :5000).
5. Add an item, place the order, and pay in the Razorpay window with a test card or test UPI from
   https://razorpay.com/docs/payments/payments/test-card-details/

## How it works
- `POST /api/orders` prices the cart on the server from `src/data/catalog.js` and creates a Razorpay order.
- The browser opens Razorpay Checkout with that order id.
- `POST /api/orders/verify` checks the HMAC-SHA256 signature (`order_id|payment_id`) with your secret.

## Before going live
- Generate Live Mode keys, serve the site over HTTPS, and complete Razorpay account activation.
- Orders are kept in memory in `server/index.js`. Move them to a database.
- In the Dashboard add a webhook to `https://YOUR-DOMAIN/api/razorpay/webhook` for `payment.captured` and
  `order.paid`, and put its secret in `RAZORPAY_WEBHOOK_SECRET`. This confirms payments even if the customer
  closes the browser.
- Check Settings > Payment Capture so authorized payments are captured automatically.

## Production run
`npm run build` then `npm start` serves the built site and the API together on one port.
