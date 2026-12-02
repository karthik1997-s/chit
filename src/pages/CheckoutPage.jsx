import React, { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { Alert, Button, Checkbox, Empty, Form, Input, Result, Select, Steps } from 'antd';
import { ArrowLeft, ArrowRight, Lock, ShieldCheck, Smartphone, CreditCard, Landmark } from 'lucide-react';
import { formatINR } from '@/utils/pricing';
import { useStore } from '@/context/StoreContext';
import { saveOrder } from '@/data/orderStore';
import { payWithRazorpay, isRazorpayConfigured } from '@/services/razorpay';
import OrderSummary, { card, summarize } from '@/components/cart/OrderSummary';

const STATES = ['Andhra Pradesh','Karnataka','Kerala','Tamil Nadu','Telangana','Puducherry','Maharashtra','Gujarat','Rajasthan','Delhi','Uttar Pradesh','West Bengal','Odisha','Madhya Pradesh','Punjab','Haryana','Bihar','Assam','Goa','Other'].map((s) => ({ value: s }));
const SAVED = 'aurum-address';
const big = { height: 56, borderRadius: 16, fontWeight: 700 };

export default function CheckoutPage() {
  const { user, cart, clearCart } = useStore();
  const [form] = Form.useForm();
  const saved = (() => {
    try { return JSON.parse(localStorage.getItem(SAVED) || 'null'); } catch { return null; }
  })();

  const [step, setStep] = useState(0); // 0 shipping, 1 payment, 2 review
  const [addr, setAddr] = useState(null);
  const [save, setSave] = useState(true);
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState('');
  const [doneOrder, setDoneOrder] = useState(null);

  if (!user && !doneOrder) return <Navigate to="/auth" replace />;

  const { total } = summarize(cart);
  const configured = isRazorpayConfigured();

  const toPayment = (values) => {
    setAddr(values);
    try {
      if (save) localStorage.setItem(SAVED, JSON.stringify(values));
      else localStorage.removeItem(SAVED);
    } catch { /* storage unavailable */ }
    setStep(1);
  };

  const pay = async () => {
    setPayError('');
    setPaying(true);
    try {
      await payWithRazorpay({
        cart,
        user,
        address: { name: addr.name, phone: addr.phone, address: `${addr.line1} ${addr.line2 || ''}`.trim(), city: addr.city, pincode: addr.pin },
        onSuccess: (v) => {
          saveOrder({
            id: `#${String(v.paymentId || v.orderId).slice(-8).toUpperCase()}`,
            date: new Date().toISOString(),
            customer: addr.name,
            product: cart[0].product.name + (cart.length > 1 ? ` +${cart.length - 1} more` : ''),
            qty: cart.reduce((n, i) => n + i.quantity, 0),
            amount: v.amount,
            payment: 'Razorpay',
            status: 'Paid',
          });
          setDoneOrder({ orderNo: v.orderId, paymentId: v.paymentId, amount: v.amount });
          clearCart();
          setPaying(false);
        },
        onFailure: (msg) => { setPayError(msg); setPaying(false); },
        onDismiss: () => setPaying(false),
      });
    } catch (err) {
      setPayError(err.message);
      setPaying(false);
    }
  };

  const notice = (
    <>
      {!configured && (
        <Alert
          className="mt-5"
          type="warning"
          showIcon
          title="Razorpay key is missing, so the payment window cannot open."
          description={<>Create a file named <code>.env.local</code> with <code>VITE_RAZORPAY_KEY_ID=rzp_test_YourKeyId</code> and restart <code>npm run dev</code>.</>}
        />
      )}
      {configured && <p className="mt-5 text-xs text-ink/55">Payments are not verified by a server in this version.</p>}
      {payError && <Alert className="mt-4" type="error" showIcon title={payError} />}
    </>
  );

  if (doneOrder) {
    return (
      <div className="max-w-[640px] mx-auto px-4 py-16">
        <Result
          status="success"
          title="Order placed"
          subTitle={`Order ${doneOrder.orderNo} · ${formatINR(doneOrder.amount)} paid · Payment ID ${doneOrder.paymentId}`}
          extra={<Link to="/" className="inline-flex h-12 items-center rounded-full bg-dark px-8 text-sm font-bold text-white hover:bg-accent">Continue shopping</Link>}
        />
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-[640px] mx-auto px-4 py-20">
        <Empty description="Your cart is empty">
          <Link to="/catalog" className="inline-flex h-12 items-center rounded-full bg-dark px-8 text-sm font-bold text-white hover:bg-accent">Shop now</Link>
        </Empty>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-6 pb-4">
      <div className="flex items-center justify-between text-sm">
        <Link to="/cart" className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to cart
        </Link>
        <span className="inline-flex items-center gap-1.5 text-ink/60"><Lock className="h-4 w-4" /> Secure checkout</span>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px] gap-10 items-start">
        <div className="max-w-[640px]">
          <h1 className="text-5xl">Checkout</h1>
          <Steps className="!mt-6" size="small" current={step} items={[{ title: 'Shipping' }, { title: 'Payment' }, { title: 'Review' }]} />

          {step === 0 && (
            <Form
              form={form}
              layout="vertical"
              size="large"
              requiredMark={false}
              onFinish={toPayment}
              className="!mt-9"
              initialValues={{
                email: user?.email || '', name: user?.name || '', phone: (user?.phone || '').replace(/\D/g, '').slice(-10),
                state: 'Tamil Nadu', country: 'India', ...(saved || {}),
              }}
            >
              <h2 className="!text-2xl !font-bold !tracking-tight mb-4">Contact information</h2>
              <Form.Item label="Email address" name="email" rules={[{ required: true, type: 'email', message: 'Enter a valid email' }]}>
                <Input placeholder="youremail@example.com" />
              </Form.Item>

              <h2 className="!text-2xl !font-bold !tracking-tight mt-8 mb-4">Shipping address</h2>
              <Form.Item label="Full name" name="name" rules={[{ required: true, message: 'Enter your name' }]}><Input /></Form.Item>
              <Form.Item label="Mobile number" name="phone" rules={[{ required: true, pattern: /^\d{10}$/, message: 'Enter a 10-digit number' }]}>
                <Input inputMode="numeric" maxLength={10} placeholder="10-digit number" />
              </Form.Item>
              <Form.Item label="Address line 1" name="line1" rules={[{ required: true, message: 'Enter your address' }]}><Input placeholder="House number and street name" /></Form.Item>
              <Form.Item label="Address line 2 (optional)" name="line2"><Input placeholder="Apartment, suite, etc." /></Form.Item>
              <div className="grid grid-cols-2 gap-x-4">
                <Form.Item label="City" name="city" rules={[{ required: true, message: 'Enter your city' }]}><Input /></Form.Item>
                <Form.Item label="State" name="state"><Select options={STATES} showSearch /></Form.Item>
                <Form.Item label="PIN code" name="pin" rules={[{ required: true, pattern: /^\d{6}$/, message: 'Enter a 6-digit PIN' }]}><Input inputMode="numeric" maxLength={6} /></Form.Item>
                <Form.Item label="Country" name="country"><Select options={[{ value: 'India' }]} /></Form.Item>
              </div>
              <Checkbox checked={save} onChange={(e) => setSave(e.target.checked)}>Save this information for next time</Checkbox>
              <Button type="primary" htmlType="submit" block style={big} className="!mt-7">
                Continue to payment <ArrowRight className="h-4 w-4" />
              </Button>
            </Form>
          )}

          {step === 1 && (
            <div className="mt-9">
              <h2 className="!text-2xl !font-bold !tracking-tight">Payment</h2>
              <div className={`${card} mt-4 p-5`}>
                <p className="flex items-center gap-2 font-semibold"><ShieldCheck className="h-5 w-5 text-accent" /> Pay securely with Razorpay</p>
                <p className="mt-1 text-sm text-ink/60">You will choose how to pay inside the secure Razorpay window.</p>
                <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs font-semibold">
                  {[[Smartphone, 'UPI'], [CreditCard, 'Cards'], [Landmark, 'Net banking']].map(([Icon, t]) => (
                    <span key={t} className="rounded-2xl bg-soft py-3.5"><Icon className="mx-auto mb-1.5 h-5 w-5" />{t}</span>
                  ))}
                </div>
              </div>
              {notice}
              <div className="mt-7 flex gap-3">
                <Button style={{ ...big, paddingInline: 28 }} onClick={() => setStep(0)}>Back</Button>
                <Button type="primary" block style={big} onClick={() => setStep(2)}>Review order <ArrowRight className="h-4 w-4" /></Button>
              </div>
            </div>
          )}

          {step === 2 && addr && (
            <div className="mt-9">
              <h2 className="!text-2xl !font-bold !tracking-tight">Review</h2>
              <div className={`${card} mt-4 divide-y divide-black/10 text-sm`}>
                {[
                  ['Contact', <p className="mt-0.5 font-semibold">{addr.email}</p>, 0],
                  ['Ship to', <><p className="mt-0.5 font-semibold">{addr.name}, {addr.phone}</p><p className="text-ink/65">{[addr.line1, addr.line2, addr.city, addr.state, addr.pin].filter(Boolean).join(', ')}</p></>, 0],
                  ['Payment', <p className="mt-0.5 font-semibold">Razorpay (UPI, cards, net banking)</p>, 1],
                ].map(([label, body, goto]) => (
                  <div key={label} className="flex items-start justify-between gap-4 p-5">
                    <div><p className="text-xs text-ink/50">{label}</p>{body}</div>
                    <button type="button" onClick={() => setStep(goto)} className="font-semibold text-accent">Edit</button>
                  </div>
                ))}
              </div>
              {notice}
              <Button type="primary" block loading={paying} style={big} className="!mt-7" onClick={pay}>
                Pay {formatINR(total)} <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>

        <OrderSummary cart={cart} showItems />
      </div>
    </div>
  );
}
