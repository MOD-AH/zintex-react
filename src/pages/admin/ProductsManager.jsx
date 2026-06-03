// ─────────────────────────────────────────────────────────
// ProductsManager.jsx  —  Add / edit / delete products.
// ─────────────────────────────────────────────────────────

import { useState } from 'react';
import { useApp } from '../../context/AppContext';

const EMPTY_FORM = {
  name: '', salt: '', category: 'tablet', description: '',
  imageFront: '', imageBack: '', isRx: true, inStock: true, stock: 100,
};

export default function ProductsManager() {
  const { products, addProduct, updateProduct, deleteProduct } = useApp();

  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId]       = useState(null);    // null = adding new
  const [form, setForm]           = useState(EMPTY_FORM);
  const [search, setSearch]       = useState('');

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  function openAdd() {
    setEditId(null);
    setForm(EMPTY_FORM);
    setShowModal(true);
  }

  function openEdit(product) {
    setEditId(product.id);
    setForm({
      name: product.name,
      salt: product.salt,
      category: product.category,
      description: product.description,
      imageFront: product.imageFront || '',
      imageBack: product.imageBack || '',
      isRx: product.isRx,
      inStock: product.inStock,
      stock: product.stock,
    });
    setShowModal(true);
  }

  function handleSave(e) {
    e.preventDefault();
    if (editId) {
      updateProduct(editId, {
        ...form,
        imageBack: form.imageBack || null,
        stock: Number(form.stock),
      });
    } else {
      addProduct({
        ...form,
        imageBack: form.imageBack || null,
        stock: Number(form.stock),
      });
    }
    setShowModal(false);
  }

  function handleDelete(id, name) {
    if (window.confirm(`Delete "${name}"? This cannot be undone.`)) {
      deleteProduct(id);
    }
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Products</h1>
          <p className="admin-page-sub">{products.length} products in catalogue</p>
        </div>
        <button className="btn-primary" onClick={openAdd}>+ Add Product</button>
      </div>

      {/* Search */}
      <input
        type="text"
        className="admin-search"
        placeholder="Search products…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Products table */}
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Salt / Composition</th>
              <th>Category</th>
              <th>Rx</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td>
                  <img
                    src={p.imageFront}
                    alt={p.name}
                    className="product-thumb"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                </td>
                <td><strong>{p.name}</strong></td>
                <td className="text-muted">{p.salt}</td>
                <td>{p.category}</td>
                <td>{p.isRx ? '✅ Yes' : '❌ No'}</td>
                <td>{p.stock}</td>
                <td>
                  <span className={p.inStock ? 'badge-in-stock' : 'badge-out-stock'}>
                    {p.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </td>
                <td className="action-btns">
                  <button className="btn-edit" onClick={() => openEdit(p)}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(p.id, p.name)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Add / Edit Modal ── */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editId ? 'Edit Product' : 'Add New Product'}</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>

            <form onSubmit={handleSave} className="modal-form">
              <div className="form-grid-2">
                <div className="form-group">
                  <label>Product Name *</label>
                  <input required value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Salt / Composition *</label>
                  <input required value={form.salt}
                    onChange={(e) => setForm({ ...form, salt: e.target.value })} />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Category</label>
                  <select value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    <option value="tablet">Tablet</option>
                    <option value="syrup">Syrup</option>
                    <option value="injection">Injection</option>
                    <option value="capsule">Capsule</option>
                    <option value="ointment">Ointment</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Stock Units</label>
                  <input type="number" min="0" value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })} />
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea rows={3} value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Front Image Path</label>
                  <input value={form.imageFront} placeholder="/images/…/front.avif"
                    onChange={(e) => setForm({ ...form, imageFront: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Back Image Path (optional)</label>
                  <input value={form.imageBack} placeholder="/images/…/back.avif"
                    onChange={(e) => setForm({ ...form, imageBack: e.target.value })} />
                </div>
              </div>

              <div className="form-checkboxes">
                <label className="checkbox-label">
                  <input type="checkbox" checked={form.isRx}
                    onChange={(e) => setForm({ ...form, isRx: e.target.checked })} />
                  Prescription required (Rx)
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" checked={form.inStock}
                    onChange={(e) => setForm({ ...form, inStock: e.target.checked })} />
                  Currently in stock
                </label>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-ghost" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editId ? 'Save Changes' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
