import React, { useState, useContext, createContext } from 'react';
import { photo } from './data.js';
import { inr } from './logic.js';

export const AppCtx = createContext(null);
export const useApp = () => useContext(AppCtx);

// In the hosted artifact, outside images are blocked, so go straight to illustrated tiles.
const NO_PHOTOS = typeof window !== 'undefined' && !!window.__BB_NO_PHOTOS__;

const P = {
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  bowl: 'M3 11h18a9 9 0 0 1-18 0Zm4-4c0-1.5 1-2 1-3m4 3c0-1.5 1-2 1-3m4 3c0-1.5 1-2 1-3',
  users: 'M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19m16 0v-1.5a3.5 3.5 0 0 0-2.5-3.35M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7m5-6.85a3.5 3.5 0 0 1 0 6.7',
  tag: 'M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9zM8 8h.01',
  spark: 'M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5m7 7L18 18M6 18l2.5-2.5m7-7L18 6',
  chart: 'M4 20V10m6 10V4m6 16v-7m4 7H2',
  cart: 'M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.76L21 8H6.2M9 20.5h.01M18 20.5h.01',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14m10 3-5-5',
  pin: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21m0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',
  star: 'm12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18m0-13v4l3 2',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  x: 'M6 6l12 12M18 6 6 18',
  trash: 'M4 7h16M10 11v6m4-6v6M6 7l1 13h10l1-13M9 7V4h6v3',
  moon: 'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8m0-14v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  check: 'm5 12 5 5 9-10',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  back: 'M19 12H5m6 6-6-6 6-6',
  play: 'M7 4v16l13-8z',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  gift: 'M4 11h16v9H4zM2 7h20v4H2zm10 0v13M12 7S10.5 3 8 3a2 2 0 0 0 0 4m4 0s1.5-4 4-4a2 2 0 0 1 0 4',
  bulb: 'M9 18h6m-5 3h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3',
  info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18m0-5v-4m0-4h.01',
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7z',
  wallet: 'M3 7a2 2 0 0 1 2-2h13v4M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2m14 7h.01',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  bookmark: 'M6 3h12v18l-6-4-6 4z',
  chev: 'm9 6 6 6-6 6',
  down: 'm6 9 6 6 6-6',
};

export function Icon({ name, size = 18, fill = false, className = '', style }) {
  return (
    <svg className={'ico ' + className} style={style} width={size} height={size} viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'}
      stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={P[name]} />
    </svg>
  );
}

