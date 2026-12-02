import React, { useState } from 'react';
import { useApp, Icon, FoodImg, VegMark, QtyControl, SimNote, Empty } from '../components.jsx';
import { RESTAURANTS, MEALS, mealById } from '../data.js';
import { inr, FEES } from '../logic.js';

export default function Together() {
  const { group, groupApi, gTotals, toast, go } = useApp();
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRest, setNewRest] = useState('pizza');
  const [friend, setFriend] = useState('');
  const [placed, setPlaced] = useState(null);
  const [copied, setCopied] = useState(false);
  const rest = RESTAURANTS.find(r => r.id === group.restaurantId);
  const menu = MEALS.filter(m => m.restaurantId === group.restaurantId);

  const create = e => {
    e.preventDefault();
    const name = newName.trim() || 'Campus Lunch Group';
    groupApi.create(name, newRest);
    setCreating(false); setNewName(''); setPlaced(null);
    toast(`"${name}" created. Add friends and food.`);
  };
  const copy = async link => {
    try { await navigator.clipboard.writeText('https://' + link); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { const el = document.getElementById('invite-text'); if (el) { const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); } }
  };
  const addFriend = e => { e.preventDefault(); if (!friend.trim()) return; groupApi.addMember(friend); setFriend(''); };
  const place = () => { if (!gTotals.subtotal) return; setPlaced(groupApi.place()); };

  if (placed) {
    return (
      <div className="wrap page">
        <div className="success-card">
          <span className="success-ico"><Icon name="check" size={34} /></span>
          <p className="eyebrow">Simulated group order placed</p>
          <h1>{group.name} is on its way</h1>
          <p className="page-sub">{placed.people} people · {rest.name} · one delivery. No real order was sent.</p>
          <div className="success-stats">
            <div><small>Group total</small><strong>{inr(placed.groupTotal)}</strong></div>
            <div><small>Your share</small><strong>{inr(placed.total)}</strong></div>
            <div className="good"><small>Group saved</small><strong>{inr(placed.groupSaved)}</strong></div>
          </div>
          <div className="row-btns">
            <button className="btn btn-primary" onClick={() => go('savings')}><Icon name="chart" size={17} />See it in My Savings</button>
            <button className="btn btn-ghost" onClick={() => { groupApi.reset(); setPlaced(null); }}>Back to demo group</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap page">
      <header className="page-head with-actions">
        <div>
          <p className="eyebrow">Bite Together · group ordering</p>
          <h1>{group.name}</h1>
          <p className="page-sub">
            Ordering from <strong>{rest.name}</strong> · {group.members.length} {group.members.length === 1 ? 'person' : 'people'} · one delivery, fees shared
            {group.mode === 'demo' && <span className="tag-demo">Demo group</span>}
          </p>
        </div>
        <div className="row-btns">
          <button className="btn btn-primary" onClick={() => setCreating(!creating)} id="create-group-btn"><Icon name="plus" size={17} />Create group order</button>
          {group.mode !== 'demo' && <button className="btn btn-ghost" onClick={groupApi.reset}>Load demo group</button>}
        </div>
      </header>

      {creating && (
        <form className="panel create-panel" onSubmit={create} id="create-group">
          <h2>New group order</h2>
          <label className="field">
            <span>Group name</span>
            <input id="group-name" value={newName} onChange={e => setNewName(e.target.value)} placeholder="e.g. Hostel B Dinner Gang" maxLength={40} autoFocus />
          </label>
          <p className="field-label">Pick a restaurant</p>
          <div className="rest-pick">
            {RESTAURANTS.map(r => (
              <button type="button" key={r.id} className={'rest-opt' + (newRest === r.id ? ' on' : '')} onClick={() => setNewRest(r.id)}>
                <strong>{r.name}</strong><small>{r.tagline}</small><small>★ {r.rating} · {r.time} min</small>
              </button>
            ))}
          </div>
          <div className="row-btns">
            <button type="submit" className="btn btn-primary">Create group</button>
            <button type="button" className="btn btn-ghost" onClick={() => setCreating(false)}>Cancel</button>
          </div>
        </form>
      )}

      <div className="together">
        <div className="together-main">
          <div className="panel invite" id="invite-panel">
            <div className="invite-copy">
              <strong>Invite friends</strong>
              <small>Share a link so friends can add their own meals. Links are simulated in this prototype.</small>
            </div>
            {group.invite ? (
              <div className="invite-link">
                <code id="invite-text">{group.invite}</code>
                <button className="btn btn-sm btn-soft" onClick={() => copy(group.invite)}><Icon name={copied ? 'check' : 'copy'} size={15} />{copied ? 'Copied' : 'Copy'}</button>
              </div>
            ) : (
              <button className="btn btn-sm btn-soft" onClick={() => { groupApi.invite(); toast('Invite link generated (simulated)'); }}><Icon name="link" size={15} />Generate invite link</button>
            )}
          </div>

          <div className="members" id="group-members">
            {group.members.map(p => {
              const t = gTotals.people.find(x => x.id === p.id);
              return <Member key={p.id} p={p} t={t} menu={menu} />;
            })}
          </div>

          <form className="panel add-friend" onSubmit={addFriend} id="add-participant">
            <label className="sr-only" htmlFor="friend-name">Friend's name</label>
            <input id="friend-name" value={friend} onChange={e => setFriend(e.target.value)} placeholder="Add a friend by name" maxLength={24} />
            <button className="btn btn-primary" type="submit"><Icon name="plus" size={16} />Add</button>
            <button className="btn btn-ghost" type="button" onClick={() => groupApi.addRandom()}>Add a sample friend</button>
          </form>
        </div>

        <aside className="together-side">
          <div className="panel split" id="group-split">
            <h2>Bill split</h2>
            {gTotals.subtotal === 0 ? (
              <Empty icon="users" title="No food added yet" text="Add a meal for at least one person to see the split." />
            ) : (
              <>
                <table className="split-table">
                  <thead><tr><th>Person</th><th>Items</th><th>Pays</th></tr></thead>
                  <tbody>
                    {gTotals.people.map(p => (
                      <tr key={p.id} className={p.itemsTotal ? '' : 'muted'}>
                        <td>{p.name}{p.you && ' (you)'}</td><td>{inr(p.itemsTotal)}</td><td><strong>{p.itemsTotal ? inr(p.share) : '—'}</strong></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <dl className="breakdown">
                  <div><dt>Group subtotal</dt><dd>{inr(gTotals.subtotal)}</dd></div>
                  <div><dt>Delivery fee (one for all)</dt><dd>{inr(FEES.groupDelivery)}</dd></div>
                  <div><dt>Platform fee</dt><dd>{inr(FEES.groupPlatform)}</dd></div>
                  <div className="good"><dt>Group discount {gTotals.rate ? `(${gTotals.rate * 100}%)` : ''}</dt><dd>{gTotals.discount ? '−' + inr(gTotals.discount) : inr(0)}</dd></div>
                  <div className="total"><dt>Group total</dt><dd>{inr(gTotals.total)}</dd></div>
                </dl>
                <div className="tier">
                  <div className="tier-bar"><span style={{ width: Math.min(100, gTotals.subtotal / 700 * 100) + '%' }} /><i style={{ left: '57.1%' }} /></div>
                  <div className="tier-labels"><span>₹0</span><span style={{ left: '57.1%' }}>₹400 · 10%</span><span>₹700 · 15%</span></div>
                  <p>{gTotals.nextTier ? <>Add <strong>{inr(gTotals.nextTier)}</strong> more to unlock {gTotals.subtotal < 400 ? '10%' : '15%'} off.</> : <>Top group discount unlocked.</>}</p>
                </div>
              </>
            )}
          </div>

          {gTotals.subtotal > 0 && (
            <div className="panel savings-card" id="group-savings">
              <p className="eyebrow">Simulated savings</p>
              <div className="compare">
                <div><small>If everyone ordered alone</small><s>{inr(gTotals.soloTotal)}</s></div>
                <Icon name="arrow" size={18} />
                <div><small>Ordering together</small><strong>{inr(gTotals.total)}</strong></div>
              </div>
              <p className="big-save">{inr(gTotals.saved)} <span>saved by the group</span></p>
              <p className="fine">Solo orders pay {inr(FEES.soloDelivery)} delivery + {inr(FEES.soloPlatform)} platform each, plus a {inr(FEES.smallOrderFee)} small-order fee below {inr(FEES.smallOrderBelow)}.</p>
              <button className="btn btn-primary btn-block" onClick={place}>Place simulated group order</button>
            </div>
          )}
          <SimNote>Fees and discounts are illustrative. No real order is placed.</SimNote>
        </aside>
      </div>
    </div>
  );
}

function Member({ p, t, menu }) {
  const { groupApi } = useApp();
  const [adding, setAdding] = useState(false);
  return (
    <article className="member">
      <header className="member-head">
        <span className={'mavatar c' + (p.name.charCodeAt(0) % 5)}>{p.name[0]}</span>
        <div className="member-name"><strong>{p.name}{p.you && <span className="you">You</span>}</strong><small>{p.items.length ? `${p.items.reduce((s, i) => s + i.qty, 0)} item(s)` : 'Hasn’t picked yet'}</small></div>
        <div className="member-pay">
          <small>Pays</small><strong>{t && t.itemsTotal ? inr(t.share) : '—'}</strong>
          {t && t.saved > 0 && <em>saves {inr(t.saved)}</em>}
        </div>
        {!p.you && <button className="icon-btn sm" aria-label={`Remove ${p.name}`} onClick={() => groupApi.removeMember(p.id)}><Icon name="trash" size={16} /></button>}
      </header>
      {p.items.length > 0 && (
        <ul className="member-items">
          {p.items.map(it => {
            const m = mealById(it.mealId);
            return (
              <li key={it.mealId}>
                <VegMark veg={m.veg} /><span className="mi-name">{m.name}</span>
                <span className="mi-price">{inr(m.price * it.qty)}</span>
                <QtyControl small qty={it.qty} onInc={() => groupApi.setItemQty(p.id, m.id, it.qty + 1)} onDec={() => groupApi.setItemQty(p.id, m.id, it.qty - 1)} />
              </li>
            );
          })}
        </ul>
      )}
      {adding ? (
        <div className="menu-pick">
          {menu.map(m => (
            <button key={m.id} className="menu-opt" onClick={() => { groupApi.addItem(p.id, m.id); setAdding(false); }}>
              <FoodImg item={m} className="mo-img" />
              <span><VegMark veg={m.veg} /> {m.name}</span><strong>{inr(m.price)}</strong>
            </button>
          ))}
          <button className="link-btn" onClick={() => setAdding(false)}>Done</button>
        </div>
      ) : (
        <button className="link-btn add-item" onClick={() => setAdding(true)}><Icon name="plus" size={14} />Add item for {p.you ? 'yourself' : p.name}</button>
      )}
    </article>
  );
}
