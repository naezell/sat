import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, validateState } from '../src/model.mjs';
import { extraLessons, extraLessonItems } from '../src/extra-lessons.mjs';
import { lessons, lessonItems } from '../src/lessons.mjs';
import { pacingItems } from '../src/pacing.mjs';
import { mockItems } from '../src/mock.mjs';
import { questions } from '../src/questions.mjs';
import { weekPlan, sessionInsights, endVisit } from '../src/study-plan.mjs';

const on = '2026-11-29';
const skills = new Set(Object.keys(lessons));
const attempt = (id, date, extra = {}) => ({
  id, ref: id, date, skill: 'percentages', outcome: 'miss', confidence: 'high', fresh: true, ...extra,
});

test('all lessons have three guided questions and four distinct reserved checks', () => {
  const grouped = Object.groupBy(lessonItems, item => item.skill);
  assert.equal(Object.keys(grouped).length, Object.keys(lessons).length);
  assert.equal(extraLessonItems.length, 56);
  for (const [skill, items] of Object.entries(grouped)) {
    assert.ok(lessons[skill].steps.length > 2);
    assert.equal(items.filter(item => item.guided).length, 3);
    assert.equal(items.filter(item => !item.guided).length, 4);
  }
  assert.equal(Object.keys(extraLessons).length, 8);
  const bank = [...lessonItems, ...pacingItems, ...mockItems, ...questions];
  assert.equal(new Set(bank.map(item => item.id)).size, bank.length);
});

test('new authored math, grammar and pacing keys agree with independent checks', () => {
  const expected = {
    inequalities: [Math.floor((202-55)/12), Math.floor((29-7)/2.5), (300-72)/19, Math.floor((625-154)/38), Math.ceil((150-29)/14), Math.floor((83-24)/3.5), (86-51)/7],
    equivalent: [12/2, 7+3*2-4, -15/-5, (11+4)/3, 4*3-(2+5), 36/4, 2.5+.5-1],
    nonlinearFn: [-11, (1.3-1)*100, -6, -3, (1-.75)*100, 26-2*3**2, Math.sqrt(1/9)],
    percentages: [84*.75, 96/.8, 200*1.1*.8, 96*.75*1.05, 138/1.15, 400*.9*1.3, 100*(250-185)/250],
    distributions: [5*18-8-13-20-24, (3*14+7*24)/10, (6*11+24)/7, (12*15-14-22)/10, 8+7*(19-16), (4*23+6*33)/10, (5*26-14)/4],
    trig: [9/15, Math.sqrt(13**2-5**2)/13, 7/24, 20/Math.sqrt(29**2-20**2), 8/Math.hypot(6,8), Math.hypot(12,16), Math.sqrt(37**2-12**2)/37],
  };
  for (const [skill, values] of Object.entries(expected)) {
    const items = extraLessonItems.filter(item => item.skill === skill);
    assert.equal(items.length, values.length);
    for (const [index, item] of items.entries()) assert.ok(Math.abs(item.answer-values[index]) < 1e-7, item.id);
  }
  assert.deepEqual(extraLessonItems.filter(item => item.skill === 'boundaries').map(item => item.choices[item.answer]),
    ['five; the', 'lessons:', 'March,', 'festival, but', 'hour; however,', 'complete; the', 'display:']);
  for (const item of extraLessonItems.filter(item => item.passage)) assert.equal(new Set(item.choices).size, 4);
  const pace = [(46-19)/2.25, 125*1.16*.9, Math.hypot(6,8), 100*(1-Math.sqrt(.64)), Math.floor((520-126)/17),
    (143-26*4)/3, (320-58+43)/10, 9/Math.sqrt(41**2-9**2), 28/7, 21-4**2];
  for (const [index, item] of pacingItems.entries()) assert.ok(Math.abs(item.answer-pace[index]) < 1e-7, item.id);
});

test('week plan starts with a diagnostic, keeps Reading and Writing practice, and respects the exam date', () => {
  const start = emptyState();
  const plan = weekPlan(start, on, skills);
  assert.equal(plan.length, 4);
  assert.equal(plan[0].kind, 'balanced-diagnostic');
  assert.ok(plan.some(item => item.kind === 'reading'));
  const short = weekPlan({ ...start, study: { sessions: 5, testDate: '2026-12-01' } }, on, skills);
  assert.deepEqual(short.map(item => item.date), ['2026-11-29', '2026-11-30']);
  assert.deepEqual(weekPlan({ ...start, study: { sessions: 5, testDate: on } }, on, skills), []);
});

test('week plan prioritizes due reviews and uses actual math dwell evidence for pacing', () => {
  const misses = [attempt('A', '2026-11-25'), attempt('B', '2026-11-27')];
  let plan = weekPlan({ ...emptyState(), attempts: misses }, on, skills);
  assert.deepEqual(plan[0], { date: on, kind: 'review', skill: 'percentages', minutes: 10 });
  assert.equal(plan.filter(item => item.skill === 'percentages').length, 1);
  const long = ['C','D'].map(id => attempt(id, on, { outcome: 'correct', seconds: 130, timed: true }));
  plan = weekPlan({ ...emptyState(), attempts: long }, on, skills);
  assert.equal(plan[0].kind, 'pacing');
});

test('session report distinguishes independent answers, guesses, skips and trial items', () => {
  const rows = [
    attempt('1', on, { outcome: 'correct', seconds: 120 }),
    attempt('2', on, { outcome: 'guess', seconds: 55 }),
    attempt('3', on, { outcome: 'skipped', seconds: 900 }),
    attempt('4', on, { outcome: 'miss', trial: true, seconds: 160 }),
  ];
  const report = sessionInsights(rows);
  assert.deepEqual(report.domains.map(row => [row.total,row.correct,row.guessed,row.skipped]), [[3,1,1,1]]);
  assert.deepEqual(report.slow.map(row => row.id), ['1','2']);
  assert.deepEqual(report.focus.map(row => row.events), [1]);
});

test('time on screen accumulates across revisits and never counts over the deadline', () => {
  const run = { items: ['Q'], index: 0, visitAt: 1000, endsAt: 10000 };
  endVisit(run, 4000);
  endVisit(run, 4500);
  run.visitAt = 6000;
  endVisit(run, 13000);
  assert.deepEqual(run.elapsed, { Q: 7000 });
  assert.equal(run.visitAt, undefined);
});

test('backup retains study settings and timing while reading old backups', () => {
  assert.deepEqual(validateState(emptyState()), emptyState());
  const study = { sessions: 5, testDate: '2026-12-15' };
  const record = attempt('x', on, { seconds: 120, response: '4' });
  const saved = validateState({ ...emptyState(), study, attempts: [record] });
  assert.deepEqual(saved.study, study);
  assert.equal(saved.attempts[0].seconds, 120);
  assert.equal(saved.attempts[0].response, '4');
  assert.throws(() => validateState({ ...emptyState(), study: { ...study, sessions: 2 } }), /invalid study settings/);
});
