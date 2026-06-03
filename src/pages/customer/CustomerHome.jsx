// ─────────────────────────────────────────────────────────
// CustomerHome.jsx  —  Product catalogue for customers.
//
// Features:
//   • Search by medicine name or salt
//   • Filter by category (All / Tablets / Syrups / etc.)
//   • Each card has an "Add to Cart" button
// ─────────────────────────────────────────────────────────

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const CATEGORIES = ['All', 'tablet', 'syrup', 'injection', 'capsule', 'ointment'];

export default function CustomerHome() {
  const { products, addToCart, cart, theme } = useApp();
  const navigate  = useNavigate();
  const txt = theme?.siteText || {};
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [addedId, setAddedId] = useState(null);   // for "Added!" flash feedback

  // Filter products based on search text and selected category
  const filtered = products.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.salt.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || p.category === category;
    return matchSearch && matchCat && p.inStock;
  });

  function handleAddToCart(product) {
    addToCart(product);
    // Show "Added!" for 1 second then reset
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1000);
  }

  // Check how many of this item is already in cart
  function cartQty(productId) {
    const item = cart.find((i) => i.productId === productId);
    return item ? item.qty : 0;
  }

  return (
    <div className="c-home">
      {/* ── Hero banner ── */}
      <div className="c-home-hero">
        <span className="c-home-tag">{txt.catalogHeroTag || 'OUR CATALOGUE'}</span>
        <h1>{txt.catalogHeroTitle || 'Medicine Product Catalogue'}</h1>
        <p>{txt.catalogHeroDesc || 'Browse our complete range of pharmaceutical SKUs. Authentic, compliant, and available for bulk B2B ordering.'}</p>
      </div>

      {/* ── Search + Filter bar ── */}
      <div className="c-search-bar">
        <div className="c-search-input-wrap">
          <span className="c-search-icon">🔍</span>
          <input
            type="text"
            placeholder={txt.searchPlaceholder || 'Search by medicine name or brand…'}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="c-search-input"
          />
        </div>

        <div className="c-filter-chips">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`c-chip ${category === cat ? 'c-chip-active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <p className="c-result-count">
          Showing {filtered.length} product{filtered.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* ── Product grid ── */}
      {filtered.length === 0 ? (
        <div className="c-empty">
          <p>No products match your search.</p>
          <button onClick={() => { setSearch(''); setCategory('All'); }}>
            Clear filters
          </button>
        </div>
      ) : (
        <div className="c-product-grid">
          {filtered.map((product) => (
            <div key={product.id} className="c-product-card">
              {/* Badges row */}
              <div className="c-card-badges">
                <span className="badge-type">{product.category.toUpperCase()}</span>
                {product.isRx && <span className="badge-rx">Rx</span>}
              </div>

              {/* Product image */}
              <div className="c-card-img-wrap">
                <img
                  src={product.imageFront}
                  alt={product.name}
                  className="c-card-img"
                  onError={(e) => {
                    e.target.src = '';
                    e.target.style.display = 'none';
                  }}
                />
              </div>

              {/* Card body */}
              <div className="c-card-body">
                <div className="c-card-title-row">
                  <h3 className="c-card-name">{product.name}</h3>
                  <span className="badge-b2b">B2B</span>
                </div>
                <p className="c-card-salt">{product.salt}</p>
                <p className="c-card-desc">{product.description}</p>

                {/* Action row */}
                <div className="c-card-actions">
                  <span className="c-in-stock">{txt.inStockLabel || '✓ In Stock'}</span>

                  {cartQty(product.id) > 0 && (
                    <span className="c-in-cart-hint">
                      {cartQty(product.id)} in cart
                    </span>
                  )}

                  <button
                    className="c-detail-btn"
                    onClick={() => navigate(`/customer/product/${product.id}`)}
                  >
                    {txt.viewDetailsBtn || 'View Details'}
                  </button>

                  <button
                    className={`c-add-btn ${addedId === product.id ? 'c-add-btn-success' : ''}`}
                    onClick={() => handleAddToCart(product)}
                  >
                    {addedId === product.id ? '✓ Added!' : (txt.addToCartBtn || '+ Add to Cart')}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
