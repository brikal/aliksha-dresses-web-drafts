/*
 * App.jsx — Main Application Entry Point
 *
 * ARCHITECTURE (for college presentation):
 * - React Router handles client-side navigation (SPA — Single Page Application)
 * - Lazy loading with React.lazy + Suspense loads page code only when needed
 * - Navbar and Footer wrap all pages via the layout structure
 * - Toaster provides popup notifications for user feedback
 */

import { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import CartDrawer from './components/layout/CartDrawer'

// Lazy-loaded pages — only loaded when the user navigates to them
const HomePage = lazy(() => import('./pages/HomePage'))
const ProductListPage = lazy(() => import('./pages/ProductListPage'))
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'))
const CategoryPage = lazy(() => import('./pages/CategoryPage'))
const CartPage = lazy(() => import('./pages/CartPage'))
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'))
const OrderSuccessPage = lazy(() => import('./pages/OrderSuccessPage'))
const AccountPage = lazy(() => import('./pages/AccountPage'))
const LoginPage = lazy(() => import('./pages/LoginPage'))
const RegisterPage = lazy(() => import('./pages/RegisterPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const WholesalePage = lazy(() => import('./pages/WholesalePage'))
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'))

// Loading fallback
function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-teal border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="font-body text-muted text-sm mt-3">Loading...</p>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Router>
      {/* Toast notifications */}
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '14px',
            borderRadius: '8px',
            padding: '12px 16px',
          },
        }}
      />

      {/* Layout */}
      <Navbar />
      <CartDrawer />

      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductListPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/categories/:slug" element={<CategoryPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/checkout/success" element={<OrderSuccessPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/wholesale" element={<WholesalePage />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          {/* 404 */}
          <Route path="*" element={
            <div className="min-h-[60vh] flex items-center justify-center text-center px-6">
              <div>
                <h1 className="font-display text-6xl text-navy">404</h1>
                <p className="font-body text-muted mt-3">Page not found</p>
              </div>
            </div>
          } />
        </Routes>
      </Suspense>

      <Footer />
    </Router>
  )
}
