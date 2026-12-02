import { env } from '@/config/env';

const CHECKOUT_SRC = 'https://checkout.razorpay.com/v1/checkout.js';

export function loadRazorpay() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const s = document.createElement('script');
    s.src = CHECKOUT_SRC;
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

export const isRazorpayConfigured = () => Boolean(env.razorpayKey);

export const SETUP_HELP =
  'Razorpay is not set up yet. Create a file named .env.local with VITE_RAZORPAY_KEY_ID=rzp_test_YourKeyId, then restart npm run dev.';

// Opens the Razorpay window using only the public key id (no server).
export async function payWithRazorpay({ cart, user, address, onSuccess, onFailure, onDismiss }) {
  if (!isRazorpayConfigured()) throw new Error(SETUP_HELP);
  if (!(await loadRazorpay())) throw new Error('Could not load Razorpay. Check your internet connection.');

  const total = cart.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const rzp = new window.Razorpay({
    key: env.razorpayKey,
    amount: Math.round(total * 100),
    currency: 'INR',
    name: 'Aurum & Chit',
    description: `${cart.length} ${cart.length === 1 ? 'item' : 'items'}`,
    prefill: { name: address.name || user.name, email: user.email, contact: address.phone },
    notes: { address: `${address.address}, ${address.city} - ${address.pincode}`.slice(0, 250) },
    theme: { color: '#111111' },
    handler: (response) =>
      onSuccess({ orderId: 'ORD-' + Date.now(), paymentId: response.razorpay_payment_id, amount: total }),
    modal: { ondismiss: onDismiss },
  });
  rzp.on('payment.failed', (r) => onFailure(r?.error?.description || 'Payment failed. Please try again.'));
  rzp.open();
}
