// All data in this file is mock data for the Bytes & Bites concept prototype.
// Restaurants, campuses, people, prices and deals are fictional.

export const CONFIG = {
  credit: 'Concept & prototype by Rupali Jat',
  event: 'Swiggy Food for Thought 2.0',
  demoUser: 'Aarav',
};

// Food photos come from Unsplash (free licence). They load on a deployed site;
// if one fails, the card falls back to an illustrated tile automatically.
export const photo = (id, w = 640) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

export const CAMPUSES = [
  'Northfield Institute of Technology',
  'Riverside University',
  'Greenvale College',
  'Sunrise School of Management',
];

export const CUISINES = [
  'North Indian', 'South Indian', 'Biryani', 'Chinese', 'Street Food',
  'Pizza', 'Fast Food', 'Healthy', 'Desserts & Drinks',
];

export const BUDGETS = [100, 150, 200, 300];

export const RESTAURANTS = [
  { id: 'tiffin', name: 'Tiffin Theory', tagline: 'Home-style meals', time: 22, rating: 4.5 },
  { id: 'biryani', name: 'Biryani Byte House', tagline: 'Dum biryani since day one', time: 30, rating: 4.4 },
  { id: 'dosa', name: 'Dosa Diaries', tagline: 'Crisp South Indian classics', time: 20, rating: 4.6 },
  { id: 'momo', name: 'The Momo Lab', tagline: 'Momos, noodles, chilli everything', time: 22, rating: 4.3 },
  { id: 'wrap', name: 'Wrap Republic', tagline: 'Rolls built for walking to class', time: 16, rating: 4.2 },
  { id: 'pizza', name: 'Pizza Proof', tagline: 'Wood-fired, slice-friendly', time: 32, rating: 4.4 },
  { id: 'tandoor', name: 'Rolling Tandoor', tagline: 'Punjabi comfort food', time: 28, rating: 4.5 },
  { id: 'green', name: 'Green Bowl Kitchen', tagline: 'Bowls that keep you light', time: 20, rating: 4.3 },
  { id: 'sugar', name: 'Sugar Rush Café', tagline: 'Shakes, cakes, coffee', time: 15, rating: 4.6 },
  { id: 'tapri', name: 'Tapri Express', tagline: 'Street food, campus prices', time: 14, rating: 4.4 },
  { id: 'burger', name: 'Burger Bytes', tagline: 'Stacked burgers and fries', time: 20, rating: 4.1 },
];

const R = Object.fromEntries(RESTAURANTS.map(r => [r.id, r.name]));

// tags: filling | light | spicy | sweet | healthy | cheesy | comfort
// meal: breakfast | lunch | dinner | snack | late-night
const m = (id, name, rid, price, orig, veg, cuisine, rating, time, tags, meal, img, emoji, extra = {}) => ({
  id, name, restaurantId: rid, restaurant: R[rid], price, original: orig || null, veg, cuisine,
  rating, time, tags, meal, img, emoji, serves: 1, groupFriendly: false, ...extra,
});

