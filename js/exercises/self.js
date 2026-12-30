// Habit: say who you are without mentioning work or machines.

import { $, $$ } from '../helpers.js';
import { state } from '../state.js';

const OFF_LIMITS =
  /\b(ai|a\.i\.|chat ?gpt|chatbots?|robots?|machines?|algorithms?|jobs?|career|redundan\w*|laid off|sacked|unemploy\w*)\b/i;

const root = $('#habit .exercise');
const answers = $$('textarea', root);

export function setup() {
  answers.forEach((textarea, i) => {
    textarea.addEventListener('input', () => {
      state.self[i] = textarea.value;
      update();
    });
  });
}

export function draw() {
  answers.forEach((textarea, i) => (textarea.value = state.self[i]));
  update();
}

function update() {
  $('.result', root).textContent = result();
}

function result() {
  const slip = state.self.findIndex((answer) => OFF_LIMITS.test(answer));
  if (slip >= 0) {
    const [word] = state.self[slip].match(OFF_LIMITS);
    const place = ['first', 'second', 'third'][slip];
    return `You wrote “${word}” in the ${place} one. See if you can say it without that.`;
  }
  if (state.self.every((answer) => answer.trim())) {
    return 'Read those three back. That’s who the bad news happened to, and they were there first. They’ll go in your rules at the end.';
  }
  return '';
}
