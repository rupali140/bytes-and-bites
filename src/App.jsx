import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { AppCtx, useApp, Icon, Logo, LogoMark } from './components.jsx';
import { CAMPUSES, CONFIG, DEMO_GROUP, mealById, PEOPLE } from './data.js';
import { cartTotals, groupTotals, recommend, inr } from './logic.js';
import Home from './pages/Home.jsx';
import Meals from './pages/Meals.jsx';
import Together from './pages/Together.jsx';
import Deals from './pages/Deals.jsx';
import ByteAI from './pages/ByteAI.jsx';
import Cart from './pages/Cart.jsx';
import Savings from './pages/Savings.jsx';
import Pitch from './pages/Pitch.jsx';
import DemoGuide from './pages/DemoGuide.jsx';

export const VIEWS = {
  home: { label: 'Home', icon: 'home' },
  meals: { label: 'Budget Meals', short: 'Meals', icon: 'bowl' },
  together: { label: 'Bite Together', short: 'Together', icon: 'users' },
  deals: { label: 'Student Deals', short: 'Deals', icon: 'tag' },
  'byte-ai': { label: 'Byte AI', icon: 'spark' },
  savings: { label: 'My Savings', short: 'Savings', icon: 'chart' },
  cart: { label: 'Cart', icon: 'cart' },
  pitch: { label: 'The Pitch', icon: 'bulb' },
};
const NAV = ['home', 'meals', 'together', 'deals', 'byte-ai', 'savings'];
const MOBILE_NAV = ['home', 'meals', 'together', 'byte-ai'];

const readHash = () => {
  const h = (typeof location !== 'undefined' ? location.hash : '').replace('#', '');
  return VIEWS[h] ? h : 'home';
};
const safeGet = k => { try { return localStorage.getItem(k); } catch { return null; } };
const safeSet = (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage unavailable */ } };

const freshGroup = () => ({ ...DEMO_GROUP, members: DEMO_GROUP.members.map(m => ({ ...m, items: m.items.map(i => ({ ...i })) })), invite: null, mode: 'demo' });
export const DEFAULT_FILTERS = { diet: 'all', cuisines: [], maxPrice: null, maxTime: 0, sort: 'recommended' };
export const DEFAULT_AI = { budget: 150, diet: 'veg', craving: 'filling', meal: 'lunch', mode: 'solo' };

