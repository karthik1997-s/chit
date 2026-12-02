import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert, Button, Form, Input } from 'antd';
import { ArrowRight } from 'lucide-react';
import { adminDemoMode, adminLogin, DEMO_CREDENTIALS } from '@/admin/auth';
import { PRODUCTS } from '@/data/products';

export default function Login() {
  const [error, setError] = useState('');
  const onFinish = (v) => setError(adminLogin(v.email, v.password) ? '' : 'Incorrect email or password.');

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4F4F5] p-4">
      <div className="grid w-full max-w-[940px] overflow-hidden rounded-[28px] bg-white shadow-lg md:grid-cols-2">
        <div className="p-8 sm:p-12">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-base font-extrabold text-white">A</span>
          <h1 className="mt-6 text-3xl">Welcome back</h1>
          <p className="mt-1 text-sm text-ink/55">Log in to manage products, orders and rates.</p>

          {adminDemoMode && (
            <Alert
              className="!mt-5"
              type="info"
              showIcon
              title={`Demo mode: ${DEMO_CREDENTIALS.email} / ${DEMO_CREDENTIALS.password}`}
              description="Set VITE_ADMIN_EMAIL and VITE_ADMIN_PASSWORD in .env.local to use your own."
            />
          )}

          <Form layout="vertical" size="large" requiredMark={false} onFinish={onFinish} className="!mt-6">
            <Form.Item label="Email" name="email" rules={[{ required: true, type: 'email', message: 'Enter your email' }]}>
              <Input placeholder="Enter email" autoComplete="username" />
            </Form.Item>
            <Form.Item label="Password" name="password" rules={[{ required: true, message: 'Enter your password' }]}>
              <Input.Password placeholder="Enter password" autoComplete="current-password" />
            </Form.Item>
            {error && <Alert className="!mb-4" type="error" showIcon title={error} />}
            <Button type="primary" htmlType="submit" block style={{ height: 52, borderRadius: 14, fontWeight: 700 }}>
              Log in <ArrowRight className="h-4 w-4" />
            </Button>
          </Form>
          <Link to="/" className="mt-6 inline-block text-sm font-semibold text-brand">Back to store</Link>
        </div>
        <div className="relative hidden md:block">
          <img src={PRODUCTS[0].image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </div>
    </div>
  );
}
