import assert from 'node:assert/strict';
import test from 'node:test';
import { buildAdaptiveMix } from '../src/adaptive-mix.mjs';
import { auditBank } from '../src/content-quality.mjs';
import { dailyPractice, freshHardPractice } from '../src/daily-bank.mjs';
import { recentIndependentAccuracy } from '../src/daily-session.mjs';
import { hardMathDepth } from '../src/hard-math-depth.mjs';
import { marchPriorities } from '../src/march-priorities.mjs';
import { emptyState, getReviews, skills, validateState } from '../src/model.mjs';
import { questionById } from '../src/question-bank.mjs';
import { questionFamilyKeys } from '../src/question-families.mjs';
import { scoreBenchmarks, sectionGoals } from '../src/score-benchmarks.mjs';
import { shortPractice } from '../src/short-practice.mjs';
import { deriveSkillMastery } from '../src/skill-mastery.mjs';

const today = '2026-12-06';
const row = (ref, date, values = {}) => ({ ref, id: ref, date, skill: 'systems', outcome: 'miss', fresh: true, ...values });

test('ordinary correct answers and misses leave a due check in place', () => {
  const attempts = [row('a', '2026-12-01'), row('b', '2026-12-02'),
    row('c', '2026-12-04', { outcome: 'correct' }),
    row('d', '2026-12-04', { outcome: 'correct', timed: true }),
    row('e', '2026-12-05')];
  assert.deepEqual(getReviews(attempts), [{ skill: 'systems', due: '2026-12-04', stage: 1 }]);
  const wrong = row('wrong', today, { timed: true, reviewTarget: true });
  assert.equal(getReviews([...attempts, wrong])[0].due, '2026-12-08');
  const first = row('first', today, { outcome: 'correct', timed: true, reviewTarget: true, reviewPass: 1 });
  const second = row('second', '2026-12-11', { outcome: 'correct', timed: true, reviewPass: 2 });
  assert.deepEqual(getReviews([...attempts, first, second]), []);
  assert.equal(getReviews([...attempts, first, second, row('later', '2026-12-12')])[0].due, '2026-12-14');
});

test('one fresh guess schedules a follow-up and guessed answers cannot advance difficulty', () => {
  const attempts = Array.from({ length: 20 }, (_, index) =>
    row('guess-' + index, today, { level: 'Medium', timed: true, outcome: index < 17 ? 'guess' : 'miss' }));
  assert.deepEqual(recentIndependentAccuracy(attempts, today).Math.Medium, { correct: 17, total: 20, promotion: 0 });
  assert.equal(getReviews(attempts.slice(0, 1))[0].due, '2026-12-08');
});

test('goal, official result, and verified Bluebook stay separate from newer partial scores', () => {
  const state = validateState({ ...emptyState(), goal: 1510, mathGoal: 780, scores: [
    { id: 'old', source: 'bluebook', date: '2026-12-01', form: '7', total: 1480, math: null, reading: 740, comparable: true },
    { id: 'partial', source: 'bluebook', date: '2026-12-03', total: null, math: 610, reading: null, comparable: false },
    { id: 'december', source: 'official', date: '2026-12-05', total: 1500, math: 770, reading: 730 },
  ] });
  const { official, bluebook, practice } = scoreBenchmarks(state.scores, today);
  assert.equal(official.id, 'december');
  assert.equal(bluebook.id, 'old');
  assert.equal(bluebook.math, 740);
  assert.equal(practice, null);
  assert.deepEqual(sectionGoals(state), { math: 780, reading: 730 });
});

test('cold adaptive runs sample both sections and a high benchmark increases the challenge', () => {
  const state = emptyState();
  const mix = setup => buildAdaptiveMix(dailyPractice, setup, deriveSkillMastery(setup, today, questionById),
    questionById, [], [], undefined, today);
  const initial = mix(state);
  assert.ok(initial.some(({ item }) => item.level === 'Hard' && skills[item.skill].section === 'Math'));
  assert.ok(initial.some(({ item }) => item.level === 'Hard' && skills[item.skill].section === 'Reading and Writing'));
  const strong = mix({ ...state, scores: [{ source: 'official', date: today, total: 1510, math: 780, reading: 730 }] });
  assert.ok(strong.filter(({ item }) => item.level === 'Hard').length > initial.filter(({ item }) => item.level === 'Hard').length);
});

