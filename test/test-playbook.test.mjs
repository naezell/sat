import assert from 'node:assert/strict';
import test from 'node:test';
import { dailyPractice } from '../src/daily-bank.mjs';
import { emptyState } from '../src/model.mjs';
import { freshPlaybookPairs, playbookMethodItems, testDayPlaybook } from '../src/test-playbook.mjs';

function trial(form, round, correct, blank, reviewed = true) {
  return {
    id: form + round, total: 4, correct, studySeconds: round * 70,
    accuracy: { form, section: 'reading', round, blank, reversed: 0, reviewed },
  };
}

test('pacing rule requires two completed pairs with a consistent result', () => {
  const firstPair = [trial('usual', 1, 2, 1), trial('flagged', 1, 4, 0)];
  const secondPair = [trial('usual', 2, 3, 0), trial('flagged', 2, 3, 0)];
  const playbook = runs => testDayPlaybook({ ...emptyState(), runs }).pacing.find(row => row.section === 'reading');
  assert.equal(playbook(firstPair).rule, null);
  assert.equal(playbook([...firstPair, ...secondPair]).paired, 2);
  assert.match(playbook([...firstPair, ...secondPair]).rule, /provisional choice/);
  assert.deepEqual(playbook([...firstPair, ...secondPair]).outcomes.map(row => [row.correct, row.blank, row.seconds]),
    [[5, 1, 210], [7, 0, 210]]);
  assert.equal(playbook([...firstPair, trial('usual', 2, 4, 0), trial('flagged', 2, 3, 0)]).rule, null);
  assert.equal(playbook([...firstPair, trial('usual', 2, 3, 0), trial('flagged', 2, 4, 0, false)]).paired, 1);
});

test('a faster method needs two complete, clean pairs for a timing-only rule', () => {
  const state = emptyState();
  const pairs = freshPlaybookPairs(state, 'systems');
  const attempts = pairs.flatMap(([first, second], index) => [
    { id: 'run-' + first, ref: first, skill: 'systems', date: '2026-12-07', timed: true, fresh: true,
      strategy: 'algebra', outcome: 'correct', seconds: 42 + index },
    { id: 'run-' + second, ref: second, skill: 'systems', date: '2026-12-07', timed: true, fresh: true,
      strategy: 'desmos', outcome: 'correct', seconds: 21 + index },
  ]);
  const result = rows => testDayPlaybook({ ...state, attempts: rows, runs: [{ id: 'run', kind: 'calc-compare' }] })
    .methods.find(row => row.skill === 'systems');
  assert.equal(result(attempts.slice(0, 2)).rule, null);
  assert.match(result(attempts).rule, /Graph both equations/);
  assert.match(result(attempts.map((row, index) => index === 1 ? { ...row, outcome: 'guess', confidence: 'low' } : row)).rule,
    /Start with elimination or substitution/);
  assert.equal(result(attempts.map((row, index) => index === 3 ? { ...row, id: 'other-' + row.ref } : row)).paired, 1);
  assert.equal(freshPlaybookPairs({ ...state, coachOpened: [pairs[0][0]] }, 'systems').length, 1);
  assert.ok(playbookMethodItems.every(item => item.reserved && !dailyPractice.some(row => row.id === item.id)));
});
