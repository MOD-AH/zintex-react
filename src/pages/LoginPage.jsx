// ─────────────────────────────────────────────────────────
// LoginPage.jsx  —  Handles login for both customer & admin.
//
// React concepts used:
//   • useParams   — reads :role from the URL (/login/customer)
//   • useState    — tracks form input values + error message
//   • useNavigate — redirects after successful login
//   • useApp      — reads the login() function from context
// ─────────────────────────────────────────────────────────

import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function LoginPage() {
  const { role } = useParams();            // 'customer' or 'admin'
  const { login } = useApp();
  const navigate = useNavigate();

  // Form state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const isAdmin = role === 'admin';

  function handleSubmit(e) {
    e.preventDefault();  // stop page reload
    setError('');
    setLoading(true);

    // Small delay for UX feel
    setTimeout(() => {
      const result = login(username.trim(), password);
      if (result.success) {
        if (result.role === 'admin' && isAdmin) {
          navigate('/admin', { replace: true });
        } else if (result.role === 'customer' && !isAdmin) {
          navigate('/customer', { replace: true });
        } else {
          setError('Access denied: wrong portal for this account.');
        }
      } else {
        setError('Invalid user ID or password. Please try again.');
      }
      setLoading(false);
    }, 400);
  }

  return (
    <div className="login-root">
      {/* Decorative blobs */}
      <div className={`login-blob ${isAdmin ? 'admin-blob' : 'customer-blob'}`} />

      <div className={`login-card ${isAdmin ? 'login-card-admin' : 'login-card-customer'}`}>
        {/* Back link */}
        <Link to="/" className="login-back-link">← Back to portal selection</Link>

        {/* Logo */}
        <div className="login-logo-wrap">
          <img
            src="/images/logo/logo.PNG"
            alt="Zintex Logo"
            className="login-logo-img"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        </div>

        {/* Role badge */}
        <div className={`login-role-badge ${isAdmin ? 'badge-admin' : 'badge-customer'}`}>
          {isAdmin ? '⚙️ Admin Portal' : '🏥 Customer Portal'}
        </div>

        <h2 className="login-title">Sign in to your account</h2>

        {/* Hint for demo credentials */}
        <div className="login-hint">
          <strong>Demo:</strong>{' '}
          {isAdmin ? 'admin / admin' : 'moddy / moddy'}
        </div>

        {/* Login form */}
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            {/* React concept: controlled input — value + onChange keeps React in sync */}
            <label htmlFor="username">User ID</label>
            <input
              id="username"
              type="text"
              placeholder={isAdmin ? 'admin' : 'moddy'}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Show error only when it exists */}
          {error && <p className="login-error">{error}</p>}

          <button
            type="submit"
            className={`btn-login ${isAdmin ? 'btn-login-admin' : 'btn-login-customer'}`}
            disabled={loading}
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
