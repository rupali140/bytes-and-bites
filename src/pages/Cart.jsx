import React, { useState } from 'react';
import { useApp, Icon, FoodImg, VegMark, QtyControl, Empty, SimNote } from '../components.jsx';
import { DEMO_CODES, CONFIG } from '../data.js';
import { inr, FEES } from '../logic.js';

export default function Cart() {
  const { totals, setQty, code, setCode, placeOrder, placing, lastOrder, setLastOrder, go, campus } = useApp();
  const [input, setInput] = useState(code);
  const [err, setErr] = useState('');
  const [pay, setPay] = useState('UPI');

  const apply = c => {
    const k = (c || input).trim().toUpperCase();
    if (!k) return;
    if (!DEMO_CODES[k]) { setErr(`"${k}" isn't a demo code. Try STUDENT20, FIRSTBYTE or FREEDEL.`); return; }
    setErr(''); setCode(k); setInput(k);
  };

  if (lastOrder && !totals.count) {
    const o = lastOrder;
    return (
      <div className="wrap page">
        <div className="success-card" id="order-success">
          <span className="success-ico"><Icon name="check" size={34} /></span>
          <p className="eyebrow">Simulated order confirmed · #{o.id}</p>
          <h1>Your food is on its way</h1>
          <p className="page-sub">Estimated delivery in about {o.eta} minutes to {campus}. This is a demo: no order was sent and no money was charged.</p>
          <div className="success-stats">
            <div><small>Paid ({o.payment}, simulated)</small><strong>{inr(o.total)}</strong></div>
            <div><small>Items</small><strong>{o.items}</strong></div>
            <div className="good"><small>You saved</small><strong>{inr(o.saved)}</strong></div>
          </div>
          <div className="track">
            {['Order confirmed', 'Restaurant preparing', 'Out for delivery', 'Delivered'].map((s, i) => <div key={s} className={'track-step' + (i === 0 ? ' done' : i === 1 ? ' now' : '')}><i />{s}</div>)}
          </div>
          <div className="row-btns">
            <button className="btn btn-primary" onClick={() => go('savings')}><Icon name="chart" size={17} />View My Savings</button>
            <button className="btn btn-ghost" onClick={() => { setLastOrder(null); go('home'); }}>Order something else</button>
          </div>
        </div>
      </div>
    );
  }

  if (!totals.count) {
    return (
      <div className="wrap page">
        <header className="page-head"><p className="eyebrow">Cart</p><h1>Your cart</h1></header>
        <Empty icon="cart" title="Your cart is empty" text="Pick a budget and add a meal, or let Byte AI choose for you." action="Explore meals" onAction={() => go('meals')} />
      </div>
    );
  }

  const t = totals;
  return (
    <div className="wrap page">
      <header className="page-head"><p className="eyebrow">Smart cart</p><h1>Your cart</h1><p className="page-sub">Delivering to {campus} · {t.count} item{t.count > 1 && 's'}</p></header>
      <div className="cart-layout">
        <section className="panel cart-lines">
          {t.lines.map(l => (
            <div key={l.id} className="cart-line">
              <FoodImg item={l.meal} className="cl-img" />
              <div className="cl-info">
                <div className="food-top"><VegMark veg={l.meal.veg} /><strong>{l.meal.name}</strong></div>
                <small>{l.meal.restaurant} · {inr(l.meal.price)} each{l.meal.original && <> · <s>{inr(l.meal.original)}</s></>}</small>
              </div>
              <QtyControl qty={l.qty} onInc={() => setQty(l.id, l.qty + 1)} onDec={() => setQty(l.id, l.qty - 1)} />
              <strong className="cl-total">{inr(l.meal.price * l.qty)}</strong>
              <button className="icon-btn sm" aria-label={`Remove ${l.meal.name}`} onClick={() => setQty(l.id, 0)}><Icon name="trash" size={16} /></button>
            </div>
          ))}
          {!t.deliveryWaived && <p className="nudge"><Icon name="bolt" size={15} />Add {inr(FEES.freeDeliveryAbove - t.itemTotal)} more for free delivery, or start a group order to split the fee.</p>}
          <button className="link-btn" onClick={() => go('meals')}><Icon name="plus" size={14} />Add more items</button>
        </section>

        <aside className="cart-side">
          <div className="panel">
            <h2 className="h-sm">Offer codes</h2>
            <div className="code-row">
              <label className="sr-only" htmlFor="code-input">Offer code</label>
              <input id="code-input" value={input} onChange={e => setInput(e.target.value.toUpperCase())} placeholder="Enter demo code" onKeyDown={e => e.key === 'Enter' && apply()} />
              {code ? <button className="btn btn-soft" onClick={() => { setCode(''); setInput(''); }}>Remove</button> : <button className="btn btn-primary" onClick={() => apply()}>Apply</button>}
            </div>
            {err && <p className="err">{err}</p>}
            {code && t.codeError && <p className="err">{t.codeError}</p>}
            {code && !t.codeError && <p className="ok-msg"><Icon name="check" size={14} />{code} applied: {DEMO_CODES[code].label}</p>}
            <div className="code-list">
              {Object.entries(DEMO_CODES).map(([k, v]) => (
                <button key={k} className={'code-opt' + (code === k ? ' on' : '')} onClick={() => apply(k)}><code>{k}</code><small>{v.label}</small></button>
              ))}
            </div>
          </div>

          <div className="panel" id="price-breakdown">
            <h2 className="h-sm">Price breakdown</h2>
            <dl className="breakdown">
              <div><dt>Item total (MRP)</dt><dd>{inr(t.mrp)}</dd></div>
              {t.dealSavings > 0 && <div className="good"><dt>Student deal savings</dt><dd>−{inr(t.dealSavings)}</dd></div>}
              <div><dt>Delivery fee</dt><dd>{t.deliveryWaived ? <><s>{inr(FEES.delivery)}</s> Free</> : inr(t.delivery)}</dd></div>
              <div><dt>Platform fee</dt><dd>{inr(t.platform)}</dd></div>
              <div><dt>Taxes (5% GST, simulated)</dt><dd>{inr(t.taxes)}</dd></div>
              {t.codeDiscount > 0 && <div className="good"><dt>Code {code}</dt><dd>−{inr(t.codeDiscount)}</dd></div>}
              <div className="total"><dt>To pay</dt><dd>{inr(t.total)}</dd></div>
            </dl>
            {t.totalSaved > 0 && <p className="saved-pill"><Icon name="wallet" size={15} />You save {inr(t.totalSaved)} on this order</p>}
            <fieldset className="pay">
              <legend>Payment method (simulated)</legend>
              {['UPI', 'Card', 'Cash on delivery'].map(p => (
                <label key={p} className={'pay-opt' + (pay === p ? ' on' : '')}><input type="radio" name="pay" id={'pay-' + p.split(' ')[0]} checked={pay === p} onChange={() => setPay(p)} />{p}</label>
              ))}
            </fieldset>
            <button className="btn btn-primary btn-block btn-lg" onClick={() => placeOrder(pay)} disabled={placing} id="checkout-btn">
              {placing ? <><span className="spinner" />Placing demo order…</> : <>Place demo order · {inr(t.total)}</>}
            </button>
            <SimNote>Checkout is simulated. No payment is taken and nothing is sent to a restaurant. Signed in as demo student {CONFIG.demoUser}.</SimNote>
          </div>
        </aside>
      </div>
    </div>
  );
}
