import React, { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Spin } from 'antd';
import Layout from '@/components/layout/Layout';
import AppRoutes from '@/routes/AppRoutes';

// The admin area is a separate bundle, loaded only when someone opens /admin.
const AdminApp = lazy(() => import('@/admin/AdminApp'));

export default function App() {
  return (
    <Routes>
      <Route
        path="/admin/*"
        element={
          <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><Spin size="large" /></div>}>
            <AdminApp />
          </Suspense>
        }
      />
      <Route path="*" element={<Layout><AppRoutes /></Layout>} />
    </Routes>
  );
}
