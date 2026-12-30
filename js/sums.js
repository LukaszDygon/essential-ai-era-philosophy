// Sums that more than one chapter needs.

import { COSTS, GOODS, LABOURS } from './data.js';
import { DAYS, HOURS_IN_DAY, state } from './state.js';
import { sum } from './helpers.js';

/* ---------- Money ---------- */

// Sharing a home follows the usual square-root rule: four people cost about twice as much as one.
function monthlyCosts() {
  const { family, sharing } = state.budget;
  const share = Math.sqrt(family / (family + sharing));

  return Object.fromEntries(
    COSTS.map(({ id, shared }) => {
      const { amount, on } = state.costs[id];
      return [id, on ? amount * (shared ? share : 1) : 0];
    }),
  );
}

export function labourTotals() {
  const chosen = LABOURS.filter(({ id }) => state.labours[id].on);
  const costs = monthlyCosts();
  const savedOn = {}; // cost id: pounds a month
  let extraSpending = 0;

  for (const { id, reduces } of chosen) {
    const { saves } = state.labours[id];
    if (reduces && saves > 0) savedOn[reduces] = (savedOn[reduces] ?? 0) + saves;
    else extraSpending -= saves;
  }

  // You can't save more on a thing than you spend on it.
  const saved = sum(Object.entries(savedOn).map(([id, amount]) => Math.min(amount, costs[id])));

  return {
    needBefore: sum(Object.values(costs)),
    saved: saved - extraSpending,
    hours: sum(chosen.map(({ id }) => state.labours[id].hours)),
    setup: sum(chosen.map(({ setup }) => setup)),
    capped: Object.entries(savedOn).some(([id, amount]) => amount > costs[id]),
  };
}

export function monthlyNeed() {
  const { needBefore, saved } = labourTotals();
  return needBefore - saved;
}

export const monthlyGap = () => monthlyNeed() - state.budget.earnings;

// How many years the savings last if you take the gap out of them every month.
export function yearsOfSavings(gap = monthlyGap(), setup = labourTotals().setup) {
  if (gap <= 0) return Infinity;

  const { savings, crash, growth } = state.budget;
  const pot = Math.max(0, savings - setup) * (1 - crash / 100);
  const monthlyGrowth = (1 + growth / 100) ** (1 / 12) - 1;

  if (monthlyGrowth === 0) return pot / gap / 12;
  if (pot * monthlyGrowth >= gap) return Infinity;
  return -Math.log(1 - (pot * monthlyGrowth) / gap) / Math.log(1 + monthlyGrowth) / 12;
}

export function describeYears(years) {
  if (years === Infinity) return 'It holds';
  if (years >= 100) return '100+ years';
  if (years < 1) return `${Math.round(years * 12)} months`;
  return `${years < 20 ? years.toFixed(1) : Math.round(years)} years`;
}

/* ---------- Time ---------- */

export const hoursOf = (time) => state.week.filter((entry) => entry === time).length;

// Hours of the day that hold the same thing on at least five days, not counting rest or the phone.
function regularHours() {
  const hours = Array.from({ length: HOURS_IN_DAY }, (_, hour) =>
    state.week.slice(hour * DAYS.length, (hour + 1) * DAYS.length),
  );
  return hours.filter((days) =>
    ['care', 'make', 'together', 'paid'].some((time) => days.filter((d) => d === time).length >= 5),
  ).length;
}

// Whether the week in Terce gives you each of the goods from Matins.
export function goodsInWeek() {
  const care = hoursOf('care');
  const make = hoursOf('make');
  const together = hoursOf('together');
  const paid = hoursOf('paid');
  const regular = regularHours();

  const needs = {
    wage: { needs: '8 paid hours', have: paid, met: paid >= 8 },
    mastery: { needs: '10 hours of making', have: make, met: make >= 10 },
    use: { needs: '14 hours of care or action', have: care + together, met: care + together >= 14 },
    company: { needs: '8 hours with others', have: together, met: together >= 8 },
    standing: {
      needs: '6 hours making and 4 with others',
      have: Math.min(make, 6) + Math.min(together, 4),
      met: make >= 6 && together >= 4,
    },
    shape: { needs: '3 hours kept the same on 5 days', have: regular, met: regular >= 3 },
  };
  return GOODS.map((good) => ({ ...good, ...needs[good.id] }));
}
