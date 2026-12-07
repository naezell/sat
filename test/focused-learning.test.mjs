import assert from 'node:assert/strict';
import test from 'node:test';
import { focusedLessons, focusedLessonItems } from '../src/focused-lessons.mjs';
import { answerFocusedQuestion, focusedApplicationAttempt, focusedProgress, focusedQuestion, nextFocusedQuestion, restoreFocusedLesson, startFocusedLesson } from '../src/focused-learning.mjs';
import { dailyPractice } from '../src/daily-bank.mjs';
import { emptyState, validateState } from '../src/model.mjs';
import { questionById } from '../src/question-bank.mjs';
import { distinctQuestionFamilies } from '../src/question-families.mjs';

const lesson = focusedLessons.percentages;
const correct = session => answerFocusedQuestion(session, String(focusedQuestion(session).answer));

test('a correct first move skips the scaffold and a wrong move opens a graded step', () => {
  const start = startFocusedLesson('percentages', 'probe', []);
  assert.equal(answerFocusedQuestion(start, '7'), null);
  assert.equal(nextFocusedQuestion(correct(start)).phase, 'application');
  const guided = nextFocusedQuestion(answerFocusedQuestion(start, '0'));
  assert.equal(guided.phase, 'step');
  const retry = nextFocusedQuestion(answerFocusedQuestion(guided, '0'));
  assert.equal(retry.phase, 'retry');
  assert.equal(nextFocusedQuestion(correct(retry)).phase, 'application');
  assert.equal(startFocusedLesson('constructor', 'probe', []), null);
});

test('contrast asks both cases and the reason before reaching the answer review', () => {
  for (const lesson of Object.values(focusedLessons)) {
    const start = startFocusedLesson(lesson.skill, 'contrast', []);
    const first = correct(start);
    assert.equal(focusedQuestion(first), lesson.contrast[1]);
    assert.equal(first.answer, undefined);
    assert.notEqual(lesson.contrast[0].answer, lesson.contrast[1].answer);
    const second = correct(first);
    assert.equal(focusedQuestion(second), lesson.contrast[2]);
    assert.equal(focusedQuestion(correct(second)), undefined);
  }
});

function completedLesson() {
  const app = nextFocusedQuestion(correct(startFocusedLesson('percentages', 'probe', [])));
  const row = focusedApplicationAttempt(app, correct(app), [], 'application', '2026-12-07', 100);
  return { ...emptyState(), attempts: [row] };
}
const check = (index, date, values = {}) => ({
  id: 'attempt-' + index, ref: lesson.checks[index].id, skill: lesson.skill, timed: true, focusedCheck: true,
  date, outcome: 'correct', confidence: 'high', fresh: true, response: String(lesson.checks[index].answer), ...values,
});
const progress = (state, day) => focusedProgress(lesson, validateState(state), day, questionById);

test('only fresh independent timed evidence for the same step can verify a correction', () => {
  const state = completedLesson();
  assert.equal(progress(state, '2026-12-08').due, '2026-12-09');
  const first = check(0, '2026-12-09');
  const next = { ...state, attempts: [...state.attempts, first, check(1, '2026-12-13')] };
  assert.equal(progress(next, '2026-12-13').passes.length, 1);
  assert.equal(progress(next, '2026-12-13').due, '2026-12-14');
  const second = check(1, '2026-12-14');
  for (const invalid of [{ timed: false }, { guided: true }, { hintsUsed: 1 }, { focusedCheck: false }, { fresh: false }]) {
    assert.equal(progress({ ...state, attempts: [...state.attempts, first, { ...second, ...invalid }] }, '2026-12-14').passes.length, 1);
  }
  const held = progress({ ...state, attempts: [...state.attempts, first, second] }, '2026-12-14');
  assert.deepEqual(held.passes.map(row => row.item.id), lesson.checks.slice(0, 2).map(item => item.id));
  assert.equal(held.due, null);
  assert.equal(held.target, null);
});

test('a guess or wrong first answer reopens the correction and opened questions stay reserved', () => {
  const state = completedLesson();
  const first = check(0, '2026-12-09');
  for (const invalid of [{ outcome: 'guess', confidence: 'low' }, { initialResponse: '0' }]) {
    const attempts = [...state.attempts, first, check(1, '2026-12-14', invalid)];
    const row = progress({ ...state, attempts, retestOpened: [lesson.checks[2].id] }, '2026-12-14');
    assert.equal(row.passes.length, 0);
    assert.equal(row.due, '2026-12-16');
    assert.equal(row.target.id, lesson.checks[3].id);
  }
});

test('rescheduled correction checks stay due on the selected date', () => {
  const state = completedLesson();
  const attempts = [...state.attempts, check(0, '2026-12-09')];
  const row = progress({ ...state, attempts, retestDates: [
    { skill: lesson.skill, stage: 1, original: '2026-12-09', date: '2026-12-10' },
  ] }, '2026-12-09');
  assert.equal(row.passes.length, 0);
  assert.equal(row.due, '2026-12-10');
});

test('the learner gets another application after a miss and all exact checks stay outside daily practice', () => {
  const start = startFocusedLesson('percentages', 'step', [{ ref: lesson.applications[0].id }]);
  const next = nextFocusedQuestion(correct(start));
  assert.equal(focusedQuestion(next), lesson.applications[1]);
  assert.ok(focusedLessonItems.filter(item => item.reserved).every(item =>
    item.checkEvidence && questionById[item.id] && !dailyPractice.some(row => row.id === item.id)));
  const statisticalClaims = dailyPractice.filter(item => item.skill === 'statisticalClaims' && item.level === 'Hard');
  assert.equal(statisticalClaims.length, 64);
  assert.equal(distinctQuestionFamilies(statisticalClaims).length, 4);
});

test('a saved contrast draft restores the exact unanswered case after reload', () => {
  const first = correct(startFocusedLesson('inferences', 'contrast', []));
  const restored = restoreFocusedLesson(JSON.parse(JSON.stringify(first)));
  assert.deepEqual(restored.answers, first.answers);
  assert.equal(focusedQuestion(restored), focusedLessons.inferences.contrast[1]);
  assert.equal(restoreFocusedLesson({ ...first, application: 99 }), null);
  assert.equal(restoreFocusedLesson({ ...first, answers: ['4'] }), null);
});
