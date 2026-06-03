// ─────────────────────────────────────────────────────────
// ContactPage.jsx  —  Contact Us inside the Customer portal.
// Mirrors the original web_project/contact.html
// ─────────────────────────────────────────────────────────

import { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function ContactPage() {
  const { content } = useApp();
  const contact = content?.contact || {};

  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Count words in message
  const wordCount = form.message.trim() === '' ? 0 : form.message.trim().split(/\s+/).length;

  function handleChange(e) {
    const { name, value } = e.target;
    // Limit message to 500 words
    if (name === 'message') {
      const words = value.trim() === '' ? 0 : value.trim().split(/\s+/).length;
      if (words > 500) return;
    }
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  }

  function validate() {
    const errs = {};
    if (!form.name.trim())                              errs.name    = 'Name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email  = 'Enter a valid email address.';
    if (!/^\d{10}$/.test(form.phone))                  errs.phone   = 'Enter a valid 10-digit phone number.';
    if (wordCount < 5)                                  errs.message = 'Please write at least 5 words.';
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="contact-success">
        <div className="contact-success-icon">📬</div>
        <h2>Message Sent!</h2>
        <p>Thank you for reaching out, <strong>{form.name}</strong>. Our team will get back to you within 24 hours.</p>
        <button className="btn-primary" onClick={() => { setForm({ name:'', email:'', phone:'', message:'' }); setSubmitted(false); }}>
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <div className="contact-page">

      {/* ── Hero ── */}
      <div className="contact-hero">
        <span className="c-home-tag">GET IN TOUCH</span>
        <h1>Contact <span className="accent">Zintex</span></h1>
        <p>Have a question, want to place a bulk order enquiry, or need product information? We're here to help.</p>
      </div>

      <div className="contact-layout">

        {/* ── Contact form ── */}
        <form onSubmit={handleSubmit} className="contact-form" noValidate>
          <h2>Send Us a Message</h2>

          <div className="form-group">
            <label htmlFor="c-name">Full Name *</label>
            <input id="c-name" name="name" type="text" placeholder="Your name or organisation"
              value={form.name} onChange={handleChange} />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label htmlFor="c-email">Email Address *</label>
              <input id="c-email" name="email" type="email" placeholder="you@example.com"
                value={form.email} onChange={handleChange} />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="c-phone">Phone Number *</label>
              <input id="c-phone" name="phone" type="tel" placeholder="10-digit mobile"
                value={form.phone} onChange={handleChange} maxLength={10} />
              {errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="c-message">
              Message * &nbsp;
              <span className={`word-counter ${wordCount >= 480 ? 'word-counter-warn' : ''}`}>
                {wordCount} / 500 words
              </span>
            </label>
            <textarea id="c-message" name="message" rows={7}
              placeholder="Describe your enquiry, product requirement, or feedback here…"
              value={form.message} onChange={handleChange} />
            {errors.message && <span className="field-error">{errors.message}</span>}
          </div>

          <button type="submit" className="btn-place-order">
            Send Message →
          </button>
        </form>

        {/* ── Contact info panel ── */}
        <div className="contact-info-panel">
          <h2>Our Contact Details</h2>

          <div className="contact-info-card">
            <span className="contact-info-icon">📞</span>
            <div>
              <p className="contact-info-label">Phone</p>
              <p className="contact-info-value">{contact.phone || '+91 40 1234 5678'}</p>
            </div>
          </div>

          <div className="contact-info-card">
            <span className="contact-info-icon">✉️</span>
            <div>
              <p className="contact-info-label">Email</p>
              <p className="contact-info-value">{contact.email || 'enquiry@zintexpharma.com'}</p>
            </div>
          </div>

          <div className="contact-info-card">
            <span className="contact-info-icon">📍</span>
            <div>
              <p className="contact-info-label">Office Address</p>
              <p className="contact-info-value">{contact.address || '123 Pharma Industrial Area, Hyderabad, Telangana – 500032'}</p>
            </div>
          </div>

          <div className="contact-info-card">
            <span className="contact-info-icon">🕐</span>
            <div>
              <p className="contact-info-label">Business Hours</p>
              <p className="contact-info-value">Monday – Saturday, 9:00 AM – 6:00 PM</p>
            </div>
          </div>

          <div className="contact-note">
            <strong>B2B Enquiries Only.</strong> This portal is for registered pharmacies and hospitals. For individual orders please contact a local distributor.
          </div>
        </div>

      </div>
    </div>
  );
}
