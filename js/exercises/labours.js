// Labours: household skills, and what they'd save.

import { LABOURS } from '../data.js';
import { $, plural, pounds, tick } from '../helpers.js';
import { state } from '../state.js';
import { describeYears, labourTotals, yearsOfSavings } from '../sums.js';

const FULL_TIME = 35;
const WEEKS_IN_MONTH = 52 / 12;

const root = $('#labours .exercise');
const list = $('.labours', root);

export function setup() {
  list.addEventListener('input', ({ target }) => {
    const { id } = target.closest('li').dataset;
    const labour = state.labours[id];
    if (target.name === 'on') labour.on = target.checked;
    if (target.name === 'saves') labour.saves = Number(target.value);
    if (target.name === 'hours') labour.hours = Math.max(0, Number(target.value));
    if (target.name === 'first') state.firstLabour = id;
    update();
  });
}

export function draw() {
  list.innerHTML = LABOURS.map(row).join('');
  update();
}

function row({ id, kind, name, note, setup }, index) {
  const { on, saves, hours } = state.labours[id];
  const startsNewKind = kind !== LABOURS[index - 1]?.kind;
  const setupNote = setup ? ` About ${pounds(setup)} to start.` : '';
  const label = `<strong>${name}</strong> <span class="small">${note}${setupNote}</span>`;

  return `
    <li data-id="${id}">
      ${startsNewKind ? `<h4>${kind}</h4>` : ''}
      ${tick({ name: 'on', checked: on, label })}
      <div class="estimate small">
        <label>£ saved a month <input type="number" name="saves" step="5" value="${saves}"></label>
        <label>Hours a week <input type="number" name="hours" min="0" step="0.5" value="${hours}"></label>
        ${tick({ type: 'radio', name: 'first', checked: state.firstLabour === id, label: 'learn this first' })}
      </div>
    </li>`;
}

function update() {
  const { needBefore, saved, hours, setup, capped } = labourTotals();
  const rate = hours ? saved / (hours * WEEKS_IN_MONTH) : 0;
  const show = (name, text) => ($(`[data-total=${name}]`, root).textContent = text);

  show('hours', plural(hours, 'hour'));
  show('saved', pounds(saved));
  show('setup', pounds(setup));
  show('rate', `${rate < 0 ? '−' : ''}£${Math.abs(rate).toFixed(2)}`);

  const before = describeYears(yearsOfSavings(needBefore - state.budget.earnings, 0));
  const after = describeYears(yearsOfSavings());
  const notes = [
    `a week, between all of you. The store would last ${after} where it was ${before}.`,
  ];
  if (hours > FULL_TIME) notes.push('That’s a full-time job. Take something off the list.');
  if (capped) {
    notes.push(
      'I’ve capped one of the savings, since you can’t save more on a thing than you spend on it.',
    );
  }
  $('.summary', root).textContent = notes.join(' ');
}
