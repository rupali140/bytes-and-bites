import React, { useState } from 'react';
import { useApp, Icon, LogoMark } from '../components.jsx';
import { CONFIG } from '../data.js';
import { inr } from '../logic.js';

export default function Pitch() {
  const { go } = useApp();
  const [students, setStudents] = useState(8000);
  const [adopt, setAdopt] = useState(25);
  const [freq, setFreq] = useState(2);
  const [groupShare, setGroupShare] = useState(30);
  const [aov, setAov] = useState(160);

  const users = Math.round(students * adopt / 100);
  const weekly = Math.round(users * freq);
  const groupOrders = Math.round(weekly * groupShare / 100 / 3.5); // avg 3.5 people per group order
  const deliveries = weekly - Math.round(weekly * groupShare / 100) + groupOrders;
  const gmvMonth = weekly * aov * 4.3;
  const tripsSaved = weekly - deliveries;

  const Slider = ({ id, label, value, set, min, max, step, fmt }) => (
    <label className="est-field" htmlFor={id}>
      <span>{label}<strong>{fmt(value)}</strong></span>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={e => set(Number(e.target.value))} />
    </label>
  );

  return (
    <div className="wrap page pitch">
      <header className="pitch-hero">
        <LogoMark size={52} />
        <p className="eyebrow">Concept for {CONFIG.event}</p>
        <h1>Bytes &amp; Bites: a student layer for food delivery</h1>
        <p className="page-sub">Students order often but spend carefully, and they usually eat together. Bytes &amp; Bites puts budget, deals and group ordering at the centre of the experience.</p>
      </header>

      <section className="pitch-cols">
        <div className="panel">
          <p className="eyebrow">The problem</p>
          <ul className="plist">
            <li><strong>Fees hurt small orders.</strong> On a ₹100 meal, delivery and platform fees can add 30–40% to the bill.</li>
            <li><strong>Browsing ignores budget.</strong> Students scroll past many meals they can't afford before finding one that fits.</li>
            <li><strong>Group orders are messy.</strong> One person pays, someone keeps track on WhatsApp, and splitting the bill is manual.</li>
            <li><strong>Deals are hard to find.</strong> Offers built for students are mixed in with everything else.</li>
          </ul>
        </div>
        <div className="panel">
          <p className="eyebrow">The solution in this prototype</p>
          <ul className="plist sol">
            {[
              ['meals', 'Budget Meal Finder', 'Choose ₹100–₹300 first and every result fits.'],
              ['together', 'Bite Together', 'Group orders with one shared fee and an automatic split.'],
              ['deals', 'Student Deals', 'Combos, group and campus offers in one place.'],
              ['byte-ai', 'Byte AI', 'Three picks with reasons from budget, craving and mood.'],
              ['savings', 'My Savings', 'Shows students what they save, which builds habit.'],
            ].map(([v, t, d]) => <li key={v}><button className="link-btn" onClick={() => go(v)}>{t}<Icon name="arrow" size={14} /></button>{d}</li>)}
          </ul>
        </div>
      </section>

      <section className="panel" id="impact">
        <div className="est-head">
          <div><p className="eyebrow">Impact model</p><h2>Estimate the effect on one campus</h2><p className="page-sub">Move the sliders to test your own assumptions. The outputs are arithmetic on these inputs, not forecasts or real Swiggy data.</p></div>
        </div>
        <div className="estimator">
          <div className="est-inputs">
            <Slider id="est-students" label="Students on campus" value={students} set={setStudents} min={1000} max={30000} step={500} fmt={v => v.toLocaleString('en-IN')} />
            <Slider id="est-adopt" label="Students who use it" value={adopt} set={setAdopt} min={5} max={60} step={1} fmt={v => v + '%'} />
            <Slider id="est-freq" label="Orders per user per week" value={freq} set={setFreq} min={0.5} max={6} step={0.5} fmt={v => v} />
            <Slider id="est-group" label="Share of orders placed as groups" value={groupShare} set={setGroupShare} min={0} max={70} step={5} fmt={v => v + '%'} />
            <Slider id="est-aov" label="Average spend per person" value={aov} set={setAov} min={80} max={300} step={10} fmt={v => inr(v)} />
          </div>
          <div className="est-out">
            <div><small>Active student users</small><strong>{users.toLocaleString('en-IN')}</strong></div>
            <div><small>Meals ordered per week</small><strong>{weekly.toLocaleString('en-IN')}</strong></div>
            <div><small>Group orders per week</small><strong>{groupOrders.toLocaleString('en-IN')}</strong><span>at about 3.5 people each</span></div>
            <div><small>Delivery trips saved per week</small><strong>{tripsSaved.toLocaleString('en-IN')}</strong><span>meals batched into group drops</span></div>
            <div className="wide"><small>Monthly order value from this campus</small><strong>{inr(gmvMonth)}</strong></div>
          </div>
        </div>
      </section>

      <section className="pitch-cols three">
        <div className="panel"><p className="eyebrow">For students</p><h3>Spend less per meal</h3><p>Shared fees, visible deals and a budget-first view lower the real cost of an order.</p></div>
        <div className="panel"><p className="eyebrow">For the platform</p><h3>More orders, fewer trips</h3><p>Group orders raise the value of each delivery, and habit-building savings can lift order frequency.</p></div>
        <div className="panel"><p className="eyebrow">For restaurants</p><h3>Predictable campus demand</h3><p>Combos and group packs help kitchens near campus plan for lunch and late-night peaks.</p></div>
      </section>

      <section className="panel">
        <p className="eyebrow">Pilot plan: what to measure</p>
        <div className="metrics">
          {[
            ['Order frequency', 'Orders per active student per week, before and after'],
            ['Group order share', 'Percent of campus orders placed through Bite Together'],
            ['Basket size', 'Value per delivery for group orders against solo orders'],
            ['Retention', '4-week repeat rate of students who view My Savings'],
            ['Byte AI usefulness', 'Share of recommendations added to cart'],
            ['Delivery efficiency', 'Meals delivered per rider trip on campus'],
          ].map(([t, d]) => <div key={t} className="metric"><strong>{t}</strong><small>{d}</small></div>)}
        </div>
      </section>

      <section className="panel roadmap">
        <p className="eyebrow">Roadmap</p>
        <ol>
          <li><strong>Prototype</strong><span>This interactive demo with mock data.</span></li>
          <li><strong>Campus pilot</strong><span>One campus, student-verified accounts, real partner deals.</span></li>
          <li><strong>Smarter matching</strong><span>Replace rule-based Byte AI with a model trained on order history.</span></li>
          <li><strong>Scale</strong><span>Hostel drop points, club accounts and campus event ordering.</span></li>
        </ol>
      </section>
      <p className="pitch-foot">{CONFIG.credit}. Concept prototype; not affiliated with Swiggy. All data shown is simulated.</p>
    </div>
  );
}
