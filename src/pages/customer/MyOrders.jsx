// ─────────────────────────────────────────────────────────
// MyOrders.jsx  —  Customer's order history.
//
// Shows all orders placed by the logged-in customer,
// sorted newest first, with live status badges.
// ─────────────────────────────────────────────────────────

import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

// Maps order status → display label + CSS class
const STATUS_CONFIG = {
  new:       { label: 'Order Received',   cls: 'status-new' },
  pending:   { label: 'Being Processed',  cls: 'status-pending' },
  confirmed: { label: 'Order Confirmed',  cls: 'status-confirmed' },
};

export default function MyOrders() {
  const { myOrders } = useApp();
  const navigate = useNavigate();

  if (myOrders.length === 0) {
    return (
      <div className="cart-empty">
        <div className="cart-empty-icon">📋</div>
        <h2>No orders yet</h2>
        <p>You haven't placed any orders. Start browsing to place your first order.</p>
        <button className="btn-primary" onClick={() => navigate('/customer')}>
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="orders-header">
        <h1>My Orders</h1>
        <span className="orders-count">{myOrders.length} order{myOrders.length !== 1 ? 's' : ''}</span>
      </div>

      <div className="orders-list">
        {myOrders.map((order) => {
          const cfg = STATUS_CONFIG[order.status] || STATUS_CONFIG.new;
          const date = new Date(order.createdAt).toLocaleDateString('en-IN', {
            day: '2-digit', month: 'short', year: 'numeric',
          });

          return (
            <div key={order.orderId} className="order-card">
              {/* ── Order header ── */}
              <div className="order-card-header">
                <div className="order-id-wrap">
                  <span className="order-label">Order ID</span>
                  <strong className="order-id-text">{order.orderId}</strong>
                </div>
                <div className="order-meta">
                  <span className="order-date">{date}</span>
                  <span className={`order-status-badge ${cfg.cls}`}>
                    {cfg.label}
                  </span>
                </div>
              </div>

              {/* ── Progress bar ── */}
              <div className="order-progress">
                <div className={`progress-step ${order.status === 'new' || order.status === 'pending' || order.status === 'confirmed' ? 'step-done' : ''}`}>
                  <span className="step-dot" />
                  <span className="step-label">Received</span>
                </div>
                <div className="progress-line" />
                <div className={`progress-step ${order.status === 'pending' || order.status === 'confirmed' ? 'step-done' : ''}`}>
                  <span className="step-dot" />
                  <span className="step-label">Processing</span>
                </div>
                <div className="progress-line" />
                <div className={`progress-step ${order.status === 'confirmed' ? 'step-done' : ''}`}>
                  <span className="step-dot" />
                  <span className="step-label">Confirmed</span>
                </div>
              </div>

              {/* ── Items ── */}
              <div className="order-items">
                {order.items.map((item) => (
                  <div key={item.productId} className="order-item-row">
                    <span className="order-item-name">{item.name}</span>
                    <span className="order-item-qty">Qty: {item.qty}</span>
                  </div>
                ))}
              </div>

              {/* ── Delivery details ── */}
              <div className="order-detail-grid">
                <div>
                  <span className="detail-label">Ship to</span>
                  <span className="detail-value">{order.name}</span>
                </div>
                <div>
                  <span className="detail-label">Phone</span>
                  <span className="detail-value">{order.phone}</span>
                </div>
                <div>
                  <span className="detail-label">GST No.</span>
                  <span className="detail-value">{order.gstn}</span>
                </div>
                <div>
                  <span className="detail-label">Reg. No.</span>
                  <span className="detail-value">{order.regNo}</span>
                </div>
                <div>
                  <span className="detail-label">Payment</span>
                  <span className="detail-value">Cash on Delivery</span>
                </div>
              </div>

              {/* Confirmation message */}
              {order.status === 'confirmed' && (
                <div className="order-confirmed-banner">
                  🎉 Your order has been confirmed by Zintex. Delivery is being arranged.
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
