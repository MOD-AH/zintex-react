// ─────────────────────────────────────────────────────────
// LandingPage.jsx  —  The first screen visitors see.
//
// Shows: logo, company name, tagline, and two big buttons
// leading to Customer or Admin login.
// ─────────────────────────────────────────────────────────

import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function LandingPage() {
  const navigate  = useNavigate();
  const { theme } = useApp();
  const txt       = theme?.siteText || {};

  return (
    <div className="landing-root">
      {/* ── Background decoration blobs ── */}
      <div className="landing-blob landing-blob-1" />
      <div className="landing-blob landing-blob-2" />

      <div className="landing-card">
        {/* ── Back to main site ── */}
        <a href="http://localhost:3000" className="landing-back-btn">
          ← Back to Main Site
        </a>

        {/* ── Logo + Brand ── */}
        <div className="landing-logo-wrap">
          <img
            src="/images/logo/logo.PNG"
            alt="Zintex Logo"
            className="landing-logo-img"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        </div>

        <h1 className="landing-brand">
          {txt.siteName || 'Zintex Pharmaceuticals'}
        </h1>
        <p className="landing-sub">{txt.siteSubtitle || 'PVT. LTD.'}</p>

        <p className="landing-tagline">
          <span className="landing-tagline-accent">{txt.tagline || 'Delivering Quality. Empowering Healthcare.'}</span>
        </p>

        <p className="landing-desc">
          {txt.landingDesc || "India's trusted B2B pharmaceutical partner — authentic formulations, compliant supply chains, and bulk ordering made simple."}
        </p>

        {/* ── Portal selection buttons ── */}
        <div className="landing-portals">
          <button
            className="portal-btn portal-btn-customer"
            onClick={() => navigate('/login/customer')}
          >
            <span className="portal-btn-icon">🏥</span>
            <span className="portal-btn-text">
              <strong>{txt.customerPortalLabel || 'Customer Portal'}</strong>
              <small>{txt.customerPortalDesc || 'Browse & order medicines'}</small>
            </span>
          </button>

          <button
            className="portal-btn portal-btn-admin"
            onClick={() => navigate('/login/admin')}
          >
            <span className="portal-btn-icon">⚙️</span>
            <span className="portal-btn-text">
              <strong>{txt.adminPortalLabel || 'Admin Portal'}</strong>
              <small>{txt.adminPortalDesc || 'Manage products & orders'}</small>
            </span>
          </button>
        </div>

        <p className="landing-footer-note">
          {txt.footerNote || 'Zintex Pharmaceuticals Pvt. Ltd. · For authorised distributors only'}
        </p>
      </div>
    </div>
  );
}