export const MEALS = [
  m('m1', 'Paneer Makhani Rice Bowl', 'tiffin', 139, 179, true, 'North Indian', 4.5, 24, ['filling', 'comfort'], ['lunch', 'dinner'], '1585937421612-70a008356fbe', '🍛', { why: 'Rice and rich gravy in one bowl' }),
  m('m2', 'Rajma Chawal Bowl', 'tiffin', 99, null, true, 'North Indian', 4.6, 20, ['filling', 'comfort'], ['lunch', 'dinner'], '1596797038530-2c107229654b', '🍛', { why: 'Protein-heavy, tastes like home' }),
  m('m3', 'Mini Thali', 'tiffin', 129, 159, true, 'North Indian', 4.7, 25, ['filling', 'comfort', 'healthy'], ['lunch', 'dinner'], '1546833999-b9f581a1996d', '🍱', { why: 'Dal, sabzi, 3 rotis and rice', badge: 'Bestseller' }),
  m('m4', 'Aloo Paratha + Curd', 'tiffin', 89, null, true, 'North Indian', 4.4, 20, ['filling', 'comfort'], ['breakfast', 'lunch'], '1601050690597-df0568f70950', '🫓', { why: 'Two stuffed parathas with curd' }),
  m('m5', 'Veg Dum Biryani', 'biryani', 149, 189, true, 'Biryani', 4.4, 30, ['filling', 'spicy'], ['lunch', 'dinner'], '1563379091339-03b21ab4a4f8', '🍚', { why: 'Slow-cooked with raita and salan' }),
  m('m6', 'Chicken Dum Biryani', 'biryani', 189, 229, false, 'Biryani', 4.6, 30, ['filling', 'spicy'], ['lunch', 'dinner'], '1589302168068-964664d93dc0', '🍗', { why: 'Half plate, generous chicken', badge: 'Trending' }),
  m('m7', 'Biryani Family Pack (serves 4)', 'biryani', 549, 699, false, 'Biryani', 4.5, 35, ['filling', 'spicy'], ['lunch', 'dinner'], '1633945274405-b6c8069047b0', '🍗', { serves: 4, groupFriendly: true, why: 'Built for sharing, ₹137 each' }),
  m('m8', 'Masala Dosa + Filter Coffee', 'dosa', 99, 129, true, 'South Indian', 4.7, 18, ['light', 'comfort'], ['breakfast', 'snack'], '1630383249896-424e482df921', '🥞', { why: 'Crisp dosa, strong coffee', badge: 'Bestseller' }),
  m('m9', 'Idli Vada Combo', 'dosa', 79, null, true, 'South Indian', 4.5, 16, ['light', 'healthy'], ['breakfast', 'snack'], '1589301760014-d929f3979dbc', '🍥', { why: 'Steamed, light, ready fast' }),
  m('m10', 'Ghee Podi Uttapam', 'dosa', 119, null, true, 'South Indian', 4.4, 20, ['filling', 'spicy'], ['breakfast', 'lunch'], '1668236543090-82eba5ee5976', '🥞', { why: 'Thick, spiced and filling' }),
  m('m11', 'Veg Steamed Momos (8)', 'momo', 89, null, true, 'Chinese', 4.3, 20, ['light'], ['snack', 'late-night'], '1534422298391-e4f8c172dddb', '🥟', { why: 'Light snack with fiery chutney' }),
  m('m12', 'Chicken Fried Momos (8)', 'momo', 119, 139, false, 'Chinese', 4.5, 22, ['spicy'], ['snack', 'late-night'], '1625220194771-7ebdea0b70b9', '🥟', { why: 'Crunchy outside, juicy inside' }),
  m('m13', 'Veg Hakka Noodles', 'momo', 129, null, true, 'Chinese', 4.2, 24, ['filling', 'spicy'], ['lunch', 'dinner', 'late-night'], '1585032226651-759b368d7246', '🍜', { why: 'Big portion, wok-tossed' }),
  m('m14', 'Paneer Tikka Wrap', 'wrap', 109, 139, true, 'Street Food', 4.4, 15, ['spicy', 'filling'], ['lunch', 'snack'], '1626700051175-6818013e1d4f', '🌯', { why: 'Eat it on the walk to class' }),
  m('m15', 'Chicken Seekh Roll', 'wrap', 129, null, false, 'Street Food', 4.3, 18, ['spicy'], ['lunch', 'snack', 'late-night'], '1529006557810-274b9b2fc783', '🌯', { why: 'Smoky kebab, mint chutney' }),
  m('m16', 'Margherita Pizza (7")', 'pizza', 149, 199, true, 'Pizza', 4.3, 30, ['cheesy', 'comfort'], ['lunch', 'dinner', 'late-night'], '1513104890138-7c749659a591', '🍕', { why: 'Classic, cheesy, personal size' }),
  m('m17', 'Farmhouse Pizza (10", serves 2)', 'pizza', 289, 369, true, 'Pizza', 4.5, 32, ['cheesy', 'filling'], ['dinner', 'late-night'], '1565299624946-b28f40a0ae38', '🍕', { serves: 2, groupFriendly: true, why: 'Loaded veg, split it two ways' }),
  m('m18', 'Chicken Tikka Pizza (10")', 'pizza', 329, 399, false, 'Pizza', 4.4, 34, ['cheesy', 'spicy'], ['dinner', 'late-night'], '1594007654729-407eedc4be65', '🍕', { serves: 2, groupFriendly: true, why: 'Tandoori chicken on a wood-fired base' }),
  m('m19', 'Cheesy Garlic Bread', 'pizza', 89, null, true, 'Pizza', 4.2, 25, ['cheesy'], ['snack', 'late-night'], '1573140401552-3fab0b24306f', '🥖', { why: 'The side everyone steals' }),
  m('m20', 'Chole Bhature', 'tandoor', 119, null, true, 'North Indian', 4.6, 22, ['filling', 'spicy', 'comfort'], ['breakfast', 'lunch'], '1626132647523-66f5bf380027', '🫓', { why: 'Two bhature, spicy chole', badge: 'Trending' }),
  m('m21', 'Butter Chicken + 2 Naan', 'tandoor', 219, 259, false, 'North Indian', 4.7, 30, ['filling', 'comfort'], ['lunch', 'dinner'], '1603894584373-5ac82b2ae398', '🍗', { why: 'Creamy, mild, very filling' }),
  m('m22', 'Egg Curry Rice', 'tandoor', 129, null, false, 'North Indian', 4.3, 24, ['filling', 'spicy'], ['lunch', 'dinner'], '1574484284002-952d92456975', '🍳', { why: 'Two eggs, onion-tomato gravy' }),
  m('m23', 'Quinoa Power Bowl', 'green', 179, 209, true, 'Healthy', 4.4, 20, ['healthy', 'light'], ['lunch', 'dinner'], '1512621776951-a57141f2eefd', '🥗', { why: 'High protein, no food coma' }),
  m('m24', 'Grilled Chicken Salad', 'green', 199, null, false, 'Healthy', 4.3, 20, ['healthy', 'light'], ['lunch', 'dinner'], '1546069901-ba9599a7e63c', '🥗', { why: 'Lean protein for gym days' }),
  m('m25', 'Cold Coffee', 'sugar', 79, null, true, 'Desserts & Drinks', 4.6, 14, ['sweet'], ['snack', 'late-night'], '1572490122747-3968b75cc699', '🧋', { why: 'Thick, sweet, exam-season fuel' }),
  m('m26', 'Choco Lava Cake (2)', 'sugar', 99, 129, true, 'Desserts & Drinks', 4.5, 18, ['sweet'], ['snack', 'late-night'], '1624353365286-3f8d62daad51', '🍫', { why: 'Molten centre, made to share' }),
  m('m27', 'Birthday Cake (500 g)', 'sugar', 399, 499, true, 'Desserts & Drinks', 4.7, 35, ['sweet'], ['snack'], '1578985545062-69928b1d9587', '🎂', { serves: 6, groupFriendly: true, why: 'Serves 6, name written free' }),
  m('m28', 'Vada Pav Duo', 'tapri', 49, null, true, 'Street Food', 4.5, 12, ['spicy', 'filling'], ['snack', 'breakfast'], '1606491956689-2ea866880c84', '🍔', { why: 'Cheapest full snack on campus', badge: 'Under ₹50' }),
  m('m29', 'Pav Bhaji', 'tapri', 99, null, true, 'Street Food', 4.6, 18, ['filling', 'spicy', 'comfort'], ['lunch', 'dinner'], '1626074353765-517a681e40be', '🍛', { why: 'Buttery bhaji, two pav' }),
  m('m30', 'Masala Maggi + Chai', 'tapri', 59, 69, true, 'Street Food', 4.4, 12, ['comfort', 'spicy'], ['late-night', 'snack'], '1612929633738-8fe44f7ec841', '🍜', { why: 'The 2 a.m. hostel classic' }),
  m('m31', 'Veg Burger + Fries', 'burger', 119, 149, true, 'Fast Food', 4.1, 20, ['filling', 'cheesy'], ['lunch', 'snack', 'late-night'], '1568901346375-23c9450c58cd', '🍔', { why: 'Burger, fries, done' }),
  m('m32', 'Crispy Chicken Burger Meal', 'burger', 169, 199, false, 'Fast Food', 4.3, 22, ['filling'], ['lunch', 'dinner', 'late-night'], '1571091718767-18b5b1457add', '🍔', { why: 'Burger, fries and a drink' }),
];