export default function App() {
  const [view, setView] = useState(readHash);
  const [theme, setTheme] = useState(() => safeGet('bb-theme'));
  const [campus, setCampus] = useState(CAMPUSES[0]);
  const [budget, setBudgetState] = useState(200);
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [cart, setCart] = useState([]);
  const [code, setCode] = useState('');
  const [group, setGroup] = useState(freshGroup);
  const [orders, setOrders] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);
  const [placing, setPlacing] = useState(false);
  const [savedDeals, setSavedDeals] = useState([]);
  const [aiInput, setAiInput] = useState(DEFAULT_AI);
  const [aiResults, setAiResults] = useState(() => recommend(DEFAULT_AI));
  const [aiThinking, setAiThinking] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [more, setMore] = useState(false);
  const [demo, setDemo] = useState({ open: false, step: 0 });
  const toastId = useRef(0);

  // theme
  useEffect(() => {
    const root = document.documentElement;
    if (theme) root.setAttribute('data-theme', theme); else root.removeAttribute('data-theme');
    if (theme) safeSet('bb-theme', theme);
  }, [theme]);
  const isDark = theme ? theme === 'dark' : (typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches);
  const toggleTheme = () => setTheme(isDark ? 'light' : 'dark');

  // hash routing
  useEffect(() => {
    const on = () => { setView(readHash()); setMore(false); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const go = useCallback((v, focusId) => {
    setMore(false);
    if (v !== readHash()) { location.hash = v; } else setView(v);
    setView(v);
    if (focusId) {
      setTimeout(() => {
        const el = document.getElementById(focusId);
        if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }
      }, 220);
    } else window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }, []);

  const toast = useCallback((msg, kind = 'ok') => {
    const id = ++toastId.current;
    setToasts(t => [...t.slice(-2), { id, msg, kind }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 2600);
  }, []);

  const setBudget = b => { setBudgetState(b); setFilters(f => ({ ...f, maxPrice: null })); };

  // cart
  const addToCart = useCallback((id, n = 1, silent) => {
    setCart(c => c.find(l => l.id === id) ? c.map(l => l.id === id ? { ...l, qty: l.qty + n } : l) : [...c, { id, qty: n }]);
    if (!silent) toast(`${mealById(id)?.name} added to cart`);
  }, [toast]);
  const setQty = (id, q) => setCart(c => q <= 0 ? c.filter(l => l.id !== id) : c.map(l => l.id === id ? { ...l, qty: q } : l));
  const totals = useMemo(() => cartTotals(cart, code), [cart, code]);

  const placeOrder = (payment) => {
    if (!cart.length || placing) return;
    setPlacing(true);
    setTimeout(() => {
      const t = cartTotals(cart, code);
      const order = {
        id: 'BB' + Math.floor(100000 + Math.random() * 900000), date: 'Today',
        title: t.lines.length === 1 ? t.lines[0].meal.name : `${t.lines[0].meal.name} + ${t.lines.length - 1} more`,
        type: t.dealSavings > 0 || t.codeDiscount > 0 ? 'Deal' : 'Solo', total: t.total, saved: t.totalSaved,
        items: t.count, payment, eta: Math.max(...t.lines.map(l => l.meal.time)) + 5,
        dealsUsed: t.lines.filter(l => l.meal.original).length + (t.codeDiscount ? 1 : 0),
        breakdown: { deals: t.dealSavings, codes: t.codeDiscount, delivery: t.deliveryWaived ? 30 : 0, group: 0 },
      };
      setOrders(o => [order, ...o]);
      setLastOrder(order);
      setCart([]); setCode(''); setPlacing(false);
    }, 1300);
  };

  // group
  const gTotals = useMemo(() => groupTotals(group.members), [group.members]);
  const updateMember = (pid, fn) => setGroup(g => ({ ...g, members: g.members.map(m => m.id === pid ? fn(m) : m) }));
  const groupApi = {
    reset: () => { setGroup(freshGroup()); },
    create: (name, restaurantId) => setGroup({ name, restaurantId, members: [{ id: 'p0', name: CONFIG.demoUser, you: true, items: [] }], invite: null, mode: 'new' }),
    setRestaurant: rid => setGroup(g => ({ ...g, restaurantId: rid, members: g.members.map(m => ({ ...m, items: [] })) })),
    addMember: name => {
      const clean = name.trim();
      if (!clean) return;
      setGroup(g => ({ ...g, members: [...g.members, { id: 'p' + Date.now() + Math.random().toString(36).slice(2, 5), name: clean, items: [] }] }));
      toast(`${clean} joined the group (simulated)`);
    },
    addRandom: () => {
      const taken = new Set(group.members.map(m => m.name));
      const name = PEOPLE.find(p => !taken.has(p)) || 'Friend ' + (group.members.length + 1);
      groupApi.addMember(name);
      return name;
    },
    removeMember: pid => setGroup(g => ({ ...g, members: g.members.filter(m => m.id !== pid) })),
    addItem: (pid, mealId) => updateMember(pid, m => ({ ...m, items: m.items.find(i => i.mealId === mealId) ? m.items.map(i => i.mealId === mealId ? { ...i, qty: i.qty + 1 } : i) : [...m.items, { mealId, qty: 1 }] })),
    setItemQty: (pid, mealId, q) => updateMember(pid, m => ({ ...m, items: q <= 0 ? m.items.filter(i => i.mealId !== mealId) : m.items.map(i => i.mealId === mealId ? { ...i, qty: q } : i) })),
    invite: () => {
      const slug = group.name.split(/\s+/).map(w => w[0]).join('').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4) || 'GRP';
      const link = `bytesandbites.demo/join/${slug}-${Math.floor(1000 + Math.random() * 9000)}`;
      setGroup(g => ({ ...g, invite: link }));
      return link;
    },
    place: () => {
      const you = gTotals.people.find(p => p.you);
      const order = {
        id: 'BBG' + Math.floor(10000 + Math.random() * 90000), date: 'Today', title: group.name, type: 'Group',
        total: you ? you.share : 0, saved: you ? Math.round(you.saved) : 0, items: you ? you.items.reduce((s, i) => s + i.qty, 0) : 0,
        dealsUsed: 0, breakdown: { deals: 0, codes: 0, delivery: 0, group: you ? Math.round(you.saved) : 0 },
        groupTotal: gTotals.total, groupSaved: gTotals.saved, people: gTotals.active,
      };
      setOrders(o => [order, ...o]);
      return order;
    },
  };

  const runAI = (input = aiInput) => {
    setAiInput(input);
    setAiThinking(true);
    setTimeout(() => { setAiResults(recommend(input)); setAiThinking(false); }, 1100);
  };

  const ctx = {
    view, go, toast, campus, setCampus, budget, setBudget, query, setQuery, filters, setFilters,
    cart, addToCart, setQty, code, setCode, totals, placeOrder, placing, lastOrder, setLastOrder,
    group, setGroup, groupApi, gTotals, orders, savedDeals, setSavedDeals,
    aiInput, setAiInput, aiResults, aiThinking, runAI, demo, setDemo, isDark, toggleTheme,
  };

  const Page = { home: Home, meals: Meals, together: Together, deals: Deals, 'byte-ai': ByteAI, cart: Cart, savings: Savings, pitch: Pitch }[view];

  return (
    <AppCtx.Provider value={ctx}>
      <div className="app">
        <div className="concept-bar"><div className="wrap">
          <span><strong>Concept prototype</strong> for {CONFIG.event}. Not affiliated with Swiggy. No real orders or payments.</span>
        </div></div>
        <Header />
        <main className="main" key={view}>
          <Page />
        </main>
        <Footer />
        <nav className="bottom-nav" aria-label="Primary">
          {MOBILE_NAV.map(v => (
            <button key={v} className={view === v ? 'on' : ''} onClick={() => go(v)}>
              <Icon name={VIEWS[v].icon} size={21} /><span>{VIEWS[v].short || VIEWS[v].label}</span>
            </button>
          ))}
          <button className={more || ['deals', 'savings', 'pitch'].includes(view) ? 'on' : ''} onClick={() => setMore(!more)}>
            <Icon name="more" size={21} /><span>More</span>
          </button>
        </nav>
        {more && (
          <div className="sheet-backdrop" onClick={() => setMore(false)}>
            <div className="sheet" onClick={e => e.stopPropagation()}>
              <div className="sheet-grip" />
              {['deals', 'savings', 'cart', 'pitch'].map(v => (
                <button key={v} className="sheet-item" onClick={() => go(v)}>
                  <Icon name={VIEWS[v].icon} size={20} />{VIEWS[v].label}
                  {v === 'cart' && totals.count > 0 && <span className="pill">{totals.count}</span>}
                  <Icon name="chev" size={16} className="sheet-chev" />
                </button>
              ))}
              <button className="sheet-item" onClick={toggleTheme}><Icon name={isDark ? 'sun' : 'moon'} size={20} />{isDark ? 'Light mode' : 'Dark mode'}</button>
            </div>
          </div>
        )}
        <div className="toasts" aria-live="polite">
          {toasts.map(t => <div key={t.id} className={'toast ' + t.kind}><Icon name="check" size={16} />{t.msg}</div>)}
        </div>
        <DemoGuide />
      </div>
    </AppCtx.Provider>
  );
}

function Header() {
  const { query, setQuery, go, campus, setCampus, toast, toggleTheme, isDark, totals, view, demo, setDemo } = useApp();
  const [profile, setProfile] = useState(false);
  const [q, setQ] = useState(query);
  useEffect(() => { setProfile(false); }, [view]);
  useEffect(() => { setQ(query); }, [query]);
  const submit = e => { e.preventDefault(); setQuery(q.trim()); go('meals'); };
  return (
    <header className="header">
      <div className="wrap header-row">
        <Logo onClick={() => go('home')} />
        <label className="campus">
          <Icon name="pin" size={16} />
          <span className="sr-only">Campus</span>
          <select id="campus-select" value={campus} onChange={e => { setCampus(e.target.value); toast(`Showing restaurants near ${e.target.value}`); }}>
            {CAMPUSES.map(c => <option key={c}>{c}</option>)}
          </select>
          <Icon name="down" size={14} />
        </label>
        <form className="search" onSubmit={submit} role="search">
          <Icon name="search" size={17} />
          <input id="search-input" value={q} onChange={e => setQ(e.target.value)} placeholder="Search biryani, momos, Tiffin Theory…" aria-label="Search meals and restaurants" />
          {q && <button type="button" className="search-clear" aria-label="Clear search" onClick={() => { setQ(''); setQuery(''); }}><Icon name="x" size={14} /></button>}
        </form>
        <div className="header-actions">
          <button className="icon-btn" onClick={toggleTheme} aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}><Icon name={isDark ? 'sun' : 'moon'} /></button>
          <div className="profile-wrap">
            <button className="avatar-btn" onClick={() => setProfile(!profile)} aria-label="Profile" aria-expanded={profile}>{CONFIG.demoUser[0]}</button>
            {profile && (
              <div className="menu" role="menu">
                <div className="menu-head"><span className="avatar-btn static">{CONFIG.demoUser[0]}</span><div><strong>{CONFIG.demoUser}</strong><small>Demo student profile</small></div></div>
                <button role="menuitem" onClick={() => go('savings')}><Icon name="chart" size={16} />My Savings</button>
                <button role="menuitem" onClick={() => go('together')}><Icon name="users" size={16} />My group orders</button>
                <button role="menuitem" onClick={() => { setProfile(false); setDemo({ open: true, step: demo.step }); }}><Icon name="play" size={16} />Guided demo</button>
                <p className="menu-note">No sign-in in this prototype.</p>
              </div>
            )}
          </div>
          <button className="cart-btn" onClick={() => go('cart')} aria-label={`Cart, ${totals.count} items`}>
            <Icon name="cart" size={19} /><span className="cart-label">Cart</span>
            {totals.count > 0 && <span className="cart-count" key={totals.count}>{totals.count}</span>}
          </button>
        </div>
      </div>
      <nav className="wrap nav-row" aria-label="Sections">
        {NAV.map(v => (
          <button key={v} className={'nav-link' + (view === v ? ' on' : '')} onClick={() => go(v)}>
            <Icon name={VIEWS[v].icon} size={16} />{VIEWS[v].label}
          </button>
        ))}
        <button className={'nav-link pitch-link' + (view === 'pitch' ? ' on' : '')} onClick={() => go('pitch')}><Icon name="bulb" size={16} />The Pitch</button>
      </nav>
    </header>
  );
}

function Footer() {
  const { go } = useApp();
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <div className="footer-brand"><LogoMark size={28} /><strong>Bytes &amp; Bites</strong></div>
          <p className="footer-tag">Smart eating. Student savings.</p>
          <p className="footer-credit">{CONFIG.credit}</p>
        </div>
        <div className="footer-links">
          {['home', 'meals', 'together', 'deals', 'byte-ai', 'savings', 'pitch'].map(v => <button key={v} onClick={() => go(v)}>{VIEWS[v].label}</button>)}
        </div>
        <p className="footer-note">
          Built as a concept entry for {CONFIG.event}. Bytes &amp; Bites is not an official Swiggy product and has no live integration.
          Restaurants, campuses, prices, deals and savings shown are simulated demo data. No real orders are placed and no payments are processed.
        </p>
      </div>
    </footer>
  );
}
