// ─────────────────────────────────────────────────────────
// AdminLayout.jsx  —  Sidebar + header for all admin pages.
//
// The sidebar stays fixed; <Outlet /> renders whichever
// admin sub-page is currently active.
// ─────────────────────────────────────────────────────────

import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const NAV_ITEMS = [
  { to: '/admin',            label: '📊 Dashboard',   end: true },
  { to: '/admin/products',   label: '💊 Products' },
  { to: '/admin/orders',     label: '📦 Orders' },
  { to: '/admin/stock',      label: '📈 Stock' },
  { to: '/admin/users',      label: '👥 Users' },
  { to: '/admin/content',    label: '✏️ Content' },
  { to: '/admin/customize',  label: '🎨 Customize' },
];

export default function AdminLayout() {
  const { auth, logout, orders } = useApp();
  const navigate = useNavigate();

  const newOrderCount = orders.filter((o) => o.status === 'new').length;

  function handleLogout() {
    logout();
    navigate('/', { replace: true });
  }

  return (
    <div className="admin-root">
      {/* ── Sidebar ── */}
      <aside className="admin-sidebar">
        {/* Brand */}
        <div className="admin-sidebar-brand">
          <img
            src="/images/logo/logo.PNG"
            alt="Zintex"
            className="admin-sidebar-logo"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <div>
            <span className="admin-sidebar-name">Zintex</span>
            <span className="admin-sidebar-role">Admin Panel</span>
          </div>
        </div>

        {/* Navigation links */}
        <nav className="admin-nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `admin-nav-link ${isActive ? 'admin-nav-link-active' : ''}`
              }
            >
              {item.label}
              {/* Badge for new orders count */}
              {item.to === '/admin/orders' && newOrderCount > 0 && (
                <span className="nav-badge">{newOrderCount}</span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Logged-in user info at bottom */}
        <div className="admin-sidebar-footer">
          <div className="admin-user-info">
            <span className="admin-user-avatar">
              {auth?.name?.[0]?.toUpperCase() || 'A'}
            </span>
            <div>
              <p className="admin-user-name">{auth?.name || auth?.username}</p>
              <p className="admin-user-role">Administrator</p>
            </div>
          </div>
          <button className="admin-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      {/* ── Main area ── */}
      <div className="admin-main">
        <Outlet />
      </div>
    </div>
  );
}
