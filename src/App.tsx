/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import PublicLayout from './components/PublicLayout';
import AdminLayout from './components/AdminLayout';

import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Training = lazy(() => import('./pages/Training'));
const Vision = lazy(() => import('./pages/Vision'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const Contact = lazy(() => import('./pages/Contact'));

// Admin Pages
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminServices = lazy(() => import('./pages/admin/AdminServices'));
const AdminPortfolio = lazy(() => import('./pages/admin/AdminPortfolio'));
const AdminTestimonials = lazy(() => import('./pages/admin/AdminTestimonials'));
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'));
const AdminProofs = lazy(() => import('./pages/admin/AdminProofs'));
const AdminWhatIDo = lazy(() => import('./pages/admin/AdminWhatIDo'));
const AdminDiagnostics = lazy(() => import('./pages/admin/AdminDiagnostics'));

const PageLoader = () => (
  <div className="flex h-[60vh] w-full items-center justify-center">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
  </div>
);

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      <Suspense fallback={<PageLoader />}>
        {children}
      </Suspense>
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
          <Route path="diagnostics" element={<PageWrapper><AdminDiagnostics /></PageWrapper>} />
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

