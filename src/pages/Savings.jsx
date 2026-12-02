import React, { useState } from 'react';
import { useApp, Icon, SimNote } from '../components.jsx';
import { SAVINGS_HISTORY, PAST_ORDERS } from '../data.js';
import { inr } from '../logic.js';

const BASE_SOURCES = { deals: 702, group: 486, codes: 140, delivery: 80 };

export default function Savings() {
  const { orders, go } = useApp();
  const [hover, setHover] = useState(null);
  const sessSaved = orders.reduce((s, o) => s + o.saved, 0);
  const history = SAVINGS_HISTORY.map((h, i) => i === SAVINGS_HISTORY.length - 1 ? { ...h, saved: h.saved + sessSaved, orders: h.orders + orders.length } : h);
  const totalSaved = history.reduce((s, h) => s + h.saved, 0);
  const totalOrders = history.reduce((s, h) => s + h.orders, 0);
  const groupOrders = 14 + orders.filter(o => o.type === 'Group').length;
  const dealsUsed = 23 + orders.reduce((s, o) => s + (o.dealsUsed || 0), 0);
  const src = { ...BASE_SOURCES };
  orders.forEach(o => { Object.keys(src).forEach(k => { src[k] += o.breakdown?.[k] || 0; }); });
  const srcTotal = Object.values(src).reduce((a, b) => a + b, 0);
  const all = [...orders.map(o => ({ ...o, fresh: true })), ...PAST_ORDERS];

  // chart geometry
  const W = 560, H = 240, pl = 44, pr = 12, pt = 18, pb = 30;
  const max = Math.max(400, Math.ceil(Math.max(...history.map(h => h.saved)) / 100) * 100);
  const ticks = [0, max / 4, max / 2, (3 * max) / 4, max];
  const bw = (W - pl - pr) / history.length;
  const y = v => pt + (H - pt - pb) * (1 - v / max);

  return (
    <div className="wrap page">
      <header className="page-head with-actions">
        <div>
          <p className="eyebrow">My Savings</p>
          <h1>You've saved {inr(totalSaved)} since June</h1>
          <p className="page-sub">Every student deal, offer code and group order adds up here.</p>
        </div>
        <span className="tag-demo big">Demo data · simulated</span>
      </header>

      <div className="kpis">
        <div className="kpi accent"><small>Total money saved</small><strong>{inr(totalSaved)}</strong><span>{sessSaved > 0 ? `+${inr(sessSaved)} today` : 'about ' + inr(totalSaved / 6) + ' a month'}</span></div>
        <div className="kpi"><small>Orders placed</small><strong>{totalOrders}</strong><span>{inr(totalSaved / totalOrders)} saved per order</span></div>
        <div className="kpi"><small>Group orders</small><strong>{groupOrders}</strong><span>Bite Together</span></div>
        <div className="kpi"><small>Deals used</small><strong>{dealsUsed}</strong><span>codes and student deals</span></div>
      </div>

      <div className="savings-grid">
        <section className="panel chart-panel">
          <div className="chart-head"><h2 className="h-sm">Savings by month</h2><small>{hover !== null ? `${history[hover].month}: ${inr(history[hover].saved)} saved over ${history[hover].orders} orders` : 'Hover or tap a bar'}</small></div>
          <div className="chart-scroll">
            <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-label="Bar chart of money saved per month, June to November">
              {ticks.map(t => (
                <g key={t}>
                  <line x1={pl} x2={W - pr} y1={y(t)} y2={y(t)} className="grid" />
                  <text x={pl - 8} y={y(t) + 4} textAnchor="end" className="axis">₹{t}</text>
                </g>
              ))}
              {history.map((h, i) => {
                const x = pl + i * bw + bw * 0.2, w = bw * 0.6, last = i === history.length - 1;
                return (
                  <g key={h.month} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onClick={() => setHover(i)} className="bar-g">
                    <rect x={pl + i * bw} y={pt} width={bw} height={H - pt - pb} fill="transparent" />
                    <rect x={x} y={y(h.saved)} width={w} height={H - pb - y(h.saved)} rx="6" className={'bar' + (last ? ' last' : '') + (hover === i ? ' hov' : '')} />
                    <text x={x + w / 2} y={y(h.saved) - 6} textAnchor="middle" className={'val' + (last || hover === i ? ' show' : '')}>{inr(h.saved)}</text>
                    <text x={x + w / 2} y={H - 10} textAnchor="middle" className="axis">{h.month}</text>
                  </g>
                );
              })}
            </svg>
          </div>
        </section>

        <section className="panel">
          <h2 className="h-sm">Where the savings came from</h2>
          <div className="sources">
            {[['deals', 'Student deals'], ['group', 'Group orders (shared fees)'], ['codes', 'Offer codes'], ['delivery', 'Free delivery']].map(([k, l]) => (
              <div key={k} className="source">
                <div className="source-top"><span>{l}</span><strong>{inr(src[k])}</strong></div>
                <div className="source-bar"><span className={'s-' + k} style={{ width: (src[k] / srcTotal * 100) + '%' }} /></div>
              </div>
            ))}
          </div>
          <p className="insight"><Icon name="bulb" size={16} />Group orders save the most per order: about {inr(486 / 14)} each, against {inr(702 / 23)} for a single deal.</p>
        </section>
      </div>

      <section className="panel">
        <h2 className="h-sm">Savings history</h2>
        <div className="history">
          {all.map(o => (
            <div key={o.id} className={'h-row' + (o.fresh ? ' fresh' : '')}>
              <span className={'h-type t-' + o.type.toLowerCase()}>{o.type}</span>
              <div className="h-info"><strong>{o.title}</strong><small>{o.date}{o.fresh && ' · placed in this demo'}</small></div>
              <span className="h-paid">{inr(o.total)}</span>
              <span className="h-saved">−{inr(o.saved)}</span>
            </div>
          ))}
        </div>
      </section>
      <SimNote>All figures on this page are simulated demo data. Orders you place in this demo are added on top.</SimNote>

      <section className="cta-ai">
        <div><p className="eyebrow">For Swiggy's product team</p><h2>What this could mean at campus scale</h2><p>See the problem, the product bets and an adjustable impact model.</p></div>
        <button className="btn btn-primary btn-lg" onClick={() => go('pitch', 'impact')}><Icon name="bulb" size={18} />See the business case</button>
      </section>
    </div>
  );
}