// Logo: a plate-shaped disc with a pixel-stepped "bite" taken out of it.
export function LogoMark({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="logo-mark">
      <defs>
        <linearGradient id="bbg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--accent-2)" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
        <mask id="bbm">
          <rect width="40" height="40" fill="#fff" />
          <path d="M26 2h14v20h-4v-4h-4v-4h-3v-4h-3z" fill="#000" />
        </mask>
      </defs>
      <circle cx="19" cy="21" r="17" fill="url(#bbg)" mask="url(#bbm)" />
      <circle cx="19" cy="21" r="9.5" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2" mask="url(#bbm)" />
      <rect x="31" y="3" width="3" height="3" rx=".6" fill="var(--accent)" />
      <rect x="35.5" y="7.5" width="2.5" height="2.5" rx=".5" fill="var(--accent)" opacity=".6" />
    </svg>
  );
}

export function Logo({ onClick }) {
  return (
    <button className="logo" onClick={onClick} aria-label="Bytes & Bites home">
      <LogoMark />
      <span className="logo-word">Bytes<span className="amp">&amp;</span>Bites</span>
    </button>
  );
}

const TONES = { 'North Indian': 'saffron', 'South Indian': 'leaf', Biryani: 'saffron', Chinese: 'chili', 'Street Food': 'chili', Pizza: 'tomato', 'Fast Food': 'tomato', Healthy: 'leaf', 'Desserts & Drinks': 'cocoa' };

export function FoodImg({ item, className = '', w }) {
  const [failed, setFailed] = useState(NO_PHOTOS || !item.img);
  const tone = item.tone || TONES[item.cuisine] || 'saffron';
  if (failed) {
    return (
      <div className={'food-ph tone-' + tone + ' ' + className} role="img" aria-label={item.name || item.title}>
        <span className="ph-plate"><span className="ph-emoji">{item.emoji || '🍽️'}</span></span>
      </div>
    );
  }
  return <img className={'food-img ' + className} src={photo(item.img, w)} alt={item.name || item.title} loading="lazy" onError={() => setFailed(true)} />;
}

export const VegMark = ({ veg }) => (
  <span className={'vegmark ' + (veg ? 'veg' : 'nonveg')} title={veg ? 'Vegetarian' : 'Non-vegetarian'} aria-label={veg ? 'Vegetarian' : 'Non-vegetarian'}><i /></span>
);

export const Rating = ({ value }) => (
  <span className="rating"><Icon name="star" size={12} fill />{value.toFixed(1)}</span>
);

export function QtyControl({ qty, onInc, onDec, small }) {
  return (
    <div className={'qty' + (small ? ' qty-sm' : '')}>
      <button onClick={onDec} aria-label="Decrease quantity"><Icon name="minus" size={14} /></button>
      <span aria-live="polite">{qty}</span>
      <button onClick={onInc} aria-label="Increase quantity"><Icon name="plus" size={14} /></button>
    </div>
  );
}

export function AddButton({ meal }) {
  const { cart, addToCart, setQty } = useApp();
  const line = cart.find(l => l.id === meal.id);
  if (line) return <QtyControl small qty={line.qty} onInc={() => setQty(meal.id, line.qty + 1)} onDec={() => setQty(meal.id, line.qty - 1)} />;
  return <button className="btn-add" onClick={() => addToCart(meal.id)}><Icon name="plus" size={14} />Add</button>;
}

export function FoodCard({ meal, compact }) {
  const off = meal.original ? Math.round((1 - meal.price / meal.original) * 100) : 0;
  return (
    <article className={'food-card' + (compact ? ' compact' : '')}>
      <div className="food-media">
        <FoodImg item={meal} />
        {meal.original ? <span className="deal-badge">{off}% off · student deal</span> : meal.badge ? <span className="deal-badge alt">{meal.badge}</span> : null}
        <span className="eta"><Icon name="clock" size={12} />{meal.time} min</span>
      </div>
      <div className="food-body">
        <div className="food-top">
          <VegMark veg={meal.veg} />
          <h3>{meal.name}</h3>
        </div>
        <p className="food-rest">{meal.restaurant} · <Rating value={meal.rating} /></p>
        <div className="food-foot">
          <div className="price">
            <strong>{inr(meal.price)}</strong>
            {meal.original && <s>{inr(meal.original)}</s>}
            {meal.serves > 1 && <em>{inr(meal.price / meal.serves)}/person</em>}
          </div>
          <AddButton meal={meal} />
        </div>
      </div>
    </article>
  );
}

export function SkeletonCard() {
  return (
    <div className="food-card skel" aria-hidden="true">
      <div className="food-media shimmer" />
      <div className="food-body"><div className="sk-line shimmer w70" /><div className="sk-line shimmer w40" /><div className="sk-line shimmer w50" /></div>
    </div>
  );
}

export function SectionHead({ eyebrow, title, action, onAction, sub }) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {sub && <p className="section-sub">{sub}</p>}
      </div>
      {action && <button className="link-btn" onClick={onAction}>{action}<Icon name="arrow" size={15} /></button>}
    </div>
  );
}

export function Empty({ icon = 'bowl', title, text, action, onAction }) {
  return (
    <div className="empty">
      <span className="empty-ico"><Icon name={icon} size={28} /></span>
      <h3>{title}</h3>
      <p>{text}</p>
      {action && <button className="btn btn-primary" onClick={onAction}>{action}</button>}
    </div>
  );
}

export function SimNote({ children }) {
  return <p className="sim-note"><Icon name="info" size={14} />{children}</p>;
}

export function BudgetPicker({ value, onChange, budgets, large }) {
  return (
    <div className={'budget-picker' + (large ? ' large' : '')} role="radiogroup" aria-label="Budget per meal">
      {budgets.map(b => (
        <button key={b} role="radio" aria-checked={value === b} className={value === b ? 'on' : ''} onClick={() => onChange(b)}>
          <span className="bp-label">under</span>{inr(b)}
        </button>
      ))}
    </div>
  );
}
