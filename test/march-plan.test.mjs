import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, getReviews, grade, skills, validateState } from '../src/model.mjs';
import { marchFocus, reportFocus, skillProgress } from '../src/march-plan.mjs';
import { weekPlan } from '../src/study-plan.mjs';
import { readingModules } from '../src/reading-modules.mjs';
import { marchMathItems } from '../src/march-math-lessons.mjs';
import { lessons, lessonItems, nextLessonChecks } from '../src/lessons.mjs';
import { mockItems } from '../src/mock.mjs';
import { readingPractice } from '../src/mock-reading.mjs';

const today = '2026-12-30';
const baseline = {
  id: 'dec', date: '2026-12-05', source: 'official', total: 1350, math: 650, reading: 700, form: '', comparable: false,
  domainSignals: { algebra: 'focus', data: 'watch', info: 'strength' },
};
const attempt = (id, date, attributes = {}) => ({
  id, ref: id, date, skill: 'linearFunctions', confidence: 'high', outcome: 'correct', fresh: true, ...attributes,
});

test('optional domain results round trip and guide diagnosis without implying a specific weak skill', () => {
  const score = validateState({ ...emptyState(), scores: [baseline] }).scores[0];
  assert.deepEqual(score.domainSignals, baseline.domainSignals);
  const focus = reportFocus([score], today);
  assert.equal(focus.section, 'Math');
  assert.deepEqual(focus.priorities, [['algebra', 'focus'], ['data', 'watch']]);
  assert.equal(marchFocus({ ...emptyState(), scores: [score] }, today).focus.length, 0);
  assert.equal(reportFocus([{ ...score, math: 730, reading: null }], today).section, 'Reading and Writing');
  const dates = weekPlan({ ...emptyState(), scores: [{ ...score, math: 730, reading: null }] }, today,
    new Set(Object.keys(lessons)));
  assert.equal(dates[0].kind, 'reading-module');
});

test('skill evidence excludes repeats, hints, trial items and unattempted questions', () => {
  const rows = [
    attempt('first', '2026-12-18', { timed: true, seconds: 75 }),
    attempt('guided', '2026-12-19', { timed: true, guided: true }),
    attempt('trial', '2026-12-19', { timed: true, trial: true }),
    attempt('blank', '2026-12-19', { timed: true, outcome: 'skipped' }),
    attempt('first-repeat', '2026-12-20', { ref: 'FIRST', outcome: 'miss', timed: true }),
    attempt('slow', '2026-12-21', { seconds: 156, timed: true }),
    attempt('third', '2026-12-23', { seconds: 70, timed: true, slow: true }),
  ];
  const checked = validateState({ ...emptyState(), attempts: rows });
  const [skill] = skillProgress(checked.attempts, today);
  assert.deepEqual([skill.total, skill.timed, skill.timedDays, skill.events, skill.status],
    [3, 3, 3, 1, 'Consistent in timed practice']);
  assert.equal(skillProgress(rows.slice(0, 2), today)[0].status, 'Gathering evidence');
  assert.equal(marchFocus({ ...emptyState(), attempts: [attempt('debrief', '2026-12-24', {
    skill: 'words', outcome: 'correct', slow: true })] }, today).focus[0].skill, 'words');
});

test('two timed forms are disjoint and cover ten skills and all four domains', () => {
  const forms = Object.values(readingModules);
  const originalBank = [...mockItems, ...readingPractice, ...lessonItems, ...forms.flat()];
  assert.equal(new Set(originalBank.map(item => item.id)).size, originalBank.length);
  const withPassage = originalBank.filter(item => item.passage);
  const newlyAuthored = new Set([...forms.flat(), ...lessonItems.filter(item => item.id.startsWith('reading-lesson-'))]);
  for (const item of newlyAuthored) {
    assert.equal(withPassage.filter(entry => entry.passage === item.passage).length, 1, item.id);
    assert.equal(new Set(item.choices).size, 4, item.id);
    assert(item.choices[item.answer]?.length, item.id);
    assert(item.passage.split(/\s+/).length >= 25 && item.passage.split(/\s+/).length <= 150, item.id);
  }
  for (const form of forms) {
    assert.equal(form.length, 27);
    assert.equal(new Set(form.map(item => item.skill)).size, 10);
    const grouped = Object.groupBy(form, item => skills[item.skill].domain);
    assert.deepEqual(Object.fromEntries(Object.entries(grouped).map(([key, items]) => [key, items.length])),
      { craft: 7, info: 7, conventions: 7, expression: 6 });
  }
});

