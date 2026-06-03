// ─────────────────────────────────────────────────────────
// CheckoutPage.jsx  —  Collect delivery + business details,
//                      then place the order.
//
// Fields collected:
//   Name, Address, Phone, Email,
//   GST Number, Medical Store/Hospital Registration Number
//   Payment: Cash (only option)
// ─────────────────────────────────────────────────────────

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export default function CheckoutPage() {
  const { cart, placeOrder } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    address: '',
    phone: '',
    email: '',
    gstn: '',
    regNo: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [errors, setErrors] = useState({});

  // Redirect if cart is empty
  if (cart.length === 0 && !submitted) {
    return (
      <div className="cart-empty">
        <h2>Your cart is empty</h2>
        <button className="btn-primary" onClick={() => navigate('/customer')}>
          Browse Products
        </button>
      </div>
    );
  }

  // Generic change handler for all inputs
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    // Clear error for this field as user types
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  }

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required.';
    if (!form.address.trim()) errs.address = 'Address is required.';
    if (!/^\d{10}$/.test(form.phone)) errs.phone = 'Enter a valid 10-digit phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email.';
    if (!form.gstn.trim()) errs.gstn = 'GST number is required.';
    if (!form.regNo.trim()) errs.regNo = 'Registration number is required.';
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    // Place the order — returns the generated order ID
    const newOrderId = placeOrder(form);
    setOrderId(newOrderId);
    setSubmitted(true);
  }

  // ── Order success screen ──
  if (submitted) {
    return (
      <div className="order-success">
        <div className="order-success-icon">✅</div>
        <h1>Order Placed Successfully!</h1>
        <div className="order-id-box">
          <p>Your Order ID</p>
          <strong className="order-id">{orderId}</strong>
          <p className="order-id-note">Save this ID to track your order status.</p>
        </div>
        <p className="order-success-msg">
          Your order has been received by Zintex Pharmaceuticals. Our team will
          review and confirm your order within 24 hours. Payment is by
          <strong> Cash on Delivery</strong>.
        </p>
        <div className="order-success-actions">
          <button className="btn-primary" onClick={() => navigate('/customer/orders')}>
            View My Orders
          </button>
          <button className="btn-outline" onClick={() => navigate('/customer')}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <h1>Checkout</h1>
        <button className="btn-ghost" onClick={() => navigate('/customer/cart')}>
          ← Back to Cart
        </button>
      </div>

      <div className="checkout-layout">
        {/* ── Order form ── */}
        <form onSubmit={handleSubmit} className="checkout-form" noValidate>
          <h2 className="form-section-title">📦 Delivery &amp; Business Details</h2>

          <div className="form-grid-2">
            {/* Full Name */}
            <div className="form-group">
              <label htmlFor="name">Full Name / Organisation *</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="e.g. City Medical Stores"
                value={form.name}
                onChange={handleChange}
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            {/* Phone */}
            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="10-digit mobile number"
                value={form.phone}
                onChange={handleChange}
                maxLength={10}
              />
              {errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>
          </div>

          {/* Address — full width */}
          <div className="form-group">
            <label htmlFor="address">Delivery Address *</label>
            <textarea
              id="address"
              name="address"
              rows={3}
              placeholder="Shop / hospital address with PIN code"
              value={form.address}
              onChange={handleChange}
            />
            {errors.address && <span className="field-error">{errors.address}</span>}
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="billing@yourstore.com"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-grid-2">
            {/* GST Number */}
            <div className="form-group">
              <label htmlFor="gstn">GST Number *</label>
              <input
                id="gstn"
                name="gstn"
                type="text"
                placeholder="22AAAAA0000A1Z5"
                value={form.gstn}
                onChange={handleChange}
                style={{ textTransform: 'uppercase' }}
              />
              {errors.gstn && <span className="field-error">{errors.gstn}</span>}
            </div>

            {/* Registration Number */}
            <div className="form-group">
              <label htmlFor="regNo">
                Medical Store / Hospital Registration No. *
              </label>
              <input
                id="regNo"
                name="regNo"
                type="text"
                placeholder="DL-MED-XXXX or ROHINI-XXXX"
                value={form.regNo}
                onChange={handleChange}
              />
              {errors.regNo && <span className="field-error">{errors.regNo}</span>}
            </div>
          </div>

          {/* Payment — locked to Cash */}
          <div className="form-group payment-group">
            <label>Payment Mode</label>
            <div className="payment-option selected">
              💵 Cash on Delivery
              <span className="payment-only-badge">Only option available</span>
            </div>
          </div>

          <button type="submit" className="btn-place-order">
            Place Order →
          </button>
        </form>

        {/* ── Order summary sidebar ── */}
        <div className="checkout-summary">
          <h2>Order Summary</h2>
          {cart.map((item) => (
            <div key={item.productId} className="checkout-item-row">
              <img
                src={item.imageFront}
                alt={item.name}
                className="checkout-item-img"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <div>
                <p className="checkout-item-name">{item.name}</p>
                <p className="checkout-item-qty">Qty: {item.qty}</p>
              </div>
            </div>
          ))}
          <div className="checkout-total-row">
            <span>Total items</span>
            <strong>{cart.reduce((s, i) => s + i.qty, 0)}</strong>
          </div>
          <p className="checkout-billing-note">
            ⚠️ Invoice will be shared via email after order confirmation.
          </p>
        </div>
      </div>
    </div>
  );
}
