// Small helpers used everywhere.

export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

export const sum = (numbers) => numbers.reduce((total, n) => total + n, 0);

export function pounds(amount) {
  const sign = amount < 0 ? '−' : '';
  return `${sign}£${Math.abs(Math.round(amount)).toLocaleString('en-GB')}`;
}

export const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;

// ['a', 'b', 'c'] becomes "a, b and c"
export function joinWords(words) {
  if (words.length < 2) return words.join('');
  return `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`;
}

// Anything the reader typed must go through this before it goes into HTML.
export function escapeHtml(text) {
  return text.replace(/[&<>"]/g, (character) => `&#${character.charCodeAt(0)};`);
}

// A box to cross. Pass type: 'radio' when only one in the group can be crossed.
export function tick({
  type = 'checkbox',
  name,
  value = '',
  checked = false,
  disabled = false,
  label,
}) {
  return `
    <label class="tick">
      <input type="${type}" name="${name}" value="${value}"
        ${checked ? 'checked' : ''} ${disabled ? 'disabled' : ''}>
      <span>${label}</span>
    </label>`;
}
