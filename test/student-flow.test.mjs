import test from 'node:test';
import assert from 'node:assert/strict';
import { comebackSet, improvementRecap, withActivity } from '../src/student-flow.mjs';
import { reconcileProgress } from '../src/family-client.mjs';
import { emptyState, validateState } from '../src/model.mjs';
import { parentSummary } from '../src/parent-summary.mjs';
import { questionFamilyKeys } from '../src/question-families.mjs';

const date = '2026-12-09';
const base = emptyState();
const checkpoint = { id: 'p1', status: 'incomplete', kind: 'comeback', position: 1, total: 3, skill: 'systems' };

test('tracking records only session checkpoints and a stale device does not reopen a finished session', () => {
  const open = withActivity(base, checkpoint, 10);
  assert.strictEqual(withActivity(open, checkpoint, 11), open);
  const finished = withActivity(open, { ...checkpoint, position: 3, status: 'finished' }, 20);
  const stale = withActivity(open, { ...checkpoint, position: 2 }, 30);
  const reconciled = reconcileProgress(open, stale, finished);
  assert.equal(reconciled.activity[0].status, 'finished');
  assert.equal(parentSummary(reconciled, date).activity[0].position, 3);
  const sanitized = validateState({ ...open, activity: [{ ...open.activity[0], response: 'private text' }] });
  assert.deepEqual(sanitized.activity, open.activity);
});

test('the comeback uses fresh families in a warm-up, focus, application sequence', () => {
  const make = (id, skill, level, prompt, figure) => ({ id, skill, level, prompt, figure });
  const bank = [
    make('warm', 'boundaries', 'Easy', 'How should the two clauses be joined?'),
    make('seen', 'systems', 'Medium', 'A bundle costs 12 dollars. Find each price.'),
    make('related', 'systems', 'Medium', 'A bundle costs 24 dollars. Find each price.'),
    make('focus', 'systems', 'Medium', 'Find the value of a that makes the lines coincide.'),
    make('apply', 'systems', 'Hard', 'Use the table to compare two subscriptions.', true),
  ];
  const lookup = Object.fromEntries(bank.map(item => [item.id, item]));
  const state = { ...base, attempts: [{ id: 'a', ref: 'seen', skill: 'systems', date, outcome: 'miss', fresh: true }] };
  const selected = comebackSet(bank, state, date, lookup);
  assert.deepEqual(selected.map(item => item.id), ['warm', 'focus', 'apply']);
  assert.equal(new Set(selected.flatMap(questionFamilyKeys)).size, 3);
});

test('the recap compares four comparable independent items and gives guesses no credit', () => {
  const tokens = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
  const attempts = tokens.map((ref, index) => ({ id: ref, ref, skill: 'systems', date: index < 4 ? '2026-12-01' : date,
    timed: true, fresh: true, outcome: index === 0 || index > 3 ? 'correct' : 'miss', confidence: index === 7 ? 'low' : 'high' }));
  const lookup = Object.fromEntries(tokens.map(ref => [ref, { id: ref, skill: 'systems', level: 'Medium', prompt: ref }]));
  assert.deepEqual(improvementRecap({ ...base, attempts }, date, lookup), { skill: 'systems', level: 'Medium', current: 3, previous: 1 });
  assert.equal(improvementRecap({ ...base, attempts: attempts.slice(1) }, date, lookup), undefined);
});
