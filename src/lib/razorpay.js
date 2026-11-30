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

async function post(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
  return data;
}

// 'server'  = API running with Razorpay keys (orders created and verified on the server)
// 'client'  = only VITE_RAZORPAY_KEY_ID is set: opens the Razorpay window for testing, no server check
// 'none'    = nothing configured yet
export async function getPaymentMode() {
  try {
    const r = await fetch('/api/health');
    if (r.ok) {
      const d = await r.json();
      if (d.razorpayConfigured) return 'server';
    }
  } catch {
    /* API not running */
  }
  return import.meta.env.VITE_RAZORPAY_KEY_ID ? 'client' : 'none';
}

export const SETUP_HELP =
  'Razorpay is not set up yet. Create a file named .env.local in the project folder with VITE_RAZORPAY_KEY_ID=rzp_test_YourKeyId, then restart npm run dev.';

export async function payWithRazorpay({ cart, user, address, onSuccess, onFailure, onDismiss }) {
  const mode = await getPaymentMode();
  if (mode === 'none') throw new Error(SETUP_HELP);
  if (!(await loadRazorpay())) throw new Error('Could not load Razorpay. Check your internet connection.');

  const base = {
    name: 'Aurum & Chit',
    description: `${cart.length} ${cart.length === 1 ? 'item' : 'items'}`,
    prefill: { name: address.name || user.name, email: user.email, contact: address.phone },
    notes: { address: `${address.address}, ${address.city} - ${address.pincode}`.slice(0, 250) },
    theme: { color: '#2874F0' },
    modal: { ondismiss: onDismiss },
  };

  let options;
  if (mode === 'server') {
    const order = await post('/api/orders', {
      items: cart.map((i) => ({
        productId: i.product.id,
        purity: i.selectedPurity,
        weight: i.selectedWeight,
        quantity: i.quantity,
      })),
      customer: { name: user.name, email: user.email, phone: address.phone },
    });
    options = {
      ...base,
      key: order.keyId,
      amount: order.amount,
      currency: order.currency,
      order_id: order.orderId,
      handler: async (response) => {
        try {
          onSuccess(await post('/api/orders/verify', response));
        } catch (err) {
          onFailure(err.message);
        }
      },
    };
  } else {
    const total = cart.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
    options = {
      ...base,
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: Math.round(total * 100),
      currency: 'INR',
      handler: (response) =>
        onSuccess({ orderId: 'TEST-' + Date.now(), paymentId: response.razorpay_payment_id, amount: total }),
    };
  }

  const rzp = new window.Razorpay(options);
  rzp.on('payment.failed', (r) => onFailure(r?.error?.description || 'Payment failed. Please try again.'));
  rzp.open();
}
