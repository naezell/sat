import { test } from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, getReviews, grade, validateState } from '../src/model.mjs';
import { nextCoachAction } from '../src/coach.mjs';
import { coachItems } from '../src/coach-items.mjs';
import { diagnosisItems, mixedTransferItems, diagnosisResult, diagnosisPriority, transferSet, pendingTransfer } from '../src/skill-lab.mjs';
import { accuracyItems, accuracySet } from '../src/accuracy-practice.mjs';
import { sectionPriority } from '../src/study-plan.mjs';

const day = '2026-11-30';
const row = (id, extra = {}) => ({ id, ref: id, date: day, skill: 'systems', outcome: 'miss', fresh: true, ...extra });

test('setup-only rescue distinguishes independent, assisted and unresolved answers', () => {
  const [item] = diagnosisItems;
  assert.equal(diagnosisResult(item, '8', '', false), 'independent');
  assert.equal(diagnosisResult(item, '7', '8', true), 'setup-helped');
  assert.equal(diagnosisResult(item, '7', '9', true), 'needs-followup');
  assert.equal(diagnosisResult(item, '7', '', true), 'unresolved');
  assert.equal(diagnosisPriority({ ...emptyState(), attempts: [row('a'), row('b')] }, day), 'systems');
  assert.equal(diagnosisPriority({ ...emptyState(), attempts: [row('a'), row('b'), row('c', { diagnosis: 'setup-helped', guided: true })] }, day), undefined);
});

test('a completed delayed check unlocks unseen mixed transfer and a failed transfer reopens review', () => {
  const pass = row('last-retest', { reviewPass: 2, timed: true, outcome: 'correct' });
  const state = { ...emptyState(), attempts: [pass] };
  const pick = skill => transferSet(state, coachItems, skill).length;
  assert.equal(pendingTransfer(state, day, pick), 'systems');
  const items = transferSet(state, coachItems, 'systems');
  assert.equal(items.length, 3);
  assert.deepEqual(items.map(item => item.skill === 'systems'), [false, true, false]);
  const result = row(items[1].id, { transferCheck: true, timed: true, outcome: 'skipped' });
  assert.equal(pendingTransfer({ ...state, attempts: [pass, result] }, day, pick), undefined);
  assert.deepEqual(getReviews([pass, result]), [{ skill: 'systems', due: '2026-12-02', stage: 1 }]);
  const rec = nextCoachAction({ ...state, attempts: [pass, result] }, '2026-12-02',
    { canRetest: () => true, freshCount: () => 4, transfer: () => 'systems' });
  assert.equal(rec.kind, 'retest');
});

test('all written Math keys check against independent calculations and Reading keys match reviewed choices', () => {
  const keys = new Map([
    ['lab-diagnose-systems-1', (108 - 17 * 4) / 5],
    ['lab-diagnose-systems-2', (15 * 25 - 235) / 20],
    ['lab-diagnose-nonlinear-1', 2 * (7 + 70 / 7)],
    ['lab-diagnose-nonlinear-2', 2 * (8 + 88 / 8)],
    ['lab-transfer-systems-1', (12 - 3) / 3 * 2 + 3],
    ['lab-transfer-systems-2', (3 * 102 - 2 * 98) / 5],
    ['lab-transfer-nonlinear-1', Math.sqrt(2 ** 2 + 4 * 15)],
    ['lab-transfer-nonlinear-2', Math.sqrt(9 ** 2 - 4 * 14)],
  ]);
  const reading = ['Accuracy rose', 'Fabric reduced loss from 21%', 'The visitor counts', 'The shared clay',
    'Under identical lighting', 'Original council minutes', 'The field reading alone', 'The documented use'];
  const originals = [...diagnosisItems.slice(0, 8), ...mixedTransferItems.slice(0, 8)];
  for (const item of originals.filter(item => !item.choices)) assert.ok(grade(item, keys.get(item.id)), item.id);
  originals.filter(item => item.choices).forEach((item, index) => assert.ok(item.choices[item.answer].startsWith(reading[index]), item.id));
  for (const [form, expected] of Object.entries({
    routine: [104 - 7 * 11, -8, 80 * 0.075, 12 / 15],
    usual: [88 - 5 * 11, -11, 46 * 0.15, Math.sqrt(17 ** 2 - 15 ** 2) / 17],
    flagged: [(92 - 32) / 4, 8, 84 * 1.25, 20 / 15],
  })) accuracySet(emptyState(), form, 'math').forEach((item, i) => assert.ok(grade(item, expected[i]), item.id));
  const correctReading = ['slope;', 'Consequently,', 'The garden added', 'fill', 'color; however,', 'However,',
    'The shop offered', 'confirm', 'motor,', 'In addition,', 'The orchestra introduced', 'expand'];
  accuracyItems.filter(item => item.choices && !item.id.startsWith('accuracy-round2-')).forEach((item, i) => assert.ok(item.choices[item.answer].startsWith(correctReading[i]), item.id));
});

test('matched forms share a blueprint while exposure and result metadata survive backup', () => {
  for (const section of ['math', 'reading']) {
    const state = { ...emptyState(), accuracyOrder: { [section]: 1 } };
    const usual = accuracySet(state, 'usual', section);
    const flagged = accuracySet(state, 'flagged', section);
    assert.equal(usual.length, 4);
    assert.deepEqual(usual.map(item => item.skill), flagged.map(item => item.skill));
    assert.ok(usual.every(item => !flagged.includes(item)));
    const validated = validateState({ ...state, labOpened: usual.map(item => item.id) });
    assert.deepEqual(accuracySet(validated, 'usual', section), []);
    assert.equal(accuracySet(validated, 'flagged', section).length, 4);
  }
  const math = Array.from({ length: 6 }, (_, i) => row('m' + i, { timed: true, outcome: 'correct' }));
  const reading = Array.from({ length: 6 }, (_, i) => row('r' + i, { timed: true, skill: 'inferences' }));
  assert.equal(sectionPriority([...math, ...reading], 'Math'), 'Reading and Writing');
  assert.equal(sectionPriority([...math, reading[0]], 'Math'), 'Math');
});
