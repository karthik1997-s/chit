import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ConfigProvider } from 'antd';
import { StoreProvider } from '@/context/StoreContext';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 2, refetchOnWindowFocus: true, staleTime: 30_000 } },
});

const theme = {
  token: {
    colorPrimary: '#111111',
    colorLink: '#9A6F2B',
    borderRadius: 12,
    fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
  },
};

export default function AppProviders({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      <ConfigProvider theme={theme}>
        <BrowserRouter>
          <StoreProvider>{children}</StoreProvider>
        </BrowserRouter>
      </ConfigProvider>
    </QueryClientProvider>
  );
}
