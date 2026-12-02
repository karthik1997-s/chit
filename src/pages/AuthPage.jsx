import React, { useState } from 'react';
import { Alert, Button, Checkbox, Form, Input } from 'antd';
import { BadgeCheck, Truck } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { useStore } from '@/context/StoreContext';

const btn = { height: 48, borderRadius: 999, fontWeight: 700 };

export default function AuthPage() {
  const { authMessage, completeAuth, openPolicy } = useStore();
  const [mode, setMode] = useState('signup');
  const [form] = Form.useForm();
  const signup = mode === 'signup';

  const onFinish = (v) =>
    completeAuth({
      name: signup ? v.name.trim() : v.email.split('@')[0],
      email: v.email.trim(),
      phone: v.phone?.trim() || '+91 98400 00000',
      id: 'MEM-' + Math.floor(10000 + Math.random() * 90000),
    });

  const link = (policy, label) => (
    <button type="button" onClick={() => openPolicy(policy)} className="font-semibold underline">{label}</button>
  );

  return (
    <div className="bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 grid lg:grid-cols-2 gap-8 lg:min-h-[640px]">
        <div className="flex items-center justify-center py-6">
          <div className="w-full max-w-[400px]">
            <h1 className="text-center text-3xl">{signup ? 'Create your account' : 'Welcome back'}</h1>
            <p className="mt-2 text-center text-sm text-ink/55">
              {signup ? 'Save your orders, wishlist and Swarna chit in one place.' : 'Log in to see your orders and chit.'}
            </p>
            {authMessage && <Alert className="!mt-5" type="info" showIcon title={authMessage} />}

            <Form key={mode} form={form} layout="vertical" size="large" requiredMark={false} onFinish={onFinish} className="!mt-7">
              {signup && (
                <Form.Item label="Name" name="name" rules={[{ required: true, whitespace: true, message: 'Enter your name' }]}>
                  <Input placeholder="Enter your name" />
                </Form.Item>
              )}
              <Form.Item label="Email" name="email" rules={[{ required: true, type: 'email', message: 'Enter a valid email' }]}>
                <Input placeholder="Enter your email" />
              </Form.Item>
              {signup && (
                <Form.Item label="Mobile number" name="phone" rules={[{ required: true, message: 'Enter your mobile number' }]}>
                  <Input type="tel" placeholder="+91 98765 43210" />
                </Form.Item>
              )}
              <Form.Item label="Password" name="password" rules={[{ required: true, message: 'Enter your password' }]}>
                <Input.Password placeholder="Enter your password" />
              </Form.Item>
              {signup && (
                <Form.Item
                  name="agree"
                  valuePropName="checked"
                  rules={[{ validator: (_, v) => (v ? Promise.resolve() : Promise.reject(new Error('Please agree to continue'))) }]}
                >
                  <Checkbox>
                    <span className="text-xs">
                      I agree to the {link('chit-terms', 'Terms')}, {link('privacy', 'Privacy Policy')} and {link('shipping', 'Shipping Policy')}
                    </span>
                  </Checkbox>
                </Form.Item>
              )}
              <Button type="primary" htmlType="submit" block style={btn}>{signup ? 'Sign up' : 'Log in'}</Button>
            </Form>

            <p className="mt-5 text-center text-xs text-ink/65">
              {signup ? 'Already have an account?' : 'New here?'}{' '}
              <button type="button" onClick={() => setMode(signup ? 'login' : 'signup')} className="font-semibold text-accent">
                {signup ? 'Log in' : 'Create an account'}
              </button>
            </p>
          </div>
        </div>

        <div className="relative hidden lg:block overflow-hidden rounded-[40px] bg-soft">
          <img src={PRODUCTS[0].image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute inset-x-8 bottom-8 text-center text-white">
            <p className="text-3xl font-extrabold leading-tight tracking-tight">Hallmarked gold, priced at today's rate</p>
            <p className="mx-auto mt-3 max-w-sm text-sm text-white/80">Every piece shows its metal value, making charge and GST before you pay.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {[[BadgeCheck, 'BIS 916 hallmark'], [Truck, 'Insured delivery']].map(([Icon, t]) => (
                <span key={t} className="inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-xs font-medium">
                  <Icon className="h-4 w-4" /> {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
