import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import App from './App';
import { StoreProvider } from './context/StoreContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <StoreProvider>
        <ConfigProvider
          theme={{
            token: {
              colorPrimary: '#111111',
              colorLink: '#9A6F2B',
              borderRadius: 12,
              fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
            },
          }}
        >
          <App />
        </ConfigProvider>
      </StoreProvider>
    </BrowserRouter>
  </React.StrictMode>
);
