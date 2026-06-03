// ─────────────────────────────────────────────────────────
// AboutPage.jsx  —  About Us page inside the Customer portal.
// Content mirrors the original web_project/about.html
// ─────────────────────────────────────────────────────────

import { useApp } from '../../context/AppContext';

const THERAPEUTIC_AREAS = [
  { icon: '🧬', name: 'Anti-Infective',    desc: 'Antibiotics, antivirals, antifungals for all major infections.' },
  { icon: '❤️', name: 'Cardiovascular',    desc: 'Heart health formulations including antihypertensives & lipid modifiers.' },
  { icon: '🩸', name: 'Anti-Diabetic',     desc: 'Oral hypoglycaemics and insulin support for diabetes management.' },
  { icon: '🧴', name: 'Dermatology',       desc: 'Topical and oral treatments for skin conditions and disorders.' },
  { icon: '🌸', name: 'Gynaecology',       desc: 'Women\'s health formulations across all life stages.' },
  { icon: '🫁', name: 'Gastroenterology',  desc: 'Digestive health medicines including PPIs, antacids and antispasmodics.' },
];

const FIGURES = [
  { icon: '🧪', value: '6+',    label: 'Therapeutic Areas' },
  { icon: '💊', value: '5,000+', label: 'SKUs Available' },
  { icon: '🏭', value: 'GMP',   label: 'Certified Facility' },
  { icon: '🚚', value: '24 hr', label: 'Order Processing' },
];

const REASONS = [
  {
    icon: '✅',
    title: 'Quality Assured',
    desc: 'Every product manufactured in WHO-GMP certified facilities with strict quality control at every stage.',
    highlight: false,
  },
  {
    icon: '🤝',
    title: 'Trusted B2B Partner',
    desc: 'Over 300 pharmacy stores and hospitals rely on Zintex for authentic, compliant pharmaceutical supply.',
    highlight: true,
  },
  {
    icon: '⚡',
    title: 'Fast & Reliable',
    desc: '24-hour order processing with real-time stock visibility and dedicated account support.',
    highlight: false,
  },
];

export default function AboutPage() {
  const { content } = useApp();
  const about = content?.about || {};

  return (
    <div className="about-page">

      {/* ── Hero Banner ── */}
      <div className="about-hero">
        <span className="c-home-tag">ABOUT US</span>
        <h1>
          Advancing Healthcare<br />
          <span className="accent">One Medicine at a Time</span>
        </h1>
        <p>
          {about.tagline ||
            'Dedicated to developing, manufacturing, and marketing a broad spectrum of pharmaceutical formulations across key therapeutic areas.'}
        </p>
        <div className="about-badges">
          {THERAPEUTIC_AREAS.map((a) => (
            <span key={a.name} className="about-badge">
              {a.icon} {a.name}
            </span>
          ))}
        </div>
      </div>

      {/* ── Who We Are ── */}
      <div className="about-section about-overview-grid">
        <div className="about-text-col">
          <span className="about-section-tag">WHO WE ARE</span>
          <h2>Zintex Pharmaceuticals</h2>
          <p>
            Zintex Pharma is dedicated to developing, manufacturing, and marketing a broad
            spectrum of pharmaceutical formulations across key therapeutic areas such as
            anti-infective, cardiovascular, anti-diabetic, dermatology, gynaecology, and
            gastroenterology.
          </p>
          <p>
            We combine state-of-the-art manufacturing technology with rigorous quality
            systems to deliver medicines that meet the highest global standards — making
            world-class healthcare accessible and affordable.
          </p>
        </div>
        <div className="about-figures-grid">
          {FIGURES.map((f) => (
            <div key={f.label} className="about-figure-card">
              <span className="about-figure-icon">{f.icon}</span>
              <span className="about-figure-value">{f.value}</span>
              <span className="about-figure-label">{f.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Mission & Vision ── */}
      <div className="about-section about-mv-grid">
        <div className="mv-card mv-mission">
          <span className="mv-icon">🎯</span>
          <h3>Our Mission</h3>
          <p>
            {about.mission ||
              'At Zintex Pharma, our mission is to enhance the quality of life globally by offering effective, accessible, and affordable medicines. Driven by innovation and a deep understanding of human well-being, we are committed to delivering healthcare solutions that prioritise compassion, excellence, and affordability.'}
          </p>
        </div>
        <div className="mv-card mv-vision">
          <span className="mv-icon">🔭</span>
          <h3>Our Vision</h3>
          <p>
            {about.vision ||
              'Zintex Pharma envisions becoming a globally recognised pharmaceutical leader by delivering world-class medicines and innovative therapeutic solutions tailored to diverse medical needs. We are committed to fostering an employee-friendly environment and ensuring the highest level of customer satisfaction.'}
          </p>
        </div>
      </div>

      {/* ── Therapeutic Areas ── */}
      <div className="about-section about-bg-light">
        <div className="about-section-inner">
          <span className="about-section-tag">WHAT WE DO</span>
          <h2>Our Therapeutic Areas</h2>
          <div className="therapeutic-grid">
            {THERAPEUTIC_AREAS.map((area) => (
              <div key={area.name} className="therapeutic-card">
                <span className="therapeutic-icon">{area.icon}</span>
                <h4>{area.name}</h4>
                <p>{area.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Why Choose Zintex ── */}
      <div className="about-section about-section-inner">
        <span className="about-section-tag">WHY CHOOSE US</span>
        <h2>Reasons to Partner with Zintex</h2>
        <div className="reasons-grid">
          {REASONS.map((r) => (
            <div key={r.title} className={`reason-card ${r.highlight ? 'reason-card-highlight' : ''}`}>
              <span className="reason-icon">{r.icon}</span>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
