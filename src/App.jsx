import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { CurtainProvider } from '@/components/ui/Curtain';
import HomePage from '@/pages/HomePage';
import CollectionsPage from '@/pages/CollectionsPage';
import PiecePage from '@/pages/PiecePage';
import ShowroomPage from '@/pages/ShowroomPage';
import ChitPage from '@/pages/ChitPage';
import VisitPage from '@/pages/VisitPage';
import ContactPage from '@/pages/ContactPage';

export default function App() {
  return (
    <CurtainProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/piece/:id" element={<PiecePage />} />
          <Route path="/showroom" element={<ShowroomPage />} />
          <Route path="/chit" element={<ChitPage />} />
          <Route path="/visit" element={<VisitPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Layout>
    </CurtainProvider>
  );
}
