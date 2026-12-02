import React, { useState } from 'react';
import { useApp, Icon, FoodImg, SimNote, Empty } from '../components.jsx';
import { DEALS, DEAL_CATEGORIES, RESTAURANTS } from '../data.js';
import { inr } from '../logic.js';

export default function Deals() {
  const { addToCart, toast, go, groupApi, savedDeals, setSavedDeals } = useApp();
  const [cat, setCat] = useState('all');
  const [open, setOpen] = useState(null);
  const list = DEALS.filter(d => cat === 'all' || d.cats.includes(cat));

  const act = d => {
    if (d.cta.type === 'cart') { d.cta.items.forEach(id => addToCart(id, 1, true)); toast(`${d.title} added to cart`); }
    else if (d.cta.type === 'group') { groupApi.create(d.title, d.cta.restaurantId); toast(`Group order started for ${d.title}`); go('together'); }
    else { const on = savedDeals.includes(d.id); setSavedDeals(s => on ? s.filter(x => x !== d.id) : [...s, d.id]); toast(on ? 'Offer removed' : 'Offer saved to your profile'); }
  };
  const ctaLabel = d => d.cta.type === 'cart' ? 'Add to cart' : d.cta.type === 'group' ? 'Start group order' : savedDeals.includes(d.id) ? 'Saved' : 'Save offer';

  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow">Student Deals</p>
        <h1>Deals built for a student wallet</h1>
        <p className="page-sub">Combos, group discounts and campus offers, sorted by what you can spend.</p>
      </header>
      <div className="tabs" role="tablist">
        {DEAL_CATEGORIES.map(c => (
          <button key={c.id} role="tab" aria-selected={cat === c.id} className={'tab' + (cat === c.id ? ' on' : '')} onClick={() => setCat(c.id)}>
            {c.label}<span>{c.id === 'all' ? DEALS.length : DEALS.filter(d => d.cats.includes(c.id)).length}</span>
          </button>
        ))}
      </div>
      <SimNote>These are concept deals created for this prototype. They are not real Swiggy or restaurant promotions.</SimNote>
      {list.length ? (
        <div className="deal-grid">
          {list.map(d => (
            <article key={d.id} className="deal">
              <div className="deal-media">
                <FoodImg item={{ ...d, name: d.title, cuisine: d.cats.includes('group') ? 'Pizza' : 'North Indian' }} />
                <span className="deal-badge">{d.badge}</span>
              </div>
              <div className="deal-body">
                <p className="deal-rest">{d.restaurant}</p>
                <h3>{d.title}</h3>
                <p className="deal-desc">{d.desc}</p>
                {open === d.id && (
                  <dl className="deal-details">
                    <div><dt>Valid</dt><dd>{d.valid}</dd></div>
                    <div><dt>How it works</dt><dd>{d.cta.type === 'group' ? 'Start a Bite Together order; the discount applies when the group total qualifies.' : d.cta.type === 'save' ? 'Save it, then show your student ID at the restaurant.' : 'Price already includes the deal. Adds straight to your cart.'}</dd></div>
                    {d.original && <div><dt>You save</dt><dd>{inr(d.original - d.price)}</dd></div>}
                  </dl>
                )}
                <div className="deal-foot">
                  {d.price ? <div className="price"><strong>{inr(d.price)}</strong>{d.original && <s>{inr(d.original)}</s>}</div> : <div className="price"><strong className="dine">Dine-in offer</strong></div>}
                  <div className="deal-btns">
                    <button className="link-btn" onClick={() => setOpen(open === d.id ? null : d.id)}>{open === d.id ? 'Less' : 'Details'}</button>
                    <button className={'btn btn-sm ' + (d.cta.type === 'save' && savedDeals.includes(d.id) ? 'btn-soft' : 'btn-primary')} onClick={() => act(d)}>
                      {d.cta.type === 'save' && <Icon name={savedDeals.includes(d.id) ? 'check' : 'bookmark'} size={14} />}{ctaLabel(d)}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : <Empty icon="tag" title="No deals here yet" text="Check another category." action="Show all deals" onAction={() => setCat('all')} />}
    </div>
  );
}
