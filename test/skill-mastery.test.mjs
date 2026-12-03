import assert from 'node:assert/strict';
import test from 'node:test';
import { emptyState, getReviews, skills } from '../src/model.mjs';
import { classifyAttempt, deriveSkillMastery, expectedAccuracy, learningRate } from '../src/skill-mastery.mjs';

const date = '2026-12-03';
const attempt = (fields = {}) => ({ id: 'a', ref: 'a', skill: 'systems', date, fresh: true, outcome: 'correct',
  seconds: 56, timed: true, confidence: 'high', ...fields });
test('pilot targeting math, quality classes, and decaying Elo gain', () => {
  assert.ok(Math.abs(expectedAccuracy(1 + Math.log(85 / 15), 1) - .85) < 1e-12);
  assert.equal(learningRate(0), .45);
  assert.equal(learningRate(25), .15);
  assert.equal(learningRate(100), .05);
  assert.equal(classifyAttempt(attempt()).score, 1);
  assert.equal(classifyAttempt(attempt({ confidence: 'low' })).score, .65);
  assert.equal(classifyAttempt(attempt({ seconds: 96 })).weight, .5);
  assert.equal(classifyAttempt(attempt({ hintsUsed: 1 })).weight, 0);
  assert.equal(classifyAttempt(attempt({ outcome: 'miss', confidence: 'medium' })).score, 0);
  assert.equal(classifyAttempt(attempt({ outcome: 'miss' })).score, -.15);
  assert.equal(classifyAttempt(attempt({ outcome: 'skipped' })), null);
  const state = { ...emptyState(), attempts: [attempt({ confidence: 'low' })] };
  const lookup = { a: { ...attempt(), prompt: 'Solve a system', level: 'Medium' } };
  assert.ok(deriveSkillMastery(state, date, lookup).systems.theta > 0);
});

test('promotion requires independent families and a delayed check, with review after a later fresh Hard miss', () => {
  const attempts = Array.from({ length: 16 }, (_, i) => attempt({ id: 'item-' + i, ref: 'item-' + i,
    date, sequenceAt: i + 1 }));
  const lookup = Object.fromEntries(attempts.map(row => [row.ref,
    { ...row, prompt: 'Solve', family: row.ref, level: 'Hard' }]));
  // Keep normalized stems distinct as well as the explicit family tags.
  for (const [i, item] of Object.values(lookup).entries()) item.prompt += ' ' + String.fromCharCode(97 + i);
  const verify = attempt({ ref: 'verify', id: 'verify', date: '2026-12-07', masteryRetest: true });
  const miss = attempt({ ref: 'miss', id: 'miss', date: '2026-12-08', outcome: 'miss', masteryReviewDays: 2 });
  lookup.verify = { ...verify, prompt: 'A new graph', level: 'Hard' };
  lookup.miss = { ...miss, prompt: 'A word problem', level: 'Hard' };
  const state = { ...emptyState(), attempts: [...attempts, verify, miss] };
  assert.equal(Object.keys(deriveSkillMastery(state, date, lookup)).length, Object.keys(skills).length);
  assert.equal(deriveSkillMastery(state, date, lookup).systems.tier, 'exam_ready');
  assert.equal(deriveSkillMastery(state, '2026-12-07', lookup).systems.tier, 'verified_hard');
  const latest = deriveSkillMastery(state, '2026-12-08', lookup).systems;
  assert.equal(latest.tier, 'exam_ready');
  assert.equal(latest.nextRetestDueAt, '2026-12-10');
  assert.equal(latest.highMisses, 1);
  const early = { ...state, attempts: [...attempts, { ...verify, date: '2026-12-05' }] };
  assert.equal(deriveSkillMastery(early, '2026-12-05', lookup).systems.tier, 'exam_ready');
});

test('first diagnostic seeds its tested skill once and leaves unrelated skills exploratory', () => {
  const row = attempt({ id: 'diagnostic-a', outcome: 'miss' });
  const lookup = { a: { ...row, prompt: 'Solve', level: 'Medium' } };
  const state = { ...emptyState(), runs: [{ id: 'diagnostic', kind: 'diagnostic' }], attempts: [row] };
  const result = deriveSkillMastery(state, date, lookup);
  assert.equal(result.systems.theta, -.25);
  assert.equal(result.systems.attemptCount, 1);
  assert.equal(result.words.theta, 0);
  assert.equal(result.words.tier, 'exploring');
});

test('pilot suggestions use the existing schedule and preserve a manually moved date', () => {
  const rows = [attempt({ outcome: 'miss', masteryReviewDays: 3 })];
  assert.equal(getReviews(rows)[0].due, '2026-12-06');
  const moved = [{ skill: 'systems', stage: 1, original: '2026-12-06', date: '2026-12-10' }];
  rows.push(attempt({ id: 'b', ref: 'b', date: '2026-12-05', outcome: 'miss', masteryReviewDays: 2 }));
  assert.equal(getReviews(rows, moved)[0].due, '2026-12-10');
});
