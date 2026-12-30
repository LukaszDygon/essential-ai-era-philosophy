// Converts answers saved before the site was reorganised in December 2026.
// Once you've opened the new version in your own browser, this file can go,
// along with the two mentions of it in state.js.

import { COSTS, GOODS, LABOURS } from './data.js';

export function readOldAnswers() {
  const old = JSON.parse(localStorage.getItem('hours-unlanded-3'));
  if (!old) return {};

  const byId = (list, convert) => Object.fromEntries(list.map(({ id }, i) => [id, convert(i)]));
  const checklist = (items, key) =>
    items.map((item) => ({ name: item.n, checks: item[key].map(Boolean) }));
  const timeNames = { act: 'together', feed: 'phone' };
  const { masters, ...otherEdits } = old.edits;
  const answers = Object.entries(old.x.ans).map(([decision, given]) => [
    decision,
    Object.fromEntries(Object.entries(given).map(([id, yes]) => [id, yes ? 'yes' : 'no'])),
  ]);

  return {
    started: Object.keys(old.seen).length > 0,
    candles: byId(GOODS, (i) => ({ light: old.light[i], onlyFromJob: !!old.only[i] })),
    jobGone: old.snuffed,
    costs: byId(COSTS, (i) => ({ amount: old.costs[i][0], on: !!old.costs[i][1] })),
    budget: {
      family: old.fam,
      sharing: old.others,
      earnings: old.earn,
      savings: old.store,
      growth: old.ret,
      crash: old.crash,
    },
    labours: byId(LABOURS, (i) => {
      const [on, saves, hours] = old.lab[i];
      return { on: !!on, saves, hours };
    }),
    firstLabour: LABOURS[old.first].id,
    week: old.week.map((time) => timeNames[time] ?? time),
    activities: checklist(old.acts, 'g'),
    practice: old.practice,
    holds: checklist(old.holds, 'v'),
    self: old.me,
    values: {
      chosen: old.x.pick,
      ordering: !!old.x.go,
      givenUp: old.x.out,
      sacrifices: old.x.cost,
      decision: old.x.q,
      ownQuestion: old.x.own,
      answers: Object.fromEntries(answers),
    },
    guests: old.seats,
    editedRules: masters === undefined ? otherEdits : { ...otherEdits, holds: masters },
  };
}
