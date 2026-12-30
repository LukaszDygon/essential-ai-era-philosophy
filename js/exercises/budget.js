// Prime: what a month costs, and how long your savings would last.

import { COSTS } from '../data.js';
import { $, $$, plural, pounds, tick } from '../helpers.js';
import { state } from '../state.js';
import { describeYears, monthlyGap, monthlyNeed, yearsOfSavings } from '../sums.js';

const SACKS = 100;
const SACKS_PER_YEAR = 2;

const root = $('#prime .exercise');

const sliderText = {
  family: String,
  sharing: String,
  earnings: pounds,
  savings: pounds,
  growth: (percent) => `${percent}% a year`,
  crash: (percent) => `${percent}% of it`,
};

export function setup() {
  $('.costs', root).addEventListener('input', ({ target }) => {
    const cost = state.costs[target.closest('li').dataset.id];
    if (target.name === 'on') cost.on = target.checked;
    if (target.name === 'amount') cost.amount = Math.max(0, Number(target.value));
    update();
  });

  $('.tally', root).addEventListener('input', ({ target }) => {
    state.budget[target.name] = Number(target.value);
    update();
  });
}

export function draw() {
  $('.costs', root).innerHTML = COSTS.map(({ id, name }) => {
    const { amount, on } = state.costs[id];
    return `
      <li data-id="${id}">
        ${tick({ name: 'on', checked: on, label: name })}
        <input type="number" name="amount" min="0" step="5" value="${amount}"
          aria-label="${name}, pounds a month">
      </li>`;
  }).join('');

  for (const input of $$('.slider input', root)) input.value = state.budget[input.name];
  update();
}

function update() {
  for (const slider of $$('.slider', root)) {
    const { name } = $('input', slider);
    $('output', slider).textContent = sliderText[name](state.budget[name]);
  }

  const years = yearsOfSavings();
  const full = Math.min(SACKS, Math.round(years * SACKS_PER_YEAR));
  $('.sacks', root).innerHTML =
    '<i class="full"></i>'.repeat(full) + '<i></i>'.repeat(SACKS - full);
  $('[data-years]', root).textContent = describeYears(years);
  $('.summary', root).textContent = summary(years);
}

function summary(years) {
  const need = pounds(monthlyNeed());
  if (monthlyGap() <= 0) {
    return `Your household needs ${need} a month and earns ${pounds(state.budget.earnings)}. You wouldn’t have to touch the store at all.`;
  }

  const sharingNote = state.budget.sharing ? '' : ' You haven’t tried sharing the house yet.';
  return `Your household needs ${need} a month. ${effectOfAHundredPounds(years)} Each sack is six months.${sharingNote}`;
}

function effectOfAHundredPounds(years) {
  if (years === Infinity) return 'The growth covers the difference, for as long as there is any.';

  const extra = yearsOfSavings(monthlyGap() - 100) - years;
  const start = 'Needing £100 less, or earning £100 more,';
  if (extra === Infinity) return `${start} would mean the store never empties.`;
  if (extra >= 1) return `${start} adds ${extra.toFixed(1)} years.`;
  return `${start} adds ${plural(Math.max(1, Math.round(extra * 12)), 'month')}.`;
}
