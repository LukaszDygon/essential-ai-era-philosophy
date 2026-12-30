// Compline: turns the answers from every chapter into a page of rules to edit and print.

import { LABOURS } from '../data.js';
import { $, $$, escapeHtml, joinWords, pounds } from '../helpers.js';
import { clearAnswers, state } from '../state.js';
import {
  describeYears,
  goodsInWeek,
  hoursOf,
  monthlyGap,
  monthlyNeed,
  yearsOfSavings,
} from '../sums.js';
import { adviceFor, strongestHold } from './holds.js';
import { chosenPractice } from './practice.js';
import { currentQuestion, valueName, valueOrder, verdict } from './values.js';

const root = $('#compline');
const list = $('.rules', root);
const guests = $$('.guests input', root);

export function setup() {
  guests.forEach((input, i) => {
    input.addEventListener('input', () => {
      state.guests[i] = input.value;
      delete state.editedRules.table; // so that the new name shows up
      drawRules();
    });
  });

  list.addEventListener('input', ({ target }) => {
    state.editedRules[target.dataset.id] = target.innerText.trim();
  });

  $('[name=print]', root).addEventListener('click', () => print());
  $('[name=clear]', root).addEventListener('click', () => {
    if (!confirm('Erase all your answers in this browser?')) return;
    clearAnswers();
    location.hash = '#cover';
  });
}

export function draw() {
  guests.forEach((input, i) => (input.value = state.guests[i]));
  drawRules();
}

function drawRules() {
  list.innerHTML = RULES.map(({ id, title, write }) => {
    const text = state.editedRules[id] ?? write();
    return `
      <li>
        <strong>${title}</strong>
        <div contenteditable="plaintext-only" role="textbox" aria-multiline="true"
          aria-label="${title}" data-id="${id}">${escapeHtml(text)}</div>
      </li>`;
  }).join('');
}

const RULES = [
  {
    id: 'worth',
    title: 'Worth',
    write: () =>
      'What people will pay me may go down a long way. That’s the price of my work, and I won’t treat it as a verdict on me.',
  },
  { id: 'self', title: 'Self', write: writeSelf },
  { id: 'values', title: 'Values', write: writeValues },
  { id: 'enough', title: 'Enough', write: writeEnough },
  { id: 'hours', title: 'Hours', write: writeHours },
  { id: 'labours', title: 'Labours', write: writeLabours },
  { id: 'practice', title: 'Practice', write: writePractice },
  { id: 'queues', title: 'Competing', write: writeCompeting },
  { id: 'holds', title: 'Holds', write: writeHolds },
  { id: 'table', title: 'Table', write: writeTable },
  {
    id: 'common',
    title: 'Common',
    write: () => 'Go to one meeting of something that’s run by the people who use it.',
  },
];

function writeSelf() {
  const openings = [
    'I’ve always been somebody who',
    'People come to me when',
    'Even if there’s a quicker way, I’ll go on',
  ];
  const sentences = state.self
    .map((answer, i) => answer.trim() && `${openings[i]} ${answer.trim().replace(/[.\s]+$/, '')}.`)
    .filter(Boolean);
  if (sentences.length) return sentences.join(' ');
  return 'I haven’t written down who I am apart from all this. There’s a place for it in Habit.';
}

function writeValues() {
  const order = valueOrder();
  if (!order) return 'I haven’t put my values in order yet.';

  const rule = `When we can’t decide, we look at it in this order: ${joinWords(order.map(valueName))}.`;
  const result = verdict();
  const question = currentQuestion();
  if (!result || !question) return rule;
  return `${rule} We asked “${question}” and ${valueName(result.decider)} said ${result.answer}.`;
}

function writeEnough() {
  const { earnings } = state.budget;
  const years = yearsOfSavings();
  const stillEarning = earnings ? `, with ${pounds(earnings)} still coming in` : '';
  const outcome =
    years === Infinity
      ? 'We can manage on that without touching the store.'
      : `That gives us about ${describeYears(years)} of being able to turn things down.`;
  return `We need ${pounds(monthlyNeed())} a month${stillEarning}. ${outcome}`;
}

function writeHours() {
  const dark = goodsInWeek()
    .filter(({ met }) => !met)
    .map(({ name }) => name.toLowerCase());
  const rule = `A week should have about ${hoursOf('make')} hours of making and learning in it, ${hoursOf('together')} with other people and ${hoursOf('care')} of cooking and washing and so on.`;
  return dark.length ? `${rule} I still need to think about ${joinWords(dark)}.` : rule;
}

function writeLabours() {
  const first = LABOURS.find(({ id }) => id === state.firstLabour);
  const later = LABOURS.filter((labour) => state.labours[labour.id].on && labour !== first);
  const names = later.map(({ name }) => name.toLowerCase());
  const laterNote = names.length ? ` Later on: ${names.join('; ')}.` : '';
  return `First thing to learn: ${first.name.toLowerCase()}.${laterNote} It isn’t all going to be done by one person.`;
}

function writePractice() {
  const practice = chosenPractice();
  if (practice)
    return `${practice.name}. Twenty minutes most days, and I don’t have to show anyone.`;
  return 'I haven’t decided yet. I’ll ask someone to show me something this month.';
}

function writeCompeting() {
  const gap = monthlyGap();
  if (gap > 0) {
    return `I’ll queue for ${pounds(gap)} a month because we need it. I won’t compete for anything just to be ahead of other people.`;
  }
  return 'We have enough, so I won’t compete for more just to be ahead of other people.';
}

function writeHolds() {
  const hold = strongestHold();
  if (hold) return `${hold.name} first. ${adviceFor(hold)}`;
  return 'Nobody has much of a hold on me at the moment and I’d like to keep it that way.';
}

function writeTable() {
  const names = state.guests.map((name) => name.trim()).filter(Boolean);
  if (names.length)
    return `Ask ${joinWords(names)} round before the end of the month. Then ask them again.`;
  return 'Think of three people and ask them round before the end of the month.';
}
