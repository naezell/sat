import test from 'node:test';
import assert from 'node:assert/strict';
import { hardMathItems } from '../src/hard-math-module.mjs';
import { mathForms } from '../src/mock-math.mjs';
import { emptyState, grade, skills, validateState } from '../src/model.mjs';
import { questions } from '../src/questions.mjs';
import { lessonItems } from '../src/lessons.mjs';
import { adaptiveItems } from '../src/adaptive.mjs';
import { coachItems } from '../src/coach-items.mjs';

test('harder Math has 22 unique items, six numeric entries, and coverage across all Math domains', () => {
  const prior = [...Object.values(mathForms).flat(), ...questions, ...lessonItems, ...adaptiveItems, ...coachItems];
  const priorIds = new Set(prior.map(item => item.id));
  const priorPrompts = new Set(prior.map(item => item.prompt));
  assert.equal(hardMathItems.length, 22);
  assert.equal(new Set(hardMathItems.map(item => item.id)).size, 22);
  assert.deepEqual(Object.fromEntries(Object.entries(Object.groupBy(hardMathItems,
    item => skills[item.skill].domain)).map(([domain, items]) => [domain, items.length])),
  { algebra: 7, advanced: 8, data: 4, geometry: 3 });
  const selectedResponse = hardMathItems.filter(item => item.choices);
  assert.equal(selectedResponse.length, 16);
  for (const index of [0, 1, 2, 3]) assert.equal(selectedResponse.filter(item => item.answer === index).length, 4);
  for (const item of hardMathItems) {
    assert.equal(skills[item.skill].section, 'Math');
    assert(!priorIds.has(item.id) && !priorPrompts.has(item.prompt));
    assert(!item.hint && !item.guided && item.explanation.length);
    if (item.choices) assert.equal(new Set(item.choices).size, 4);
    else assert(String(item.answer).length <= (item.answer < 0 ? 6 : 5));
  }
});

test('verify every harder Math key from the givens', () => {
  const f = x => 2 * (x + 2) * (x - 6);
  const triangleRatio = (2 / (2 + 3)) ** 2;
  const x = 4;
  const powers = ['4x^(7/2)', '4x^(11/2)', '8x^(7/2)', '6x^(7/2)'];
  const powerValues = [4 * x ** 3.5, 4 * x ** 5.5, 8 * x ** 3.5, 6 * x ** 3.5];
  const rateOptions = ['(0.90)⁵', '(0.90)²', '(0.81)⁵', '(0.90)¹⁰'];
  const rateValues = [0.9 ** 5, 0.9 ** 2, 0.81 ** 5, 0.9 ** 10];
  const keys = [
    (4 - 2 + (3 / 5) * 5 + (1 / 4) * 8) / (3 / 5 - 1 / 4),
    Math.min(...Array.from({ length: 9 }, (_, n) => f(n - 2))),
    8 * 5 * 3 * 1.25 * 12 / 1000,
    84 * triangleRatio / (1 - triangleRatio),
    powers[powerValues.findIndex(value => value === (16 * x ** 8) ** .75 / (2 * x ** 2.5))],
    40 * (.45 - .30) / (.55 - .30),
    51 - 4 < 50 && 51 + 4 > 50 ? 'The estimate alone does not establish that more than half support the proposal.' : '',
    [-2, 2, 5, 10].find(t => Math.sqrt(t + 11) === t - 1),
    -1 - (-3 / 4) * 8,
    rateOptions[rateValues.findIndex(value => Math.abs(value - 0.81 ** (10 / 4)) < 1e-10)],
    Math.hypot(8, 15) * Math.sqrt((2 * 540) / (8 * 15)),
    5 - 2 * (-2 + (5 - 17) / ((-7 - 17) / (6 - (-2)))),
    2 * (6 - 21) / 5 - 5,
    18 * (70 - 64) / (79 - 70),
    Array.from({ length: 28 }, (_, n) => n).find(n => n * 60 + (27 - n) * 45 >= 1490),
    Math.sqrt(65 + 4 ** 2),
    7 + Math.sqrt(((8 - (-4)) ** 2 + (12 - 2) ** 2) / 4 - (7 - 2) ** 2),
    '7/23',
    '1/2',
    (6 - 2) / 2 + (6 + 2) / 2,
    Math.floor((11 + 3) / 3),
    -9 + ((9 - 3) ** 2 - (5 - 3) ** 2) * (36 - (-9)) / ((7 - 3) ** 2 - (5 - 3) ** 2),
  ];
  assert.equal((160 - 68 - 64) / (160 - 68), 7 / 23);
  assert.equal(3 * 3 + 4 * 2.5, 19);
  assert.equal(5 * 3 - 2 * 2.5, 10);
  assert.equal(3 - 2.5, 1 / 2);
  hardMathItems.forEach((item, index) => {
    const key = keys[index];
    assert.notEqual(key, undefined, item.id);
    if (item.choices) {
      const match = typeof key === 'number' ? item.choices.findIndex(value => Math.abs(Number(value) - key) < 1e-8) :
        item.choices.indexOf(key);
      assert.notEqual(match, -1, item.id);
      assert(grade(item, String(match)), item.id);
    } else assert(grade(item, String(key)), item.id);
  });
});

test('harder Math exposure and saved reports survive older-format backups', () => {
  const clean = emptyState();
  assert(!validateState(clean).hardMathOpened);
  const result = { id: 'module-rehearsal', date: '2026-11-30', title: 'Harder Math Module 2', kind: 'hard-math',
    repeated: true, total: 22, correct: 16, flagged: 4, flaggedCorrect: 3, recovered: 1 };
  const opened = validateState({ ...clean, hardMathOpened: true, runs: [result] });
  assert.equal(opened.hardMathOpened, true);
  assert.deepEqual(opened.runs[0], result);
});
