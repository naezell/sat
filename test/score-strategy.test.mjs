import test from 'node:test';
import assert from 'node:assert/strict';
import { addDays, emptyState, resources } from '../src/model.mjs';
import { scoreStrategy } from '../src/score-strategy.mjs';
import { conditions } from '../src/test-day-details.mjs';

const today = '2027-02-05';
const date = offset => addDays(today, offset);
const checks = Object.keys(conditions);
const score = (source, offset, changes = {}) => ({
  id: source + offset, date: date(offset), source, form: '', total: null, math: null, reading: null, ...changes,
});
const attempt = (id, offset, changes = {}) => ({
  id, ref: id, date: date(offset), skill: 'systems', level: 'Medium', timed: true,
  fresh: true, confidence: 'high', outcome: 'correct', ...changes,
});
const strategy = input => scoreStrategy({ ...emptyState(), ...input }, today);

test('derives a section only from a total and the other section from the same sitting', () => {
  const result = strategy({ goal: 1510, mathGoal: 780, scores: [
    score('official', -3, { total: 1460, reading: 730 }),
    score('official', -1, { total: 1500 }),
    score('bluebook', -2, { form: '7', math: 750, testDay: { checks } }),
    score('official', 1, { total: 1600, math: 800, reading: 800 }),
  ] });
  assert.equal(result.mathShare, .65);
  assert.match(result.html, /30 points to go · 750 on Bluebook/);
  assert.match(result.html, /On goal · 730 on Official SAT/);
  assert.match(result.html, /1500 total · — Math \/ — Reading and Writing/);
  assert.doesNotMatch(result.html, /1600/);
});

test('requires a first-use qualifying Bluebook form and excludes other practice from section goals', () => {
  const result = strategy({ scores: [
    score('official', -9, { math: 680 }),
    score('bluebook', -7, { form: 'Practice Test 7', math: 760, testDay: { checks: ['first'] } }),
    score('bluebook', -3, { form: '7', math: 800, testDay: { checks } }),
    score('bluebook', -2, { form: '8', reading: 680, testDay: { checks } }),
    score('bluebook', -1, { form: '9', reading: 800, comparable: true, testDay: { checks: [] } }),
    score('other', 0, { total: 1600, math: 800, reading: 800 }),
  ] });
  assert.match(result.html, /80 points to go · 680 on Official SAT/);
  assert.match(result.html, /70 points to go · 680 on Bluebook/);
  assert.doesNotMatch(result.html, /800|1600/);
});

test('handles missing section evidence and preserves legacy comparable sittings', () => {
  const result = strategy({ scores: [score('bluebook', -3, { form: '<Form> 7', math: 700, comparable: true })] });
  assert.equal(result.mathShare, .55);
  assert.match(result.html, /No section score recorded/);
  assert.match(result.html, /Qualifying Bluebook · &lt;Form&gt; 7/);
  assert.doesNotMatch(result.html, /<Form>/);
});

test('prioritizes recorded error routines and concept work while skipping already repaired questions', () => {
  const result = strategy({ attempts: [
    attempt('sign-one', -3, { outcome: 'miss', checkIssue: 'sign' }),
    attempt('sign-two', -2, { outcome: 'miss', checkIssue: 'sign' }),
    attempt('concept-one', -4, { outcome: 'miss', cause: 'concept', skill: 'evidence' }),
    attempt('repaired', -2, { outcome: 'miss', cause: 'concept', skill: 'central', repairedOn: today }),
    attempt('future', 1, { outcome: 'miss', cause: 'concept', skill: 'boundaries' }),
    attempt('correct-redo', -1, { blindCorrect: true, skill: 'boundaries' }),
  ] });
  assert.deepEqual(result.priorities, ['systems', 'evidence']);
  assert.match(result.html, /Sign or direction · 2 questions/);
  assert.match(result.html, /Concept difficulty · 1 question/);
  assert.match(result.html, /data-action="show-lesson" data-skill="evidence"/);
  assert.doesNotMatch(result.html, /Central ideas|Boundaries/);
});

test('reports a benchmark change separately from clean timed practice and compares matched samples', () => {
  const practice = Array.from({ length: 8 }, (_, i) => [
    attempt('earlier-' + i, -20, { outcome: 'miss' }),
    attempt('latest-' + i, -2),
  ]).flat();
  const result = strategy({ attempts: [...practice,
    attempt('replay', -1, { ref: 'earlier-0' }), attempt('assisted', -2, { hintsUsed: 1 }),
    attempt('guided', -2, { guided: true }), attempt('trial', -2, { trial: true }),
    attempt('shown', -2, { setupShown: true }), attempt('untimed', -2, { timed: false }),
    attempt('assignment', -2, { assignmentId: 'batch' }),
    attempt('debrief', -1, { ref: 'Bluebook · 7, Math Module 1, Q1' }),
  ], scores: [
    score('official', -21, { math: 740 }),
    score('official', -1, { math: 720 }),
  ] });
  assert.match(result.html, /Earlier 14 days · 0\/8 correct/);
  assert.match(result.html, /Latest 14 days · 8\/8 correct/);
  assert.match(result.html, /Matched by skill and difficulty · 0\/8 to 8\/8/);
  assert.match(result.html, /benchmark results moved in different directions/);
  assert.match(result.html, /Official SAT · 740 on .* to 720 on /);
});

test('defers a full sitting around rest dates, and leaves the final week for short review', () => {
  const planned = strategy({
    study: { testDate: '2027-03-06', sessions: 4, deferredUntil: '2027-02-06' },
    restDays: { '2027-02-06': { resting: true } },
  });
  assert.match(planned.html, /Next full Bluebook practice[\s\S]*datetime="2027-02-07"/);
  assert.ok(planned.html.includes('href="' + resources.bluebook + '"'));
  const taper = strategy({ study: { testDate: '2027-02-07', sessions: 3 } });
  assert.match(taper.html, /last week before the SAT/);
  assert.doesNotMatch(taper.html, /Open Bluebook/);
  const exam = strategy({ study: { testDate: today, sessions: 3 } });
  assert.match(exam.html, /Today is your SAT/);
  assert.match(exam.html, /href="#playbook"/);
  const after = strategy({ study: { testDate: '2027-02-04', sessions: 3 } });
  assert.match(after.html, /Set your next SAT date/);
});

test('uses a recorded final sitting and invites its debrief before suggesting more practice', () => {
  const result = strategy({
    study: { testDate: '2027-02-20', sessions: 4 },
    bluebookCheckpoints: [
      { form: '7', target: '2027-02-20', scheduled: '2027-02-06', actualDate: '2027-02-05', finishedAt: Date.parse(today) },
    ],
  });
  assert.match(result.html, /Debrief your completed sitting/);
  assert.match(result.html, /Your final practice sitting is recorded/);
  assert.doesNotMatch(result.html, /Open Bluebook/);
});
