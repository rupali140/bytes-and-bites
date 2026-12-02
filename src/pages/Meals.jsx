import React, { useState, useEffect, useMemo } from 'react';
import { useApp, Icon, FoodCard, SkeletonCard, BudgetPicker, Empty } from '../components.jsx';
import { MEALS, BUDGETS, CUISINES } from '../data.js';
import { inr } from '../logic.js';
import { DEFAULT_FILTERS } from '../App.jsx';

export default function Meals() {
  const { budget, setBudget, filters, setFilters, query, setQuery } = useApp();
  const [loading, setLoading] = useState(true);
  const maxPrice = filters.maxPrice && filters.maxPrice <= budget ? filters.maxPrice : budget;
  const set = patch => setFilters(f => ({ ...f, ...patch }));

  const key = JSON.stringify([budget, filters, query]);
  useEffect(() => { setLoading(true); const t = setTimeout(() => setLoading(false), 320); return () => clearTimeout(t); }, [key]);

  const results = useMemo(() => {
    const q = query.toLowerCase();
    let list = MEALS.filter(m =>
      m.price <= maxPrice &&
      (filters.diet === 'all' || (filters.diet === 'veg' ? m.veg : !m.veg)) &&
      (!filters.cuisines.length || filters.cuisines.includes(m.cuisine)) &&
      (!filters.maxTime || m.time <= filters.maxTime) &&
      (!q || [m.name, m.restaurant, m.cuisine, ...m.tags].join(' ').toLowerCase().includes(q)));
    const s = filters.sort;
    if (s === 'price') list.sort((a, b) => a.price - b.price);
    else if (s === 'rating') list.sort((a, b) => b.rating - a.rating);
    else if (s === 'time') list.sort((a, b) => a.time - b.time);
    else list.sort((a, b) => (b.rating * 10 + (b.original ? 3 : 0) - b.time / 10) - (a.rating * 10 + (a.original ? 3 : 0) - a.time / 10));
    return list;
  }, [maxPrice, filters, query]);

  const toggleCuisine = c => set({ cuisines: filters.cuisines.includes(c) ? filters.cuisines.filter(x => x !== c) : [...filters.cuisines, c] });
  const active = (filters.diet !== 'all') + filters.cuisines.length + (!!filters.maxTime) + (maxPrice < budget) + (!!query);
  const reset = () => { setFilters(DEFAULT_FILTERS); setQuery(''); };
  const counts = useMemo(() => Object.fromEntries(CUISINES.map(c => [c, MEALS.filter(m => m.cuisine === c && m.price <= budget).length])), [budget]);

  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow">Budget Meal Finder</p>
        <h1>Meals that fit your budget</h1>
        <p className="page-sub">Choose a budget, then narrow it down. Every price shown includes the student deal.</p>
      </header>

      <div className="finder-budget" id="finder-budget">
        <BudgetPicker value={budget} onChange={setBudget} budgets={BUDGETS} large />
      </div>

      <div className="finder">
        <aside className="filters" id="meal-filters" aria-label="Filters">
          <div className="filter-block">
            <p className="filter-title">Food preference</p>
            <div className="seg" role="radiogroup">
              {[['all', 'All'], ['veg', 'Veg'], ['nonveg', 'Non-veg']].map(([v, l]) => (
                <button key={v} role="radio" aria-checked={filters.diet === v} className={filters.diet === v ? 'on' : ''} onClick={() => set({ diet: v })}>
                  {v !== 'all' && <span className={'dot ' + v} />}{l}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-block">
            <p className="filter-title">Cuisine</p>
            <div className="chips">
              {CUISINES.map(c => (
                <button key={c} className={'chip' + (filters.cuisines.includes(c) ? ' on' : '')} onClick={() => toggleCuisine(c)} disabled={!counts[c] && !filters.cuisines.includes(c)}>
                  {c}<span>{counts[c]}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="filter-block">
            <label className="filter-title" htmlFor="price-range">Max price <strong>{inr(maxPrice)}</strong></label>
            <input id="price-range" type="range" min="49" max={budget} step="10" value={maxPrice} onChange={e => set({ maxPrice: Number(e.target.value) })} />
            <div className="range-ends"><span>₹49</span><span>{inr(budget)}</span></div>
          </div>
          <div className="filter-block">
            <p className="filter-title">Delivery time</p>
            <div className="seg">
              {[[0, 'Any'], [20, '≤ 20 min'], [30, '≤ 30 min']].map(([v, l]) => (
                <button key={v} className={filters.maxTime === v ? 'on' : ''} onClick={() => set({ maxTime: v })}>{l}</button>
              ))}
            </div>
          </div>
          {active > 0 && <button className="link-btn reset" onClick={reset}><Icon name="x" size={14} />Clear {active} filter{active > 1 ? 's' : ''}</button>}
        </aside>

        <section className="results" aria-live="polite">
          <div className="results-bar">
            <p><strong>{results.length}</strong> meal{results.length !== 1 && 's'} under {inr(maxPrice)}{query && <> matching <span className="q-chip">"{query}"<button aria-label="Clear search" onClick={() => setQuery('')}><Icon name="x" size={12} /></button></span></>}</p>
            <label className="sort">
              <span>Sort</span>
              <select id="sort-select" value={filters.sort} onChange={e => set({ sort: e.target.value })}>
                <option value="recommended">Recommended</option>
                <option value="price">Price: low to high</option>
                <option value="rating">Rating</option>
                <option value="time">Fastest delivery</option>
              </select>
            </label>
          </div>
          {loading ? (
            <div className="grid-cards">{Array.from({ length: 6 }, (_, i) => <SkeletonCard key={i} />)}</div>
          ) : results.length ? (
            <div className="grid-cards">{results.map(m => <FoodCard key={m.id} meal={m} />)}</div>
          ) : (
            <Empty icon="search" title="No meals match these filters" text={`Try a higher budget or fewer filters. There are ${MEALS.filter(m => m.price <= 300).length} meals under ₹300.`} action="Clear filters" onAction={reset} />
          )}
        </section>
      </div>
    </div>
  );
}
