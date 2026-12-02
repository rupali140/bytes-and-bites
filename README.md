# Bytes & Bites

Smart eating. Student savings.

An interactive concept prototype for **Swiggy Food for Thought 2.0**. It is not an official Swiggy product. All restaurants, campuses, prices, deals and savings are simulated. No real orders or payments.

## Run locally
```
npm install
npm run dev
```

## Build and deploy
```
npm run build
```
Upload the `dist/` folder to Vercel, Netlify or GitHub Pages (relative paths are already configured).

## Structure
- `src/data.js` mock restaurants, meals, deals, campuses, demo group. Edit `CONFIG.credit` for your team name.
- `src/logic.js` fees, offer codes, group split, Byte AI scoring (rule-based, no AI API).
- `src/pages/` Home, Meals, Together, Deals, ByteAI, Cart, Savings, Pitch, DemoGuide.
- Food photos load from Unsplash and fall back to illustrated tiles if offline.

## Demo codes
STUDENT20, FIRSTBYTE, FREEDEL
