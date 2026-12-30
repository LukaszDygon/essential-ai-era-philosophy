// Vespers: who has a hold on you.

import { $, sum } from '../helpers.js';
import { state } from '../state.js';
import { createChecklist } from './checklist.js';

const root = $('#vespers .exercise');
let checklist;

export function setup() {
  checklist = createChecklist({
    root,
    getItems: () => state.holds,
    questions: ['could drop me tomorrow', 'hard to leave', 'never asks me'],
    onChange: () => {
      $('.result', root).textContent = result();
    },
  });
}

export const draw = () => checklist.draw();

const strength = ({ checks }) => sum(checks.map(Number));

export function strongestHold() {
  const [strongest] = state.holds.toSorted((a, b) => strength(b) - strength(a));
  return strongest && strength(strongest) > 0 ? strongest : null;
}

export function adviceFor({ checks }) {
  const [, hardToLeave, neverAsks] = checks;
  if (hardToLeave) {
    return 'See if you can make it easier to leave, with a copy of whatever’s yours and somewhere else you could go.';
  }
  if (neverAsks) {
    return 'You could leave if you had to, which is a good position to ask for things from. You’ll get further if several of you ask together.';
  }
  return 'This one is fairly safe. Get the terms in writing so that it stays that way.';
}

function result() {
  const hold = strongestHold();
  if (!hold) {
    return 'Nobody has any hold on you, according to this. Check that you haven’t left out your landlord, your bank or your phone.';
  }
  return `The one to think about first is probably this: ${hold.name}. ${adviceFor(hold)}`;
}
