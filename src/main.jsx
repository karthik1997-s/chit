import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App';
import AppProviders from '@/providers/AppProviders';
import { initProductStore } from '@/data/productStore';
import { enableImageProtection } from '@/utils/imageProtection';
import './index.css';

initProductStore();
enableImageProtection();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppProviders>
      <App />
    </AppProviders>
  </React.StrictMode>
);
