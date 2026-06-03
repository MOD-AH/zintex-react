// ─────────────────────────────────────────────────────────
// OrdersManager.jsx  —  View and manage all customer orders.
//
// Admin can move orders:  New → Pending → Confirmed
// The status update is reflected instantly on the customer's
// MyOrders page (shared state via context + localStorage).
// ─────────────────────────────────────────────────────────

import { useState } from 'react';
import { useApp } from '../../context/AppContext';

const TABS = ['new', 'pending', 'confirmed', 'all'];

const TAB_LABELS = {
  new: '🆕 New',
  pending: '⏳ Pending',
  confirmed: '✅ Confirmed',
  all: '📋 All Orders',
};

const NEXT_STATUS = {
  new: 'pending',
  pending: 'confirmed',
};

const NEXT_LABEL = {
  new: 'Mark as Pending',
  pending: 'Mark as Confirmed',
};

export default function OrdersManager() {
  const { orders, updateOrderStatus } = useApp();
  const [activeTab, setActiveTab] = useState('new');
  const [expanded, setExpanded]   = useState(null);   // orderId of expanded row

  const filtered = activeTab === 'all'
    ? orders
    : orders.filter((o) => o.status === activeTab);

  const sorted = [...filtered].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  // Count per tab
  const counts = {
    new:       orders.filter((o) => o.status === 'new').length,
    pending:   orders.filter((o) => o.status === 'pending').length,
    confirmed: orders.filter((o) => o.status === 'confirmed').length,
    all:       orders.length,
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Orders</h1>
          <p className="admin-page-sub">Manage customer orders and update status</p>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="tab-bar">
        {TABS.map((tab) => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? 'tab-btn-active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {TAB_LABELS[tab]}
            <span className="tab-count">{counts[tab]}</span>
          </button>
        ))}
      </div>

      {sorted.length === 0 ? (
        <div className="empty-state">
          <p>No orders in this category yet.</p>
        </div>
      ) : (
        <div className="orders-admin-list">
          {sorted.map((order) => (
            <div key={order.orderId} className="admin-order-card">
              {/* ── Card header (always visible) ── */}
              <div
                className="admin-order-header"
                onClick={() => setExpanded(expanded === order.orderId ? null : order.orderId)}
              >
                <div className="admin-order-id-wrap">
                  <code className="order-id-code">{order.orderId}</code>
                  <span className={`order-status-badge status-${order.status}`}>
                    {TAB_LABELS[order.status]}
                  </span>
                </div>
                <div className="admin-order-meta">
                  <span><strong>{order.customerName || order.customerUsername}</strong></span>
                  <span className="text-muted">
                    {new Date(order.createdAt).toLocaleDateString('en-IN', {
                      day: '2-digit', month: 'short', year: 'numeric',
                    })}
                  </span>
                  <span className="text-muted">
                    {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                  </span>
                </div>
                <span className="expand-arrow">{expanded === order.orderId ? '▲' : '▼'}</span>
              </div>

              {/* ── Expanded detail panel ── */}
              {expanded === order.orderId && (
                <div className="admin-order-detail">
                  {/* Items ordered */}
                  <div className="detail-section">
                    <h4>Items Ordered</h4>
                    {order.items.map((item) => (
                      <div key={item.productId} className="admin-order-item-row">
                        <span>{item.name}</span>
                        <span className="text-muted">Qty: {item.qty}</span>
                      </div>
                    ))}
                  </div>

                  {/* Customer details */}
                  <div className="detail-section">
                    <h4>Customer Details</h4>
                    <div className="detail-grid">
                      <div><span className="detail-label">Name</span><span>{order.name}</span></div>
                      <div><span className="detail-label">Phone</span><span>{order.phone}</span></div>
                      <div><span className="detail-label">Email</span><span>{order.email}</span></div>
                      <div><span className="detail-label">Address</span><span>{order.address}</span></div>
                      <div><span className="detail-label">GST No.</span><span>{order.gstn}</span></div>
                      <div><span className="detail-label">Reg. No.</span><span>{order.regNo}</span></div>
                      <div><span className="detail-label">Payment</span><span>Cash on Delivery</span></div>
                    </div>
                  </div>

                  {/* Status action */}
                  {NEXT_STATUS[order.status] && (
                    <button
                      className={`btn-status-advance ${order.status === 'pending' ? 'btn-confirm' : 'btn-process'}`}
                      onClick={() => updateOrderStatus(order.orderId, NEXT_STATUS[order.status])}
                    >
                      {NEXT_LABEL[order.status]} →
                    </button>
                  )}
                  {order.status === 'confirmed' && (
                    <div className="order-confirmed-note">
                      ✅ Order confirmed — customer has been notified.
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
