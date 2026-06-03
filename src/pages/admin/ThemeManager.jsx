// ─────────────────────────────────────────────────────────
// ThemeManager.jsx  —  Full website customizer for admins.
//
// Sections:
//   🎨 Colors      — pick every brand/text/bg color
//   ✏️ Typography  — font family, sizes, weight, italic
//   📐 Layout      — card radius, navbar height, sidebar, etc.
//   🔤 Site Text   — landing page text, portal labels, nav brand
//   🧭 Navigation  — add / remove / reorder customer nav tabs
// ─────────────────────────────────────────────────────────

import { useState } from 'react';
import { useApp } from '../../context/AppContext';

const TABS = [
  { id: 'colors',   icon: '🎨', label: 'Colors'     },
  { id: 'typo',     icon: '✏️',  label: 'Typography' },
  { id: 'layout',   icon: '📐', label: 'Layout'     },
  { id: 'sitetext', icon: '🔤', label: 'Site Text'  },
  { id: 'navtabs',  icon: '🧭', label: 'Navigation' },
  { id: 'preview',  icon: '👁️', label: 'Preview'    },
];

const FONT_FAMILIES = [
  'Segoe UI', 'Inter', 'Roboto', 'Open Sans', 'Poppins',
  'Lato', 'Montserrat', 'Arial', 'Georgia', 'Times New Roman',
];

const COLOR_GROUPS = [
  {
    title: 'Brand & Navigation',
    vars: [
      { key: '--navy',       label: 'Primary / Navbar'      },
      { key: '--navy-mid',   label: 'Primary Mid'           },
      { key: '--navy-light', label: 'Primary Light'         },
      { key: '--teal',       label: 'Accent / Teal'         },
      { key: '--teal-dark',  label: 'Accent Dark'           },
      { key: '--blue-btn',   label: 'Admin / Blue Button'   },
    ],
  },
  {
    title: 'Text Colors',
    vars: [
      { key: '--text-dark', label: 'Heading Text'  },
      { key: '--text-mid',  label: 'Body Text'     },
      { key: '--muted',     label: 'Muted / Hint'  },
    ],
  },
  {
    title: 'Backgrounds & Borders',
    vars: [
      { key: '--white',    label: 'Card / White'   },
      { key: '--light-bg', label: 'Page Background'},
      { key: '--border',   label: 'Border'         },
    ],
  },
  {
    title: 'Status Colors',
    vars: [
      { key: '--success', label: 'Success / Green' },
      { key: '--error',   label: 'Error / Red'     },
    ],
  },
];

// ── Helper: deep-clone theme section safely ──────────────
function cloneSection(obj) {
  return JSON.parse(JSON.stringify(obj));
}