test('reading skills have distinct delayed checks and a future timed check follows a successful retest', () => {
  assert.equal(Object.keys(lessons).filter(id => skills[id].section === 'Reading and Writing').length, 10);
  const skill = 'transitions';
  const guided = lessonItems.find(item => item.skill === skill && item.guided);
  const used = [attempt('guided-reading', '2026-12-26', { skill, ref: guided.id, guided: true })];
  const [first, second] = nextLessonChecks(lessonItems.filter(item => !item.guided), used, skill);
  assert.notEqual(first.id, second.id);
  assert.equal(getReviews(used)[0].due, '2026-12-28');
  used.push(attempt('check', '2026-12-29', { skill, ref: first.id, timed: true, reviewPass: 1 }));
  assert.equal(getReviews(used)[0].due, '2027-01-03');
  assert.equal(nextLessonChecks(lessonItems.filter(item => !item.guided), used, skill)[0].id, second.id);
});

test('each new math answer agrees with independent computation', () => {
  const expected = {
    linearTwo: [14/2, 12/-4, -6/3, 20/5+20/2, 5-(-2)*(-9/6), 4-2*3, 3-4*2],
    rates: [15/3*18, 600/120, 27/6*10, 42/70*300, 9/24*40, 22*100/8, (14*60/40-3)*4],
    inference: [48-3, 63+4, 1, 2*6, 2, Math.min(77,69)-Math.max(67,63), (47.2+54.8)/2],
    triangles: [180-36-82, 15*12/9, 180-2*42, 63*8/14, 180/6*3, 34/2, 10*Math.sqrt(54/24)],
    linearFunctions: [21 + (6-4)*(21-9)/(4-1), (16+4)/2, 20+2*7, 15+2*(15-5)/4, 14-(-3)*(-16/8), -4+2*27/6, (14-2)/(5-(-1))],
    circles: [(18/2)**2, Math.sqrt(64), (30/2)**2, 2*Math.hypot(6,8), 3*360/45/2, Math.sqrt(11+4**2+3**2), 12**2-5**2],
    probability: [9/24, 13/20, 3/15, 12/24, 11/80, (34-14)/34, 18/(18+10)],
    models: [(27-9)/(3-1), 26+4*7, 5+(45-30)/((60-45)/(5-2)), 22*(8-3), 3+(8-4)*(10-3)/(11-4), (63-28)/((98-63)/(10-3)), (215-110)/(9-2)*(15-9)],
    area: [11*6, 14*9/2, 216/9, 49*3**2, 112/4**2, 54*(2/3)**3, 2*7**2+4*7*11],
  };
  const bySkill = Object.groupBy(marchMathItems, item => item.skill);
  for (const [key, items] of Object.entries(bySkill)) {
    items.forEach((item, index) => assert(grade(item, String(expected[key][index])), item.id));
  }
});

test('opened forms and timed retests round trip with older practice records', () => {
  const base = { id: 'run', date: today, title: 'Example', total: 27, correct: 14, flagged: 2, flaggedCorrect: 1, recovered: 1 };
  const state = validateState({ ...emptyState(), readingModuleOpened: ['a', 'b', 'b'],
    runs: [{ ...base, kind: 'reading-module', readingForm: 'b', repeated: true }, { ...base, kind: 'retest', id: 'retest' }] });
  assert.deepEqual(state.readingModuleOpened, ['a', 'b']);
  assert.equal(state.runs[0].readingForm, 'b');
  assert.equal(state.runs[0].repeated, true);
  assert.equal(state.runs[1].kind, 'retest');
  assert.deepEqual(validateState(JSON.parse(JSON.stringify(state))), state);
});
