import React from 'react';
import { useApp, Icon, FoodImg, VegMark, Rating, AddButton, Empty } from '../components.jsx';
import { BUDGETS } from '../data.js';
import { inr } from '../logic.js';

const OPTS = {
  diet: [['veg', 'Vegetarian'], ['nonveg', 'Non-veg'], ['any', 'No preference']],
  craving: [['filling', 'Something filling'], ['light', 'Something light'], ['spicy', 'Spicy'], ['cheesy', 'Cheesy'], ['sweet', 'Sweet'], ['healthy', 'Healthy'], ['comfort', 'Comfort food']],
  meal: [['breakfast', 'Breakfast'], ['lunch', 'Lunch'], ['dinner', 'Dinner'], ['snack', 'Snack'], ['late-night', 'Late night']],
  mode: [['solo', 'Just me'], ['friends', 'With friends']],
};
const label = (k, v) => (OPTS[k].find(o => o[0] === v) || [, v])[1];

export default function ByteAI() {
  const { aiInput, setAiInput, aiResults, aiThinking, runAI } = useApp();
  const set = patch => setAiInput({ ...aiInput, ...patch });

  const Row = ({ k, title }) => (
    <div className="ai-field">
      <p className="filter-title">{title}</p>
      <div className="chips">
        {OPTS[k].map(([v, l]) => <button key={v} className={'chip' + (aiInput[k] === v ? ' on' : '')} onClick={() => set({ [k]: v })}>{l}</button>)}
      </div>
    </div>
  );

  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow ai-eyebrow"><Icon name="spark" size={14} />Byte AI · smart food assistant</p>
        <h1>Tell Byte AI what you feel like eating</h1>
        <p className="page-sub">Set your budget and mood. You get three picks with the reasons behind them.</p>
      </header>
      <div className="sim-banner">
        <Icon name="info" size={18} />
        <p><strong>Simulated assistant.</strong> In this prototype, recommendations come from rule-based scoring over the demo menu: budget, diet, craving, meal time, rating, deals and delivery time. No AI model or external API is called.</p>
      </div>

      <div className="ai-layout">
        <section className="panel ai-form" aria-label="Your preferences">
          <div className="ai-field">
            <p className="filter-title">Budget per person</p>
            <div className="chips">{BUDGETS.map(b => <button key={b} className={'chip' + (aiInput.budget === b ? ' on' : '')} onClick={() => set({ budget: b })}>{inr(b)}</button>)}</div>
          </div>
          <Row k="diet" title="Preference" />
          <Row k="craving" title="Craving" />
          <Row k="meal" title="Meal type" />
          <Row k="mode" title="Ordering" />
          <button className="btn btn-primary btn-block btn-lg" onClick={() => runAI()} disabled={aiThinking} id="ai-generate">
            <Icon name="spark" size={18} />{aiThinking ? 'Finding meals…' : 'Get recommendations'}
          </button>
        </section>

        <section className="ai-chat" aria-live="polite">
          <div className="bubble user">
            {inr(aiInput.budget)} budget · {label('diet', aiInput.diet)} · {label('craving', aiInput.craving).toLowerCase()} · {label('meal', aiInput.meal).toLowerCase()} · {aiInput.mode === 'solo' ? 'ordering solo' : 'ordering with friends'}
          </div>
          {aiThinking ? (
            <div className="bubble bot thinking"><span className="bot-ava"><Icon name="spark" size={15} /></span><span className="dots"><i /><i /><i /></span>Checking 32 meals near campus…</div>
          ) : aiResults.length ? (
            <>
              <div className="bubble bot"><span className="bot-ava"><Icon name="spark" size={15} /></span>Here are my top {aiResults.length} picks for you.</div>
              <div className="recs" id="ai-results">
                {aiResults.map((r, i) => (
                  <article key={r.meal.id} className={'rec' + (i === 0 ? ' top' : '')}>
                    <div className="rec-media"><FoodImg item={r.meal} /><span className="match">{r.match}% match</span>{i === 0 && <span className="best">Best pick</span>}</div>
                    <div className="rec-body">
                      <div className="food-top"><VegMark veg={r.meal.veg} /><h3>{r.meal.name}</h3></div>
                      <p className="food-rest">{r.meal.restaurant} · <Rating value={r.meal.rating} /> · <Icon name="clock" size={12} /> {r.meal.time} min</p>
                      <p className="why-title">Why it fits</p>
                      <ul className="why">{r.reasons.map(x => <li key={x}><Icon name="check" size={14} />{x}</li>)}</ul>
                      <div className="food-foot">
                        <div className="price"><strong>{inr(r.meal.price)}</strong>{r.meal.original && <s>{inr(r.meal.original)}</s>}{r.meal.serves > 1 && <em>{inr(r.cost)}/person</em>}</div>
                        <AddButton meal={r.meal} />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <Empty icon="spark" title="Nothing fits those settings" text="Try a higher budget or switch the preference to No preference." />
          )}
        </section>
      </div>
    </div>
  );
}