export const mealById = id => MEALS.find(x => x.id === id);

export const DEAL_CATEGORIES = [
  { id: 'all', label: 'All deals' },
  { id: 'u100', label: 'Under ₹100' },
  { id: 'u150', label: 'Under ₹150' },
  { id: 'combo', label: 'Meal combos' },
  { id: 'group', label: 'Group deals' },
  { id: 'trending', label: 'Trending' },
  { id: 'dining', label: 'Dining offers' },
];

// cta: { type: 'cart', items: [mealIds] } | { type: 'group', restaurantId } | { type: 'save' }
export const DEALS = [
  { id: 'd1', cats: ['u100', 'combo'], title: 'Breakfast Before Lecture', desc: 'Masala dosa, filter coffee and a vada at Dosa Diaries.', price: 99, original: 149, badge: '34% off', img: '1630383249896-424e482df921', emoji: '🥞', restaurant: 'Dosa Diaries', valid: 'Daily, 7–11 a.m.', cta: { type: 'cart', items: ['m8'] } },
  { id: 'd2', cats: ['u100', 'trending'], title: 'Late-Night Maggi Run', desc: 'Masala Maggi with cutting chai, delivered till 2 a.m.', price: 59, original: 69, badge: '₹10 off', img: '1612929633738-8fe44f7ec841', emoji: '🍜', restaurant: 'Tapri Express', valid: '10 p.m.–2 a.m.', cta: { type: 'cart', items: ['m30'] } },
  { id: 'd3', cats: ['u150', 'combo'], title: 'Thali Thursday', desc: 'Full mini thali with dal, sabzi, three rotis and rice.', price: 129, original: 159, badge: '₹30 off', img: '1546833999-b9f581a1996d', emoji: '🍱', restaurant: 'Tiffin Theory', valid: 'Every Thursday', cta: { type: 'cart', items: ['m3'] } },
  { id: 'd4', cats: ['u150', 'trending'], title: 'Biryani Under ₹150', desc: 'Veg dum biryani with raita and mirchi ka salan.', price: 149, original: 189, badge: '21% off', img: '1563379091339-03b21ab4a4f8', emoji: '🍚', restaurant: 'Biryani Byte House', valid: 'Lunch hours', cta: { type: 'cart', items: ['m5'] } },
  { id: 'd5', cats: ['combo', 'u150'], title: 'Wrap + Cold Coffee', desc: 'Paneer tikka wrap with a thick cold coffee.', price: 149, original: 188, badge: 'Combo', img: '1626700051175-6818013e1d4f', emoji: '🌯', restaurant: 'Wrap Republic × Sugar Rush', valid: 'All day', cta: { type: 'cart', items: ['m14', 'm25'] } },
  { id: 'd6', cats: ['group', 'trending'], title: 'Pizza Night for 4', desc: 'Two 10" pizzas and garlic bread. Order together and split the bill.', price: 699, original: 857, badge: 'Group 18% off', img: '1565299624946-b28f40a0ae38', emoji: '🍕', restaurant: 'Pizza Proof', valid: 'Orders of 3+ people', cta: { type: 'group', restaurantId: 'pizza' } },
  { id: 'd7', cats: ['group'], title: 'Biryani Squad Pack', desc: 'Family pack that serves four. Works out to ₹137 per person.', price: 549, original: 699, badge: '₹150 off', img: '1633945274405-b6c8069047b0', emoji: '🍗', restaurant: 'Biryani Byte House', valid: 'Group orders', cta: { type: 'group', restaurantId: 'biryani' } },
  { id: 'd8', cats: ['group', 'combo'], title: 'Hostel Birthday Bundle', desc: '500 g cake plus two lava cakes. Free name on the cake.', price: 479, original: 627, badge: 'Celebration', img: '1578985545062-69928b1d9587', emoji: '🎂', restaurant: 'Sugar Rush Café', valid: 'Book 2 hrs ahead', cta: { type: 'group', restaurantId: 'sugar' } },
  { id: 'd9', cats: ['trending', 'u150'], title: 'Exam Week Fuel', desc: 'Chicken fried momos and a cold coffee for long study nights.', price: 179, original: 218, badge: 'Exam special', img: '1625220194771-7ebdea0b70b9', emoji: '🥟', restaurant: 'The Momo Lab × Sugar Rush', valid: 'During exam weeks', cta: { type: 'cart', items: ['m12', 'm25'] } },
  { id: 'd10', cats: ['dining'], title: '15% Off with Student ID', desc: 'Show a valid college ID when you dine in at Rolling Tandoor.', price: null, original: null, badge: 'Dine-in', img: '1603894584373-5ac82b2ae398', emoji: '🍽️', restaurant: 'Rolling Tandoor', valid: 'Mon–Fri, dine-in only', cta: { type: 'save' } },
  { id: 'd11', cats: ['dining'], title: 'Free Refill Fridays', desc: 'Unlimited cold coffee refills for groups of three or more.', price: null, original: null, badge: 'Dine-in', img: '1572490122747-3968b75cc699', emoji: '🧋', restaurant: 'Sugar Rush Café', valid: 'Fridays, 3–7 p.m.', cta: { type: 'save' } },
  { id: 'd12', cats: ['u100'], title: 'Vada Pav Duo at ₹49', desc: 'Two vada pav with dry garlic chutney and fried chilli.', price: 49, original: 60, badge: 'Under ₹50', img: '1606491956689-2ea866880c84', emoji: '🍔', restaurant: 'Tapri Express', valid: 'All day', cta: { type: 'cart', items: ['m28'] } },
];

