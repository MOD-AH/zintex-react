// ─────────────────────────────────────────────────────────
// AdminDashboard.jsx  —  Overview stats for the admin.
// ─────────────────────────────────────────────────────────

import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export default function AdminDashboard() {
  const { products, orders, users } = useApp();
  const navigate = useNavigate();

  const customers = users.filter((u) => u.role === 'customer');
  const newOrders      = orders.filter((o) => o.status === 'new');
  const pendingOrders  = orders.filter((o) => o.status === 'pending');
  const confirmedOrders = orders.filter((o) => o.status === 'confirmed');

  // Recent 5 orders
  const recentOrders = [...orders].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  ).slice(0, 5);

  const STATUS_LABELS = {
    new: '🆕 Received',
    pending: '⏳ Processing',
    confirmed: '✅ Confirmed',
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Dashboard</h1>
        <p className="admin-page-sub">Welcome back, overview of your store</p>
      </div>

      {/* ── Stat cards ── */}
      <div className="stat-grid">
        <div className="stat-card stat-products" onClick={() => navigate('/admin/products')}>
          <span className="stat-icon">💊</span>
          <div>
            <p className="stat-value">{products.length}</p>
            <p className="stat-label">Total Products</p>
          </div>
        </div>

        <div className="stat-card stat-new" onClick={() => navigate('/admin/orders')}>
          <span className="stat-icon">🆕</span>
          <div>
            <p className="stat-value">{newOrders.length}</p>
            <p className="stat-label">New Orders</p>
          </div>
        </div>

        <div className="stat-card stat-pending" onClick={() => navigate('/admin/orders')}>
          <span className="stat-icon">⏳</span>
          <div>
            <p className="stat-value">{pendingOrders.length}</p>
            <p className="stat-label">Pending Orders</p>
          </div>
        </div>

        <div className="stat-card stat-confirmed" onClick={() => navigate('/admin/orders')}>
          <span className="stat-icon">✅</span>
          <div>
            <p className="stat-value">{confirmedOrders.length}</p>
            <p className="stat-label">Confirmed Orders</p>
          </div>
        </div>

        <div className="stat-card stat-users" onClick={() => navigate('/admin/users')}>
          <span className="stat-icon">👥</span>
          <div>
            <p className="stat-value">{customers.length}</p>
            <p className="stat-label">Customers</p>
          </div>
        </div>

        <div className="stat-card stat-total">
          <span className="stat-icon">📦</span>
          <div>
            <p className="stat-value">{orders.length}</p>
            <p className="stat-label">Total Orders</p>
          </div>
        </div>
      </div>

      {/* ── Recent Orders table ── */}
      <div className="admin-section">
        <div className="section-title-row">
          <h2>Recent Orders</h2>
          <button className="btn-link" onClick={() => navigate('/admin/orders')}>
            View all →
          </button>
        </div>

        {orders.length === 0 ? (
          <p className="empty-state">No orders yet. They will appear here once customers place orders.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.orderId}>
                    <td><code className="order-id-code">{order.orderId}</code></td>
                    <td>{order.customerName || order.customerUsername}</td>
                    <td>{order.items.map((i) => `${i.name} ×${i.qty}`).join(', ')}</td>
                    <td>{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
                    <td>
                      <span className={`order-status-badge status-${order.status}`}>
                        {STATUS_LABELS[order.status]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
