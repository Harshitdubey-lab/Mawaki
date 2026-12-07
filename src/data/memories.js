import { getDishByTitle } from './menuItems';

export const VISIT_TYPES = ['Date night', 'Birthday', 'Friends', 'Family', 'Solo'];

const STORAGE_KEY = 'mwaki_guest_memories_v1';

/**
 * SAMPLE PLACEHOLDER MEMORIES
 * --------------------------
 * These 11 entries are generic SAMPLE guest moments created for design & layout preview only.
 * They do NOT represent real individuals or third-party review sites.
 * Replace these entries with verified guest submissions before production launch.
 */
export const SAMPLE_MEMORIES = [
  {
    id: 'sample-1',
    guestName: 'Aarav',
    dish: 'The Smoked Old Fashioned',
    rating: 5,
    visitType: 'Date night',
    memory: 'Hickory smoke drifting across the table set the tone before our very first sip.',
    image: getDishByTitle('The Smoked Old Fashioned').image,
    createdAt: '2026-11-18T20:15:00.000Z',
    approved: true,
    isSample: true,
  },
  {
    id: 'sample-2',
    guestName: 'Meera',
    dish: 'Amber Glow Cocktail',
    rating: 5,
    visitType: 'Birthday',
    memory: 'Saffron and citrus balanced to perfection while the lounge lights warmed up for the night.',
    image: getDishByTitle('Amber Glow Cocktail').image,
    createdAt: '2026-11-17T21:40:00.000Z',
    approved: true,
    isSample: true,
  },
  {
    id: 'sample-3',
    guestName: 'Kabir',
    dish: 'Prawn Ghee Roast',
    rating: 5,
    visitType: 'Friends',
    memory: 'Rich coastal spice with a gentle warmth that kept our whole table reaching for more.',
    image: getDishByTitle('Prawn Ghee Roast').image,
    createdAt: '2026-11-15T19:50:00.000Z',
    approved: true,
    isSample: true,
  },
  {
    id: 'sample-4',
    guestName: 'Ananya',
    dish: 'Mwaki Signature Dessert',
    rating: 5,
    visitType: 'Birthday',
    memory: 'Watching hot caramel melt the dark chocolate dome tableside felt like pure theatre.',
    image:
      'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    createdAt: '2026-11-14T22:10:00.000Z',
    approved: true,
    isSample: true,
  },
  {
    id: 'sample-5',
    guestName: 'Rohan',
    dish: 'Global Tapas Platter',
    rating: 4,
    visitType: 'Friends',
    memory: 'Easygoing conversation over artisanal cheeses and olives, with an unhurried acoustic set.',
    image: getDishByTitle('Global Tapas Platter').image,
    createdAt: '2026-11-12T20:00:00.000Z',
    approved: true,
    isSample: true,
  },
  {
    id: 'sample-6',
    guestName: 'Diya',
    dish: "Chef's Special Dim Sum",
    rating: 5,
    visitType: 'Family',
    memory: 'Delicate truffle aroma inside each translucent bite; even my parents asked for a second round.',
    image: getDishByTitle("Chef's Special Dim Sum").image,
    createdAt: '2026-11-10T19:30:00.000Z',
    approved: true,
    isSample: true,
  },
  {
    id: 'sample-7',
    guestName: 'Vikram',
    dish: 'The Smoked Old Fashioned',
    rating: 5,
    visitType: 'Solo',
    memory: 'Grabbed a quiet corner at the bar after work—velvety bourbon and zero rush.',
    image: getDishByTitle('The Smoked Old Fashioned').image,
    createdAt: '2026-11-08T21:05:00.000Z',
    approved: true,
    isSample: true,
  },
  {
    id: 'sample-8',
    guestName: 'Nisha',
    dish: 'Amber Glow Cocktail',
    rating: 5,
    visitType: 'Date night',
    memory: 'Golden shimmer in the glass and warm amber lighting made our anniversary dinner feel timeless.',
    image: getDishByTitle('Amber Glow Cocktail').image,
    createdAt: '2026-11-06T20:45:00.000Z',
    approved: true,
    isSample: true,
  },
  {
    id: 'sample-9',
    guestName: 'Siddharth',
    dish: 'Prawn Ghee Roast',
    rating: 4,
    visitType: 'Family',
    memory: 'Paired the ghee roast with chilled drinks on a breezy Bhopal evening—bold and memorable.',
    image: getDishByTitle('Prawn Ghee Roast').image,
    createdAt: '2026-11-04T19:20:00.000Z',
    approved: true,
    isSample: true,
  },
  {
    id: 'sample-10',
    guestName: 'Tara',
    dish: 'The Smoked Old Fashioned',
    rating: 5,
    visitType: 'Friends',
    memory: 'We came for one round and stayed past midnight—great playlist and attentive bartenders.',
    image: getDishByTitle('The Smoked Old Fashioned').image,
    createdAt: '2026-11-02T22:30:00.000Z',
    approved: true,
    isSample: true,
  },
  {
    id: 'sample-11',
    guestName: 'Dev',
    dish: 'Global Tapas Platter',
    rating: 5,
    visitType: 'Solo',
    memory: 'Perfect late-afternoon pairing while unwinding with a book before the lounge energy kicked in.',
    image: getDishByTitle('Global Tapas Platter').image,
    createdAt: '2026-10-30T17:45:00.000Z',
    approved: true,
    isSample: true,
  },
];

// Read visitor submissions from localStorage (returns [] safely on SSR or storage issues)
const readStoredSubmissions = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

// Load approved memories with newest visitor submissions appearing first
export const loadApprovedMemories = () => {
  const stored = readStoredSubmissions();
  return [...stored, ...SAMPLE_MEMORIES].filter((item) => item.approved !== false);
};

/**
 * Persist a new guest memory locally and return the normalized record.
 *
 * BACKEND INTEGRATION NOTE:
 * Replace or extend the localStorage write below when connecting a live backend:
 *  - Google Sheets: `await fetch(APPS_SCRIPT_WEB_APP_URL, { method: 'POST', body: JSON.stringify(entry) })`
 *  - Formspree:     `await fetch('https://formspree.io/f/YOUR_FORM_ID', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(entry) })`
 *  - Firebase:      `await addDoc(collection(db, 'memories'), { ...entry, approved: false })`
 *
 * MODERATION NOTE:
 * Currently `approved` defaults to `true` so visitors immediately see their own note on the wall.
 * When wired to a shared backend, set `approved: false` until reviewed in your admin sheet/console.
 */
export const saveFeedback = ({ guestName, dish, rating, visitType, memory }) => {
  const dishMeta = getDishByTitle(dish);
  const entry = {
    id: `guest-${Date.now()}`,
    guestName: guestName.trim(),
    dish,
    rating: Number(rating),
    visitType,
    memory: memory.trim(),
    image: dishMeta.image,
    createdAt: new Date().toISOString(),
    approved: true,
    isSample: false,
  };

  try {
    const existing = readStoredSubmissions();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([entry, ...existing]));
  } catch {
    // Graceful no-op if storage quota is unavailable
  }

  return entry;
};
