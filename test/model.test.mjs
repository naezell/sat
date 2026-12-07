import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, validateState, getReviews, bluebookTrend, grade, selectItems, skills } from '../src/model.mjs';
import { questions } from '../src/questions.mjs';

const entry = (ref, date, extra = {}) => ({
  id: ref + date, ref, date, skill: 'systems', outcome: 'miss', confidence: 'high', fresh: true, ...extra,
});

test('review requires distinct problems, ignores guess and repeat as mastery, and spaces independent checks', () => {
  const attempts = [
    entry('A1', '2026-11-19'),
    entry('a1 ', '2026-11-20', { outcome: 'miss' }),
  ];
  attempts.push(entry('B0', '2026-11-20', { outcome: 'skipped' }));
  assert.deepEqual(getReviews(attempts), []);
  attempts.push(entry('A2', '2026-11-21'));
  assert.deepEqual(getReviews(attempts), [{ skill: 'systems', stage: 1, due: '2026-11-23' }]);
  attempts.push(entry('A1', '2026-11-23', { outcome: 'correct' }));
  assert.equal(getReviews(attempts)[0].stage, 1);
  attempts.push(entry('A3', '2026-11-23', { outcome: 'correct', confidence: 'low', timed: true, reviewTarget: true }));
  assert.equal(getReviews(attempts)[0].due, '2026-11-25');
  attempts.push(entry('A4', '2026-11-25', { outcome: 'correct', timed: true, reviewPass: 1 }));
  assert.deepEqual(getReviews(attempts), [{ skill: 'systems', stage: 2, due: '2026-11-30' }]);
  attempts.push(entry('A5', '2026-11-25', { outcome: 'correct' }));
  assert.equal(getReviews(attempts)[0].stage, 2);
  attempts.push(entry('A6', '2026-11-30', { outcome: 'correct', timed: true, reviewPass: 2 }));
  assert.deepEqual(getReviews(attempts), []);
});

test('only distinct fresh Bluebook forms enter the score trend', () => {
  const row = { date: '2026-11-29', source: 'bluebook', comparable: true };
  assert.deepEqual(bluebookTrend([
    { ...row, id: 'a', form: 'Test 04', comparable: false },
    { ...row, id: 'b', form: 'SAT Practice 4' },
    { ...row, id: 'c', form: '5' },
    { ...row, id: 'd', form: 'Practice Test 05' },
    { ...row, id: 'e', form: '6', source: 'other' },
    { ...row, id: 'f', form: '' },
  ]).map(score => score.id), ['c']);
});

test('accepts a total without sections and rejects inconsistent scores and invalid backups', () => {
  const row = { id: 'total', date: '2026-11-29', source: 'official', total: 1370, math: null, reading: null };
  assert.equal(validateState({ ...emptyState(), scores: [row] }).scores[0].total, 1370);
  assert.throws(() => validateState({ ...emptyState(), scores: [{ ...row, math: 700, reading: 700 }] }), /invalid score/);
  assert.throws(() => validateState({ ...emptyState(), scores: [{ ...row, date: '2026-02-30' }] }), /invalid score/);
  assert.throws(() => validateState({ ...emptyState(), attempts: [entry('A1', '2026-11-29', { skill: '__proto__' })] }), /invalid practice/);
});

test('original sets contain distinct questions, broad Math coverage and both response types', () => {
  assert.equal(new Set(questions.map(question => question.id)).size, 28);
  for (const [kind, count, gridCount] of [['diagnostic', 12, 3], ['module', 22, 6]]) {
    const selected = selectItems(questions, kind, []);
    assert.equal(selected.length, count);
    assert.equal(new Set(selected.map(item => item.id)).size, count);
    assert.equal(new Set(selected.map(item => skills[item.skill].domain)).size, 4);
    assert.equal(selected.filter(item => !item.choices).length, gridCount);
  }
  const systems = selectItems(questions, 'review', [entry('ALG-02', '2026-11-29')], 'systems');
  assert(systems.length && systems.every(item => item.skill === 'systems' && item.id !== 'alg-02'));
});

test('numeric grading accepts equivalent fractions and decimals and rejects invalid answers', () => {
  const question = { answer: 0.75 };
  for (const response of ['.75', '3/4', '0.750']) assert(grade(question, response));
  for (const response of ['3/0', '.75 kg', '', 'NaN', '4/3']) assert(!grade(question, response));
});

test('numeric grading accepts SAT rounded or truncated decimals at full field length', () => {
  for (const response of ['2/3', '.6666', '.6667', '0.666', '0.667']) {
    assert(grade({ answer: 2/3 }, response), response);
  }
  for (const response of ['.66', '0.67', '.666', '.6668', '−.6667', '66.67%', '.6667/1']) {
    assert(!grade({ answer: 2/3 }, response), response);
  }
  assert(grade({ answer: -1/3 }, '−.3333'));
  assert(grade({ answer: -1/3 }, '-0.333'));
  assert(!grade({ answer: -1/3 }, '-.333'));
  assert(grade({ answer: 90/7 }, '12.85'));
  assert(grade({ answer: 90/7 }, '12.86'));
  assert(grade({ answer: 1.2345 }, '1.235'));
});

test('answer key agrees with independently calculated answers and choices are unique', () => {
  const values = [
    '22', '8', 11 - 2 * 3, '18', '9', (12 + 9) / 1.5, '7', '(−5/2)x + 11', (31 - 7 * 4) / 3,
    '6', '19', 'x⁷', 10 ** 2 / 4, '50%', 20 / 4, '6', '35', (3 + Math.sqrt(9 + 16)) / 2,
    120 * .75 * 1.08, '0.60', '22', '42', 10 + 10 / 2.5,
    '21', '14', 15 * .60, '5/12', 6 / ((72 / 360) * 2),
  ];
  assert.equal(values.length, questions.length);
  for (const [index, question] of questions.entries()) {
    assert(question.hint && question.explanation && skills[question.skill], question.id);
    if (question.choices) assert.equal(new Set(question.choices).size, 4, question.id);
    assert.equal(question.choices?.[question.answer] ?? question.answer, values[index], question.id);
  }
});
