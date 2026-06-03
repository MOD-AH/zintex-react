// ─────────────────────────────────────────────────────────
// CustomerLayout.jsx  —  Persistent navbar for all customer pages.
//
// <Outlet /> is a React Router v6 concept: it renders whichever
// child route is currently active (Home, Cart, Orders, etc.)
// ─────────────────────────────────────────────────────────

import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export default function CustomerLayout() {
  const { auth, logout, cartCount, theme } = useApp();
  const navigate = useNavigate();
  const navTabs  = theme?.navTabs || [];
  const siteText = theme?.siteText || {};

  function handleLogout() {
    logout();
    navigate('/', { replace: true });
  }

  return (
    <div className="customer-root">
      {/* ── Top Navbar ── */}
      <nav className="c-navbar">
        <div className="c-navbar-brand" onClick={() => navigate('/customer')}>
          <img
            src="/images/logo/logo.PNG"
            alt="Zintex"
            className="c-nav-logo"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <span className="c-nav-name">
            {siteText.customerNavBrand || 'Zintex'}{' '}
            <small>{siteText.customerNavSub || 'Pharmaceuticals'}</small>
          </span>
        </div>

        <div className="c-navbar-links">
          {/* Tabs are fully dynamic — controlled by admin via ThemeManager */}
          {navTabs.map((tab) => (
            <NavLink
              key={tab.id}
              to={tab.path}
              end={!!tab.end}
              className={({ isActive }) => isActive ? 'c-nav-link active' : 'c-nav-link'}
            >
              {tab.label}
            </NavLink>
          ))}
        </div>

        <div className="c-navbar-right">
          {/* Cart icon with item count badge */}
          <button
            className="c-cart-btn"
            onClick={() => navigate('/customer/cart')}
            title="View Cart"
          >
            🛒
            {cartCount > 0 && (
              <span className="c-cart-badge">{cartCount}</span>
            )}
          </button>

          <div className="c-user-chip">
            <span className="c-user-avatar">
              {auth?.name?.[0]?.toUpperCase() || 'U'}
            </span>
            <span className="c-user-name">{auth?.name || auth?.username}</span>
          </div>

          <button className="c-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      {/* ── Page content changes here ── */}
      <main className="c-main">
        <Outlet />
      </main>
    </div>
  );
}
