import { test } from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, getReviews, grade, validateState } from '../src/model.mjs';
import { nextCoachAction } from '../src/coach.mjs';
import { markMethodPractice, pointLossPatterns } from '../src/march-coaching.mjs';
import { methodRepairItems } from '../src/math-method-repair.mjs';
import { availableComparisons, comparisonResults } from '../src/speed-coach.mjs';
import { reservedOverlap } from '../src/content-quality.mjs';

const date = '2026-11-30';
const entry = (position, extra = {}) => ({
  id: 'note-' + position, date, skill: 'nonlinearEq', ref: 'Bluebook · 7, Math Module 2, Q' + position,
  outcome: 'miss', cause: 'method', fresh: true, ...extra,
});

test('debrief ranks distinct recent Bluebook signals and preserves resume and due retest priority', () => {
  const attempts = [entry(3), entry(4, { outcome: 'guess' }), entry(5, { cause: '', outcome: 'correct', slow: true }),
    entry(6, { cause: 'setup' }), entry(7, { ref: 'mock-item' }), entry(3, { id: 'duplicate' }),
    entry(8, { date: '2026-11-01' }), entry(9, { date: '2026-12-01' })];
  assert.deepEqual(pointLossPatterns(attempts, date).map(row => [row.category, row.misses, row.guesses, row.slow]),
    [['method', 1, 1, 0], ['execution', 1, 0, 0], ['pacing', 0, 0, 1]]);
  const state = { ...emptyState(), attempts: attempts.slice(0, 2) };
  const options = { canRetest: () => true, canCompare: () => true, freshCount: () => 4 };
  assert.equal(nextCoachAction(state, date, { ...options, active: true }).kind, 'resume');
  assert.equal(nextCoachAction(state, date, options).kind, 'method-repair');
  assert.equal(nextCoachAction(state, '2026-12-02', options).kind, 'retest');
});

test('matched practice schedules a delayed check only when both questions were attempted', () => {
  const notes = [entry(3), entry(4, { outcome: 'guess' })];
  const pair = methodRepairItems.filter(item => item.skill === 'nonlinearEq' && item.topic === 'repair')
    .map(item => ({ ...item, ref: item.id, outcome: 'correct' }));
  assert.equal(markMethodPractice(notes, pair.slice(0, 1), date)[0].repairedOn, undefined);
  const repaired = markMethodPractice(notes, pair, date);
  assert.equal(repaired[0].repairedOn, date);
  assert.equal(getReviews(repaired)[0].due, '2026-12-02');
  const firstCheck = entry(10, { date: '2026-12-02', outcome: 'correct', ref: 'calc-repair-nonlineareq-3', timed: true, reviewPass: 1 });
  assert.equal(getReviews([...repaired, firstCheck])[0].due, '2026-12-07');
  const secondCheck = entry(11, { date: '2026-12-07', outcome: 'correct', ref: 'calc-repair-nonlineareq-4', timed: true, reviewPass: 2 });
  assert.equal(getReviews([...repaired, firstCheck, secondCheck]).length, 0);
});

test('comparison excludes exposed items and honors the actual method assignment', () => {
  const [[first, second]] = availableComparisons([], [], 'nonlinearEq');
  assert.deepEqual(availableComparisons([], [first], 'nonlinearEq'), []);
  assert.deepEqual(validateState({ ...emptyState(), calculatorSeen: [first, second] }).calculatorSeen, [first, second]);
  const items = [{ ref: first, strategy: 'desmos', seconds: 28, outcome: 'correct' },
    { ref: second, strategy: 'algebra', seconds: 19, outcome: 'correct' }];
  assert.deepEqual(comparisonResults(items), { completed: 1, valid: 1, algebra: 19, desmos: 28 });
  items[0].outcome = 'guess';
  assert.equal(comparisonResults(items).valid, 0);
});

test('independently solved keys agree with every new published key', () => {
  const roots = [Math.sqrt(3 * 8 + 40), Math.sqrt(4 * 9 + 45), 10 + 3, 4 + Math.sqrt(5 * 14 + 30)];
  const constants = [(14 + 1) / 3, (4 + 4) / 2, 14 - 2 * 4, 10 - 3];
  const solve = (a, b, c, d, e, f, m, n) =>
    (m * (c * e - b * f) + n * (a * f - c * d)) / (a * e - b * d);
  const systems = [solve(4, 3, 43, 3, -2, 11, 2, -1), solve(5, 2, 46, 2, -3, -12, 3, -1),
    solve(5, -2, 9, 4, 3, 21, 1, 2), solve(2, 5, 29, 3, -2, -4, -1, 4)];
  const exponential = [3 * Math.log2((156 - 12) / 18), 2 * Math.log((184 + 5) / 7) / Math.log(3),
    107 + (107 - 35) * (32 - 16) / (16 - 4), 2 * Math.log(5 - 4) / Math.log(3) + 2 * Math.log(243) / Math.log(3)];
  const keys = [...roots, ...constants, ...systems, ...exponential];
  assert.equal(keys.length, methodRepairItems.length);
  for (const [index, item] of methodRepairItems.entries()) {
    assert.ok(grade(item, keys[index]), item.id);
    assert.ok(item.explanation.trim() && item.methodTip.trim(), item.id);
  }
});

test('near-duplicates across banks flag numeric template reuse, retaining distinct wording and bank scope', () => {
  const a = { id: 'one', skill: 'systems', prompt: 'What is the sum of x and y if 3x + y = 4 and x + y = 2?' };
  const b = { ...a, id: 'two', prompt: 'What is the sum of x and y if 5x + y = 8 and x + y = 3?' };
  const c = { ...b, id: 'three', prompt: 'A graph shows a pair of lines that never meet. What do their slopes have in common?' };
  assert.deepEqual(reservedOverlap({ first: [a, { ...b, id: 'same-bank' }], next: [b, c] })
    .map(row => [row.left, row.right, row.similarity]), [['one', 'two', 100], ['same-bank', 'two', 100]]);
});
