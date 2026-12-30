// A list the reader can add to, with the same three boxes beside each thing on it.
// Sext and Vespers both use it. Each item looks like { name, checks: [true, false, true] }.

import { $, escapeHtml, tick } from '../helpers.js';

// getItems returns the array in the state, questions are the labels for the three boxes,
// onChange runs after every change, and extra can add HTML to the end of a row.
export function createChecklist({ root, getItems, questions, onChange, extra = () => '' }) {
  const list = $('.checklist', root);
  const form = $('form', root);

  function row(item, index) {
    const name = escapeHtml(item.name);
    const boxes = questions.map((label, i) =>
      tick({ name: 'check', value: i, checked: item.checks[i], label }),
    );
    return `
      <li data-index="${index}">
        <strong>${name}</strong>
        ${boxes.join('')}
        <div class="row">
          ${extra(item)}
          <button class="plain" name="remove" aria-label="Take out ${name}">take out</button>
        </div>
      </li>`;
  }

  function draw() {
    list.innerHTML = getItems().map(row).join('');
    onChange();
  }

  const itemAt = (element) => getItems()[element.closest('li').dataset.index];

  list.addEventListener('input', ({ target }) => {
    if (target.name !== 'check') return;
    itemAt(target).checks[target.value] = target.checked;
    onChange();
  });

  list.addEventListener('click', ({ target }) => {
    if (target.name !== 'remove') return;
    getItems().splice(target.closest('li').dataset.index, 1);
    draw();
    form.newItem.focus();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.newItem.value.trim();
    const isNew = !getItems().some((item) => item.name === name);
    if (name && isNew) getItems().push({ name, checks: questions.map(() => false) });
    form.reset();
    draw();
    form.newItem.focus();
  });

  return { draw, itemAt };
}
