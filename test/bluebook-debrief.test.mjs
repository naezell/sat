import test from 'node:test';
import assert from 'node:assert/strict';
import { buildDebrief, debriefRecommendation, scoreValues } from '../src/bluebook-debrief.mjs';
import { nextCoachAction } from '../src/coach.mjs';
import { bluebookTrend, emptyState, getReviews, validateState } from '../src/model.mjs';
import { reportFocus } from '../src/march-plan.mjs';
import { weekPlan } from '../src/study-plan.mjs';

const date = '2026-12-01';
const note = (question, fields = {}) => ({
  module: 'math-2', question, skill: 'systems', outcome: 'miss', cause: '', ...fields,
});
const score = (values = {}) => scoreValues(field => values[field] ?? '');
const input = (fields = {}) => ({ date, form: '7', comparable: false, scores: score(), notes: [], ...fields });
const nextId = () => {
  let index = 0;
  return () => 'debrief-' + ++index;
};
const availability = { canRetest: () => true, freshCount: () => 6 };

test('one debrief saves a partial score and multiple questions and survives backup', () => {
  const initial = emptyState();
  const saved = buildDebrief(initial, input({ scores: score({ math: '670' }), comparable: true,
    domainResults: { domainSignals: { advanced: 'focus' } }, notes: [note(5), note(21, { outcome: 'guess' })] }), nextId());
  assert.equal(initial.attempts.length, 0);
  const after = validateState(JSON.parse(JSON.stringify(saved)));
  assert.equal(after.scores[0].total, null);
  assert.equal(after.scores[0].math, 670);
  assert.deepEqual(after.scores[0].domainSignals, { advanced: 'focus' });
  assert.equal(bluebookTrend(after.scores).length, 0);
  assert.equal(reportFocus(after.scores, date).section, undefined);
  assert.deepEqual(after.attempts.map(x => [x.ref, x.outcome, x.confidence]), [
    ['Bluebook · 7, Math Module 2, Q5', 'miss', 'unknown'],
    ['Bluebook · 7, Math Module 2, Q21', 'guess', 'low'],
  ]);
  assert.deepEqual(score({ math: '670', reading: '720' }), { total: 1390, math: 670, reading: 720 });
  assert.throws(() => score({ total: '1300', math: '640', reading: '640' }), /must add up/);
});

test('debrief accepts question-only and score-only sessions and rejects duplicates and mismatched modules', () => {
  const existing = buildDebrief(emptyState(), input({ notes: [note(5)] }), nextId());
  assert.equal(existing.scores.length, 0);
  const scoreOnly = validateState(buildDebrief(emptyState(),
    input({ form: '', scores: score({ total: '1350' }) }), nextId()));
  assert.equal(scoreOnly.scores[0].total, 1350);
  assert.throws(() => buildDebrief(existing, input({ form: 'Test 07', notes: [note(5)] }), nextId()), /already in/);
  assert.throws(() => buildDebrief(emptyState(), input({ notes: [note(8), note(8)] }), nextId()), /already in/);
  assert.throws(() => buildDebrief(emptyState(), input({ notes: [note(23)] }), nextId()), /valid question number/);
  assert.throws(() => buildDebrief(emptyState(), input({ notes: [note(4, { module: 'reading-2' })] }), nextId()), /Reading and Writing/);
  assert.throws(() => buildDebrief(emptyState(), input({ form: '', notes: [note(5)] }), nextId()), /test number/);
  const legacy = { ...existing, attempts: [{ ...existing.attempts[0], ref: 'Bluebook · Test 7, Math 2, Q5' }] };
  assert.throws(() => buildDebrief(legacy, input({ notes: [note(5)] }), nextId()), /already in/);
});

test('Today prioritizes due retests and resumes before working on repeated Bluebook skill gaps', () => {
  const logged = validateState(buildDebrief(emptyState(), input({ notes: [note(3), note(14, { outcome: 'guess' })] }), nextId()));
  assert.equal(nextCoachAction(logged, date, { ...availability, active: true }).kind, 'resume');
  const lesson = nextCoachAction(logged, date, availability);
  assert.equal(lesson.kind, 'debrief-lesson');
  assert.equal(lesson.skill, 'systems');
  assert.equal(nextCoachAction(logged, '2026-12-03', availability).kind, 'retest');
  assert.deepEqual(getReviews(logged.attempts)[0], { skill: 'systems', due: '2026-12-03', stage: 1 });
  logged.attempts.push({ id: 'guided', ref: 'lesson-systems-1', outcome: 'correct', date, skill: 'systems',
    fresh: true, guided: true });
  assert.equal(debriefRecommendation(logged, date, 'math'), undefined);
});

test('time losses suggest pacing even without exact times and the week retains Reading and Writing', () => {
  const pacing = validateState(buildDebrief(emptyState(), input({ notes: [
    note(7, { outcome: 'slow' }), note(18, { skill: 'nonlinearFn', outcome: 'slow' }),
  ] }), nextId()));
  assert.deepEqual(nextCoachAction(pacing, date, availability), { kind: 'debrief-pacing', section: 'math', count: 2, date });
  assert(weekPlan(pacing, date, new Set()).some(item => item.kind === 'reading'));
  assert(weekPlan(pacing, date, new Set()).some(item => item.kind === 'pacing'));
  pacing.runs.push({ date, kind: 'pacing' });
  assert.equal(debriefRecommendation(pacing, date, 'math'), undefined);
});
