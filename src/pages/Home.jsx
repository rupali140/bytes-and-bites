import React from 'react';
import { useApp, Icon, FoodCard, FoodImg, SectionHead, BudgetPicker, SimNote } from '../components.jsx';
import { MEALS, BUDGETS, MOMENTS, mealById, RESTAURANTS, CONFIG } from '../data.js';
import { inr } from '../logic.js';

export default function Home() {
  const { budget, setBudget, go, toast, campus, groupApi } = useApp();
  const inBudget = MEALS.filter(m => m.price <= budget).sort((a, b) => b.rating - a.rating);
  const popular = [...MEALS].sort((a, b) => b.rating - a.rating || a.time - b.time).slice(0, 8);
  const friendly = MEALS.filter(m => m.price <= 100).slice(0, 8);
  const deals = MEALS.filter(m => m.original).sort((a, b) => (b.original - b.price) - (a.original - a.price)).slice(0, 8);
  const trending = MEALS.filter(m => m.badge === 'Trending' || m.badge === 'Bestseller').concat(MEALS.filter(m => ['m30', 'm25', 'm11'].includes(m.id)));
  const groupy = MEALS.filter(m => m.groupFriendly);

  const pick = b => { setBudget(b); toast(`Budget set: meals under ${inr(b)}`); };

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker"><Icon name="pin" size={14} />Delivering around {campus}</p>
            <h1>Your cravings. <span>Your budget.</span> Your choice.</h1>
            <p className="hero-sub">Discover delicious meals, student deals and smarter ways to order around campus.</p>
            <div className="hero-budget" id="hero-budget">
              <p className="hb-label">What's your budget for this meal?</p>
              <BudgetPicker large value={budget} onChange={pick} budgets={BUDGETS} />
              <p className="hb-result"><strong>{inBudget.length} meals</strong> under {inr(budget)} near you · {inBudget.filter(m => m.veg).length} pure veg</p>
            </div>
            <div className="hero-ctas">
              <button className="btn btn-primary btn-lg" onClick={() => go('meals')}>Explore Meals<Icon name="arrow" size={18} /></button>
              <button className="btn btn-ghost btn-lg" onClick={() => go('together')}><Icon name="users" size={18} />Start a Group Order</button>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="ha-card ha-main"><FoodImg item={mealById('m3')} w={720} /></div>
            <div className="ha-card ha-side1"><FoodImg item={mealById('m8')} /></div>
            <div className="ha-card ha-side2"><FoodImg item={mealById('m11')} /></div>
            <div className="ha-chip ha-chip1"><span className="ha-dot" /><div><strong>Friday Lunch Squad</strong><small>4 friends · saved {inr(172)}</small></div></div>
            <div className="ha-chip ha-chip2"><Icon name="spark" size={16} /><div><strong>Byte AI pick</strong><small>Mini Thali · fits {inr(150)}</small></div></div>
          </div>
        </div>
      </section>

      <div className="wrap stack">
        <section>
          <SectionHead eyebrow={`Under ${inr(budget)}`} title="Fits your budget right now" action="See all" onAction={() => go('meals')} />
          <div className="rail">{inBudget.slice(0, 10).map(m => <FoodCard key={m.id} meal={m} />)}</div>
        </section>

        <section className="value-strip">
          {[
            ['wallet', 'Budget-first browsing', 'Pick ₹100–₹300 and only see meals that fit.'],
            ['users', 'Split fees with friends', 'One delivery fee for the whole group, bigger discounts.'],
            ['spark', 'Byte AI suggestions', 'Tell it your craving and budget, get three picks.'],
            ['chart', 'Track what you save', 'Every deal and group order adds up in My Savings.'],
          ].map(([i, t, d]) => (
            <div key={t} className="value-item"><span className="vi-ico"><Icon name={i} size={20} /></span><div><strong>{t}</strong><p>{d}</p></div></div>
          ))}
        </section>

        <section>
          <SectionHead eyebrow="Rated 4.5+" title="Popular near campus" action="Browse meals" onAction={() => go('meals')} />
          <div className="grid-cards">{popular.map(m => <FoodCard key={m.id} meal={m} />)}</div>
        </section>

        <section>
          <SectionHead eyebrow="₹100 and under" title="Student-friendly meals" sub="Full meals and snacks that leave room for chai." />
          <div className="rail">{friendly.map(m => <FoodCard key={m.id} meal={m} />)}</div>
        </section>

        <section className="band">
          <SectionHead eyebrow="Biggest markdowns today" title="Today's deals" action="All student deals" onAction={() => go('deals')} />
          <div className="rail">{deals.map(m => <FoodCard key={m.id} meal={m} />)}</div>
        </section>

        <section>
          <SectionHead eyebrow="Ordered most this week" title="Trending food" />
          <div className="trend-list">
            {trending.slice(0, 6).map((m, i) => (
              <div key={m.id} className="trend-row">
                <span className="trend-rank">{i + 1}</span>
                <FoodImg item={m} className="trend-img" />
                <div className="trend-info"><strong>{m.name}</strong><small>{m.restaurant} · {inr(m.price)} · {m.time} min</small></div>
                <span className="trend-count">{[312, 287, 241, 198, 176, 160][i]} orders</span>
              </div>
            ))}
          </div>
          <SimNote>Order counts are simulated for this demo.</SimNote>
        </section>

        <section className="group-promo">
          <div className="gp-copy">
            <p className="eyebrow">Bite Together</p>
            <h2>Order as a group, pay one delivery fee</h2>
            <p>Everyone picks their own meal from one restaurant. Bytes &amp; Bites splits the bill, shares the fees and unlocks group discounts of 10–15%.</p>
            <div className="gp-stats">
              <div><strong>₹51</strong><small>shared fees instead of ₹41 each</small></div>
              <div><strong>15%</strong><small>off on group orders above ₹700</small></div>
            </div>
            <button className="btn btn-primary" onClick={() => go('together')}><Icon name="users" size={17} />Start a Group Order</button>
          </div>
          <div className="gp-items">
            <p className="gp-label">Group order opportunities</p>
            {groupy.map(m => (
              <div key={m.id} className="gp-item">
                <FoodImg item={m} className="gp-img" />
                <div><strong>{m.name}</strong><small>{m.restaurant} · {inr(m.price)} · about {inr(m.price / m.serves)}/person</small></div>
                <button className="btn btn-sm btn-soft" onClick={() => { groupApi.create(`${m.name.split(' (')[0]} Squad`, m.restaurantId); go('together'); toast('New group order started'); }}>Start</button>
              </div>
            ))}
          </div>
        </section>

        <section id="campus-moments">
          <SectionHead eyebrow="Campus Moments" title="Food for every campus occasion" sub="Ready-made group orders for the moments students actually order for." />
          <div className="moments">
            {MOMENTS.map(mo => (
              <article key={mo.id} className="moment">
                <div className="moment-media"><FoodImg item={{ ...mo, name: mo.title, cuisine: 'Desserts & Drinks' }} /><span className="moment-emoji">{mo.emoji}</span></div>
                <div className="moment-body">
                  <h3>{mo.title}</h3>
                  <p>{mo.line}</p>
                  <ul>{mo.meals.map(id => <li key={id}>{mealById(id).name} <span>{inr(mealById(id).price)}</span></li>)}</ul>
                  <p className="moment-deal"><Icon name="tag" size={14} />{mo.deal}</p>
                  <button className="btn btn-sm btn-primary" onClick={() => {
                    groupApi.create(mo.group, mo.restaurantId);
                    go('together'); toast(`"${mo.group}" created at ${RESTAURANTS.find(r => r.id === mo.restaurantId).name}`);
                  }}>Plan a group order</button>
                </div>
              </article>
            ))}
          </div>
          <SimNote>Deals shown are concept offers for this prototype, not real promotions.</SimNote>
        </section>

        <section className="cta-ai">
          <div>
            <p className="eyebrow">Can't decide?</p>
            <h2>Ask Byte AI what to eat</h2>
            <p>Budget, veg or non-veg, craving, solo or with friends. Get three picks with reasons in a second.</p>
          </div>
          <button className="btn btn-primary btn-lg" onClick={() => go('byte-ai')}><Icon name="spark" size={18} />Try Byte AI</button>
        </section>
        <p className="hello-note">Signed in as a demo student, {CONFIG.demoUser}. Nothing here is a real account.</p>
      </div>
    </>
  );
}
