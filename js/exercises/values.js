// Examen: choose five values, give them up one at a time to find their order,
// then put a decision to each of them from the top down.

import { DECISIONS, VALUES } from '../data.js';
import { $, $$, escapeHtml, joinWords, tick } from '../helpers.js';
import { emptyValues, state } from '../state.js';

const HOW_MANY = 5;
const OWN_QUESTION = 'My own question';
const NUMBERS = ['none', 'one', 'two', 'three', 'four'];

const root = $('#examen .exercise');
const steps = Object.fromEntries($$('[data-step]', root).map((step) => [step.dataset.step, step]));

/* ---------- What the answers mean ---------- */

const findValue = (id) => VALUES.find((value) => value.id === id);
export const valueName = (id) => findValue(id).name.toLowerCase();

const stillHeld = () => state.values.chosen.filter((id) => !state.values.givenUp.includes(id));

// The five values from most to least important, or null until they're in order.
export function valueOrder() {
  const held = stillHeld();
  if (!state.values.ordering || held.length > 1) return null;
  return [...held, ...state.values.givenUp.toReversed()];
}

export function currentQuestion() {
  const { decision, ownQuestion } = state.values;
  return DECISIONS[decision] ?? ownQuestion.trim();
}

const currentAnswers = () => state.values.answers[state.values.decision] ?? {};

// The highest value with an answer decides. Returns null if there isn't one yet.
export function verdict() {
  const order = valueOrder();
  const answers = currentAnswers();
  const place = order ? order.findIndex((id) => answers[id]) : -1;
  if (place < 0) return null;

  const decider = order[place];
  return {
    decider,
    answer: answers[decider],
    blankAbove: order.slice(0, place),
    against: order.filter((id) => answers[id] && answers[id] !== answers[decider]),
    answered: order.filter((id) => answers[id]).length,
  };
}

/* ---------- Events ---------- */

export function setup() {
  root.addEventListener('input', ({ target }) => {
    const values = state.values;
    const id = target.closest('li')?.dataset.id;

    if (target.name === 'chosen') {
      values.chosen = $$('[name=chosen]:checked', root).map((box) => box.value);
      updateChoose();
    } else if (target.name === 'decision') {
      values.decision = Number(target.value);
      drawDecision();
    } else if (target.name === 'ownQuestion') {
      values.ownQuestion = target.value;
      updateVerdict();
    } else if (target.name === 'sacrifice') {
      values.sacrifices[id] = target.value;
    } else if (target.name === `answer-${id}`) {
      values.answers[values.decision] = { ...currentAnswers(), [id]: target.value };
      updateVerdict();
    }
  });

  const actions = {
    startOrdering: () => Object.assign(state.values, { ordering: true, givenUp: [] }),
    giveUp: (button) => state.values.givenUp.push(button.value),
    undo: () => {
      if (state.values.givenUp.length) state.values.givenUp.pop();
      else state.values.ordering = false;
    },
    startAgain: () => (state.values = emptyValues()),
  };

  root.addEventListener('click', ({ target }) => {
    const action = target.matches('button') && actions[target.name];
    if (!action) return;
    action(target);
    draw();
    $('[data-step]:not([hidden]) :is(input, button)', root).focus({ preventScroll: true });
  });
}

/* ---------- Drawing ---------- */

export function draw() {
  let current = 'choose';
  if (state.values.ordering) current = valueOrder() ? 'ask' : 'giveUp';

  for (const [name, step] of Object.entries(steps)) step.hidden = name !== current;
  ({ choose: drawChoose, giveUp: drawGiveUp, ask: drawAsk })[current]();
}

function drawChoose() {
  $('.list', steps.choose).innerHTML = VALUES.map(({ id, name, meaning }) => {
    const label = `<strong>${name}</strong> ${meaning}`;
    const checked = state.values.chosen.includes(id);
    return `<li>${tick({ name: 'chosen', value: id, checked, label })}</li>`;
  }).join('');
  updateChoose();
}

function updateChoose() {
  const count = state.values.chosen.length;
  for (const box of $$('[name=chosen]', root)) box.disabled = count === HOW_MANY && !box.checked;
  $('[name=startOrdering]', root).disabled = count < HOW_MANY;
  $('[data-count]', root).textContent = `${count} of ${HOW_MANY} chosen`;
}

function drawGiveUp() {
  const held = stillHeld();
  const { givenUp } = state.values;

  $('[data-keep]', root).textContent = NUMBERS[held.length - 1];
  $('.list', steps.giveUp).innerHTML = held
    .map((id) => {
      const { name, meaning } = findValue(id);
      return `
        <li>
          <span><strong>${name}</strong> ${meaning}</span>
          <button name="giveUp" value="${id}" aria-label="Give up ${valueName(id)}">Give it up</button>
        </li>`;
    })
    .join('');
  $('[data-given-up]', root).textContent = givenUp.length
    ? `Given up so far: ${joinWords(givenUp.map(valueName))}.`
    : '';
  $('[name=undo]', steps.giveUp).textContent = givenUp.length
    ? 'Put the last one back'
    : 'Choose a different five';
}

function drawAsk() {
  $('[data-order]', root).innerHTML = valueOrder()
    .map((id, place) => {
      const sacrifice = escapeHtml(state.values.sacrifices[id] ?? '');
      const input = `<input type="text" name="sacrifice" maxlength="120" value="${sacrifice}"
        aria-label="What you last gave up for ${valueName(id)}">`;
      return `<li data-id="${id}"><strong>${findValue(id).name}</strong> ${place < 3 ? input : ''}</li>`;
    })
    .join('');

  $('[data-questions]', root).innerHTML = [...DECISIONS, OWN_QUESTION]
    .map((label, i) =>
      tick({
        type: 'radio',
        name: 'decision',
        value: i,
        checked: i === state.values.decision,
        label,
      }),
    )
    .join('');
  $('[name=ownQuestion]', root).value = state.values.ownQuestion;
  drawDecision();
}

function drawDecision() {
  $('[name=ownQuestion]', root).hidden = state.values.decision < DECISIONS.length;
  $('[data-answers]', root).innerHTML = valueOrder()
    .map((id) => {
      const { name, question } = findValue(id);
      const given = currentAnswers()[id] ?? '';
      const choice = (value, label) =>
        tick({ type: 'radio', name: `answer-${id}`, value, checked: given === value, label });
      return `
        <li data-id="${id}">
          <strong>${name}</strong>
          <span>${question}</span>
          <div class="row">${choice('yes', 'yes')} ${choice('no', 'no')} ${choice('', 'blank')}</div>
        </li>`;
    })
    .join('');
  updateVerdict();
}

function updateVerdict() {
  $('[data-question]', root).textContent = currentQuestion() || OWN_QUESTION;
  $('.result', root).textContent = describeVerdict(verdict());
}

function describeVerdict(result) {
  if (!result) return '';
  const { decider, answer, blankAbove, against, answered } = result;

  const parts = [`${findValue(decider).name} decides this one, and the answer is ${answer}.`];
  if (blankAbove.length) {
    const them = blankAbove.length > 1 ? 'them' : 'it';
    parts.push(
      `You’ve put ${joinWords(blankAbove.map(valueName))} higher, but left ${them} blank.`,
    );
  }
  if (against.length) {
    parts.push(
      `It goes against ${joinWords(against.map(valueName))}, so think about how you’d make up for that.`,
    );
  } else if (answered > 1) {
    parts.push('Nothing further down disagrees.');
  }
  parts.push('If the answer feels wrong to you, look at your order again.');
  return parts.join(' ');
}
