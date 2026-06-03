// ─────────────────────────────────────────────────────────────────
// AppContext.jsx  —  Global state using React Context
//
// React concept: Context lets any component read shared data
// without passing props through every level.
//
// What lives here:
//   • auth        — who is logged in
//   • products    — product catalogue (from localStorage)
//   • orders      — all orders placed (from localStorage)
//   • users       — customer accounts (from localStorage)
//   • content     — editable page text (from localStorage)
//   + helper functions to update each piece of state
// ─────────────────────────────────────────────────────────────────

import { createContext, useContext, useState, useEffect } from 'react';
import { SEED_USERS, SEED_PRODUCTS, SEED_CONTENT, SEED_THEME } from '../data/seedData';

// 1. Create the context object
const AppContext = createContext(null);

// 2. Helper: generate a unique order ID like ZTX-20250402-1A3F
function generateOrderId() {
  const date = new Date();
  const datePart = date.toISOString().slice(0, 10).replace(/-/g, '');
  const rand = Math.random().toString(16).slice(2, 6).toUpperCase();
  return `ZTX-${datePart}-${rand}`;
}

// 3. Provider component — wraps the whole app in App.jsx
export function AppProvider({ children }) {
  // ── Auth state ──────────────────────────────────────────────
  const [auth, setAuth] = useState(() => {
    // Read from sessionStorage so login persists on refresh
    const saved = sessionStorage.getItem('zintex_auth');
    return saved ? JSON.parse(saved) : null;
  });

  // ── Products ─────────────────────────────────────────────────
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('zintex_products');
    if (saved) return JSON.parse(saved);
    // First launch: seed the data
    localStorage.setItem('zintex_products', JSON.stringify(SEED_PRODUCTS));
    return SEED_PRODUCTS;
  });

  // ── Orders ───────────────────────────────────────────────────
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('zintex_orders');
    return saved ? JSON.parse(saved) : [];
  });

  // ── Users ────────────────────────────────────────────────────
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('zintex_users');
    if (saved) return JSON.parse(saved);
    localStorage.setItem('zintex_users', JSON.stringify(SEED_USERS));
    return SEED_USERS;
  });

  // ── Content (editable page sections) ────────────────────────
  const [content, setContent] = useState(() => {
    const saved = localStorage.getItem('zintex_content');
    if (saved) return JSON.parse(saved);
    localStorage.setItem('zintex_content', JSON.stringify(SEED_CONTENT));
    return SEED_CONTENT;
  });

  // ── Theme (colors, typography, layout, siteText, navTabs) ───
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('zintex_theme');
    if (saved) return JSON.parse(saved);
    localStorage.setItem('zintex_theme', JSON.stringify(SEED_THEME));
    return SEED_THEME;
  });

  // ── Cart (keyed per username) ────────────────────────────────
  const getCart = () => {
    if (!auth) return [];
    const saved = localStorage.getItem(`zintex_cart_${auth.username}`);
    return saved ? JSON.parse(saved) : [];
  };
  const [cart, setCartState] = useState(getCart);

  // Re-load cart whenever the logged-in user changes
  useEffect(() => {
    setCartState(getCart());
  }, [auth]);

  // ── Persist state to localStorage whenever it changes ────────
  useEffect(() => {
    localStorage.setItem('zintex_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('zintex_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('zintex_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('zintex_content', JSON.stringify(content));
  }, [content]);

  useEffect(() => {
    localStorage.setItem('zintex_theme', JSON.stringify(theme));
  }, [theme]);

  // Apply CSS variables + typography/layout to :root whenever theme changes
  useEffect(() => {
    const root = document.documentElement;
    const { colors, typography, layout } = theme;
    // Colors
    Object.entries(colors).forEach(([key, val]) => root.style.setProperty(key, val));
    // Typography
    root.style.setProperty('--font-family',        `'${typography.fontFamily}', Arial, sans-serif`);
    root.style.setProperty('--font-size-base',     `${typography.fontSizeBase}px`);
    root.style.setProperty('--font-size-h1',       `${typography.fontSizeH1}rem`);
    root.style.setProperty('--font-size-h2',       `${typography.fontSizeH2}rem`);
    root.style.setProperty('--font-size-h3',       `${typography.fontSizeH3}rem`);
    root.style.setProperty('--font-weight-body',    String(typography.fontWeightBody));
    root.style.setProperty('--font-weight-heading', String(typography.fontWeightHeading));
    root.style.setProperty('--font-style-heading',  typography.fontStyleHeading);
    root.style.setProperty('--font-style-body',     typography.fontStyleBody);
    // Layout
    root.style.setProperty('--card-radius',     `${layout.cardRadius}px`);
    root.style.setProperty('--btn-radius',      `${layout.btnRadius}px`);
    root.style.setProperty('--navbar-height',   `${layout.navbarHeight}px`);
    root.style.setProperty('--sidebar-w',       `${layout.sidebarWidth}px`);
    root.style.setProperty('--product-img-h',   `${layout.productImgHeight}px`);
    root.style.setProperty('--container-max-w', `${layout.containerMaxW}px`);
  }, [theme]);

  useEffect(() => {
    if (auth) sessionStorage.setItem('zintex_auth', JSON.stringify(auth));
    else sessionStorage.removeItem('zintex_auth');
  }, [auth]);

  useEffect(() => {
    if (auth) {
      localStorage.setItem(`zintex_cart_${auth.username}`, JSON.stringify(cart));
    }
  }, [cart, auth]);

  // ═══════════════════════════════════════════════════════════
  // AUTH HELPERS
  // ═══════════════════════════════════════════════════════════
  function login(username, password) {
    const user = users.find(
      (u) => u.username === username && u.password === password
    );
    if (user) {
      setAuth(user);
      return { success: true, role: user.role };
    }
    return { success: false };
  }

  function logout() {
    setAuth(null);
    setCartState([]);
  }

  // ═══════════════════════════════════════════════════════════
  // CART HELPERS
  // ═══════════════════════════════════════════════════════════
  function addToCart(product) {
    setCartState((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        // Already in cart — increase quantity
        return prev.map((i) =>
          i.productId === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          salt: product.salt,
          imageFront: product.imageFront,
          qty: 1,
        },
      ];
    });
  }

  function updateCartQty(productId, qty) {
    if (qty < 1) {
      removeFromCart(productId);
      return;
    }
    setCartState((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, qty } : i))
    );
  }

  function removeFromCart(productId) {
    setCartState((prev) => prev.filter((i) => i.productId !== productId));
  }

  function clearCart() {
    setCartState([]);
  }

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  // ═══════════════════════════════════════════════════════════
  // ORDER HELPERS
  // ═══════════════════════════════════════════════════════════
  function placeOrder(details) {
    const newOrder = {
      orderId: generateOrderId(),
      customerId: auth.id,
      customerUsername: auth.username,
      customerName: auth.name,
      items: cart.map((i) => ({ productId: i.productId, name: i.name, qty: i.qty })),
      ...details,                  // name, address, phone, email, gstn, regNo
      paymentMode: 'cash',
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder.orderId;
  }

  function updateOrderStatus(orderId, status) {
    setOrders((prev) =>
      prev.map((o) => (o.orderId === orderId ? { ...o, status } : o))
    );
  }

  // Orders for the currently logged-in customer
  const myOrders = auth
    ? orders.filter((o) => o.customerUsername === auth.username)
    : [];

  // ═══════════════════════════════════════════════════════════
  // PRODUCT HELPERS (admin)
  // ═══════════════════════════════════════════════════════════
  function addProduct(product) {
    const newProduct = { ...product, id: 'p' + Date.now() };
    setProducts((prev) => [...prev, newProduct]);
  }

  function updateProduct(id, updates) {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  }

  function deleteProduct(id) {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  // ═══════════════════════════════════════════════════════════
  // USER HELPERS (admin)
  // ═══════════════════════════════════════════════════════════
  function addUser(user) {
    const newUser = { ...user, id: 'u' + Date.now(), role: 'customer' };
    setUsers((prev) => [...prev, newUser]);
  }

  function updateUser(id, updates) {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...updates } : u))
    );
  }

  function deleteUser(id) {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  }

  // ═══════════════════════════════════════════════════════════
  // CONTENT HELPER (admin)
  // ═══════════════════════════════════════════════════════════
  function updateContent(section, updates) {
    setContent((prev) => ({
      ...prev,
      [section]: { ...prev[section], ...updates },
    }));
  }

  // ═══════════════════════════════════════════════════════════
  // THEME HELPERS (admin)
  // ═══════════════════════════════════════════════════════════
  function updateTheme(section, updates) {
    setTheme((prev) => ({
      ...prev,
      [section]: Array.isArray(updates)
        ? updates
        : { ...prev[section], ...updates },
    }));
  }

  function resetTheme() {
    setTheme(SEED_THEME);
  }

  // 4. Everything the rest of the app can access
  const value = {
    auth, login, logout,
    products, addProduct, updateProduct, deleteProduct,
    orders, updateOrderStatus, myOrders,
    users, addUser, updateUser, deleteUser,
    cart, cartCount, addToCart, updateCartQty, removeFromCart, clearCart,
    placeOrder,
    content, updateContent,
    theme, updateTheme, resetTheme,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// 5. Custom hook — any component just writes: const { auth, cart } = useApp();
export function useApp() {
  return useContext(AppContext);
}
