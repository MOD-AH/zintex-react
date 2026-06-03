// ─────────────────────────────────────────────────────────
// UsersManager.jsx  —  Create and manage customer accounts.
// ─────────────────────────────────────────────────────────

import { useState } from 'react';
import { useApp } from '../../context/AppContext';

const EMPTY_FORM = { username: '', password: '', name: '', email: '', phone: '' };

export default function UsersManager() {
  const { users, addUser, updateUser, deleteUser } = useApp();

  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId]       = useState(null);
  const [form, setForm]           = useState(EMPTY_FORM);
  const [search, setSearch]       = useState('');
  const [error, setError]         = useState('');

  const customers = users.filter((u) => u.role === 'customer');

  const filtered = customers.filter(
    (u) =>
      u.username.toLowerCase().includes(search.toLowerCase()) ||
      (u.name || '').toLowerCase().includes(search.toLowerCase())
  );

  function openAdd() {
    setEditId(null);
    setForm(EMPTY_FORM);
    setError('');
    setShowModal(true);
  }

  function openEdit(user) {
    setEditId(user.id);
    setForm({
      username: user.username,
      password: user.password,
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
    });
    setError('');
    setShowModal(true);
  }

  function handleSave(e) {
    e.preventDefault();
    setError('');
    // Check for duplicate username (only on Add)
    if (!editId) {
      const duplicate = users.find((u) => u.username === form.username.trim());
      if (duplicate) {
        setError('Username already exists. Choose a different user ID.');
        return;
      }
    }
    if (editId) {
      updateUser(editId, { ...form, username: form.username.trim() });
    } else {
      addUser({ ...form, username: form.username.trim() });
    }
    setShowModal(false);
  }

  function handleDelete(id, username) {
    if (window.confirm(`Delete user "${username}"? This cannot be undone.`)) {
      deleteUser(id);
    }
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Customer Accounts</h1>
          <p className="admin-page-sub">{customers.length} registered customers</p>
        </div>
        <button className="btn-primary" onClick={openAdd}>+ Create User</button>
      </div>

      <input
        type="text"
        className="admin-search"
        placeholder="Search by username or name…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Username</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id}>
                <td><strong>{u.username}</strong></td>
                <td>{u.name || '—'}</td>
                <td className="text-muted">{u.email || '—'}</td>
                <td>{u.phone || '—'}</td>
                <td className="action-btns">
                  <button className="btn-edit" onClick={() => openEdit(u)}>
                    Edit
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(u.id, u.username)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="text-muted" style={{ textAlign: 'center', padding: '2rem' }}>
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ── Modal ── */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editId ? 'Edit Customer Account' : 'Create New Customer'}</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>

            <form onSubmit={handleSave} className="modal-form">
              <div className="form-grid-2">
                <div className="form-group">
                  <label>User ID (username) *</label>
                  <input
                    required
                    value={form.username}
                    placeholder="e.g. john_store"
                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                    disabled={!!editId}   // can't change username after creation
                  />
                </div>
                <div className="form-group">
                  <label>Password *</label>
                  <input
                    required
                    type="text"    // visible so admin can set/see it
                    value={form.password}
                    placeholder="Set a password"
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Full Name / Organisation</label>
                <input
                  value={form.name}
                  placeholder="e.g. City Medical Stores"
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
              </div>

              {error && <p className="login-error">{error}</p>}

              <div className="modal-actions">
                <button type="button" className="btn-ghost" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editId ? 'Save Changes' : 'Create Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
