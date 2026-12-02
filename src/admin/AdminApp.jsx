import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import { useAdminSession } from '@/admin/auth';
import AdminLayout from '@/admin/layout/AdminLayout';
import Login from '@/admin/pages/Login';
import Dashboard from '@/admin/pages/Dashboard';
import Products from '@/admin/pages/Products';
import ProductForm from '@/admin/pages/ProductForm';
import Orders from '@/admin/pages/Orders';
import Rates from '@/admin/pages/Rates';

// Orange admin theme (nested inside the storefront theme).
const adminTheme = {
  token: { colorPrimary: '#F2551D', colorLink: '#F2551D', borderRadius: 12 },
  components: {
    Switch: { colorPrimary: '#22C55E', colorPrimaryHover: '#16A34A' },
    Checkbox: { colorPrimary: '#22C55E', colorPrimaryHover: '#16A34A' },
    Select: { optionSelectedBg: '#FFF1EA', optionSelectedColor: '#111111' },
    Table: { headerBg: '#FFFFFF', headerColor: '#8A8A8E', headerSplitColor: 'transparent', borderColor: '#F0F0F0', rowHoverBg: '#FAFAFA', rowSelectedBg: '#FFF8F5', rowSelectedHoverBg: '#FFF1EA' },
  },
};

// Mounted at /admin/* in App.jsx, so these paths are relative to /admin.
export default function AdminApp() {
  const session = useAdminSession();
  return (
    <ConfigProvider theme={adminTheme}>
    <Routes>
      <Route path="login" element={session ? <Navigate to="/admin" replace /> : <Login />} />
      <Route element={session ? <AdminLayout /> : <Navigate to="/admin/login" replace />}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="products/new" element={<ProductForm />} />
        <Route path="products/:id/edit" element={<ProductForm />} />
        <Route path="orders" element={<Orders />} />
        <Route path="rates" element={<Rates />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
    </Routes>
    </ConfigProvider>
  );
}
