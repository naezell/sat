import { test } from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, grade, validateState } from '../src/model.mjs';
import { confidencePatterns, weeklyReview, plateauReport, formInventory } from '../src/coach-reports.mjs';
import { precisionItems, precisionResult } from '../src/precision-drills.mjs';
import { mergeBackups } from '../src/sync-tools.mjs';
import { bankCoverage } from '../src/content-quality.mjs';

const today = '2026-11-30';
const practice = (id, date, more = {}) => ({ id, date, ref: id, skill: 'systems', fresh: true, timed: true,
  outcome: 'miss', ...more });

test('precision drills verify setup, equivalent formats, entry errors, and textual reasoning', () => {
  const [tickets, fountain, freezer, films, signed, target, acres, ...reading] = precisionItems;
  const checks = [[tickets, (194 - 6 * 24) / (11 - 6)], [fountain, (8 + Math.sqrt(8 ** 2 - 4 * 12)) / 2],
    [freezer, 3 * Math.log2(20 / (6 - 1))], [films, 11 / 3], [signed, -4 / 7], [target, 2 * 14 / 5], [acres, 0.175 * 40]];
  for (const [item, value] of checks) assert.ok(grade(item, value), item.id);
  assert.deepEqual([tickets, fountain, freezer].map(row => row.setups[Number(row.setupKey)]),
    ['x+y=24 and 6x+11y=194', 'y=−x²+8x+1 and y=13', 'y=20(1/2)^(x/3)−6 and y=−1']);
  assert.equal(precisionResult(tickets, '0', '10').correct, true);
  assert.equal(precisionResult(tickets, '2', '10').correct, false);
  assert.equal(precisionResult(films, '11/3', '3.666').correct, true);
  assert.equal(precisionResult(films, '11/3', '3.6667').issue, 'entry');
  assert.equal(precisionResult(signed, '-4/7', '-.5714').correct, true);
  assert.equal(precisionResult(target, '28/5', '14/5').issue, 'entry');
  assert.equal(precisionResult(acres, '7', '7 acres').issue, 'entry');
  assert.deepEqual(reading.map(row => row.choices[row.answer].split(' ').slice(0, 3).join(' ')),
    ['The pass improved', 'Joining the club', 'Both packs were', 'A visual inspection']);
});

test('weekly and confidence evidence excludes guided work, repetitions and upcoming dates', () => {
  const attempts = [
    practice('a', '2026-11-22', { confidence: 'high' }),
    practice('b', '2026-11-25', { confidence: 'high' }),
    practice('c', '2026-11-27', { confidence: 'low', outcome: 'guess' }),
    practice('d', '2026-11-27', { guidance: true, guided: true, confidence: 'high' }),
    practice('e', '2026-11-29', { transferCheck: true, outcome: 'correct' }),
    practice('duplicate', '2026-11-29', { ref: 'b', confidence: 'high' }),
    practice('upcoming', '2026-12-01', { confidence: 'high' }),
  ];
  assert.deepEqual(confidencePatterns(attempts, today), [{ skill: 'systems', high: 2, highMiss: 2, low: 1, lowCorrect: 1 }]);
  const report = weeklyReview({ ...emptyState(), attempts }, today);
  assert.deepEqual(report.patterns, [{ skill: 'systems', cause: '', thisWeek: 2, lastWeek: 1 }]);
  assert.deepEqual(report.transfer, [{ skill: 'systems', date: '2026-11-29', held: true }]);
});

test('tutor handoff requires two tried approaches and recurrence on later days', () => {
  const attempts = [
    practice('diag', '2026-11-19', { diagnosis: 'setup-helped', guided: true }),
    practice('alternate', '2026-11-21', { diagnosis: 'needs-followup', guided: true, alternate: true }),
    practice('still-wrong-1', '2026-11-24'), practice('still-wrong-2', '2026-11-27'),
  ];
  const state = { ...emptyState(), attempts };
  assert.equal(plateauReport(state, today)[0].remaining.length, 2);
  assert.deepEqual(plateauReport({ ...state, attempts: [...attempts, practice('success', '2026-11-28', { outcome: 'correct' })] }, today), []);
});

test('official exposure deduplicates aliases and sync does not reopen completed work', () => {
  const base = { ...emptyState(), officialForms: [{ form: 'Practice Test 7', status: 'fresh', date: today }],
    officialAssignments: [{ id: 'a1', skill: 'systems', level: 'Hard', date: today }] };
  const cloud = { ...base, attempts: [practice('note', today, { ref: 'Bluebook · 07, Math Module 1, Q4' })],
    officialAssignments: [{ ...base.officialAssignments[0], completed: today }] };
  const merged = mergeBackups(validateState(base), validateState(cloud));
  assert.equal(merged.officialAssignments[0].completed, today);
  assert.deepEqual(formInventory(merged, today), [{ form: '07', status: 'opened', date: today }]);
});

test('coverage separates the same skill by purpose and tracks exposure', () => {
  const [item] = precisionItems;
  const groups = bankCoverage({ 'Precision drills': [item], 'Timed follow-up': [{ ...item, id: 'fresh' }] }, new Set([item.id]));
  assert.deepEqual(groups.map(row => [row.purpose, row.total, row.fresh]), [['Precision drills', 1, 0], ['Timed follow-up', 1, 1]]);
});
