import test from 'node:test';
import assert from 'node:assert/strict';
import { addDays, emptyState, validateState } from '../src/model.mjs';
import { fitDailySession, minutesByStep } from '../src/daily-coaching.mjs';
import { dailyStepKey } from '../src/daily-session.mjs';
import { weeklyCoach } from '../src/weekly-coach.mjs';

const monday = '2026-12-07';
const math = { kind: 'focus', skill: 'systems' };
const reading = { kind: 'focus', skill: 'boundaries' };
const review = { kind: 'retest', skill: 'linear' };
const otherReview = { kind: 'retest', skill: 'evidence' };
const mixed = { kind: 'mixed' };
const wordReview = { kind: 'vocab' };
const candidates = [review, otherReview, math, reading, mixed, wordReview];
const run = (step, date) => ({ date, dailyStep: dailyStepKey(step),
  kind: { mixed: 'daily-mix', focus: 'lesson', retest: 'retest' }[step.kind] });

const fitted = (state, date, budget, steps = candidates) =>
  fitDailySession(weeklyCoach(state, date, steps, budget).steps, state.runs, date, budget, state);

test('timed Math and Reading and Writing fit in an initial session at each budget', () => {
  for (const budget of [10, 20, 40]) {
    const pending = fitted(emptyState(), monday, budget);
    assert.equal(pending[0], mixed);
    assert.ok(pending.reduce((sum, step) => sum + minutesByStep[step.kind], 0) <= budget);
  }
  const state = { ...emptyState(), runs: [run(mixed, addDays(monday, -1))] };
  assert.equal(fitted(state, monday, 20)[0], mixed);
});

test('a ten-minute week alternates timed mix, retests, and guided work despite an ongoing retest backlog', () => {
  const state = emptyState();
  const firstBlocks = [];
  for (let day = 0; day < 7; day++) {
    const date = addDays(monday, day);
    const pending = fitted(state, date, 10);
    firstBlocks.push(pending[0].kind);
    state.runs.push(...pending.filter(step => step.kind !== 'vocab').map(step => run(step, date)));
  }
  assert.deepEqual(firstBlocks, ['mixed', 'retest', 'focus', 'mixed', 'retest', 'focus', 'mixed']);
  assert.notEqual(state.runs.find(row => row.date === addDays(monday, 2)).dailyStep,
    state.runs.find(row => row.date === addDays(monday, 5)).dailyStep);
});

test('after missed days, the first short session restores timed mixed practice', () => {
  const lastMix = addDays(monday, -5);
  const state = { ...emptyState(), runs: [run(mixed, lastMix), run(math, addDays(monday, -4))] };
  assert.deepEqual(fitted(state, monday, 10), [mixed]);
  state.runs.push(run(mixed, addDays(monday, -1)));
  assert.equal(fitted(state, monday, 10)[0].kind, 'retest');
});

test('verified evidence favors the section with the larger goal gap while rotating sections', () => {
  const scores = [{ date: addDays(monday, -7), total: 1490, math: 780, reading: 710, source: 'official' }];
  const state = { ...emptyState(), scores, runs: [run(mixed, addDays(monday, -1))] };
  assert.deepEqual(fitted(state, monday, 10, [math, reading, mixed]), [reading]);
  state.runs.push(run(reading, monday));
  assert.deepEqual(fitted(state, addDays(monday, 1), 10, [math, reading, mixed]), [math]);
});

test('completed work counts against a changed budget even after those candidates leave the queue', () => {
  const state = { ...emptyState(), runs: [run(review, monday)],
    vocabReviews: [{ word: 'bolster', date: monday }] };
  assert.deepEqual(fitted(state, monday, 20, [math, reading, mixed]), [mixed]);
  assert.deepEqual(fitted(state, monday, 10, [math, reading, mixed]), []);
  state.runs.push(run(mixed, monday));
  assert.deepEqual(fitted(state, monday, 20, [math, reading, mixed]), []);
});

test('taper stays light and a warmed-up learner has no repeated warm-up or second retest', () => {
  const testDate = addDays(monday, 2);
  const state = { ...emptyState(), study: { testDate, sessions: 4 } };
  const coach = weeklyCoach(state, monday, candidates, 40);
  assert.equal(coach.mode, 'taper');
  assert.deepEqual(fitted(state, monday, 40), [review, { kind: 'warm-up' }]);
  assert.match(coach.html, /Light prep/);
  assert.match(coach.html, /SAT test day/);
  assert.doesNotMatch(coach.html, /Guided practice|Timed Math/);
  state.runs.push(run(review, monday), { date: monday, kind: 'warm-up' });
  assert.deepEqual(fitted(state, monday, 40), []);
  assert.equal(weeklyCoach(state, testDate, candidates, 40).mode, 'test');
  assert.deepEqual(fitted(state, testDate, 40), []);
});

test('the seven-day outlook respects rest and a deferred plan, and lists future checks only once', () => {
  const rest = addDays(monday, 1);
  const date = addDays(monday, 2);
  const state = { ...emptyState(), study: { sessions: 4, deferredUntil: date },
    restDays: { [rest]: { resting: true } }, attempts: [
      { id: 'attempt-a', ref: 'question-a', skill: 'linear', outcome: 'miss', date: monday, fresh: true, guided: true },
    ] };
  const { mode, html } = weeklyCoach(state, monday, [mixed, math, reading], 20,
    { canRetest: skill => skill === 'linear' });
  assert.equal(mode, 'practice');
  assert.equal((html.match(/<time datetime=/g) ?? []).length, 7);
  assert.match(html, /<summary>Your next 7 days<\/summary>/);
  assert.match(html, new RegExp(rest + '.*Planned rest'));
  assert.equal((html.match(/Fresh check/g) ?? []).length, 1);
  assert.deepEqual(fitted(state, rest, 20), []);
});

test('weekly coaching can read an older saved plan without rewriting it', () => {
  const plan = { date: monday, steps: [review, math, mixed] };
  const state = validateState({ ...emptyState(), dailyPlan: plan });
  const coach = weeklyCoach(state, monday, state.dailyPlan.steps, 10);
  assert.deepEqual(coach.steps[0], mixed);
  assert.deepEqual(state.dailyPlan, plan);
});
