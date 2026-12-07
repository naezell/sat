import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, getReviews, grade, skills, validateState } from '../src/model.mjs';
import { readingDiagnostic, readingClinicItems, readingTransfer, readingFocus } from '../src/reading-clinic.mjs';
import { teachingItems, freshTeachingItems, scaffoldFor } from '../src/teaching.mjs';
import { coachItems } from '../src/coach-items.mjs';
import { selectCrossSection, repairCandidates } from '../src/coach.mjs';
import { weekPlan } from '../src/study-plan.mjs';
import { lessonItems } from '../src/lessons.mjs';
import { mockItems } from '../src/mock.mjs';

const today = '2026-12-07';
const attempt = (id, fields = {}) => ({ id, ref: id, date: today, skill: 'systems', outcome: 'miss',
  fresh: true, ...fields });

test('the R&W diagnostic covers every tracked skill and keeps all new banks separate', () => {
  assert.equal(readingDiagnostic.length, 12);
  assert.equal(new Set(readingDiagnostic.map(item => item.skill)).size, 10);
  const reading = [...readingDiagnostic, ...readingClinicItems, ...readingTransfer];
  const ids = [...reading, ...teachingItems, ...coachItems, ...lessonItems, ...mockItems].map(item => item.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(new Set(reading.map(item => item.passage)).size, reading.length);
  for (const item of reading) assert.equal(new Set(item.choices).size, 4);
  for (const item of readingClinicItems) {
    assert.equal(item.choiceReasons.length, 4);
    assert.equal(item.choiceReasons[item.answer], item.explanation);
  }
  assert.deepEqual(readingDiagnostic.map(item => item.choices[item.answer]).map(choice => choice.split(/[ ,;]+/)[0]),
    ['The', 'preliminary', 'Correct', 'It', 'dry', 'remains', 'The', 'It', 'Even', 'Oak', 'trial', 'The']);
});

test('math variants keep worked and independent pools disjoint and their answers check out', () => {
  const keys = [7, 4, 6, 3, 8, 6, 7, 11, 8, 15, 16, 9, -9, 2, -12, 6, -4, 7, 216, 170, 171, 270, 400, 144];
  teachingItems.forEach((item, index) => assert(grade(item, String(keys[index])), item.id));
  for (const skill of ['systems', 'nonlinearFn', 'evidence', 'boundaries']) {
    const state = emptyState();
    const guided = freshTeachingItems(state, skill);
    const independent = freshTeachingItems(state, skill, true);
    assert(guided.length && independent.length);
    const opened = validateState({ ...state, pilotOpened: guided.map(item => item.id) });
    assert.deepEqual(freshTeachingItems(opened, skill), []);
    assert.deepEqual(freshTeachingItems(opened, skill, true), independent);
  }
  assert.match(scaffoldFor(0, 3, 'evidence', 'concept'), /Write the rule/);
  assert.match(scaffoldFor(1, 3, 'systems'), /from memory/);
  assert.equal(scaffoldFor(2, 3, 'systems'), '');
});

test('mixed checks respect focus, exposure, and section balance', () => {
  const focus = ['systems', 'nonlinearFn', 'inferences', 'synthesis'];
  const first = selectCrossSection(coachItems, [], focus, [], 6);
  assert.equal(first.length, 6);
  assert.deepEqual(first.slice(0, 4).map(i => i.skill).sort(), focus.sort());
  assert.deepEqual(first.map(item => skills[item.skill].section),
    ['Math', 'Reading and Writing', 'Math', 'Reading and Writing', 'Math', 'Reading and Writing']);
  const second = selectCrossSection(coachItems, [], focus, first.map(item => item.id), 8);
  assert(second.length && !second.some(item => first.includes(item)));
});

test('retest date changes persist and early answers do not skip the new due date', () => {
  const initial = { ...emptyState(), attempts: [attempt('first'), attempt('second')] };
  const moved = validateState({ ...initial,
    retestDates: [{ skill: 'systems', stage: 1, original: '2026-12-09', date: '2026-12-12' }] });
  const correct = attempt('third', { outcome: 'correct', date: '2026-12-09', timed: true, reviewPass: 1 });
  assert.deepEqual(getReviews([...moved.attempts, correct], moved.retestDates),
    [{ skill: 'systems', stage: 1, due: '2026-12-12', originalDue: '2026-12-09' }]);
  assert.deepEqual(getReviews([...moved.attempts, { ...correct, date: '2026-12-12' }], moved.retestDates),
    [{ skill: 'systems', stage: 2, due: '2026-12-17' }]);
  const deferred = validateState({ ...moved, study: { sessions: 4, testDate: '', minutes: 10, deferredUntil: '2026-12-08' } });
  const plan = weekPlan(deferred, today, new Set(['systems']));
  assert.equal(plan[0].date, '2026-12-08');
  assert(plan.every(item => item.minutes <= 10));
  assert(plan.some(item => item.section === 'reading'));
});

test('diagnostic focus and repair rank confident mistakes ahead of guesses', () => {
  const notes = [
    attempt('read-diagnostic-03', { skill: 'evidence', confidence: 'high' }),
    attempt('read-diagnostic-10', { skill: 'synthesis', outcome: 'guess', confidence: 'low' }),
    attempt('read-diagnostic-05', { skill: 'boundaries', outcome: 'skipped' }),
  ];
  assert.equal(readingFocus(notes, today)[0].skill, 'evidence');
  assert.equal(readingFocus(notes, today).find(row => row.skill === 'boundaries').blanks, 1);
  assert.equal(repairCandidates(notes, today)[0].skill, 'evidence');
});
