// The reader's answers, kept in their own browser.

import { COSTS, GOODS, LABOURS } from './data.js';
import { readOldAnswers } from './old-answers.js';

const STORAGE_KEY = 'castle-answers';

export const FIRST_HOUR = 7;
export const HOURS_IN_DAY = 16;
export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// The week of somebody who has lost their job, hour by hour from 7:00.
const LOST_DAY = [
  'rest',
  'care',
  'phone',
  'rest',
  'phone',
  'care',
  'rest',
  'phone',
  'phone',
  'rest',
  'phone',
  'care',
  'rest',
  'phone',
  'phone',
  'phone',
];

// One entry for each hour of the week: Mon 7:00, Tue 7:00 ... Sun 22:00.
export const lostWeek = () => LOST_DAY.flatMap((time) => DAYS.map(() => time));

export const emptyValues = () => ({
  chosen: [],
  ordering: false,
  givenUp: [], // first to go comes first
  sacrifices: {}, // value id: what you last gave up for it
  decision: 0, // place in DECISIONS, or one past the end for your own question
  ownQuestion: '',
  answers: {}, // decision: { value id: 'yes' or 'no' }
});

function defaultAnswers() {
  const light = { wage: 8, mastery: 6, use: 5, company: 5, standing: 6, shape: 7 };
  return {
    started: false,
    candles: Object.fromEntries(
      GOODS.map(({ id }) => [id, { light: light[id], onlyFromJob: id === 'wage' }]),
    ),
    jobGone: false,
    costs: Object.fromEntries(COSTS.map(({ id, amount }) => [id, { amount, on: true }])),
    budget: { family: 3, sharing: 0, earnings: 0, savings: 100000, growth: 0, crash: 0 },
    labours: Object.fromEntries(
      LABOURS.map(({ id, on, saves, hours }) => [id, { on, saves, hours }]),
    ),
    firstLabour: 'dryStores',
    week: lostWeek(),
    activities: [
      { name: 'Fixing things', checks: [true, true, true] },
      { name: 'Cooking for people', checks: [true, true, true] },
      { name: 'Posting online', checks: [true, true, false] },
    ],
    practice: null, // the name of one activity
    holds: [
      { name: 'Employer', checks: [true, true, true] },
      { name: 'Landlord or lender', checks: [false, true, true] },
      { name: 'Cloud and email account', checks: [true, true, true] },
      { name: 'Phone company', checks: [false, false, true] },
    ],
    self: ['', '', ''],
    values: emptyValues(),
    guests: ['', '', ''],
    editedRules: {}, // rule id: the reader's own wording
  };
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return { ...defaultAnswers(), ...(saved ?? readOldAnswers()) };
  } catch {
    return defaultAnswers(); // storage is blocked or damaged
  }
}

export const state = load();

export function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Private windows can refuse to store anything. The page still works.
  }
}

export function clearAnswers() {
  Object.assign(state, defaultAnswers());
  save();
}
