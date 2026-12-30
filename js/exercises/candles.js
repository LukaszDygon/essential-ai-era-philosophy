// Matins: what your job gives you, and what's left without it.

import { GOODS } from '../data.js';
import { $, $$, joinWords, tick } from '../helpers.js';
import { state } from '../state.js';

const root = $('#matins .exercise');

export function setup() {
  $('.candles', root).addEventListener('input', ({ target }) => {
    const candle = state.candles[target.closest('.candle').dataset.id];
    if (target.name === 'light') candle.light = Number(target.value);
    if (target.name === 'onlyFromJob') candle.onlyFromJob = target.checked;
    update();
  });

  $('[name=takeJobAway]', root).addEventListener('click', () => {
    state.jobGone = !state.jobGone;
    update();
  });
}

export function draw() {
  $('.candles', root).innerHTML = GOODS.map(({ id, name, note }) => {
    const { light, onlyFromJob } = state.candles[id];
    return `
      <div class="candle" data-id="${id}">
        <div class="stage">
          <div class="flame"></div>
          <div class="wax"></div>
        </div>
        <strong>${name}</strong>
        <span class="small">${note}</span>
        <input type="range" name="light" min="0" max="10" value="${light}"
          aria-label="${name}: how much your job gives you">
        ${tick({ name: 'onlyFromJob', checked: onlyFromJob, label: 'only from an employer' })}
      </div>`;
  }).join('');
  update();
}

function update() {
  for (const element of $$('.candle', root)) {
    const { light, onlyFromJob } = state.candles[element.dataset.id];
    element.style.setProperty('--light', light);
    element.classList.toggle('out', light === 0 || (state.jobGone && onlyFromJob));
  }
  $('[name=takeJobAway]', root).textContent = state.jobGone ? 'Put it back' : 'Take the job away';
  $('.result', root).textContent = state.jobGone ? describeLoss() : '';
}

function describeLoss() {
  const lit = GOODS.filter(({ id }) => state.candles[id].light > 0);
  const names = (goods) => goods.map(({ name }) => name.toLowerCase());
  const lost = names(lit.filter(({ id }) => state.candles[id].onlyFromJob));
  const kept = names(lit.filter(({ id }) => !state.candles[id].onlyFromJob));

  if (!lost.length) {
    return 'You haven’t marked anything as coming only from an employer, not even the wage. If that’s true, you can afford to lose this job.';
  }
  if (!kept.length) {
    return 'Everything went out. Your whole life is resting on one job, so start with whichever candle would be easiest to light somewhere else.';
  }
  const them = kept.length > 1 ? 'them' : 'it';
  const wageNote = lost.includes('a wage') ? ' We’ll deal with the wage in Prime.' : '';
  return `Gone: ${joinWords(lost)}. You’ve still got ${joinWords(kept)}, but no employer will be arranging ${them} for you.${wageNote}`;
}
