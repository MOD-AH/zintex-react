// ─────────────────────────────────────────────────────────
// ContentManager.jsx  —  Edit About and Contact page text.
// ─────────────────────────────────────────────────────────

import { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function ContentManager() {
  const { content, updateContent } = useApp();

  const [about, setAbout]   = useState({ ...content.about });
  const [contact, setContact] = useState({ ...content.contact });
  const [saved, setSaved]   = useState('');

  function handleSaveAbout(e) {
    e.preventDefault();
    updateContent('about', about);
    setSaved('about');
    setTimeout(() => setSaved(''), 3000);
  }

  function handleSaveContact(e) {
    e.preventDefault();
    updateContent('contact', contact);
    setSaved('contact');
    setTimeout(() => setSaved(''), 3000);
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Content Manager</h1>
          <p className="admin-page-sub">Edit text shown on About and Contact sections</p>
        </div>
      </div>

      <div className="content-manager-layout">
        {/* ── About section ── */}
        <div className="content-section-card">
          <h2 className="content-section-title">📖 About Section</h2>

          <form onSubmit={handleSaveAbout} className="content-form">
            <div className="form-group">
              <label>Hero Headline</label>
              <input
                value={about.hero}
                onChange={(e) => setAbout({ ...about, hero: e.target.value })}
                placeholder="Advancing Healthcare, One Medicine at a Time"
              />
            </div>

            <div className="form-group">
              <label>Tagline</label>
              <textarea
                rows={2}
                value={about.tagline}
                onChange={(e) => setAbout({ ...about, tagline: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Our Mission</label>
              <textarea
                rows={4}
                value={about.mission}
                onChange={(e) => setAbout({ ...about, mission: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Our Vision</label>
              <textarea
                rows={4}
                value={about.vision}
                onChange={(e) => setAbout({ ...about, vision: e.target.value })}
              />
            </div>

            <button type="submit" className="btn-primary">
              {saved === 'about' ? '✅ Saved!' : 'Save About Section'}
            </button>
          </form>
        </div>

        {/* ── Contact section ── */}
        <div className="content-section-card">
          <h2 className="content-section-title">📞 Contact Section</h2>

          <form onSubmit={handleSaveContact} className="content-form">
            <div className="form-group">
              <label>Office Address</label>
              <textarea
                rows={3}
                value={contact.address}
                onChange={(e) => setContact({ ...contact, address: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                value={contact.phone}
                onChange={(e) => setContact({ ...contact, phone: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                value={contact.email}
                onChange={(e) => setContact({ ...contact, email: e.target.value })}
              />
            </div>

            <button type="submit" className="btn-primary">
              {saved === 'contact' ? '✅ Saved!' : 'Save Contact Section'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
