import { test } from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, getReviews, grade, validateState } from '../src/model.mjs';
import { nextCoachAction } from '../src/coach.mjs';
import { mockBank, mockById } from '../src/mock.mjs';
import { markProofPractice } from '../src/march-coaching.mjs';
import { proofGuided, proofRetests, unseenProofRetests } from '../src/reading-proof.mjs';
import { reservedOverlap } from '../src/content-quality.mjs';
import { syncDifferences } from '../src/sync-tools.mjs';
import { calculatorItems } from '../src/desmos-course.mjs';
import { methodRepairItems } from '../src/math-method-repair.mjs';
import { adaptiveItems } from '../src/adaptive.mjs';
import { coachItems } from '../src/coach-items.mjs';
import { lessonItems } from '../src/lessons.mjs';

test('replacement Math keys agree with independent calculations and protected forms have no affected overlap', () => {
  const mapPrice = (102 * 3 - 98 * 2) / (5 * 3 - 2 * 2);
  const keys = {
    'math-core-16': 4 + 1,
    'math-core-17': (68 - 16 * 3) / (8 - 3),
    'math-upper-08': 3 * 7,
    'math-upper-17': 4 * mapPrice,
    'math-upper-19': 8 + (56 - 8) * ((56 - 8) / (32 - 8)),
  };
  for (const [id, value] of Object.entries(keys)) {
    const item = mockById[id];
    const response = item.choices ? item.choices.indexOf(String(value)) : value;
    assert.ok(grade(item, response), id);
  }
  const overlap = reservedOverlap({
    A: Object.values(mockBank('a')).flat(),
    B: Object.values(mockBank('b')).flat(),
    Practice: [...calculatorItems, ...adaptiveItems, ...coachItems, ...lessonItems],
    Retests: [...methodRepairItems.filter(item => item.topic === 'repair-retest'), ...proofRetests],
  });
  const rewritten = new Set([...Object.keys(keys), 'calc-repair-equivalent-3']);
  assert.deepEqual(overlap.filter(row => rewritten.has(row.left) || rewritten.has(row.right)), []);
});

test('Bluebook Reading repair leads to delayed independent checks and respects exposure', () => {
  const today = '2026-11-30';
  const note = (number, extra = {}) => ({ id: String(number), date: today, ref: 'Bluebook · 7, Reading and Writing Module 2, Q' + number,
    skill: 'evidence', outcome: 'miss', cause: 'execution', fresh: true, ...extra });
  const other = note(13, { skill: 'inferences' });
  const state = { ...emptyState(), attempts: [note(11), note(12), other] };
  const availability = { canRetest: () => true, canPracticeProof: skill => skill === 'evidence', freshCount: () => 4 };
  assert.deepEqual(nextCoachAction(state, today, availability),
    { kind: 'proof-repair', skill: 'evidence', count: 2, cause: 'execution' });
  assert.equal(nextCoachAction(state, '2026-12-02', availability).kind, 'retest');
  const group = proofGuided.filter(item => item.skill === 'evidence').map(item => ({ ...item, outcome: 'correct' }));
  assert.equal(markProofPractice(state.attempts, [{ ...group[0], outcome: 'skipped' }], today), state.attempts);
  const attempts = markProofPractice(state.attempts, group, today);
  assert.deepEqual(attempts.map(row => row.repairedOn), [today, today, undefined]);
  assert.equal(getReviews(attempts)[0].due, '2026-12-02');
  const [first, second] = unseenProofRetests(state, 'evidence');
  const opened = validateState({ ...state, pilotOpened: [first.id] });
  assert.deepEqual(unseenProofRetests(opened, 'evidence'), [second]);
  assert.ok(proofGuided.every(item => item.choiceReasons[item.answer] === item.explanation));
  assert.deepEqual([...proofGuided, ...proofRetests].map(item => item.choices[item.answer].split(' ').slice(0, 3).join(' ')),
    ['The index raised', 'The pigment is', 'In a randomized', 'The receiver counts',
      'The high tone', 'The later germination', 'Construction notes specify', 'Whether the difference']);
});

test('sync preview reports additions in both directions plus edited records', () => {
  const device = { ...emptyState(), attempts: [{ id: 'same' }, { id: 'changed', cue: 'check units' }, { id: 'local' }] };
  const cloud = { ...emptyState(), attempts: [{ id: 'same' }, { id: 'changed', cue: 'check sign' }],
    questionFeedback: [{ id: 'remote' }] };
  assert.deepEqual(syncDifferences(device, cloud), { deviceOnly: 1, cloudOnly: 1, different: 1 });
  assert.deepEqual(syncDifferences(device, device), { deviceOnly: 0, cloudOnly: 0, different: 0 });
});
