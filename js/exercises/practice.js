// Sext: find something you'd do for its own sake.

import { $, $$, tick } from '../helpers.js';
import { state } from '../state.js';
import { createChecklist } from './checklist.js';

const root = $('#sext .exercise');
let checklist;

const passes = ({ checks }) => checks.every(Boolean);

// The activity the reader chose, as long as it still passes all three questions.
export const chosenPractice = () =>
  state.activities.find((activity) => activity.name === state.practice && passes(activity));

export function setup() {
  checklist = createChecklist({
    root,
    getItems: () => state.activities,
    questions: ['if nobody paid you', 'if a machine did it better', 'if nobody ever saw it'],
    extra: ({ name }) =>
      tick({
        type: 'radio',
        name: 'practice',
        checked: name === state.practice,
        label: 'this is the one',
      }),
    onChange: update,
  });

  root.addEventListener('input', ({ target }) => {
    if (target.name !== 'practice') return;
    state.practice = checklist.itemAt(target).name;
    update();
  });
}

export const draw = () => checklist.draw();

function update() {
  // Only something that passes can be chosen.
  $$('[name=practice]', root).forEach((radio, i) => {
    radio.closest('.tick').hidden = !passes(state.activities[i]);
  });
  $('.result', root).textContent = result();
}

function result() {
  const practice = chosenPractice();
  if (practice) return `You’ve chosen “${practice.name}”. It will be in your rules at the end.`;

  const passing = state.activities.filter(passes).length;
  if (passing) {
    return `${passing} of the ${state.activities.length} come through all three. Choose the one you’d miss most.`;
  }
  return 'Nothing has passed yet, and that’s common. Think about what you did for fun when you were eleven, before anyone was marking it.';
}
