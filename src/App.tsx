/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import PublicLayout from './components/PublicLayout';
import AdminLayout from './components/AdminLayout';

import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Training from './pages/Training';
import Vision from './pages/Vision';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminServices from './pages/admin/AdminServices';
import AdminPortfolio from './pages/admin/AdminPortfolio';
import AdminTestimonials from './pages/admin/AdminTestimonials';
import AdminSettings from './pages/admin/AdminSettings';
import AdminProofs from './pages/admin/AdminProofs';
import AdminWhatIDo from './pages/admin/AdminWhatIDo';

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      {/* @ts-ignore */}
      <Routes location={location} key={location.pathname}>
        {/* Public Routes */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<PageWrapper><Home /></PageWrapper>} />
          <Route path="about" element={<PageWrapper><About /></PageWrapper>} />
          <Route path="services" element={<PageWrapper><Services /></PageWrapper>} />
          <Route path="training" element={<PageWrapper><Training /></PageWrapper>} />
          <Route path="vision" element={<PageWrapper><Vision /></PageWrapper>} />
          <Route path="portfolio" element={<PageWrapper><Portfolio /></PageWrapper>} />
          <Route path="contact" element={<PageWrapper><Contact /></PageWrapper>} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin/login" element={<PageWrapper><AdminLogin /></PageWrapper>} />
        <Route path="/admin" element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<PageWrapper><AdminDashboard /></PageWrapper>} />
          <Route path="what-i-do" element={<PageWrapper><AdminWhatIDo /></PageWrapper>} />
          <Route path="services" element={<PageWrapper><AdminServices /></PageWrapper>} />
          <Route path="portfolio" element={<PageWrapper><AdminPortfolio /></PageWrapper>} />
          <Route path="testimonials" element={<PageWrapper><AdminTestimonials /></PageWrapper>} />
          <Route path="settings" element={<PageWrapper><AdminSettings /></PageWrapper>} />
          <Route path="proofs" element={<PageWrapper><AdminProofs /></PageWrapper>} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

import { db } from './lib/db';
import { HelmetProvider } from 'react-helmet-async';

export default function App() {
  React.useEffect(() => {
    // Attempt to sync local data to Supabase if it's connected and hasn't been synced yet
    const hasSynced = localStorage.getItem('supabase_synced_v2');
    if (!hasSynced) {
      db.syncLocalToSupabase().then((success) => {
        if (success) {
          localStorage.setItem('supabase_synced_v2', 'true');
          console.log('Successfully synced local data to Supabase');
        }
      });
    }
  }, []);

  return (
    <HelmetProvider>
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </HelmetProvider>
  );
}

