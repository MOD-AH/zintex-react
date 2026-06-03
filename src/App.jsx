// ─────────────────────────────────────────────────────────
// App.jsx  —  Root of the app. Defines all routes.
//
// React Router v6 pattern:
//   <Routes>  —  container for all route rules
//   <Route>   —  maps a URL path to a component
//   Nested <Route> — child routes share a parent layout
// ─────────────────────────────────────────────────────────

import { Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

// Pages
import LandingPage      from './pages/LandingPage';
import LoginPage        from './pages/LoginPage';

// Customer portal
import CustomerLayout   from './pages/customer/CustomerLayout';
import CustomerHome     from './pages/customer/CustomerHome';
import CartPage         from './pages/customer/CartPage';
import CheckoutPage     from './pages/customer/CheckoutPage';
import MyOrders         from './pages/customer/MyOrders';
import ProductDetail    from './pages/customer/ProductDetail';
import AboutPage        from './pages/customer/AboutPage';
import ContactPage      from './pages/customer/ContactPage';

// Admin portal
import AdminLayout      from './pages/admin/AdminLayout';
import AdminDashboard   from './pages/admin/AdminDashboard';
import ProductsManager  from './pages/admin/ProductsManager';
import OrdersManager    from './pages/admin/OrdersManager';
import UsersManager     from './pages/admin/UsersManager';
import StockManager     from './pages/admin/StockManager';
import ContentManager   from './pages/admin/ContentManager';
import ThemeManager     from './pages/admin/ThemeManager';

// Guards
import ProtectedRoute   from './components/ProtectedRoute';

export default function App() {
  return (
    // AppProvider makes all context data available to every component inside it
    <AppProvider>
      <Routes>
        {/* ── Public routes ── */}
        <Route path="/"              element={<LandingPage />} />
        <Route path="/login/:role"   element={<LoginPage />} />

        {/* ── Customer portal (protected: must be logged in as customer) ── */}
        <Route
          path="/customer"
          element={
            <ProtectedRoute requiredRole="customer">
              <CustomerLayout />
            </ProtectedRoute>
          }
        >
          {/* index = default child route, matches /customer exactly */}
          <Route index  element={<CustomerHome />} />
          <Route path="cart"      element={<CartPage />} />
          <Route path="checkout"  element={<CheckoutPage />} />
          <Route path="orders"        element={<MyOrders />} />
          <Route path="product/:id"   element={<ProductDetail />} />
          <Route path="about"         element={<AboutPage />} />
          <Route path="contact"       element={<ContactPage />} />
        </Route>

        {/* ── Admin portal (protected: must be logged in as admin) ── */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index          element={<AdminDashboard />} />
          <Route path="products" element={<ProductsManager />} />
          <Route path="orders"   element={<OrdersManager />} />
          <Route path="stock"    element={<StockManager />} />
          <Route path="users"    element={<UsersManager />} />
          <Route path="content"   element={<ContentManager />} />
          <Route path="customize" element={<ThemeManager />} />
        </Route>

        {/* ── Catch-all: redirect unknown URLs to home ── */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppProvider>
  );
}