test('short sets use distinct new families, cover both requested skills and preserve assigned banks', () => {
  const focus = ['linearTwo', 'inequalities'];
  const settings = { section: 'Math', focus, minutes: 5, mode: 'short-check' };
  const first = shortPractice(dailyPractice, emptyState(), questionById, settings);
  assert.equal(first.items.length, 3);
  assert.ok(focus.every(skill => first.items.some(item => item.skill === skill)));
  const next = shortPractice(dailyPractice, { ...emptyState(), coachOpened: first.items.map(item => item.id) }, questionById, settings);
  const priorKeys = new Set(first.items.flatMap(questionFamilyKeys));
  assert.ok(next.items.every(item => !item.reserved && questionFamilyKeys(item).every(key => !priorKeys.has(key))));
  const focused = shortPractice(dailyPractice, emptyState(), questionById, { ...settings, mode: 'short-study' });
  assert.ok(focused.items.every(item => focus.includes(item.skill)));
});

test('the new Math batch has 24 open items and 8 fresh checks with reviewed response options', () => {
  assert.equal(hardMathDepth.filter(item => !item.reserved).length, 24);
  assert.equal(hardMathDepth.filter(item => item.reserved).length, 8);
  assert.ok(auditBank(hardMathDepth, { requireChoiceReasons: true }).every(row => !row.issues.length));
  const checked = [
    String(5 * 6 / 3), 'y = (3/2)x − 9', '4/3', '3u + 14v = 166', String(-3 * 100 / (5 * 60)),
    '−4x + 3y = 75', '(3, −3)', 'No real value of c meets the condition.',
    String(Math.floor((299 - 34 * 7) / 4)), '−3 ≤ x < 6', String(2 - 6 / 3), String(Math.floor((25 - 8) / 5)),
    String(8 - 2 + 1), String(100 - 94 + 1), '2', String(Math.max(18, 48 / 2)),
    '3(x − 4)/(x + 4)', String(-10 * 4), '(2x − 5)² − 14', '4x⁴', String(2 + 4), 'u² − 6u + 10',
    String(8 - (3 * 2 - 5 * 2)), '3x − 2',
    String(76 - (4.2 * 15 + 8)), 'h = 1.8a + 4.8', String(48 * (243 / 48) ** 0.5),
    'The larger absolute residual in centimeters is still the larger absolute residual in meters.',
    String(17 + (53 - 17) / (16 - 4) * (36 - 4)), 'Model B by ' + ([6, 4, 0].reduce((sum, value) => sum + value ** 2 - (value - 4) ** 2, 0)),
    'Exponential, by ' + (55 ** 2 / 40 - 70) + ' thousand dollars', String((1 + (23 - 8) / 3) ** 2),
  ];
  const plainMinus = value => value.replaceAll('−', '-');
  assert.deepEqual(hardMathDepth.map(item => plainMinus(item.choices[item.answer])), checked.map(plainMinus));
  for (const skill of ['linearTwo', 'inequalities', 'equivalent', 'models']) {
    assert.ok(freshHardPractice(emptyState(), skill, questionById).every(item => !item.reserved && item.choices.length === 4));
  }
});

test('an official score report suggests a domain until independent work identifies a skill', () => {
  const score = { source: 'official', date: today, total: 1470, math: 750, reading: 720, domainSignals: { craft: 'focus' } };
  const state = { ...emptyState(), scores: [score] };
  assert.deepEqual(marchPriorities(state, today, questionById).focus, [{ section: 'Reading and Writing', domain: 'craft' }]);
  const weak = row('bluebook-external', today, { skill: 'connections', outcome: 'guess' });
  const { focus, correction } = marchPriorities({ ...state, attempts: [weak] }, today, questionById);
  assert.equal(focus[0].skill, 'connections');
  assert.equal(focus[0].guesses, 1);
  assert.equal(correction.status, 'repair');
});
