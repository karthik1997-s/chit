import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { message } from 'antd';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileNav from '@/components/layout/MobileNav';
import { useStore } from '@/context/StoreContext';
import { useRates } from '@/hooks/useRates';

export default function Layout({ children }) {
  const { toast } = useStore();
  const { pathname } = useLocation();
  const [messageApi, messageHolder] = message.useMessage();

  useRates(); // keeps live rates (and product prices) up to date on every page

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  useEffect(() => {
    if (toast) messageApi.open({ type: 'success', content: toast, duration: 2.5 });
  }, [toast, messageApi]);

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      {messageHolder}
      <Header />
      <main key={pathname} className="flex-1 page-enter">
        {children}
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
}
