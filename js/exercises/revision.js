// Lauds and None: revision. Most answers are in index.html. The ones marked
// data-answer depend on what the reader said in earlier chapters.

import { LABOURS } from '../data.js';
import { $$, pounds } from '../helpers.js';
import { state } from '../state.js';
import { monthlyGap } from '../sums.js';
import { chosenPractice } from './practice.js';

const answers = {
  gap() {
    const gap = monthlyGap();
    if (gap > 0) {
      return `${pounds(gap)}, going by your figures in Prime. That’s the amount to compete for. Anything above it is up to you.`;
    }
    return 'Nothing, going by your figures in Prime. Your household already earns what it needs.';
  },

  skill() {
    const { name } = LABOURS.find(({ id }) => id === state.firstLabour);
    return `You chose this: ${name.toLowerCase()}. Have you asked anybody to show you yet?`;
  },

  practice() {
    const practice = chosenPractice();
    if (practice) return `You chose “${practice.name}”. Did you do it today?`;
    return 'You haven’t chosen anything yet. Sext has the three questions if you want to go back to them.';
  },
};

export function setup() {}

export function draw() {
  for (const element of $$('[data-answer]')) {
    element.textContent = answers[element.dataset.answer]();
  }
}
