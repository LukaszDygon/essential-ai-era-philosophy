// Shows one chapter at a time, and starts its exercise.

import { $, $$ } from './helpers.js';
import { save, state } from './state.js';
import * as candles from './exercises/candles.js';
import * as budget from './exercises/budget.js';
import * as labours from './exercises/labours.js';
import * as week from './exercises/week.js';
import * as practice from './exercises/practice.js';
import * as holds from './exercises/holds.js';
import * as self from './exercises/self.js';
import * as values from './exercises/values.js';
import * as rules from './exercises/rules.js';
import * as revision from './exercises/revision.js';

// Every exercise has setup(), which runs once, and draw(), which runs each time its chapter opens.
const exercises = {
  matins: candles,
  lauds: revision,
  prime: budget,
  labours: labours,
  terce: week,
  sext: practice,
  none: revision,
  vespers: holds,
  habit: self,
  examen: values,
  compline: rules,
};

function openChapter() {
  const wanted = location.hash.slice(1);
  const id = exercises[wanted] ? wanted : 'cover';

  document.body.dataset.chapter = id;
  for (const chapter of $$('.chapter')) chapter.hidden = chapter.id !== id;
  for (const link of $$('.hours a')) {
    if (link.hash === `#${id}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }

  if (id === 'cover') {
    $('#cover .button').textContent = state.started ? 'Carry on' : 'Begin';
  } else {
    state.started = true;
    exercises[id].draw();
  }
  scrollTo(0, 0);
}

for (const exercise of new Set(Object.values(exercises))) exercise.setup();

// Exercises change the state as these events pass through them, and it's saved here.
for (const type of ['input', 'click', 'submit', 'pointerup']) {
  $('main').addEventListener(type, save);
}

addEventListener('hashchange', () => {
  openChapter();
  $('.chapter:not([hidden]) [tabindex="-1"]').focus({ preventScroll: true });
});

openChapter();
