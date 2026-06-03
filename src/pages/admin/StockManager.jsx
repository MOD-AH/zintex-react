// ─────────────────────────────────────────────────────────
// StockManager.jsx  —  Update stock units for each product.
// ─────────────────────────────────────────────────────────

import { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function StockManager() {
  const { products, updateProduct } = useApp();

  // Local copy of stock values so we can batch-save
  const [stockMap, setStockMap] = useState(() => {
    const m = {};
    products.forEach((p) => { m[p.id] = p.stock; });
    return m;
  });

  const [saved, setSaved] = useState(false);

  function handleChange(id, value) {
    setStockMap((prev) => ({ ...prev, [id]: Math.max(0, Number(value)) }));
    setSaved(false);
  }

  function handleSaveAll() {
    products.forEach((p) => {
      if (stockMap[p.id] !== p.stock) {
        updateProduct(p.id, { stock: stockMap[p.id], inStock: stockMap[p.id] > 0 });
      }
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  function quickSet(id, delta) {
    setStockMap((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta),
    }));
    setSaved(false);
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Stock Manager</h1>
          <p className="admin-page-sub">Update stock quantities and availability</p>
        </div>
        <button className="btn-primary" onClick={handleSaveAll}>
          {saved ? '✅ Saved!' : 'Save All Changes'}
        </button>
      </div>

      <div className="stock-grid">
        {products.map((p) => {
          const current = stockMap[p.id] ?? p.stock;
          const isLow = current > 0 && current < 50;
          const isOut = current === 0;

          return (
            <div key={p.id} className={`stock-card ${isOut ? 'stock-out' : isLow ? 'stock-low' : ''}`}>
              {/* Product image */}
              <img
                src={p.imageFront}
                alt={p.name}
                className="stock-card-img"
                onError={(e) => { e.target.style.display = 'none'; }}
              />

              <div className="stock-card-body">
                <h3 className="stock-card-name">{p.name}</h3>
                <p className="stock-card-salt">{p.salt}</p>

                {/* Stock level badge */}
                {isOut && <span className="badge-out-stock">Out of Stock</span>}
                {isLow && !isOut && <span className="badge-low-stock">Low Stock</span>}
                {!isOut && !isLow && <span className="badge-in-stock">In Stock</span>}

                {/* Quick +/- buttons */}
                <div className="stock-controls">
                  <button className="stock-btn" onClick={() => quickSet(p.id, -50)}>-50</button>
                  <button className="stock-btn" onClick={() => quickSet(p.id, -10)}>-10</button>
                  <input
                    type="number"
                    min="0"
                    className="stock-input"
                    value={current}
                    onChange={(e) => handleChange(p.id, e.target.value)}
                  />
                  <button className="stock-btn" onClick={() => quickSet(p.id, +10)}>+10</button>
                  <button className="stock-btn" onClick={() => quickSet(p.id, +50)}>+50</button>
                </div>

                <p className="stock-units-label">units</p>
              </div>
            </div>
          );
        })}
      </div>

      {saved && (
        <div className="save-toast">✅ All stock levels saved successfully!</div>
      )}
    </div>
  );
}