export const MOMENTS = [
  { id: 'bday', title: 'Birthday celebrations', line: 'Cake at midnight, pizza for the floor.', meals: ['m27', 'm17'], deal: 'Hostel Birthday Bundle, ₹479', restaurantId: 'sugar', group: 'Midnight Birthday Crew', img: '1578985545062-69928b1d9587', emoji: '🎂' },
  { id: 'movie', title: 'Hostel movie nights', line: 'Pizza, garlic bread and something sweet.', meals: ['m17', 'm19'], deal: 'Pizza Night for 4, ₹699', restaurantId: 'pizza', group: 'Movie Night, Room 214', img: '1513104890138-7c749659a591', emoji: '🎬' },
  { id: 'study', title: 'Group study snacks', line: 'Momos and cold coffee keep the notes going.', meals: ['m11', 'm25'], deal: 'Exam Week Fuel, ₹179', restaurantId: 'momo', group: 'DBMS Revision Group', img: '1534422298391-e4f8c172dddb', emoji: '📚' },
  { id: 'club', title: 'College club events', line: 'Feed 15 volunteers without a spreadsheet.', meals: ['m7', 'm3'], deal: 'Biryani Squad Pack, ₹549', restaurantId: 'biryani', group: 'Coding Club Meetup', img: '1633945274405-b6c8069047b0', emoji: '🎤' },
  { id: 'outing', title: "Friends' outings", line: 'Street food crawl, one shared bill.', meals: ['m29', 'm28'], deal: 'Vada Pav Duo, ₹49', restaurantId: 'tapri', group: 'Sunday Street Food Crawl', img: '1626074353765-517a681e40be', emoji: '🛵' },
];

