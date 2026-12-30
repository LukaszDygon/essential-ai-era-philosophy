// Terce: paint a week, and see which candles it lights.

import { TIMES } from '../data.js';
import { $, tick } from '../helpers.js';
import { DAYS, FIRST_HOUR, HOURS_IN_DAY, lostWeek, state } from '../state.js';
import { goodsInWeek, hoursOf, labourTotals } from '../sums.js';

const BRIGHT = 7; // a candle this high in Matins is worth mentioning here

const root = $('#terce .exercise');
const grid = $('.week', root);
const brushes = $('.brushes', root);

let brush = 'make';

export function setup() {
  brushes.addEventListener('input', ({ target }) => (brush = target.value));

  $('[name=resetWeek]', root).addEventListener('click', () => {
    state.week = lostWeek();
    draw();
  });

  grid.addEventListener('click', ({ target }) => paint(target));
  grid.addEventListener('keydown', moveWithArrows);
  setupDragging();
}

export function draw() {
  brushes.innerHTML = TIMES.map(({ id, name }) =>
    tick({
      type: 'radio',
      name: 'brush',
      value: id,
      checked: id === brush,
      label: name,
    }).replace('<span>', `<i class="${id}"></i><span>`),
  ).join('');

  const heading = ['', ...DAYS].map((day) => `<span>${day}</span>`).join('');
  const rows = Array.from({ length: HOURS_IN_DAY }, (_, hour) => {
    const cells = DAYS.map(
      (_, day) => `<button data-index="${hour * DAYS.length + day}"></button>`,
    );
    return `<span>${FIRST_HOUR + hour}</span>${cells.join('')}`;
  });
  grid.innerHTML = heading + rows.join('');

  for (const cell of grid.querySelectorAll('button')) {
    cell.tabIndex = cell.dataset.index === '0' ? 0 : -1; // Tab reaches the grid once, then arrows
    updateCell(cell);
  }
  updateNeeds();
}

function updateCell(cell) {
  const index = Number(cell.dataset.index);
  const time = TIMES.find(({ id }) => id === state.week[index]);
  const day = DAYS[index % DAYS.length];
  const hour = FIRST_HOUR + Math.floor(index / DAYS.length);
  cell.className = time.id;
  cell.setAttribute('aria-label', `${day} ${hour}:00, ${time.name}`);
}

const isSameDay = (a, b) => (a.dataset.index - b.dataset.index) % DAYS.length === 0;

function paint(cell) {
  if (!cell?.matches('.week button')) return;
  state.week[cell.dataset.index] = brush;
  updateCell(cell);
  updateNeeds();
}

// A drag only starts painting when it reaches a second hour. Until then it might be
// a tap, which arrives as a click. Fingers also scroll the page up and down, so for
// touch only sideways movement counts.
function setupDragging() {
  let start = null;

  grid.addEventListener('pointerdown', ({ target }) => (start = target));
  grid.addEventListener('pointermove', ({ clientX, clientY, pointerType }) => {
    const cell = document.elementFromPoint(clientX, clientY);
    if (!start || cell === start) return;
    if (pointerType === 'touch' && isSameDay(cell, start)) return;
    paint(start);
    paint(cell);
    start = cell;
  });
  for (const type of ['pointerup', 'pointercancel']) {
    addEventListener(type, () => (start = null));
  }
}

function moveWithArrows(event) {
  const steps = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: DAYS.length, ArrowUp: -DAYS.length };
  const step = steps[event.key];
  if (!step) return;

  const next = $(`[data-index="${Number(event.target.dataset.index) + step}"]`, grid);
  if (!next) return;
  event.preventDefault();
  event.target.tabIndex = -1;
  next.tabIndex = 0;
  next.focus();
}

function updateNeeds() {
  $('.needs', root).innerHTML = goodsInWeek()
    .map(({ id, name, needs, have, met }) => {
      const missed = !met && state.candles[id].light >= BRIGHT;
      return `
        <li>
          <strong>${name}</strong>
          <strong>${met ? 'Lit' : 'Dark'}</strong>
          <span class="small">
            Needs about ${needs}. You have ${have}.
            ${missed ? 'This was one of your brighter ones at work.' : ''}
          </span>
        </li>`;
    })
    .join('');

  $('.summary', root).textContent =
    `The jobs you picked in Labours come to ${labourTotals().hours} hours a week between you. There are ${hoursOf('care')} hours of that sort of thing here.`;
}
