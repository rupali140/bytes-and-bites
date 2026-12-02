import React, { useEffect } from 'react';
import { useApp, Icon } from '../components.jsx';

// 17-step walkthrough. Each step can run an action when it is entered.
export default function DemoGuide() {
  const { demo, setDemo, go, setBudget, setFilters, filters, addToCart, groupApi, group, gTotals, runAI, setAiInput, aiInput, aiResults, view, toast } = useApp();

  const steps = [
    { v: 'home', t: 'Open the homepage', d: 'Bytes & Bites opens with a budget-first hero, student deals and group order opportunities.', target: 'hero-budget' },
    { v: 'home', t: 'Select a ₹150 budget', d: 'The budget selector sets what you see across the whole app.', target: 'hero-budget', run: () => setBudget(150) },
    { v: 'meals', t: 'Explore meals under ₹150', d: 'Only meals at or under the budget are listed. Student deal prices are already applied.', target: 'finder-budget' },
    { v: 'meals', t: 'Filter the meals', d: 'Vegetarian and 20-minute delivery filters applied. Results update instantly.', target: 'meal-filters', run: () => setFilters(f => ({ ...f, diet: 'veg', maxTime: 20 })) },
    { v: 'meals', t: 'Add food to the cart', d: 'Added Rajma Chawal Bowl to the cart. The cart count in the header updates.', target: 'meal-filters', run: () => addToCart('m2', 1, true) },
    { v: 'together', t: 'Open Bite Together', d: 'Group ordering with one shared delivery fee. A demo group, Friday Lunch Squad, is ready.', target: 'create-group-btn', run: () => groupApi.reset() },
    { v: 'together', t: 'Create a group order', d: 'Created "Hostel B Dinner Gang" at Pizza Proof. You can name your own group and pick any restaurant.', target: 'create-group-btn', run: () => groupApi.create('Hostel B Dinner Gang', 'pizza') },
    { v: 'together', t: 'Add food and participants', d: 'Friends joined and picked their meals. You can add or remove people and items yourself.', target: 'add-participant', run: () => { groupApi.reset(); groupApi.create('Hostel B Dinner Gang', 'pizza'); ['Priya', 'Rohan', 'Sneha'].forEach(n => groupApi.addMember(n)); } },
    { v: 'together', t: 'See each person’s contribution', d: 'The bill split shows what each person pays, with fees shared equally.', target: 'group-split', run: () => groupApi.reset() },
    { v: 'together', t: 'See the group savings', d: 'Compared with everyone ordering alone, the group pays one delivery fee and unlocks a group discount.', target: 'group-savings' },
    { v: 'byte-ai', t: 'Open Byte AI', d: 'A simulated assistant. Set budget, preference, craving, meal type and who you are ordering with.', target: 'ai-generate' },
    { v: 'byte-ai', t: 'Generate recommendations', d: '₹150, vegetarian, something filling, solo. Byte AI returns three picks with reasons.', target: 'ai-results', run: () => runAI({ budget: 150, diet: 'veg', craving: 'filling', meal: 'lunch', mode: 'solo' }) },
    { v: 'byte-ai', t: 'Add a recommended meal', d: 'Added the top pick to your cart.', target: 'ai-results', run: () => { const id = aiResults[0]?.meal.id || 'm3'; addToCart(id, 1, true); } },
    { v: 'cart', t: 'View the cart and price breakdown', d: 'Every charge is shown: item total, deal savings, delivery, platform fee, taxes and offer codes.', target: 'price-breakdown' },
    { v: 'cart', t: 'Simulate checkout', d: 'Press "Place demo order" on the right. No payment is taken and nothing is sent.', target: 'checkout-btn' },
    { v: 'savings', t: 'Open My Savings', d: 'Total saved, orders, group orders and deals used, with a monthly chart. Your demo order is included.', target: null },
    { v: 'pitch', t: 'How this could help students and Swiggy', d: 'Problem, solution and an adjustable impact model for one campus.', target: 'impact' },
  ];

  const i = demo.step;
  const s = steps[i];

  useEffect(() => {
    if (!demo.open || !s) return;
    if (s.run) s.run();
    go(s.v, s.target || undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [demo.open, demo.step]);

  if (!demo.open) {
    return <button className="demo-fab" onClick={() => { setDemo({ open: true, step: 0 }); }} aria-label="Start guided demo"><Icon name="play" size={16} />Guided demo</button>;
  }

  const last = i === steps.length - 1;
  return (
    <aside className="demo-panel" role="dialog" aria-label="Guided demo">
      <div className="demo-top">
        <span className="demo-count">Step {i + 1} of {steps.length}</span>
        <button className="icon-btn sm" onClick={() => setDemo({ open: false, step: i })} aria-label="Close guided demo"><Icon name="x" size={16} /></button>
      </div>
      <div className="demo-bar"><span style={{ width: ((i + 1) / steps.length * 100) + '%' }} /></div>
      <h3>{s.t}</h3>
      <p>{s.d}</p>
      <div className="demo-btns">
        <button className="btn btn-sm btn-ghost" disabled={i === 0} onClick={() => setDemo({ open: true, step: i - 1 })}><Icon name="back" size={14} />Back</button>
        {last
          ? <button className="btn btn-sm btn-primary" onClick={() => setDemo({ open: false, step: 0 })}>Finish</button>
          : <button className="btn btn-sm btn-primary" onClick={() => setDemo({ open: true, step: i + 1 })}>Next<Icon name="arrow" size={14} /></button>}
      </div>
    </aside>
  );
}