// ─────────────────────────────────────────────────────────
// PreviewTab — live preview of the customer portal using
// the same CSS classes as the real pages, so all CSS
// variable changes are instantly reflected here.
// ─────────────────────────────────────────────────────────
function PreviewTab({ theme }) {
  const { products } = useApp();
  const [page, setPage] = useState('landing');
  const txt = theme?.siteText || {};
  const tabs = theme?.navTabs || [];
  const previewProducts = products.slice(0, 3);

  const pages = [
    { id: 'landing',  label: '🏠 Landing Page'      },
    { id: 'catalog',  label: '🛍️ Product Catalogue'  },
    { id: 'detail',   label: '📦 Product Detail'     },
    { id: 'cart',     label: '🛒 Cart Page'          },
    { id: 'orders',   label: '📋 My Orders'          },
  ];

  return (
    <div className="theme-section" style={{ padding:0, overflow:'hidden' }}>
      {/* Page selector */}
      <div style={{ padding:'1.4rem 1.8rem', borderBottom:'1px solid var(--border)', background:'var(--light-bg)', display:'flex', alignItems:'center', gap:'1rem', flexWrap:'wrap' }}>
        <span style={{ fontWeight:700, color:'var(--navy)', fontSize:'0.95rem' }}>👁️ Live Preview — changes apply instantly:</span>
        <div style={{ display:'flex', gap:'0.4rem', flexWrap:'wrap' }}>
          {pages.map(p => (
            <button key={p.id}
              className={`theme-tab ${page === p.id ? 'theme-tab-active' : ''}`}
              style={{ marginBottom:0 }}
              onClick={() => setPage(p.id)}>
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Preview area */}
      <div style={{ background:'#f0f4f8', padding:'1.5rem', minHeight:'600px' }}>
        <div style={{ maxWidth:'900px', margin:'0 auto', borderRadius:'12px', overflow:'hidden', boxShadow:'0 8px 32px rgba(0,0,0,0.15)', background:'var(--white)' }}>

          {/* ─── LANDING PAGE ─── */}
          {page === 'landing' && (
            <div style={{ background:`linear-gradient(135deg, var(--navy), var(--navy-mid))`, minHeight:'500px', display:'flex', alignItems:'center', justifyContent:'center', padding:'3rem 2rem' }}>
              <div style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.12)', borderRadius:'20px', padding:'3rem', maxWidth:'420px', width:'100%', textAlign:'center' }}>
                <div style={{ fontSize:'2.5rem', marginBottom:'0.5rem' }}>💊</div>
                <div style={{ fontSize:'1.6rem', fontWeight:'var(--font-weight-heading)', color:'var(--white)', fontFamily:'var(--font-family)', fontStyle:'var(--font-style-heading)' }}>
                  {txt.siteName || 'Zintex Pharmaceuticals'}
                </div>
                <div style={{ fontSize:'0.75rem', color:'rgba(255,255,255,0.45)', letterSpacing:'2px', textTransform:'uppercase', margin:'0.3rem 0 1rem' }}>
                  {txt.siteSubtitle || 'PVT. LTD.'}
                </div>
                <div style={{ color:'var(--teal)', fontWeight:700, fontSize:'1rem', marginBottom:'0.5rem', fontFamily:'var(--font-family)' }}>
                  {txt.tagline || 'Delivering Quality. Empowering Healthcare.'}
                </div>
                <div style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.82rem', marginBottom:'2rem', lineHeight:1.6 }}>
                  {txt.landingDesc}
                </div>
                <div style={{ display:'flex', flexDirection:'column', gap:'0.8rem' }}>
                  <div style={{ background:`linear-gradient(135deg, var(--teal), var(--teal-dark))`, borderRadius:'var(--btn-radius)', padding:'0.9rem 1.2rem', display:'flex', alignItems:'center', gap:'0.8rem', color:'var(--white)' }}>
                    <span>🏥</span>
                    <div style={{ textAlign:'left' }}>
                      <div style={{ fontWeight:700, fontSize:'0.95rem' }}>{txt.customerPortalLabel || 'Customer Portal'}</div>
                      <div style={{ fontSize:'0.75rem', opacity:0.8 }}>{txt.customerPortalDesc || 'Browse & order medicines'}</div>
                    </div>
                  </div>
                  <div style={{ background:`linear-gradient(135deg, var(--blue-btn), var(--navy-mid))`, borderRadius:'var(--btn-radius)', padding:'0.9rem 1.2rem', display:'flex', alignItems:'center', gap:'0.8rem', color:'var(--white)', border:'1px solid rgba(255,255,255,0.15)' }}>
                    <span>⚙️</span>
                    <div style={{ textAlign:'left' }}>
                      <div style={{ fontWeight:700, fontSize:'0.95rem' }}>{txt.adminPortalLabel || 'Admin Portal'}</div>
                      <div style={{ fontSize:'0.75rem', opacity:0.8 }}>{txt.adminPortalDesc || 'Manage products & orders'}</div>
                    </div>
                  </div>
                </div>
                <div style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.3)', marginTop:'1.2rem' }}>{txt.footerNote}</div>
              </div>
            </div>
          )}

          {/* ─── CUSTOMER PORTAL (CATALOGUE) ─── */}
          {page === 'catalog' && (
            <div>
              {/* Navbar */}
              <div style={{ background:'var(--navy)', height:'var(--navbar-height)', display:'flex', alignItems:'center', padding:'0 1.5rem', gap:'1.5rem' }}>
                <span style={{ color:'var(--teal)', fontWeight:700, fontSize:'0.95rem', fontFamily:'var(--font-family)' }}>
                  {txt.customerNavBrand || 'Zintex'}
                  <small style={{ display:'block', fontSize:'0.6rem', color:'rgba(255,255,255,0.4)', fontWeight:400 }}>{txt.customerNavSub || 'Pharmaceuticals'}</small>
                </span>
                <div style={{ display:'flex', gap:'0.3rem', flex:1 }}>
                  {tabs.map(t => (
                    <span key={t.id} style={{ color:'rgba(255,255,255,0.75)', padding:'0.35rem 0.8rem', borderRadius:'7px', fontSize:'0.85rem', background: t.label === 'Products' ? 'rgba(255,255,255,0.1)' : 'transparent' }}>
                      {t.label}
                    </span>
                  ))}
                </div>
                <span style={{ background:'rgba(255,255,255,0.1)', borderRadius:'50%', width:'34px', height:'34px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1rem', color:'var(--white)' }}>🛒</span>
              </div>

              {/* Hero */}
              <div style={{ background:`linear-gradient(135deg, var(--navy), var(--navy-mid))`, padding:'2.5rem 2rem 3rem', color:'var(--white)' }}>
                <span style={{ background:'rgba(0,200,150,0.15)', border:'1px solid rgba(0,200,150,0.3)', color:'var(--teal)', fontSize:'0.7rem', fontWeight:700, letterSpacing:'1.5px', padding:'0.25rem 0.8rem', borderRadius:'999px', display:'inline-block', marginBottom:'0.8rem' }}>
                  {txt.catalogHeroTag || 'OUR CATALOGUE'}
                </span>
                <div style={{ fontSize:'var(--font-size-h1)', fontWeight:'var(--font-weight-heading)', fontStyle:'var(--font-style-heading)', marginBottom:'0.5rem', fontFamily:'var(--font-family)', lineHeight:1.2 }}>
                  {txt.catalogHeroTitle || 'Medicine Product Catalogue'}
                </div>
                <div style={{ color:'rgba(255,255,255,0.6)', fontSize:'0.9rem', maxWidth:'480px' }}>
                  {txt.catalogHeroDesc || 'Browse our complete range of pharmaceutical SKUs.'}
                </div>
              </div>

              {/* Search bar */}
              <div style={{ padding:'1rem 2rem', background:'var(--white)', borderBottom:'1px solid var(--border)' }}>
                <div style={{ background:'var(--light-bg)', border:'1.5px solid var(--border)', borderRadius:'8px', padding:'0.5rem 1rem', maxWidth:'400px', fontSize:'0.88rem', color:'var(--muted)' }}>
                  🔍 {txt.searchPlaceholder || 'Search by medicine name or brand…'}
                </div>
              </div>

              {/* Product grid */}
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1rem', padding:'1.5rem 2rem', background:'var(--light-bg)' }}>
                {previewProducts.map(p => (
                  <div key={p.id} style={{ background:'var(--white)', border:'1px solid var(--border)', borderRadius:'var(--card-radius)', overflow:'hidden' }}>
                    <div style={{ padding:'0.5rem 0.6rem 0', display:'flex', gap:'0.3rem' }}>
                      <span style={{ background:'var(--light-bg)', color:'var(--muted)', fontSize:'0.65rem', fontWeight:700, padding:'0.15rem 0.45rem', borderRadius:'5px' }}>{p.category.toUpperCase()}</span>
                      {p.isRx && <span style={{ background:'var(--navy)', color:'var(--white)', fontSize:'0.65rem', fontWeight:700, padding:'0.15rem 0.4rem', borderRadius:'5px' }}>Rx</span>}
                    </div>
                    <div style={{ height:'var(--product-img-h)', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--light-bg)', padding:'0.5rem' }}>
                      <img src={p.imageFront} alt={p.name} style={{ maxHeight:'100%', maxWidth:'100%', objectFit:'contain' }} onError={e => e.target.style.display='none'} />
                    </div>
                    <div style={{ padding:'0.6rem 0.8rem 0.8rem' }}>
                      <div style={{ fontWeight:'var(--font-weight-heading)', fontFamily:'var(--font-family)', fontSize:'0.9rem', color:'var(--text-dark)', marginBottom:'0.2rem' }}>{p.name}</div>
                      <div style={{ fontSize:'0.75rem', color:'var(--muted)', marginBottom:'0.5rem' }}>{p.salt}</div>
                      <div style={{ display:'flex', gap:'0.4rem', marginTop:'0.5rem' }}>
                        <span style={{ fontSize:'0.75rem', color:'var(--success)', fontWeight:600 }}>{txt.inStockLabel || '✓ In Stock'}</span>
                        <button style={{ marginLeft:'auto', background:'var(--navy)', color:'var(--white)', border:'none', padding:'0.3rem 0.7rem', borderRadius:'7px', fontSize:'0.75rem', fontWeight:600 }}>
                          {txt.addToCartBtn || '+ Add to Cart'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ─── PRODUCT DETAIL ─── */}
          {page === 'detail' && previewProducts[0] && (
            <div>
              {/* Navbar (same as catalog) */}
              <div style={{ background:'var(--navy)', height:'var(--navbar-height)', display:'flex', alignItems:'center', padding:'0 1.5rem', gap:'1.5rem' }}>
                <span style={{ color:'var(--teal)', fontWeight:700, fontSize:'0.95rem' }}>{txt.customerNavBrand || 'Zintex'}</span>
                <div style={{ display:'flex', gap:'0.3rem', flex:1 }}>
                  {tabs.map(t => <span key={t.id} style={{ color:'rgba(255,255,255,0.7)', padding:'0.3rem 0.7rem', fontSize:'0.85rem' }}>{t.label}</span>)}
                </div>
              </div>
              {/* Breadcrumb */}
              <div style={{ padding:'0.7rem 2rem', background:'var(--light-bg)', borderBottom:'1px solid var(--border)', fontSize:'0.85rem', color:'var(--muted)' }}>
                <span style={{ color:'var(--teal)' }}>← Back to Catalogue</span> / {previewProducts[0].name}
              </div>
              {/* Detail layout */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'2rem', padding:'2rem' }}>
                <div style={{ background:'var(--light-bg)', border:'1px solid var(--border)', borderRadius:'var(--card-radius)', minHeight:'280px', display:'flex', alignItems:'center', justifyContent:'center', padding:'2rem' }}>
                  <img src={previewProducts[0].imageFront} alt="" style={{ maxHeight:'200px', maxWidth:'100%', objectFit:'contain' }} onError={e => e.target.style.display='none'} />
                </div>
                <div style={{ display:'flex', flexDirection:'column', gap:'0.8rem' }}>
                  <div style={{ display:'flex', gap:'0.5rem' }}>
                    <span style={{ background:'var(--light-bg)', fontSize:'0.7rem', fontWeight:700, padding:'0.2rem 0.6rem', borderRadius:'5px', color:'var(--muted)' }}>{previewProducts[0].category.toUpperCase()}</span>
                    <span style={{ background:'var(--navy)', fontSize:'0.7rem', fontWeight:700, padding:'0.2rem 0.5rem', borderRadius:'5px', color:'var(--white)' }}>Rx</span>
                  </div>
                  <div style={{ fontSize:'var(--font-size-h2)', fontWeight:'var(--font-weight-heading)', fontStyle:'var(--font-style-heading)', color:'var(--text-dark)', fontFamily:'var(--font-family)' }}>{previewProducts[0].name}</div>
                  <div style={{ color:'var(--muted)', fontSize:'0.9rem' }}>{previewProducts[0].salt}</div>
                  <div style={{ color:'var(--success)', fontWeight:700, fontSize:'0.88rem' }}>{txt.inStockLabel || '✓ In Stock'} · {previewProducts[0].stock} units</div>
                  <div style={{ color:'var(--text-mid)', fontSize:'0.88rem', lineHeight:1.7 }}>{previewProducts[0].description}</div>
                  <div style={{ display:'flex', gap:'0.6rem', marginTop:'0.5rem' }}>
                    <div style={{ flex:1, background:'var(--navy)', color:'var(--white)', padding:'0.7rem', borderRadius:'var(--btn-radius)', textAlign:'center', fontWeight:700, fontSize:'0.9rem' }}>{txt.addToCartBtn || '+ Add to Cart'}</div>
                    <div style={{ padding:'0.7rem 1rem', border:'1.5px solid var(--border)', borderRadius:'var(--btn-radius)', color:'var(--muted)', fontSize:'0.88rem' }}>View Cart</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── CART ─── */}
          {page === 'cart' && (
            <div>
              <div style={{ background:'var(--navy)', height:'var(--navbar-height)', display:'flex', alignItems:'center', padding:'0 1.5rem' }}>
                <span style={{ color:'var(--teal)', fontWeight:700, fontSize:'0.95rem' }}>{txt.customerNavBrand || 'Zintex'}</span>
              </div>
              <div style={{ padding:'2rem' }}>
                <div style={{ fontSize:'var(--font-size-h2)', fontWeight:'var(--font-weight-heading)', fontStyle:'var(--font-style-heading)', color:'var(--navy)', fontFamily:'var(--font-family)', marginBottom:'1.5rem' }}>
                  🛒 {txt.cartPageTitle || 'Your Cart'}
                </div>
                {previewProducts.slice(0,2).map(p => (
                  <div key={p.id} style={{ display:'flex', alignItems:'center', gap:'1rem', padding:'1rem', border:'1px solid var(--border)', borderRadius:'var(--card-radius)', marginBottom:'0.8rem', background:'var(--white)' }}>
                    <div style={{ width:'60px', height:'60px', background:'var(--light-bg)', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center' }}>
                      <img src={p.imageFront} alt="" style={{ maxHeight:'50px', maxWidth:'50px', objectFit:'contain' }} onError={e => e.target.style.display='none'} />
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:700, color:'var(--text-dark)', fontSize:'0.9rem' }}>{p.name}</div>
                      <div style={{ fontSize:'0.8rem', color:'var(--muted)' }}>{p.salt}</div>
                    </div>
                    <div style={{ display:'flex', alignItems:'center', gap:'0.5rem', background:'var(--light-bg)', borderRadius:'8px', padding:'0.3rem 0.6rem' }}>
                      <button style={{ background:'none', border:'none', color:'var(--navy)', fontWeight:700, fontSize:'1.1rem' }}>−</button>
                      <span style={{ fontWeight:700, color:'var(--navy)' }}>2</span>
                      <button style={{ background:'none', border:'none', color:'var(--navy)', fontWeight:700, fontSize:'1.1rem' }}>+</button>
                    </div>
                  </div>
                ))}
                <div style={{ textAlign:'right', marginTop:'1.5rem' }}>
                  <div style={{ background:`linear-gradient(135deg, var(--teal), var(--teal-dark))`, color:'var(--white)', padding:'0.8rem 2rem', borderRadius:'var(--btn-radius)', display:'inline-block', fontWeight:700 }}>
                    Proceed to Checkout →
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── MY ORDERS ─── */}
          {page === 'orders' && (
            <div>
              <div style={{ background:'var(--navy)', height:'var(--navbar-height)', display:'flex', alignItems:'center', padding:'0 1.5rem' }}>
                <span style={{ color:'var(--teal)', fontWeight:700, fontSize:'0.95rem' }}>{txt.customerNavBrand || 'Zintex'}</span>
              </div>
              <div style={{ background:`linear-gradient(135deg, var(--navy), var(--navy-mid))`, padding:'2.5rem 2rem', color:'var(--white)' }}>
                <div style={{ fontSize:'var(--font-size-h1)', fontWeight:'var(--font-weight-heading)', fontStyle:'var(--font-style-heading)', fontFamily:'var(--font-family)' }}>{txt.ordersPageTitle || 'My Orders'}</div>
                <div style={{ color:'rgba(255,255,255,0.6)', fontSize:'0.9rem', marginTop:'0.4rem' }}>All your placed orders appear here.</div>
              </div>
              <div style={{ padding:'2rem' }}>
                {[{ id:'ZTX-20260402-1A2B', status:'confirmed', date:'2 Apr 2026', items:'Amoxizin-CV × 5' },
                  { id:'ZTX-20260401-3C4D', status:'pending',   date:'1 Apr 2026', items:'Pantazin 40 × 10' },
                  { id:'ZTX-20260330-5E6F', status:'new',       date:'30 Mar 2026', items:'Refadol 500 × 20' }
                ].map(o => (
                  <div key={o.id} style={{ border:'1px solid var(--border)', borderRadius:'var(--card-radius)', padding:'1rem 1.2rem', marginBottom:'0.8rem', display:'flex', alignItems:'center', justifyContent:'space-between', background:'var(--white)' }}>
                    <div>
                      <div style={{ fontWeight:700, color:'var(--navy)', fontSize:'0.9rem' }}>{o.id}</div>
                      <div style={{ fontSize:'0.8rem', color:'var(--muted)' }}>{o.date} · {o.items}</div>
                    </div>
                    <span style={{ padding:'0.3rem 0.9rem', borderRadius:'999px', fontSize:'0.78rem', fontWeight:700,
                      background: o.status==='confirmed' ? '#e8f8f4' : o.status==='pending' ? '#fff8e6' : '#eef3ff',
                      color: o.status==='confirmed' ? 'var(--success)' : o.status==='pending' ? '#b45309' : 'var(--blue-btn)',
                    }}>
                      {o.status.charAt(0).toUpperCase() + o.status.slice(1)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
        <p style={{ textAlign:'center', color:'var(--muted)', fontSize:'0.78rem', marginTop:'1rem' }}>
          ↑ Live preview — all theme changes reflect here instantly. Click Save Changes when satisfied.
        </p>
      </div>
    </div>
  );
}

export default function ThemeManager() {
  const { theme, updateTheme, resetTheme } = useApp();

  const [activeTab, setActiveTab] = useState('colors');
  const [saved, setSaved]         = useState(false);

  // Local draft copies — changes are previewed live via updateTheme
  // (updateTheme → AppContext → useEffect → CSS vars applied instantly)

  // ── New nav tab form ──────────────────────────────────────
  const [newTab, setNewTab] = useState({ label: '', path: '', end: false });

  function showSaved() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  // ═══════════════════════════════════════════════════════
  // COLOR SECTION
  // ═══════════════════════════════════════════════════════
  function handleColorChange(cssVar, val) {
    updateTheme('colors', { [cssVar]: val });
  }

  // ═══════════════════════════════════════════════════════
  // TYPOGRAPHY SECTION
  // ═══════════════════════════════════════════════════════
  function handleTypo(key, val) {
    updateTheme('typography', { [key]: val });
  }

  // ═══════════════════════════════════════════════════════
  // LAYOUT SECTION
  // ═══════════════════════════════════════════════════════
  function handleLayout(key, val) {
    updateTheme('layout', { [key]: Number(val) });
  }

  // ═══════════════════════════════════════════════════════
  // SITE TEXT SECTION
  // ═══════════════════════════════════════════════════════
  function handleSiteText(key, val) {
    updateTheme('siteText', { [key]: val });
  }

  // ═══════════════════════════════════════════════════════
  // NAV TABS SECTION
  // ═══════════════════════════════════════════════════════
  function updateTab(id, field, val) {
    const updated = theme.navTabs.map((t) =>
      t.id === id ? { ...t, [field]: val } : t
    );
    updateTheme('navTabs', updated);
  }

  function deleteTab(id) {
    if (theme.navTabs.length <= 1) return;
    updateTheme('navTabs', theme.navTabs.filter((t) => t.id !== id));
  }

  function moveTab(index, dir) {
    const tabs = [...theme.navTabs];
    const swap = index + dir;
    if (swap < 0 || swap >= tabs.length) return;
    [tabs[index], tabs[swap]] = [tabs[swap], tabs[index]];
    updateTheme('navTabs', tabs);
  }

  function addTab() {
    if (!newTab.label.trim() || !newTab.path.trim()) return;
    const tab = { id: 'tab-' + Date.now(), ...newTab };
    updateTheme('navTabs', [...theme.navTabs, tab]);
    setNewTab({ label: '', path: '', end: false });
  }

  // ═══════════════════════════════════════════════════════
  // RESET
  // ═══════════════════════════════════════════════════════
  function handleReset() {
    if (window.confirm('Reset ALL customizations to default? This cannot be undone.')) {
      resetTheme();
      showSaved();
    }
  }

  // ═══════════════════════════════════════════════════════
  // RENDER
  // ═══════════════════════════════════════════════════════
  return (
    <div className="theme-mgr">

      {/* ── Header ── */}
      <div className="theme-mgr-header">
        <div>
          <h1 className="theme-mgr-title">🎨 Website <span>Customizer</span></h1>
          <p className="text-muted">Changes apply live — visible immediately across the entire site.</p>
        </div>
        <div className="theme-mgr-actions">
          <button className="btn-secondary" onClick={handleReset}>↺ Reset Defaults</button>
          <button className="btn-primary" onClick={showSaved}>
            {saved ? '✅ Saved!' : '💾 Save Changes'}
          </button>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="theme-tabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`theme-tab ${activeTab === t.id ? 'theme-tab-active' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* ══════════════════════════════════════════════════
          TAB: COLORS
      ══════════════════════════════════════════════════ */}
      {activeTab === 'colors' && (
        <div className="theme-section">
          <h2 className="theme-section-title">🎨 Color Palette</h2>
          <p className="theme-section-desc">
            Click any swatch to open the color picker, or type a hex code directly.
            Changes apply instantly to the whole site.
          </p>

          <div className="color-groups">
            {COLOR_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="color-group-title">{group.title}</p>
                <div className="color-grid">
                  {group.vars.map(({ key, label }) => {
                    const val = theme.colors[key] || '#000000';
                    return (
                      <div key={key} className="color-row">
                        <div
                          className="color-swatch"
                          style={{ background: val }}
                          title="Click to pick color"
                        >
                          <input
                            type="color"
                            value={val}
                            onChange={(e) => handleColorChange(key, e.target.value)}
                          />
                        </div>
                        <div className="color-info">
                          <div className="color-label">{label}</div>
                          <div className="color-hex">{key}</div>
                        </div>
                        <input
                          type="text"
                          className="color-hex-input"
                          value={val}
                          maxLength={7}
                          onChange={(e) => {
                            const v = e.target.value;
                            if (/^#[0-9a-fA-F]{0,6}$/.test(v)) handleColorChange(key, v);
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════
          TAB: TYPOGRAPHY
      ══════════════════════════════════════════════════ */}
      {activeTab === 'typo' && (
        <div className="theme-section">
          <h2 className="theme-section-title">✏️ Typography</h2>
          <p className="theme-section-desc">
            Control fonts, sizes, weight and style across the whole website.
          </p>

          <div className="typo-grid">
            {/* Font Family */}
            <div className="typo-field" style={{ gridColumn: '1 / -1' }}>
              <label className="typo-label">Font Family</label>
              <select
                value={theme.typography.fontFamily}
                onChange={(e) => handleTypo('fontFamily', e.target.value)}
              >
                {FONT_FAMILIES.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>

            {/* Base font size */}
            <div className="typo-field">
              <label className="typo-label">Base Font Size <span className="typo-sublabel">(body text)</span></label>
              <div className="range-row">
                <input type="range" min={12} max={20} value={theme.typography.fontSizeBase}
                  onChange={(e) => handleTypo('fontSizeBase', Number(e.target.value))} />
                <span className="range-val">{theme.typography.fontSizeBase}px</span>
              </div>
            </div>

            {/* H1 size */}
            <div className="typo-field">
              <label className="typo-label">H1 Size <span className="typo-sublabel">(page titles)</span></label>
              <div className="range-row">
                <input type="range" min={1.4} max={3.5} step={0.1} value={theme.typography.fontSizeH1}
                  onChange={(e) => handleTypo('fontSizeH1', Number(e.target.value))} />
                <span className="range-val">{theme.typography.fontSizeH1}rem</span>
              </div>
            </div>

            {/* H2 size */}
            <div className="typo-field">
              <label className="typo-label">H2 Size <span className="typo-sublabel">(section headings)</span></label>
              <div className="range-row">
                <input type="range" min={1.0} max={2.5} step={0.1} value={theme.typography.fontSizeH2}
                  onChange={(e) => handleTypo('fontSizeH2', Number(e.target.value))} />
                <span className="range-val">{theme.typography.fontSizeH2}rem</span>
              </div>
            </div>

            {/* H3 size */}
            <div className="typo-field">
              <label className="typo-label">H3 Size <span className="typo-sublabel">(card titles)</span></label>
              <div className="range-row">
                <input type="range" min={0.9} max={1.8} step={0.05} value={theme.typography.fontSizeH3}
                  onChange={(e) => handleTypo('fontSizeH3', Number(e.target.value))} />
                <span className="range-val">{theme.typography.fontSizeH3}rem</span>
              </div>
            </div>

            {/* Font weight body */}
            <div className="typo-field">
              <label className="typo-label">Body Font Weight</label>
              <select value={theme.typography.fontWeightBody}
                onChange={(e) => handleTypo('fontWeightBody', Number(e.target.value))}>
                <option value={300}>300 — Light</option>
                <option value={400}>400 — Regular</option>
                <option value={500}>500 — Medium</option>
                <option value={600}>600 — Semi-Bold</option>
              </select>
            </div>

            {/* Font weight heading */}
            <div className="typo-field">
              <label className="typo-label">Heading Font Weight</label>
              <select value={theme.typography.fontWeightHeading}
                onChange={(e) => handleTypo('fontWeightHeading', Number(e.target.value))}>
                <option value={600}>600 — Semi-Bold</option>
                <option value={700}>700 — Bold</option>
                <option value={800}>800 — Extra-Bold</option>
                <option value={900}>900 — Black</option>
              </select>
            </div>

            {/* Heading style */}
            <div className="typo-field">
              <label className="typo-label">Heading Style</label>
              <div className="toggle-btns">
                {['normal', 'italic'].map((s) => (
                  <button key={s}
                    className={`toggle-btn ${theme.typography.fontStyleHeading === s ? 'toggle-btn-active' : ''}`}
                    onClick={() => handleTypo('fontStyleHeading', s)}>
                    {s === 'italic' ? <em>Italic</em> : 'Normal'}
                  </button>
                ))}
              </div>
            </div>

            {/* Body style */}
            <div className="typo-field">
              <label className="typo-label">Body Style</label>
              <div className="toggle-btns">
                {['normal', 'italic'].map((s) => (
                  <button key={s}
                    className={`toggle-btn ${theme.typography.fontStyleBody === s ? 'toggle-btn-active' : ''}`}
                    onClick={() => handleTypo('fontStyleBody', s)}>
                    {s === 'italic' ? <em>Italic</em> : 'Normal'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live preview */}
          <div className="font-preview" style={{
            fontFamily: `'${theme.typography.fontFamily}', Arial, sans-serif`,
            fontWeight: theme.typography.fontWeightBody,
            fontStyle: theme.typography.fontStyleBody,
          }}>
            <p className="font-preview-text" style={{
              fontWeight: theme.typography.fontWeightHeading,
              fontStyle: theme.typography.fontStyleHeading,
              fontSize: theme.typography.fontSizeH2 + 'rem',
            }}>
              Zintex Pharmaceuticals — Preview
            </p>
            <p className="font-preview-sub">
              This is how body text will look with your current settings.
              The quick brown fox jumps over the lazy dog.
            </p>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════
          TAB: LAYOUT
      ══════════════════════════════════════════════════ */}
      {activeTab === 'layout' && (
        <div className="theme-section">
          <h2 className="theme-section-title">📐 Layout & Sizing</h2>
          <p className="theme-section-desc">
            Adjust spacing, border radius, heights and widths across the site.
          </p>

          <div className="layout-grid">
            {[
              { key: 'cardRadius',       label: 'Card Border Radius',     sub: 'Roundness of product/info cards', min: 0, max: 32, unit: 'px' },
              { key: 'btnRadius',        label: 'Button Border Radius',   sub: 'Roundness of all buttons',        min: 0, max: 32, unit: 'px' },
              { key: 'navbarHeight',     label: 'Customer Navbar Height', sub: 'Height of the top navigation bar',min:44,max: 90, unit: 'px' },
              { key: 'sidebarWidth',     label: 'Admin Sidebar Width',    sub: 'Width of the admin left sidebar', min:160,max:320, unit: 'px' },
              { key: 'productImgHeight', label: 'Product Image Height',   sub: 'Height of product image area',    min:100,max:320, unit: 'px' },
              { key: 'containerMaxW',    label: 'Max Container Width',    sub: 'Max width of page content',       min:800,max:1600,unit: 'px' },
            ].map(({ key, label, sub, min, max, unit }) => (
              <div key={key} className="layout-field">
                <p className="layout-field-label">{label}</p>
                <p className="layout-field-sub">{sub}</p>
                <div className="range-row">
                  <input type="range" min={min} max={max} value={theme.layout[key]}
                    onChange={(e) => handleLayout(key, e.target.value)} />
                  <span className="range-val">{theme.layout[key]}{unit}</span>
                </div>
                <input type="number" min={min} max={max} value={theme.layout[key]}
                  onChange={(e) => handleLayout(key, e.target.value)}
                  style={{ marginTop:'0.5rem', width:'90px' }} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════
          TAB: SITE TEXT
      ══════════════════════════════════════════════════ */}
      {activeTab === 'sitetext' && (
        <div className="theme-section">
          <h2 className="theme-section-title">🔤 Site Text</h2>
          <p className="theme-section-desc">
            Change any text shown across the entire website. Changes apply live everywhere.
          </p>

          {/* ── Landing Page ── */}
          <p className="color-group-title" style={{ marginBottom:'0.8rem' }}>LANDING PAGE</p>
          <div className="sitetext-grid" style={{ marginBottom:'2rem' }}>
            {[
              { key: 'siteName',           label: 'Site / Brand Name'               },
              { key: 'siteSubtitle',       label: 'Brand Subtitle (e.g. PVT. LTD.)' },
              { key: 'tagline',            label: 'Tagline'                          },
              { key: 'customerPortalLabel',label: 'Customer Portal Button Label'     },
              { key: 'customerPortalDesc', label: 'Customer Portal Button Desc'      },
              { key: 'adminPortalLabel',   label: 'Admin Portal Button Label'        },
              { key: 'adminPortalDesc',    label: 'Admin Portal Button Desc'         },
              { key: 'footerNote',         label: 'Footer Note'                      },
            ].map(({ key, label }) => (
              <div key={key} className="sitetext-field">
                <label className="sitetext-label">{label}</label>
                <input type="text" value={theme.siteText[key] || ''}
                  onChange={(e) => handleSiteText(key, e.target.value)} />
              </div>
            ))}
            <div className="sitetext-field" style={{ gridColumn:'1 / -1' }}>
              <label className="sitetext-label">Landing Page Description</label>
              <textarea rows={2} value={theme.siteText.landingDesc || ''}
                onChange={(e) => handleSiteText('landingDesc', e.target.value)} />
            </div>
          </div>

          {/* ── Customer Navbar ── */}
          <p className="color-group-title" style={{ marginBottom:'0.8rem' }}>CUSTOMER NAVBAR</p>
          <div className="sitetext-grid" style={{ marginBottom:'2rem' }}>
            {[
              { key: 'customerNavBrand', label: 'Navbar Brand Name'    },
              { key: 'customerNavSub',   label: 'Navbar Sub-brand Text' },
            ].map(({ key, label }) => (
              <div key={key} className="sitetext-field">
                <label className="sitetext-label">{label}</label>
                <input type="text" value={theme.siteText[key] || ''}
                  onChange={(e) => handleSiteText(key, e.target.value)} />
              </div>
            ))}
          </div>

          {/* ── Customer Product Catalogue ── */}
          <p className="color-group-title" style={{ marginBottom:'0.8rem' }}>PRODUCT CATALOGUE PAGE</p>
          <div className="sitetext-grid" style={{ marginBottom:'2rem' }}>
            {[
              { key: 'catalogHeroTag',   label: 'Hero Tag (small badge)'         },
              { key: 'catalogHeroTitle', label: 'Hero Main Title'                },
              { key: 'searchPlaceholder',label: 'Search Bar Placeholder'         },
              { key: 'addToCartBtn',     label: '"Add to Cart" Button Text'       },
              { key: 'viewDetailsBtn',   label: '"View Details" Button Text'      },
              { key: 'inStockLabel',     label: '"In Stock" Label'                },
              { key: 'outOfStockLabel',  label: '"Out of Stock" Label'            },
            ].map(({ key, label }) => (
              <div key={key} className="sitetext-field">
                <label className="sitetext-label">{label}</label>
                <input type="text" value={theme.siteText[key] || ''}
                  onChange={(e) => handleSiteText(key, e.target.value)} />
              </div>
            ))}
            <div className="sitetext-field" style={{ gridColumn:'1 / -1' }}>
              <label className="sitetext-label">Hero Description</label>
              <textarea rows={2} value={theme.siteText.catalogHeroDesc || ''}
                onChange={(e) => handleSiteText('catalogHeroDesc', e.target.value)} />
            </div>
          </div>

          {/* ── Cart / Checkout / Orders ── */}
          <p className="color-group-title" style={{ marginBottom:'0.8rem' }}>CART · CHECKOUT · ORDERS</p>
          <div className="sitetext-grid">
            {[
              { key: 'cartPageTitle',    label: 'Cart Page Title'              },
              { key: 'cartEmptyMsg',     label: 'Cart Empty Message'           },
              { key: 'checkoutPageTitle',label: 'Checkout Page Title'          },
              { key: 'ordersPageTitle',  label: 'My Orders Page Title'         },
              { key: 'ordersEmptyMsg',   label: 'No Orders Message'            },
              { key: 'orderSuccessTitle',label: 'Order Success Title'          },
            ].map(({ key, label }) => (
              <div key={key} className="sitetext-field">
                <label className="sitetext-label">{label}</label>
                <input type="text" value={theme.siteText[key] || ''}
                  onChange={(e) => handleSiteText(key, e.target.value)} />
              </div>
            ))}
            <div className="sitetext-field" style={{ gridColumn:'1 / -1' }}>
              <label className="sitetext-label">Order Success Message</label>
              <textarea rows={2} value={theme.siteText.orderSuccessMsg || ''}
                onChange={(e) => handleSiteText('orderSuccessMsg', e.target.value)} />
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════
          TAB: NAVIGATION TABS
      ══════════════════════════════════════════════════ */}
      {activeTab === 'navtabs' && (
        <div className="theme-section">
          <h2 className="theme-section-title">🧭 Customer Navigation Tabs</h2>
          <p className="theme-section-desc">
            Add, remove, rename, or reorder the tabs shown in the customer navbar.
            Changes take effect immediately.
          </p>

          <div className="navtab-list">
            {theme.navTabs.map((tab, idx) => (
              <div key={tab.id} className="navtab-row">
                <div className="navtab-order-btns">
                  <button className="navtab-order-btn" disabled={idx === 0}
                    onClick={() => moveTab(idx, -1)} title="Move up">▲</button>
                  <button className="navtab-order-btn" disabled={idx === theme.navTabs.length - 1}
                    onClick={() => moveTab(idx, 1)} title="Move down">▼</button>
                </div>

                <div className="navtab-inputs">
                  <input type="text" placeholder="Tab label (e.g. Products)"
                    value={tab.label}
                    onChange={(e) => updateTab(tab.id, 'label', e.target.value)} />
                  <input type="text" placeholder="Path (e.g. /customer/about)"
                    value={tab.path}
                    onChange={(e) => updateTab(tab.id, 'path', e.target.value)} />
                </div>

                <label className="navtab-end-toggle" title="Use exact path matching (needed for index route)">
                  <input type="checkbox" checked={!!tab.end}
                    onChange={(e) => updateTab(tab.id, 'end', e.target.checked)} />
                  Exact
                </label>

                <button className="navtab-del-btn" onClick={() => deleteTab(tab.id)}
                  disabled={theme.navTabs.length <= 1} title="Delete tab">✕</button>
              </div>
            ))}
          </div>

          {/* Add new tab form */}
          <div className="navtab-add-form">
            <h4>➕ Add a New Tab</h4>
            <div className="navtab-add-row">
              <div className="form-group">
                <label className="form-group" style={{ fontSize:'0.82rem', color:'var(--text-mid)' }}>Tab Label</label>
                <input type="text" placeholder="e.g. FAQs"
                  value={newTab.label}
                  onChange={(e) => setNewTab({ ...newTab, label: e.target.value })} />
              </div>
              <div className="form-group">
                <label style={{ fontSize:'0.82rem', color:'var(--text-mid)', display:'block', marginBottom:'0.3rem' }}>Path (route)</label>
                <input type="text" placeholder="e.g. /customer/faqs"
                  value={newTab.path}
                  onChange={(e) => setNewTab({ ...newTab, path: e.target.value })} />
              </div>
              <label className="navtab-end-toggle" style={{ paddingBottom:'0.1rem' }}>
                <input type="checkbox" checked={newTab.end}
                  onChange={(e) => setNewTab({ ...newTab, end: e.target.checked })} />
                Exact match
              </label>
              <button className="btn-primary" onClick={addTab}
                disabled={!newTab.label.trim() || !newTab.path.trim()}>
                Add Tab
              </button>
            </div>
          </div>

          {/* Live preview of how the tabs look */}
          <div style={{ marginTop:'1.5rem', background:'var(--navy)', borderRadius:'var(--card-radius)', padding:'0 1.5rem', display:'flex', alignItems:'center', gap:'0.3rem', overflowX:'auto' }}>
            {theme.navTabs.map((tab) => (
              <span key={tab.id} style={{
                padding:'1rem 0.9rem', fontSize:'0.9rem',
                color:'rgba(255,255,255,0.75)', whiteSpace:'nowrap',
                borderBottom:'2px solid transparent',
              }}>
                {tab.label}
              </span>
            ))}
          </div>
          <p style={{ fontSize:'0.78rem', color:'var(--muted)', marginTop:'0.5rem' }}>
            ↑ Preview of how tabs will appear in the customer navbar
          </p>
        </div>
      )}

      {/* ══════════════════════════════════════════════════
          TAB: PREVIEW
      ══════════════════════════════════════════════════ */}
      {activeTab === 'preview' && (
        <PreviewTab theme={theme} />
      )}

      {saved && (
        <div className="save-toast">✅ Theme saved successfully!</div>
      )}
    </div>
  );
}
