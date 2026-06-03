// ─────────────────────────────────────────────
// SEED DATA  — loaded once into localStorage
// on first launch so the app has something to show.
// ─────────────────────────────────────────────

export const SEED_USERS = [
  {
    id: 'u1',
    username: 'moddy',
    password: 'moddy',
    role: 'customer',
    name: 'Modassir Ahmad',
    email: 'moddy@zintex.in',
    phone: '9000000001',
  },
  {
    id: 'u2',
    username: 'admin',
    password: 'admin',
    role: 'admin',
    name: 'Zintex Admin',
    email: 'admin@zintex.in',
    phone: '9000000002',
  },
];

export const SEED_PRODUCTS = [
  {
    id: 'p1',
    name: 'Amoxizin-CV 625',
    salt: 'Amoxycillin + Clavulanic Acid',
    category: 'tablet',
    description:
      'Broad-spectrum antibiotic combination used to treat bacterial infections of the lungs, ear, urinary tract, skin, and soft tissue.',
    imageFront: '/images/amoxizin-cv/amozin-cv-front.avif',
    imageBack: '/images/amoxizin-cv/amozin-cv-back.avif',
    isRx: true,
    inStock: true,
    stock: 500,
    detailPage: 'product-amoxizin-cv.html',
  },
  {
    id: 'p2',
    name: 'Pantazin 40',
    salt: 'Pantoprazole 40mg',
    category: 'tablet',
    description:
      'Proton pump inhibitor (PPI) for treating heartburn, acid reflux, GERD, and peptic ulcer disease. Reduces stomach acid production.',
    imageFront: '/images/pantazin/pantazin-front.avif',
    imageBack: '/images/pantazin/pantazin-back.avif',
    isRx: true,
    inStock: true,
    stock: 800,
    detailPage: 'product-pantazin.html',
  },
  {
    id: 'p3',
    name: 'Lovocetzin-M',
    salt: 'Levocetirizine + Montelukast',
    category: 'tablet',
    description:
      'Combination antihistamine + leukotriene antagonist for allergic symptoms — runny nose, sneezing, watery eyes, and nasal congestion.',
    imageFront: '/images/Lovocetzin-M /Lovocetzin-M-front.avif',
    imageBack: null,
    isRx: true,
    inStock: true,
    stock: 600,
    detailPage: 'product-lovocetzin-m.html',
  },
  {
    id: 'p4',
    name: 'Cefixzin-200 DT',
    salt: 'Cefixime 200mg (Dispersible)',
    category: 'tablet',
    description:
      'Third-generation cephalosporin antibiotic for respiratory, urinary tract, ear, sinus, and throat infections. Dispersible tablet — dissolve in water before taking.',
    imageFront: '/images/Cefixzin-200/Cefixzin-200-front.avif',
    imageBack: '/images/Cefixzin-200/Cefixzin-200-back.avif',
    isRx: true,
    inStock: true,
    stock: 400,
    detailPage: 'product-cefixzin-200.html',
  },
  {
    id: 'p5',
    name: 'Refadol 500',
    salt: 'Paracetamol 500mg',
    category: 'tablet',
    description:
      'Analgesic and antipyretic for headache, migraine, toothache, fever, period pain, muscle aches, and common cold. OTC — no prescription required.',
    imageFront: '/images/refadol-500/refadol-500-front.avif',
    imageBack: null,
    isRx: false,
    inStock: true,
    stock: 1200,
    detailPage: 'product-refadol-500.html',
  },
];

export const SEED_THEME = {
  colors: {
    '--navy':       '#0d2137',
    '--navy-mid':   '#0f2d4a',
    '--navy-light': '#1a3a5c',
    '--teal':       '#00c896',
    '--teal-dark':  '#00a87e',
    '--blue-btn':   '#1a4a7a',
    '--light-bg':   '#f4f9ff',
    '--border':     '#dce8f5',
    '--white':      '#ffffff',
    '--muted':      '#6b8299',
    '--text-dark':  '#1a2e40',
    '--text-mid':   '#3d5a73',
    '--error':      '#e53e3e',
    '--success':    '#00a87e',
  },
  typography: {
    fontFamily:         'Segoe UI',
    fontSizeBase:       15,
    fontSizeH1:         2.2,
    fontSizeH2:         1.6,
    fontSizeH3:         1.15,
    fontWeightBody:     400,
    fontWeightHeading:  800,
    fontStyleHeading:   'normal',
    fontStyleBody:      'normal',
  },
  layout: {
    cardRadius:      16,
    btnRadius:       10,
    navbarHeight:    64,
    sidebarWidth:    240,
    productImgHeight:190,
    containerMaxW:   1200,
  },
  siteText: {
    siteName:             'Zintex Pharmaceuticals',
    siteSubtitle:         'PVT. LTD.',
    tagline:              'Delivering Quality. Empowering Healthcare.',
    landingDesc:          "India's trusted B2B pharmaceutical partner — authentic formulations, compliant supply chains, and bulk ordering made simple.",
    customerPortalLabel:  'Customer Portal',
    customerPortalDesc:   'Browse & order medicines',
    adminPortalLabel:     'Admin Portal',
    adminPortalDesc:      'Manage products & orders',
    footerNote:           'Zintex Pharmaceuticals Pvt. Ltd. · For authorised distributors only',
    customerNavBrand:     'Zintex',
    customerNavSub:       'Pharmaceuticals',
    // ── Customer portal page texts ──
    catalogHeroTag:       'OUR CATALOGUE',
    catalogHeroTitle:     'Medicine Product Catalogue',
    catalogHeroDesc:      'Browse our complete range of pharmaceutical SKUs. Authentic, compliant, and available for bulk B2B ordering.',
    searchPlaceholder:    'Search by medicine name or brand…',
    addToCartBtn:         '+ Add to Cart',
    viewDetailsBtn:       'View Details',
    inStockLabel:         '✓ In Stock',
    outOfStockLabel:      '✗ Out of Stock',
    cartPageTitle:        'Your Cart',
    cartEmptyMsg:         'Your cart is empty.',
    checkoutPageTitle:    'Complete Your Order',
    ordersPageTitle:      'My Orders',
    ordersEmptyMsg:       'You have not placed any orders yet.',
    orderSuccessTitle:    'Order Placed!',
    orderSuccessMsg:      'Your order has been received. Our team will contact you to confirm.',
  },
  navTabs: [
    { id: 'tab-1', label: 'Products',   path: '/customer',         end: true  },
    { id: 'tab-2', label: 'My Orders',  path: '/customer/orders',  end: false },
    { id: 'tab-3', label: 'About Us',   path: '/customer/about',   end: false },
    { id: 'tab-4', label: 'Contact Us', path: '/customer/contact', end: false },
  ],
};

export const SEED_CONTENT = {
  about: {
    hero: 'Advancing Healthcare, One Medicine at a Time',
    tagline:
      'Dedicated to developing, manufacturing, and marketing a broad spectrum of pharmaceutical formulations across key therapeutic areas.',
    mission:
      'At Zintex Pharma, our mission is to enhance the quality of life globally by offering effective, accessible, and affordable medicines. Driven by innovation and a deep understanding of human well-being.',
    vision:
      'Zintex Pharma envisions becoming a globally recognised pharmaceutical leader by delivering world-class medicines and innovative therapeutic solutions tailored to diverse medical needs.',
  },
  contact: {
    address: '123 Pharma Industrial Area, Hyderabad, Telangana - 500032',
    phone: '+91 40 1234 5678',
    email: 'enquiry@zintexpharma.com',
  },
};
