// ─────────────────────────────────────────────────────────
// CartPage.jsx  —  Shopping cart with quantity controls.
// ─────────────────────────────────────────────────────────

import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export default function CartPage() {
  const { cart, updateCartQty, removeFromCart } = useApp();
  const navigate = useNavigate();

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <div className="cart-empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Add medicines from the product catalogue to get started.</p>
        <button className="btn-primary" onClick={() => navigate('/customer')}>
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        <span className="cart-count">{totalItems} item{totalItems !== 1 ? 's' : ''}</span>
      </div>

      <div className="cart-layout">
        {/* ── Cart item list ── */}
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.productId} className="cart-item">
              {/* Product image */}
              <div className="cart-item-img-wrap">
                <img
                  src={item.imageFront}
                  alt={item.name}
                  className="cart-item-img"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>

              {/* Details */}
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <p className="cart-item-salt">{item.salt}</p>
                <p className="cart-item-note">B2B pricing — invoiced separately</p>
              </div>

              {/* Quantity controls */}
              <div className="cart-item-qty">
                <button
                  className="qty-btn"
                  onClick={() => updateCartQty(item.productId, item.qty - 1)}
                >
                  −
                </button>
                <span className="qty-value">{item.qty}</span>
                <button
                  className="qty-btn"
                  onClick={() => updateCartQty(item.productId, item.qty + 1)}
                >
                  +
                </button>
              </div>

              {/* Remove */}
              <button
                className="cart-remove-btn"
                onClick={() => removeFromCart(item.productId)}
                title="Remove item"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* ── Order summary ── */}
        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-rows">
            {cart.map((item) => (
              <div key={item.productId} className="summary-row">
                <span>{item.name}</span>
                <span>× {item.qty}</span>
              </div>
            ))}
          </div>
          <div className="summary-total-row">
            <span>Total items</span>
            <strong>{totalItems}</strong>
          </div>
          <p className="summary-note">
            💡 This is a B2B enquiry. Final pricing and invoice will be
            confirmed by Zintex after order placement.
          </p>
          <p className="summary-payment">
            Payment mode: <strong>Cash on Delivery</strong>
          </p>
          <button
            className="btn-checkout"
            onClick={() => navigate('/customer/checkout')}
          >
            Proceed to Checkout →
          </button>
          <button
            className="btn-continue"
            onClick={() => navigate('/customer')}
          >
            ← Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
