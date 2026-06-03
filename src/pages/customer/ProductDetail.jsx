// ─────────────────────────────────────────────────────────
// ProductDetail.jsx  —  Full product page for customers.
//
// URL: /customer/product/:id
// Shows:
//   • Front / Back image toggle (if back image exists)
//   • Product name, salt, category, Rx/OTC badge
//   • Full description
//   • Stock status
//   • Add to Cart button
//   • Back to Catalogue link
// ─────────────────────────────────────────────────────────

import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export default function ProductDetail() {
  const { id }                     = useParams();
  const navigate                   = useNavigate();
  const { products, addToCart, cart, theme } = useApp();

  const txt     = theme?.siteText || {};
  const product = products.find((p) => p.id === id);

  const [imgSide, setImgSide]   = useState('front');   // 'front' | 'back'
  const [added,   setAdded]     = useState(false);

  // Product not found
  if (!product) {
    return (
      <div className="pd-not-found">
        <p>Product not found.</p>
        <button className="btn-primary" onClick={() => navigate('/customer')}>
          ← Back to Catalogue
        </button>
      </div>
    );
  }

  const currentImg = imgSide === 'back' && product.imageBack
    ? product.imageBack
    : product.imageFront;

  const cartItem  = cart.find((i) => i.productId === product.id);
  const cartQty   = cartItem ? cartItem.qty : 0;

  function handleAddToCart() {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  const CATEGORY_ICONS = {
    tablet:    '💊',
    syrup:     '🧴',
    injection: '💉',
    capsule:   '💊',
    ointment:  '🧴',
  };

  return (
    <div className="pd-page">

      {/* ── Breadcrumb / back link ── */}
      <div className="pd-breadcrumb">
        <button className="pd-back-btn" onClick={() => navigate('/customer')}>
          ← Back to Catalogue
        </button>
        <span className="pd-breadcrumb-sep">/</span>
        <span className="pd-breadcrumb-current">{product.name}</span>
      </div>

      <div className="pd-layout">

        {/* ── LEFT: Image panel ── */}
        <div className="pd-img-panel">
          <div className="pd-img-main">
            <img
              src={currentImg}
              alt={product.name}
              className="pd-img"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            {!currentImg && (
              <div className="pd-img-placeholder">
                {CATEGORY_ICONS[product.category] || '💊'}
              </div>
            )}
          </div>

          {/* Front / Back toggle — only show if back image exists */}
          {product.imageBack && (
            <div className="pd-img-toggle">
              <button
                className={`pd-img-btn ${imgSide === 'front' ? 'pd-img-btn-active' : ''}`}
                onClick={() => setImgSide('front')}
              >
                Front
              </button>
              <button
                className={`pd-img-btn ${imgSide === 'back' ? 'pd-img-btn-active' : ''}`}
                onClick={() => setImgSide('back')}
              >
                Back
              </button>
            </div>
          )}
        </div>

        {/* ── RIGHT: Product info panel ── */}
        <div className="pd-info-panel">

          {/* Badges row */}
          <div className="pd-badges">
            <span className="badge-type">{product.category.toUpperCase()}</span>
            {product.isRx
              ? <span className="badge-rx">Rx — Prescription Required</span>
              : <span className="badge-otc">OTC — No Prescription Needed</span>
            }
            <span className="badge-b2b">B2B</span>
          </div>

          {/* Name & salt */}
          <h1 className="pd-name">{product.name}</h1>
          <p  className="pd-salt">{product.salt}</p>

          {/* Stock status */}
          <div className="pd-stock-row">
            {product.inStock ? (
              <>
                <span className="pd-in-stock">● {txt.inStockLabel || '✓ In Stock'}</span>
                <span className="pd-stock-qty">{product.stock} units available</span>
              </>
            ) : (
              <span className="pd-out-stock">● {txt.outOfStockLabel || '✗ Out of Stock'}</span>
            )}
          </div>

          {/* Description */}
          <div className="pd-description">
            <h3>Product Description</h3>
            <p>{product.description}</p>
          </div>

          {/* Product info table */}
          <div className="pd-info-table">
            <div className="pd-info-row">
              <span className="pd-info-label">Category</span>
              <span className="pd-info-value">
                {CATEGORY_ICONS[product.category] || ''} {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
              </span>
            </div>
            <div className="pd-info-row">
              <span className="pd-info-label">Prescription</span>
              <span className="pd-info-value">{product.isRx ? 'Required (Rx)' : 'Not required (OTC)'}</span>
            </div>
            <div className="pd-info-row">
              <span className="pd-info-label">Ordering Type</span>
              <span className="pd-info-value">B2B Bulk Orders Only</span>
            </div>
          </div>

          {/* Cart info */}
          {cartQty > 0 && (
            <div className="pd-in-cart-notice">
              🛒 {cartQty} unit{cartQty > 1 ? 's' : ''} already in your cart
            </div>
          )}

          {/* Actions */}
          <div className="pd-actions">
            <button
              className={`pd-add-btn ${added ? 'pd-add-btn-success' : ''}`}
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              {added ? '✓ Added to Cart!' : (txt.addToCartBtn || '+ Add to Cart')}
            </button>
            <button
              className="pd-cart-btn"
              onClick={() => navigate('/customer/cart')}
            >
              View Cart {cartQty > 0 && `(${cartQty})`}
            </button>
          </div>

          {/* B2B disclaimer */}
          <div className="pd-disclaimer">
            <strong>B2B Orders Only.</strong> This platform is for registered pharmacies and hospitals.
            Minimum order quantities apply. Contact your Zintex representative for pricing.
          </div>
        </div>

      </div>
    </div>
  );
}
