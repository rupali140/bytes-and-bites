// Pricing, group-split and recommendation logic. All fees are simulated.
import { MEALS, mealById, DEMO_CODES } from './data.js';

export const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');

export const FEES = {
  delivery: 30,
  freeDeliveryAbove: 299,
  platform: 5,
  taxRate: 0.05,
  // solo baseline used to show what each person would pay alone
  soloDelivery: 35,
  soloPlatform: 6,
  smallOrderFee: 15,
  smallOrderBelow: 149,
  // group order
  groupDelivery: 45,
  groupPlatform: 6,
};

export function cartTotals(cart, code) {
  const lines = cart.map(l => ({ ...l, meal: mealById(l.id) })).filter(l => l.meal);
  const itemTotal = lines.reduce((s, l) => s + l.meal.price * l.qty, 0);
  const mrp = lines.reduce((s, l) => s + (l.meal.original || l.meal.price) * l.qty, 0);
  const dealSavings = mrp - itemTotal;
  let delivery = itemTotal === 0 ? 0 : itemTotal >= FEES.freeDeliveryAbove ? 0 : FEES.delivery;
  const deliveryWaived = itemTotal >= FEES.freeDeliveryAbove;
  const platform = itemTotal === 0 ? 0 : FEES.platform;
  let codeDiscount = 0;
  let codeError = '';
  const c = code ? DEMO_CODES[code] : null;
  if (c) {
    if (itemTotal < c.min) codeError = `Add ${inr(c.min - itemTotal)} more to use ${code}`;
    else if (c.kind === 'pct') codeDiscount = Math.min(Math.round(itemTotal * c.value / 100), c.cap);
    else if (c.kind === 'flat') codeDiscount = c.value;
    else if (c.kind === 'delivery') { codeDiscount = delivery; }
  }
  const taxes = Math.round((itemTotal - (c && c.kind !== 'delivery' && !codeError ? codeDiscount : 0)) * FEES.taxRate);
  const total = Math.max(0, itemTotal + delivery + platform + taxes - codeDiscount);
  const totalSaved = dealSavings + codeDiscount + (deliveryWaived ? FEES.delivery : 0);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  return { lines, itemTotal, mrp, dealSavings, delivery, deliveryWaived, platform, taxes, codeDiscount, codeError, total, totalSaved, count };
}

export function groupDiscountRate(subtotal) {
  if (subtotal >= 700) return 0.15;
  if (subtotal >= 400) return 0.10;
  return 0;
}

export function groupTotals(members) {
  const withTotals = members.map(p => ({
    ...p,
    itemsTotal: p.items.reduce((s, it) => s + (mealById(it.mealId)?.price || 0) * it.qty, 0),
  }));
  const active = withTotals.filter(p => p.itemsTotal > 0);
  const n = Math.max(active.length, 1);
  const subtotal = withTotals.reduce((s, p) => s + p.itemsTotal, 0);
  const rate = groupDiscountRate(subtotal);
  const discount = Math.min(Math.round(subtotal * rate), 200);
  const fees = subtotal > 0 ? FEES.groupDelivery + FEES.groupPlatform : 0;
  const people = withTotals.map(p => {
    if (p.itemsTotal === 0) return { ...p, share: 0, solo: 0, saved: 0, feeShare: 0, discShare: 0 };
    const feeShare = fees / n;
    const discShare = subtotal ? discount * (p.itemsTotal / subtotal) : 0;
    const share = Math.round(p.itemsTotal + feeShare - discShare);
    const solo = p.itemsTotal + FEES.soloDelivery + FEES.soloPlatform + (p.itemsTotal < FEES.smallOrderBelow ? FEES.smallOrderFee : 0);
    return { ...p, feeShare, discShare, share, solo, saved: Math.max(0, solo - share) };
  });
  const total = Math.max(0, subtotal + fees - discount);
  const soloTotal = people.reduce((s, p) => s + p.solo, 0);
  const saved = Math.max(0, soloTotal - total);
  const nextTier = subtotal < 400 ? 400 - subtotal : subtotal < 700 ? 700 - subtotal : 0;
  return { people, subtotal, rate, discount, fees, total, soloTotal, saved, nextTier, active: active.length };
}

// ---- Byte AI: rule-based recommendation scoring (no external AI) ----
const CRAVING_COPY = {
  filling: 'a proper filling meal',
  light: 'something light',
  spicy: 'something spicy',
  sweet: 'something sweet',
  healthy: 'something healthy',
  cheesy: 'something cheesy',
  comfort: 'comfort food',
};

export function recommend({ budget, diet, craving, meal, mode }) {
  const friends = mode === 'friends';
  const scored = MEALS.map(x => {
    const perPerson = x.serves > 1 ? x.price / x.serves : x.price;
    const cost = friends ? perPerson : x.price;
    if (cost > budget) return null;
    if (diet === 'veg' && !x.veg) return null;
    if (diet === 'nonveg' && x.veg) return null;
    let score = 0;
    const reasons = [];
    if (x.tags.includes(craving)) { score += 4; }
    if (x.meal.includes(meal)) { score += 2.5; }
    score += (x.rating - 4) * 3;
    score += cost / budget * 1.5; // use the budget well
    if (x.original) score += 0.8;
    if (friends && x.groupFriendly) score += 3;
    if (x.time <= 20) score += 0.5;

    const spare = Math.round(budget - cost);
    reasons.push(friends && x.serves > 1
      ? `Serves ${x.serves}, about ${inr(perPerson)} each, well inside your ${inr(budget)} budget`
      : spare === 0 ? `Uses your ${inr(budget)} budget exactly` : `Fits your ${inr(budget)} budget with ${inr(spare)} to spare`);
    if (x.tags.includes(craving)) reasons.push(`Matches your craving for ${CRAVING_COPY[craving]}: ${x.why.charAt(0).toLowerCase() + x.why.slice(1)}`);
    else reasons.push(x.why);
    if (x.meal.includes(meal)) reasons.push(`Popular as a ${meal === 'late-night' ? 'late-night order' : meal} pick on campus`);
    if (x.original) reasons.push(`Student deal saves ${inr(x.original - x.price)}`);
    if (x.time <= 20) reasons.push(`Arrives in about ${x.time} min`);
    return { meal: x, score, reasons: reasons.slice(0, 3), cost };
  }).filter(Boolean).sort((a, b) => b.score - a.score);

  // Prefer three different restaurants for variety.
  const picks = [];
  const seen = new Set();
  for (const s of scored) { if (!seen.has(s.meal.restaurantId)) { picks.push(s); seen.add(s.meal.restaurantId); } if (picks.length === 3) break; }
  for (const s of scored) { if (picks.length === 3) break; if (!picks.includes(s)) picks.push(s); }
  const top = scored[0]?.score || 1;
  return picks.map(p => ({ ...p, match: Math.max(62, Math.min(98, Math.round(70 + (p.score / top) * 28 - picks.indexOf(p) * 4))) }));
}