export const PEOPLE = ['Priya', 'Rohan', 'Sneha', 'Kabir', 'Ananya', 'Ishaan', 'Meera', 'Dev', 'Zoya', 'Arjun'];

export const DEMO_GROUP = {
  name: 'Friday Lunch Squad',
  restaurantId: 'tiffin',
  members: [
    { id: 'p0', name: 'Aarav', you: true, items: [{ mealId: 'm3', qty: 1 }] },
    { id: 'p1', name: 'Priya', items: [{ mealId: 'm1', qty: 1 }] },
    { id: 'p2', name: 'Rohan', items: [{ mealId: 'm2', qty: 1 }, { mealId: 'm4', qty: 1 }] },
    { id: 'p3', name: 'Sneha', items: [{ mealId: 'm4', qty: 1 }] },
  ],
};

// Simulated savings history (demo data).
export const SAVINGS_HISTORY = [
  { month: 'Jun', saved: 142, orders: 6 },
  { month: 'Jul', saved: 186, orders: 8 },
  { month: 'Aug', saved: 241, orders: 9 },
  { month: 'Sep', saved: 214, orders: 8 },
  { month: 'Oct', saved: 298, orders: 11 },
  { month: 'Nov', saved: 327, orders: 12 },
];

export const PAST_ORDERS = [
  { id: 'o1', date: '28 Nov', title: 'Friday Lunch Squad', type: 'Group', total: 152, saved: 58 },
  { id: 'o2', date: '26 Nov', title: 'Masala Dosa + Filter Coffee', type: 'Deal', total: 99, saved: 30 },
  { id: 'o3', date: '24 Nov', title: 'Movie Night, Room 214', type: 'Group', total: 196, saved: 71 },
  { id: 'o4', date: '21 Nov', title: 'Thali Thursday', type: 'Deal', total: 129, saved: 30 },
  { id: 'o5', date: '19 Nov', title: 'Rajma Chawal Bowl', type: 'Solo', total: 118, saved: 12 },
];

export const DEMO_CODES = {
  STUDENT20: { label: '20% off up to ₹60 on orders above ₹149', min: 149, kind: 'pct', value: 20, cap: 60 },
  FIRSTBYTE: { label: '₹50 off on orders above ₹199', min: 199, kind: 'flat', value: 50 },
  FREEDEL: { label: 'Free delivery, any order', min: 0, kind: 'delivery' },
};
