import assert from 'node:assert/strict';
import test from 'node:test';
import { coachItems } from '../src/coach-items.mjs';
import { dailyPractice } from '../src/daily-bank.mjs';
import { grade, skills } from '../src/model.mjs';
import { mockBank } from '../src/mock.mjs';
import { questionById } from '../src/question-bank.mjs';
import { rotationQuestions } from '../src/rotation-questions.mjs';
import { thinSkillItems } from '../src/thin-skill-practice.mjs';

const isMath = item => skills[item.skill]?.section === 'Math';
const approximately = (left, right) => Number.isFinite(left) && Math.abs(left - right) < 1e-7;

function numericChoice(choice) {
  const text = String(choice).trim().replaceAll('−', '-').replaceAll(',', '');
  if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:\/[1-9]\d*)?$/.test(text)) return NaN;
  const [numerator, denominator = 1] = text.split('/');
  return Number(numerator) / Number(denominator);
}

function usableEntries(value) {
  const sign = value < 0 ? '-' : '';
  const magnitude = Math.abs(value);
  const candidates = [String(value)];
  if (approximately(magnitude, Math.round(magnitude))) candidates.push(sign + Math.round(magnitude));
  for (let places = 1; places <= 4; places++) {
    const scale = 10 ** places;
    for (const candidate of [magnitude, Math.floor(magnitude * scale) / scale]) {
      const decimal = candidate.toFixed(places);
      candidates.push(sign + decimal, sign + decimal.replace(/^0\./, '.'));
    }
  }
  for (let denominator = 2; denominator <= 999; denominator++) {
    const numerator = Math.round(magnitude * denominator);
    if (approximately(numerator / denominator, magnitude)) candidates.push(sign + numerator + '/' + denominator);
  }
  return candidates.filter(entry => entry.length <= (sign ? 6 : 5));
}

function checkSolution(item, expected) {
  assert.notEqual(expected, undefined, `${item.id} has no independent solution`);
  if (!item.choices) {
    assert.ok(approximately(item.answer, expected), `${item.id}: expected ${expected}, keyed ${item.answer}`);
    assert.ok(usableEntries(expected).some(entry => grade(item, entry)), `${item.id}: no gradeable SAT entry for ${expected}`);
    return;
  }
  const matches = item.choices.flatMap((choice, index) => {
    const matchesValue = typeof expected === 'number' ? approximately(numericChoice(choice), expected) : choice === expected;
    return matchesValue ? [index] : [];
  });
  assert.equal(matches.length, 1, `${item.id}: expected one choice for ${expected}, found ${matches.length}`);
  assert.deepEqual(item.choices.map((_, index) => grade(item, String(index))),
    item.choices.map((_, index) => index === matches[0]), `${item.id}: expected ${expected}, keyed ${item.choices[item.answer]}`);
}

function printedNumbers({ prompt }) {
  return (prompt.replaceAll('−', '-').match(/-?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?/g) ?? [])
    .map(value => Number(value.replaceAll(',', '')));
}

const arithmeticMean = values => values.reduce((sum, value) => sum + value, 0) / values.length;
const linearAt = (x1, y1, x2, y2, x) => ((x2 - x) * y1 + (x - x1) * y2) / (x2 - x1);
const positiveRoot = (a, b, c) => (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a);
const wholeNumbers = max => Array.from({ length: max + 1 }, (_, index) => index);

function rotationSolution(item) {
  const [a, b, c, d, e] = printedNumbers(item);
  const pattern = Number(item.id.split('-').at(-1));
  if (item.id.startsWith('rotate-m-')) {
    switch (pattern) {
      case 1: return (c - a) / b;
      case 2: return linearAt(b, a, d, c, e);
      case 3: return wholeNumbers(a).find(count => b * (a - count) + c * count === d);
      case 4: return positiveRoot(1, a, -b);
      case 5: return (a * b + c) / b;
      case 6: return a * b ** (d / c) - a * b ** (e / c);
      case 7: return c / (a * b);
      case 8: return 2 * Math.sqrt(a ** 2 - b ** 2);
      case 9: return wholeNumbers(a).filter(count => b + count * c <= a).at(-1);
    }
  }
  if (item.id.startsWith('coverage-m-')) {
    switch (pattern) {
      case 1: return 180 - a;
      case 2: return b / c;
      case 3: return (a * c ** 2 + b) - (a * d ** 2 + b);
      case 4: return (1 + a) * (1 + b) - 1; // Evaluate the polynomial at x = 1.
      case 5: return (c - b * d) / a;
      case 6: return a / b * c;
      case 7: return a * (1 + b / 100);
      case 8: return c / a;
      case 9: return a - b;
    }
  }
  if (item.id.startsWith('coverage-study-')) {
    // The self-selection described in every prompt allows confounding.
    assert.match(item.prompt, /chose freely/);
    return 'The association could reflect differences between visitors who chose the guide and those who did not.';
  }
  assert.fail(`Unknown rotation pattern: ${item.id}`);
}

function thinSkillSolution(item) {
  const [, skill, , patternText] = item.id.split('-');
  const pattern = Number(patternText);
  const [a, b, c, d, e, f, g, h, i, j] = printedNumbers(item);
  const rows = item.figure?.rows;
  switch (skill) {
    case 'linear':
      switch (pattern) {
        case 1: return i * ((g / h - b / c + d / e) / (a / c + 1 / e - f / h)) - j;
        case 2: return b * d + c + a * (e - d);
        case 3: return b * (e - a * c) / (a * b - d) + c;
        case 4: return (d + b * a) / (b + c);
      }
      break;
    case 'rates':
      switch (pattern) {
        case 1: return a / b * (c + e * (1 + d / 100));
        case 2: return (2 * a) / (a / b + a / c);
        case 3: return a * c + b * d - e * f;
        case 4: return a / b * c / 60;
      }
      break;
    case 'probability':
      switch (pattern) {
        case 1: return rows[0][1] / (rows[0][1] + rows[1][1]);
        case 2: return a / (a + b) * (a - 1) / (a + b - 1);
        case 3: return (b - d + c - d) / a;
        case 4: return (a ** 2 + 2 * a * b) / (a + b) ** 2;
      }
      break;
    case 'inference':
      switch (pattern) {
        case 1: return arithmeticMean(rows[1].slice(1)) - arithmeticMean(rows[0].slice(1));
        case 2: return (a + b) * c / 100;
        case 3: return (Math.sqrt(a) * b / c) ** 2;
        case 4: return (a + 3 * b) / 4;
      }
      break;
    case 'statisticalClaims':
      switch (pattern) {
        case 1:
          assert.match(item.prompt, /voluntarily chose.*Among both novices and experienced participants/);
          return 'Participants chose their study condition, so users and nonusers could differ in motivation within each experience group.';
        case 2:
          assert.match(item.prompt, /randomly sampled.*entire membership roster of one.*randomly assigned/);
          return 'Sampling supports generalization to that roster. Assignment supports a causal comparison of the resource.';
        case 3:
          assert.match(item.prompt, /Participants chose whether/);
          assert.ok(rows[0][1] / rows[0][2] > rows[1][1] / rows[1][2], item.id);
          return 'The user group had a higher success rate, but these data cannot rule out differences between the self-selected groups.';
        case 4:
          assert.match(item.prompt, /Baseline knowledge varies/);
          return 'Group people by baseline score, randomly assign resource or comparison within each group, and administer the same assessment.';
      }
      break;
  }
  assert.fail(`Unknown thin-skill pattern: ${item.id}`);
}

test('every rotation and coverage Math variant solves from the printed givens', () => {
  const items = rotationQuestions.filter(isMath);
  assert.equal(items.length, 532);
  for (const item of items) checkSolution(item, rotationSolution(item));
});

test('every thin-skill Math variant solves from the printed givens and tables', () => {
  assert.equal(thinSkillItems.length, 320);
  for (const item of thinSkillItems) checkSolution(item, thinSkillSolution(item));
});

test('each coach Math answer agrees with an independent calculation from its prompt', () => {
  const expected = [
    24 / 4 + 24 / 3,
    18 / 48 * (2 * 60),
    (14 / 2) ** 2,
    (6 + 8 + 10) * 25 / 10,
    (390 - 27 * 12) / (18 - 12),
    640 * .25 ** (4 / 8),
    62 - 4,
    (8 - 2) ** 2 + (7 - (-1)) ** 2,
    Math.floor((182 - 32) / 4.75),
    -48 / (-6),
    9 * 21 - 8 * 20,
    Math.sqrt(13 ** 2 - 12 ** 2) / 12,
    linearAt(-3, 18, 5, -6, 0),
    2 * Math.sqrt(4),
    (28 - 9) / 28,
    54 * 3 ** 2,
    (44 + 6 - 4) / 3,
    100 * (1.25 * .84 - 1),
    2 - 35 / ((65 - 35) / (8 - 2)),
    8 ** 2 / 4 - 7,
    -15 * 4 / 10 + 20 * 10 / 4,
    (40 - 8) / (3 ** 2 - 1) * (3 ** 3 - 3),
  ];
  const items = coachItems.filter(isMath);
  assert.equal(items.length, expected.length);
  items.forEach((item, index) => checkSolution(item, expected[index]));
});

test('daily practice and lookup preserve independently checked Math keys', () => {
  const items = [...rotationQuestions.filter(isMath), ...thinSkillItems, ...coachItems.filter(isMath)];
  const dailyById = new Map(dailyPractice.map(item => [item.id, item]));
  for (const item of items) {
    const daily = dailyById.get(item.id);
    assert.ok(daily, item.id);
    for (const published of [daily, questionById[item.id]]) {
      for (const field of ['prompt', 'figure', 'choices', 'answer']) {
        assert.deepEqual(published[field], item[field], `${item.id}: ${field}`);
      }
    }
  }
});

function calibrationSolution(item) {
  const [a, b, c, d, e] = printedNumbers(item);
  switch (item.skill) {
    case 'triangles': return Math.hypot(a, b) * c / 2;
    case 'circles': return b * c / (2 * Math.sqrt(a ** 2 - b ** 2));
    case 'area': return 2 * (a * b + b * c + a * c) * (Math.cbrt(d) ** 2 - 1);
    case 'nonlinearEq': return (a * b / 2) ** 2 + c - d;
    case 'inference': return d - b / Math.sqrt(c);
    case 'distributions': return c * (a - d + b) + e;
  }
  assert.fail(`Unknown calibration pattern: ${item.id}`);
}

test('all calibration Math choices solve from the printed data', () => {
  const items = dailyPractice.filter(item => /^cal-m-/.test(item.id));
  assert.equal(items.length, 24);
  for (const item of items) checkSolution(item, calibrationSolution(item));
});

function fixedSolutions(prefix, solutions, padded = false) {
  return Object.fromEntries(solutions.map((solution, index) => {
    const number = String(index + 1);
    return [prefix + '-' + (padded ? number.padStart(2, '0') : number), solution];
  }));
}

function linearSystem(a, b, c, d, e, f) {
  const determinant = a * e - b * d;
  assert.notEqual(determinant, 0);
  return [(c * e - b * f) / determinant, (a * f - c * d) / determinant];
}

function dot(left, right) {
  return left.reduce((sum, coefficient, index) => sum + coefficient * right[index], 0);
}

// These fixed prompts were solved individually. For symbolic or qualitative
// choices the result is the solved statement, never an option position.
const fixedDailyMathSolutions = {
  ...fixedSolutions('probability-fresh', [
    wholeNumbers(12).filter(n => n > 0 && (n % 3 === 0 || n % 4 === 0)).length / 12,
    18 / .24 - 18, (12 - 2) * (15 - 2) / (12 * 15), (80 - 30 - 22 + 12) / 80,
    .8 + .7 - 2 * .8 * .7, 1 - Math.cbrt(1 - .936), .60 * .02 / (.60 * .02 + .40 * .03),
    (2 / 3) * 6 / (1 - 2 / 3) - 8, (7 * 3 + 3 * 7) / (10 * 9),
    () => {
      const rolls = wholeNumbers(6).slice(1);
      const combinations = rolls.flatMap(first => rolls.filter(second => first + second === 8).map(second => [first, second]));
      return combinations.filter(pair => pair.includes(6)).length / combinations.length;
    },
  ]),
  ...fixedSolutions('hard-depth-lineartwo', [
    5 * 6 / 3, 'y = (3/2)x − 9', 32 / (3 * (32 / 4)), '3u + 14v = 166',
    -3 / 5 * 100 / 60, '−4x + 3y = 75', '(3, −3)', 'No real value of c meets the condition.',
  ]),
  ...fixedSolutions('hard-depth-inequalities', [
    wholeNumbers(34).filter(n => 7 * (34 - n) + 11 * n < 300).at(-1), '−3 ≤ x < 6', 2 + 6 / (-3),
    wholeNumbers(25).filter(y => 2 * (y + 4) + 3 * y <= 25).at(-1), wholeNumbers(30).filter(x => x > 1 && Math.abs(2 * x - 7) <= 9).length,
    wholeNumbers(110).filter(t => .92 * t + 3 > 89 && 1.04 * t - 1 <= 103).length,
    2, wholeNumbers(100).find(n => 48 + 9 * n >= 210 && (48 + 9 * n) / n <= 11),
  ]),
  ...fixedSolutions('hard-depth-equivalent', [
    '3(x − 4)/(x + 4)', (2 - 5) ** 2 - (2 + 5) ** 2, '(2x − 5)² − 14', '4x⁴',
    (1 ** 3 - 8) / (1 - 2) - 1,
    'u² − 6u + 10', (3 + 5) - (3 * 2 - 5 * 2), '3x − 2',
  ]),
  ...fixedSolutions('hard-depth-models', [
    item => item.figure.rows.find(([x]) => x === 15)[1] - (4.2 * 15 + 8),
    'h = 1.8a + 4.8',
    item => { const [[x1, y1], [x2, y2]] = item.figure.rows; return y1 * (y2 / y1) ** ((6 - x1) / (x2 - x1)); },
    'The larger absolute residual in centimeters is still the larger absolute residual in meters.',
    linearAt(2 ** 2, 17, 4 ** 2, 53, 6 ** 2),
    item => {
      const error = offset => item.figure.rows.reduce((sum, [, predicted, observed]) => sum + (observed - predicted - offset) ** 2, 0);
      const [a, b] = [error(0), error(4)];
      return `Model ${a > b ? 'B' : 'A'} by ${Math.abs(a - b)}`;
    },
    'Exponential, by 5.625 thousand dollars', (1 + (23 - 8) / ((20 - 8) / (5 - 1))) ** 2,
  ]),
  ...fixedSolutions('p3-models', [
    item => { const [first, , observed, last] = item.figure.rows; return observed[1] - linearAt(...first, ...last, observed[0]); },
    item => { const [[x1, y1], [x2, y2]] = item.figure.rows; return y1 * (y2 / y1) ** ((5 - x1) / (x2 - x1)); },
    item => { const [[a, b], [c, d], [e, f], [g, h]] = item.figure.rows; return (d - b) / (c - a) - (h - f) / (g - e); },
    item => linearAt(...item.figure.rows[0], ...item.figure.rows.at(-1), 0),
    item => arithmeticMean(item.figure.rows.map(([, measured, predicted]) => measured - predicted)),
    item => { const [[x1, y1], , , [x2, y2]] = item.figure.rows; return linearAt(y1, x1, y2, x2, 29); },
    item => { const [[x1, y1], [x2, y2]] = item.figure.rows; return linearAt(y1 - 3 * x1, Number(x1), y2 - 3 * x2, Number(x2), 0); },
    item => 100 * item.figure.rows.at(-1)[1] / item.figure.rows[0][1],
  ]),
  ...fixedSolutions('p3-triangles', [
    Math.hypot(12, 16) / 2, 9 + 15 + Math.sqrt(15 ** 2 - 9 ** 2), 5 * ((180 - 4 - 16) / (5 + 3)) + 4,
    180 - (180 - 126) - 52, 48 * Math.hypot(5, 12) / (5 + 12 + Math.hypot(5, 12)),
    (6 - 4) * ((180 - 12 + 2) / (4 + 6)) - 2 - 12, 15 * Math.sqrt(96 / (15 * 20 / 2)),
    (3 - 2) * ((180 - 14 + 2 * 5) / (2 + 2 * 3)) - 5 - 14,
  ]),
  ...fixedSolutions('p3-circles', [
    12 ** 2 * 120 / 360, 18, 2 * 14 * 90 / 360, 2 * Math.sqrt(13 ** 2 - 5 ** 2),
    11 ** 2 - 7 ** 2, Math.hypot(8, 15), 146 / 2, (13 - 1) ** 2 + (0 - (-5)) ** 2,
  ]),
  ...fixedSolutions('p3-trig', [
    17 * 15 / Math.hypot(8, 15), 49 * (25 ** 2 - 7 ** 2) / 7 ** 2, Math.sqrt(41 ** 2 - 9 ** 2) - 9, 2 * .6 * 20,
    20 + Math.sqrt(29 ** 2 - 20 ** 2), 18 * Math.sqrt((18 / (3 / 5)) ** 2 - 18 ** 2) / 2,
    10 * Math.sqrt(26 ** 2 - 10 ** 2), 90 * Math.hypot(5, 12) / (5 + 12 + Math.hypot(5, 12)),
  ]),
  ...fixedSolutions('p3-area', [
    18 * 12 / 4, 2 * Math.sqrt(4 ** 2 + 4 * 96), 1620 / (15 * 12), (27 - 4) * (19 - 4), 630 / (9 * 10 / 2),
    24 * Math.sqrt(216 / (24 * 16)), 8 * 11 * (18 - 13), 1 - 2 * 9 ** 2 / (30 * 18),
  ]),
  ...fixedSolutions('daily-hard-math', [
    (-5 * 2 + 4 * 2), -1, 2 * (9 + 4) + 2 * (9 - 4), -15 / (2 * (3 / 2)),
    Math.log2(32), 2 * (1 + 12) - 6, dot([5, -1], linearSystem(2, 1, 19, 1, -3, -1)), 4,
  ]),
  ...fixedSolutions('p3-hard-nonlinearFn', [
    9 + (-63 - 9) * ((-1 - (-4)) / (2 - (-4))) ** 2, 162 * Math.cbrt(162 / 48),
    -7 + (18 - (-7)) * ((12 - 2) / (7 - 2)) ** 2,
  ]),
  ...fixedSolutions('p3-hard-nonlinearEq', [
    1 - (8 + 4) ** 2 / (4 * 2), positiveRoot(1, -13, 12), 9 ** 2 - 2 * 18,
  ]),
  ...fixedSolutions('p3-hard-systems', [
    dot([3, -6], linearSystem(5, -3, 11, 7, 3, 25)),
    linearSystem(2, 1, 7, 3, 4, 18)[1], -9 * 8 / 12,
  ]),
  ...fixedSolutions('p3-hard-equivalent', [(-28) / (-4), 2 * (2 * (3 + .5) - .5), -5 * (10 - 3)]),
  ...fixedSolutions('alg', [
    linearAt(3, 58, 7, 106, 0), (92 - 17 * 4) / (7 - 4), linearAt(-2, 11, 4, -7, 0),
    Math.floor((500 - 165) / 18), 3 * 6 / 2, linearAt(-9, 0, 0, 6, 12),
    dot([1, 2], linearSystem(2, 3, 11, 4, -1, 1)), '(−5/2)x + 11', (31 - 7 * 4) / 3,
  ], true),
  ...fixedSolutions('adv', [
    positiveRoot(1, -3, -18), 19, 'x⁷', (10 / 2) ** 2, '50%', -20 / (-4),
    positiveRoot(1, -3, -18), 7 + ((19 - 7) / (2 ** 2 - 1)) * (2 ** 3 - 1), positiveRoot(1, -3, -4),
  ], true),
  ...fixedSolutions('data', [120 * .75 * 1.08, 18 / 30, (12 * 18 + 8 * 28) / 20, 12 / 5 * 17.5, linearAt(18, 4, 33, 10, 43)], true),
  ...fixedSolutions('geo', [14 / 8 * 12, 2 * Math.sqrt(49), 15 * .6, 5 / Math.sqrt(13 ** 2 - 5 ** 2), 6 / (2 * 72 / 360)], true),
  'adapt-systems-4': dot([2, 1], linearSystem(5, 3, 24, 2, -3, 4)),
  'adapt-systems-5': linearSystem(3, -1, 5, 1, 1, 11)[1],
  'adapt-systems-6': 3 * 8 / 2,
  'adapt-nonlinearEq-4': 11 - 4,
  'adapt-nonlinearEq-5': (1 + 1) - (-2),
  'adapt-nonlinearEq-6': (2 + 2) - 3,
  'adapt-equivalent-4': -6 / (-3),
  'adapt-equivalent-5': (7 + 5) / 2,
  'adapt-equivalent-6': 14 / (7 / 2),
  'adapt-nonlinearFn-4': 100 * .81 ** (2 / 4),
  'adapt-nonlinearFn-5': (34 - 13) / (2 ** 2 - 1) * (2 ** 3 - 2),
  'adapt-nonlinearFn-6': (4 / 9) ** ((8 - 3) / 10),
  ...fixedSolutions('calc-mixed', [
    linearSystem(4, -1, 7, 2, 1, 11)[1], 7, 25 * 1.4 ** 2, (45 - 9) / 6, -16 / (-4), 20 - 6 ** 2 / 4,
    dot([1, 1], linearSystem(1, 2, 14, 3, -2, 10)), Math.sqrt(4 ** 2 - 4 * (8 - 13)), 18 * 1.5 ** 2,
    3 - 3 * 4, 180 * .85 * .9, positiveRoot(1, -2, -15),
  ]),
  ...fixedSolutions('calc-repair-nonlineareq', [positiveRoot(1, -3, -40), positiveRoot(1, -4, -45)]),
  ...fixedSolutions('calc-repair-equivalent', [(14 + 1) / 3, (4 + 4) / 2]),
  ...fixedSolutions('calc-repair-systems', [
    dot([2, -1], linearSystem(4, 3, 43, 3, -2, 11)), dot([3, -1], linearSystem(5, 2, 46, 2, -3, -12)),
  ]),
  ...fixedSolutions('calc-repair-nonlinearfn', [3 * Math.log2((156 - 12) / 18), 2 * Math.log((184 + 5) / 7) / Math.log(3)]),
  ...fixedSolutions('pace', [
    (46 - 19) / 2.25, 125 * 1.16 * .9, Math.hypot(10 - 4, 1 - (-7)), 100 * (1 - .64 ** (4 / 8)),
    Math.floor((520 - 126) / 17), (143 - 26 * 4) / 3, (10 * 32 - 58 + 43) / 10, 9 / Math.sqrt(41 ** 2 - 9 ** 2),
    -28 / (-7), 21 - 8 ** 2 / 4,
  ]),
  ...fixedSolutions('precision-entry', [11 / 3, -4 / 7, 2 * 14 / 5, 40 * .175]),
  ...fixedSolutions('hard-coverage-inequalities', [
    wholeNumbers(80).filter(n => n > 0 && 300 + 9 * n < 180 + 14 * n && 300 + 9 * n <= 690).length,
    Array.from({ length: 21 }, (_, index) => index - 10).filter(x => (3 * x - 2) / 4 < (2 * x + 9) / 5 && (x - 1) / 3 >= -2).length,
    Math.max(...wholeNumbers(28).filter(n => 28 - n >= 2 * n && 7 * (28 - n) + 11 * n >= 224).map(n => 7 * (28 - n) + 11 * n)),
    wholeNumbers(25).filter(n => 4.8 - .3 + n * .17 < 7).at(-1),
  ]),
  ...fixedSolutions('hard-coverage-percentages', [
    16 / (1.25 * .88 - 1), 100 * (.35 - .2 * .4) / .6, 100 * (.94 / .8 - 1), 60 - .21 * 60 / .30,
  ]),
  ...fixedSolutions('hard-coverage-linearTwo', [
    linearAt(8, -3, -4, 5, 0), -8 / (-4 / 3), 2 * Math.sqrt(81), linearAt(2, 9, 8, -3, 0),
  ]),
  ...fixedSolutions('hard-coverage-linearFunctions', [
    12 * ((4 - 1) / 2) - 5, (30 - 12) / ((32 - 12 - (34 - 30)) / 8),
    2 * linearAt(-2, 13, 6, -7, -3) + 4, 18 + (15 / (8 - 2)) * (-1 - (-4 + 10) / 2),
  ]),
};

const solveFixed = (item, solutions) => {
  const expected = solutions[item.id];
  checkSolution(item, typeof expected === 'function' ? expected(item) : expected);
};

test('every remaining daily Math item and all Hard Math depth assessments have independent solutions', () => {
  const items = dailyPractice.filter(item => isMath(item) && !/^(rotate|coverage|coach|depth)-|^cal-m-/.test(item.id));
  assert.equal(items.length, 184);
  for (const item of items) solveFixed(item, fixedDailyMathSolutions);
  for (const item of Object.values(questionById).filter(item => item.id.startsWith('hard-depth-') && item.reserved)) {
    solveFixed(item, fixedDailyMathSolutions);
  }
});

const median = values => [...values].sort((left, right) => left - right)[Math.floor(values.length / 2)];

const mockSolutions = {
  ...fixedSolutions('math-core', [
    (21 + 9) / 5, 75 * .88, 180 - 43 - 68, '4x − 23', 9 - (-4 * 3), (8 + 7) / (8 + 5 + 7), 3,
    (130 - 18 * 5) / (9 - 5), '169π', -1 - Math.sqrt(35 + 1), 'y = 3x − 10',
    5 * 14 - (4 + 11 + 15 + 18), '240(1.5)^(h/2)', Math.floor((233 - 38) / 14), 7 / Math.hypot(7, 24),
    1 + 4, (68 - 16 * 3) / (8 - 3), linearAt(44, 3, 20, 9, 32), 8 - 4 ** 2 / 4,
    linearAt(2, 13, 6, 27, -2), positiveRoot(1, -2, -8), 2 * 576 / 9 + 4 * Math.sqrt(576 / 9) * 9,
  ], true),
  ...fixedSolutions('math-lower', [
    (39 - 4) / 7, 42 / 7 * 13, '7a + 12', 180 - 52 - 76, 4 - 3 * (-6), 160 * 1.15,
    Math.sqrt(81), (14 + 2) / 2, 12 * 7 - 3 * 2, (-1 + 3) ** 2 - 4, (15 - 6) / (4 - 1),
    median([18, 12, 21, 7, 9]), 'x⁵', 'x < 7', 20 / 2, -9, (95 - 20 * 3) / 5,
    6 / (10 + 6), '500(0.8)ᵗ', 5 * 7 - 2, 'n² + 10n + 24', 8 / 17,
  ], true),
  ...fixedSolutions('math-upper', [
    (3 / 2 - 5 + 3 / 4 * 8) / (3 / 4 - 1 / 2), 1 / (1 / 12 - 1 / 20), 't³', (20 / 12 - 1) * 9,
    2 + (11 - 7) / ((19 - 7) / 3 - (14 - 11) / 3), 100 * Math.sqrt(1 - .91), 5 * Math.sqrt(36 / 4),
    3 * 7, -4 - Math.hypot(3, 4), (-36 / ((1 + 1) * (1 - 7))) * (-(((7 - (-1)) / 2) ** 2)),
    5 - 2 * (4 / 6), 7 * 18 - (8 * 16 - 10 - 21), (4 - 7 - 15) / (1 - 3),
    Math.floor((270 - 14 * 12) / (27 - 12)), 9 / 12 + 12 / Math.hypot(9, 12), 1 ** 2 - 4 + 10 - 2,
    4 * linearSystem(2, 3, 98, 5, 2, 102)[0], linearAt(16, 82, 4, 46, 9), 8 + 2 * (56 - 8),
    7 + 5 * 8 / 2, 7 - 2, 18 / 2 ** 2,
  ], true),
  ...fixedSolutions('mock-b3-math-core', [
    540 / 30 * 25 - 360, (72 - 12 * 5) / 3, (146 - 82) * (80 - 35) / 80, Math.ceil((186 - 43) / 16),
    linearAt(12, 430, 20, 310, 15), (27 - 12) / (3 + 2), 172 / 4 + 3, '75 − 60x', 1 / (1 / 4 - 1 / 6),
    'x', '1/(a√a)', (7 - (-8)) / 5, 2 * 2 - 9, positiveRoot(1, 5, -84), 'p−6', 300 * .8 ** 2,
    3600 / 24, median([3, 7, 8, 9, 30]), 3 / (3 + 4), 9 * 6 / 2 * 11, '56π', (180 - 8 + 3) / 5,
  ]),
  ...fixedSolutions('mock-b3-math-lower', [
    38 - 11, '(2,11)', 13 + 4 * 6, 12 + 7, 54 / 6, 19 - 3, 'y=2x−4', -Math.sqrt(49),
    '2m²+2m', 3 ** 3 - 2, '4x(x+3)', 34 / 2, -7, 50 * 2 ** 3, 2 * (13 + 4), 'n⁵',
    .35 * 80, arithmeticMean([6, 7, 9, 10]), item => { const [, observed, predicted] = item.figure.rows.find(([x]) => x === 3); return observed - predicted; },
    5 / 13, 180 - 45 - 68, (36 / 4) ** 2,
  ]),
  ...fixedSolutions('mock-b3-math-upper', [
    linearAt(1, 30 / 5, 7, 30, 0), 3 + 6 / 2, -(30 / 5 - 2) / (2 * 30 / 3), (14 - 2) / 3,
    Math.round(100 * linearAt(18, 77, 42, 137, 0) / 77), (10 - 6) * 14 / 35, 2 * 7 / 2, (1 + 3) * Math.sqrt(48 / 3),
    '1/x²', (-5 - 1) / 2, positiveRoot(1, 1, -42) ** 2, 42 / 70 * 5 * 60, Math.cbrt(24 / 81),
    '(x²+3x+9)/(x+3)', 14 ** 2 - 2 * 33, 4 - (-1), 18 / (18 + 24), 61 * 3 - 8, '50% through 52%',
    200 * (45 / 75) ** 2, Math.sqrt(15 + 5 ** 2 + 3 ** 2), 12 / Math.hypot(5, 12),
  ]),
  'mock-b-math-core-8-revised': '240(3/4)^(n−1)',
  'mock-b-math-core-10-revised': '2z − 3',
  'mock-b-math-lower-8-revised': 5 ** 2 - 13,
  'mock-b-math-lower-10-revised': 5,
  'mock-b-math-upper-8-revised': 'x^(1/2)',
  'mock-b-math-upper-10-revised': 10 + (10 - 13) ** 2 / (13 - 19),
};

function legacyMockSolution(item) {
  const [, , , branch, slot] = item.id.split('-');
  const [a, b, c, d, e, f, g] = printedNumbers(item);
  if (branch === 'upper') {
    switch (Number(slot)) {
      case 1: return (d * a - b * c + e) / (d + b);
      case 3: return a ** 2 / 100;
      case 4: return c / ((b / a) ** 2 - 1);
      case 7: return d * (e - a) / (b - a);
      case 10: return Math.round(10 * ((b + d) / 2 + Math.hypot(c - a, d - b) / 2)) / 10;
      case 12: return (d - (2 * 3 / 2 - .5)) / 2;
      case 15: return c - a ** 2 / (4 * b);
      case 19: return a - b - d;
      case 22: return a * b ** 2 * (item.prompt.includes('twice its height') ? 2 : 1);
    }
  }
  switch (Number(slot)) {
    case 1: return (c - b) / a;
    case 2: return a + b;
    case 3: return 100 * (1 + b / 100) * (1 - c / 100);
    case 4: return (180 - a + c) / (1 + 1 + b);
    case 5: return linearAt(a, b, c, d, e);
    case 6: return (a ** 2 - c ** 2) / 4;
    case 7: return (d - a * b) / (c - b);
    case 8: return b / a * c;
    case 9: return a * (d - b) ** 2;
    case 10: return Math.sqrt(c) - b;
    case 11: return c - a * b;
    case 12: return b - 2 * c;
    case 13: return (a * b - c) / d;
    case 14: return Math.floor((c - a) / b);
    case 15: return (a / 2) ** 2;
    case 16: return a / Math.hypot(a, b);
    case 17: return e / c * b;
    case 18: return 100 * (Math.sqrt(b) - 1);
    case 19: return b - c;
    case 20: return linearAt(a, b, c, d, e);
    case 21: return positiveRoot(1, -1, -a);
    case 22: return c * (b / a) ** 3;
  }
  assert.fail(`Unknown legacy mock pattern: ${item.id}; last parsed numbers: ${e}, ${g}`);
}

test('all A and B Math items solve in every supported mock revision', () => {
  const seen = new Set();
  for (const form of ['a', 'b']) {
    for (const revision of [1, 2, 3, 4]) {
      const bank = mockBank(form, revision);
      const items = [...bank.math1, ...bank.math2Lower, ...bank.math2Upper];
      assert.equal(items.length, 66, `${form} r${revision}`);
      for (const item of items) {
        seen.add(item.id);
        if (item.id.startsWith('mock-b-math-') && !item.id.endsWith('-revised')) checkSolution(item, legacyMockSolution(item));
        else solveFixed(item, mockSolutions);
      }
    }
  }
  assert.equal(seen.size, 204);
});

const fixedDedicatedMathSolutions = {
  ...fixedSolutions('focus-percentages-application', [
    'The rate rose by 12 percentage points and by 25% relative to the original rate.', '12.5%',
  ]),
  ...fixedSolutions('focus-percentages-check', [
    'An increase of 10 percentage points and 25% relative to the first week.', '30%',
    'The first relative increase was larger, even though the two increases were equal in percentage points.', '36%',
  ]),
  ...fixedSolutions('focus-probability-application', [10 / (6 + 10), 5 / (20 + 5)]),
  ...fixedSolutions('focus-probability-check', [
    item => item.figure.rows[0][1] / (item.figure.rows[0][1] + item.figure.rows[1][1]), (15 - 9) / (40 - 9 - 6), 120 * .30 / .50,
    .20 * .60 / (.20 * .60 + .80 * .10),
  ]),
  ...fixedSolutions('calc-playbook-systems-1', [
    dot([2, 1], linearSystem(3, 2, 26, 2, -1, 1)), dot([2, 1], linearSystem(4, 3, 33, 1, -2, -11)),
  ]),
  ...fixedSolutions('calc-playbook-systems-2', [
    dot([3, -1], linearSystem(1, 2, 14, 5, -2, 22)), dot([3, -1], linearSystem(2, 3, 23, 2, -1, 11)),
  ]),
  ...fixedSolutions('calc-playbook-nonlineareq-1', [positiveRoot(1, 2 - 5, 1 - 19), positiveRoot(1, 2 - 6, 1 - 22)]),
  ...fixedSolutions('calc-playbook-nonlineareq-2', [4 + 2, 5 + 2]),
  ...fixedSolutions('progress-baseline-math', [
    linearAt(2, 11, 8, 35, 0), positiveRoot(1, -10, 21), 108 / .8, ((44 / 2) ** 2 - 6 ** 2) / 4,
  ]),
  ...fixedSolutions('progress-followup-math', [
    linearAt(3, 20, 9, 50, 0), positiveRoot(1, -12, 32), 114 / .75, ((48 / 2) ** 2 - 4 ** 2) / 4,
  ]),
  ...fixedSolutions('hard-math', [
    (2 - 2 + 4 + 3) / (.6 - .25), 24 / 12 * -16, 8 * 5 * 3 * 1.25 * 12 / 1000, 84 * 2 ** 2 / (5 ** 2 - 2 ** 2),
    '4x^(7/2)', 40 * (45 - 30) / (55 - 30), 'The estimate alone does not establish that more than half support the proposal.',
    positiveRoot(1, -3, -10), -1 - (-3 / 4) * 8, '(0.90)⁵',
    Math.hypot(8, 15) * Math.sqrt(540 / (8 * 15 / 2)), 5 - 2 * linearAt(17, -2, -7, 6, 5), 2 * ((21 - 6) / (-5)) - 5,
    18 * (70 - 64) / (79 - 70), Math.ceil((1490 - 27 * 45) / (60 - 45)), Math.sqrt(65 + 4 ** 2),
    7 + Math.sqrt(6 ** 2 + 5 ** 2 - (7 - 2) ** 2), (160 - 68 - 64) / (160 - 68),
    dot([1, -1], linearSystem(3, 4, 19, 5, -2, 10)), 2 * (5 + 1) / 2,
    Math.floor((11 + 3) / (2 + 1)), linearAt((5 - 3) ** 2, -9, (7 - 3) ** 2, 36, (9 - 3) ** 2),
  ], true),
  ...fixedSolutions('lesson-systems', [
    (157 - 16 * 7) / 5, (100 - 13 * 5) / 7, dot([1, 1], linearSystem(3, 2, 25, 1, -1, 0)),
    (28 * 8 - 139) / 5, (20 * 10 - 155) / 5, linearSystem(2, 3, 16, 4, -3, 14)[1], (169 - 25 * 5) / 4,
  ]),
  ...fixedSolutions('lesson-nonlinearEq', [
    positiveRoot(1, 1, -20), 1 - Math.sqrt(1 + 8), 12 ** 2 / 4, positiveRoot(1, -4, -21),
    positiveRoot(1, -5, -6), 3 - Math.sqrt(16), 14 - 6 ** 2 / 4,
  ]),
  ...fixedSolutions('lesson-linear', [
    (138 - 54) / 7, (148 - 70) / 6, (207 - 45) / 18, (69 - 15) / 3, (151 - 34) / 9, (78 - 18) / 24, (132 - 84) / (7 - 3),
  ]),
  ...fixedSolutions('lesson-inequalities', [
    Math.floor((202 - 55) / 12), Math.floor((29 - 7) / 2.5), Math.ceil((300 - 72) / 19),
    Math.floor((625 - 154) / 38), Math.ceil((150 - 29) / 14), Math.floor((83 - 24) / 3.50), Math.floor((86 - 51) / 7),
  ]),
  ...fixedSolutions('lesson-equivalent', [
    12 / 2, 7 + 2 * 3 - 4, -15 / -5, (11 + 4) / 3, 4 * 3 - 2 - 5, -36 / -4, 5 / 2 + .5 - 1,
  ]),
  ...fixedSolutions('lesson-nonlinearFn', [-11, 100 * (1.3 - 1), -6, -3, 100 * (1 - .75), -2 * (8 - 5) ** 2 + 26, Math.sqrt(1 / 9)]),
  ...fixedSolutions('lesson-percentages', [
    84 * .75, 96 / .8, 200 * 1.1 * .8, 96 * .75 * 1.05, 138 / 1.15, 400 * .9 * 1.3, 100 * (250 - 185) / 250,
  ]),
  ...fixedSolutions('lesson-distributions', [
    5 * 18 - (8 + 13 + 20 + 24), (3 * 14 + 7 * 24) / 10, (6 * 11 + 24) / 7,
    (12 * 15 - 14 - 22) / 10, 8 + 7 * (19 - 16), (4 * 23 + 6 * 33) / 10, (5 * 26 - 14) / 4,
  ]),
  ...fixedSolutions('lesson-trig', [
    9 / 15, Math.sqrt(13 ** 2 - 5 ** 2) / 13, 7 / 24, 20 / Math.sqrt(29 ** 2 - 20 ** 2),
    8 / Math.hypot(6, 8), Math.hypot(16, 16 * 3 / 4), Math.sqrt(37 ** 2 - 12 ** 2) / 37,
  ]),
  ...fixedSolutions('march-math-linearTwo', [
    14 / 2, 12 / -4, -6 / 3, 20 / 5 + 20 / 2, linearAt(-2, 5, 4, -4, 0), 4 - 2 * 3, 3 - 4 * 2,
  ]),
  ...fixedSolutions('march-math-rates', [
    15 / 3 * 18, 600 / (2 * 60), 27 / 6 * 10, 42 / 70 * 5 * 60, 9 / 24 * 40, 22 / 8 * 100, (14 * 60 / 40 - 3) * 4,
  ]),
  ...fixedSolutions('march-math-inference', [
    48 - 3, 63 + 4, 'Students at the school sampled', 2 * 6, 'Group membership was associated with higher scores.',
    Math.min(72 + 5, 66 + 3) - Math.max(72 - 5, 66 - 3), arithmeticMean([47.2, 54.8]),
  ]),
  ...fixedSolutions('march-math-triangles', [180 - 36 - 82, 15 * 12 / 9, 180 - 2 * 42, 63 * 8 / 14, 3 * 180 / 6, 34 / 2, 10 * Math.sqrt(54 / 24)]),
  ...fixedSolutions('march-math-linearFunctions', [
    linearAt(1, 9, 4, 21, 6), linearAt(-2, 16, 2, 4, 0), 20 + 2 * 7, linearAt(3, 15, 7, 5, 1),
    linearAt(-3, 14, 5, -2, 0), -4 + 2 * 27 / 6, (14 - 2) / (5 - (-1)),
  ]),
  ...fixedSolutions('march-math-circles', [
    (18 / 2) ** 2, Math.sqrt(64), (30 / 2) ** 2, 2 * Math.hypot(4 - (-2), 13 - 5), 3 / (2 * 45 / 360),
    Math.sqrt(11 + 4 ** 2 + 3 ** 2), 12 ** 2 - 5 ** 2,
  ]),
  ...fixedSolutions('march-math-probability', [9 / 24, 13 / (7 + 13), 3 / 15, .5, 11 / 80, (34 - 14) / 34, 18 / (18 + 10)]),
  ...fixedSolutions('march-math-models', [
    (27 - 9) / (3 - 1), 26 + 4 * 7, linearAt(60, 2, 45, 5, 30), 22 * (8 - 3), linearAt(4, 3, 11, 10, 8),
    (28 - 63) / ((63 - 98) / (10 - 3)), (15 - 9) * (215 - 110) / (9 - 2),
  ]),
  ...fixedSolutions('march-math-area', [11 * 6, 14 * 9 / 2, 216 / 9, 49 * 3 ** 2, 112 / 4 ** 2, 54 * (2 / 3) ** 3, 2 * 7 ** 2 + 4 * 7 * 11]),
  ...fixedSolutions('lesson-statisticalClaims', [
    'The routine can affect sprint times for players like the ones in this experiment.',
    'The sleep association may generalize to employees on the directory.',
    'Prior grades that influenced both tutoring choices and final scores.',
    'Random assignment of seedlings to fertilizers.',
    'Park users who volunteered may differ from other residents in their preferences.',
    'Retrieval quizzes likely improved performance, and the result can inform conclusions about the school’s ninth graders.',
    'Randomly assign recruited customers to otherwise identical services with different travel times and compare visits.',
  ]),
  'adapt-systems-1': (227 - 26 * 7) / 5,
  'adapt-systems-2': (32 * 11 - 272) / 5,
  'adapt-systems-3': -2 * 15 / 5,
  'adapt-systems-7': 4 * 7,
  'adapt-systems-8': (4 + 30) * 9 / 6,
  'adapt-systems-9': (28 * 7 - 166) / 3,
  'adapt-nonlinearEq-1': 4 - 6 ** 2 / 4,
  'adapt-nonlinearEq-2': positiveRoot(1, -3, -10),
  'adapt-nonlinearEq-3': 15,
  'adapt-nonlinearEq-7': 7 - 10 ** 2 / 4,
  'adapt-nonlinearEq-8': 17 - 8 ** 2 / 4,
  'adapt-nonlinearEq-9': Math.sqrt(2 ** 2 - 4 * (6 - 21)),
  'adapt-equivalent-1': 28 / 4,
  'adapt-equivalent-2': 3 + .5 - 1.5,
  'adapt-equivalent-3': '(x − 7)(x + 1)',
  'adapt-equivalent-7': 5 / 2 - 1 / 2,
  'adapt-equivalent-8': -35 / -7,
  'adapt-equivalent-9': 2 * (1.5 * 2 + .5),
  'adapt-nonlinearFn-1': 1000 * Math.sqrt(1.21),
  'adapt-nonlinearFn-2': 240 * .7 ** (6 / 3),
  'adapt-nonlinearFn-3': 100 * (1.44 ** (3 / 6) - 1),
  'adapt-nonlinearFn-7': 12 * Math.log2(8),
  'adapt-nonlinearFn-8': 100 * (1.69 ** (7 / 14) - 1),
  'adapt-nonlinearFn-9': (50 - 10) / (3 ** 2 - 1) * (3 ** 3 - 3),
};

test('dedicated Math lessons, practice, assessments and adaptive items solve independently', () => {
  for (const id of Object.keys(fixedDedicatedMathSolutions)) {
    assert.ok(questionById[id], `Missing bank item ${id}`);
    solveFixed(questionById[id], fixedDedicatedMathSolutions);
  }
  assert.equal(Object.keys(fixedDedicatedMathSolutions).length, 207);
});

function closestOption(item, value) {
  return item.choices.reduce((closest, option) => {
    const distance = text => Math.abs(numericChoice(text.replace('$', '')) - value);
    return distance(option) < distance(closest) ? option : closest;
  });
}

const fixedSpecializedMathSolutions = {
  ...fixedSolutions('calc-intersections', [
    positiveRoot(1, -(4 + 1), -4 - 10) + 10, -2 - Math.sqrt(4 + 21), 2 * Math.sqrt(18 - 2), positiveRoot(1, -1, -6),
  ]),
  ...fixedSolutions('calc-systems', [(13 - 1) / 3 + 1, 4 * 9 / 3, 3, (5 + 3) / 2]),
  ...fixedSolutions('calc-tables', [3 * (-2) ** 2 - 4 * (-2) + 7, 1.2 ** (3 - 1), 27 * (18 / 12), 2 * (7 - 4) ** 2]),
  ...fixedSolutions('calc-choice', [(38 + 18) / 7, Math.sqrt(1 - 4 * (-2 - 4)), 65 * 1.16, 14 - 8 ** 2 / 4]),
  ...fixedSolutions('calc-regression', [
    linearAt(2, 9, 6, 21, 10), linearAt(38, 0, 22, 8, 8), Math.sqrt(45 / 20), 5 * (17 - 5) / (2 - (-2)),
  ]),
  ...fixedSolutions('calc-identity', [-35 / (-7), -12 / 4, 2 * 7, -21 / (-3)]),
  'calc-repair-nonlineareq-3': 10 + 3,
  'calc-repair-nonlineareq-4': positiveRoot(1, -8 - 5, 16 - 30),
  'calc-repair-equivalent-3': 14 - 2 * 4,
  'calc-repair-equivalent-4': 2 * 5 - 3,
  'calc-repair-systems-3': dot([1, 2], linearSystem(5, -2, 9, 4, 3, 21)),
  'calc-repair-systems-4': dot([-1, 4], linearSystem(2, 5, 29, 3, -2, -4)),
  'calc-repair-nonlinearfn-3': linearAt(2 ** 2, 35, 2 ** 4, 107, 2 ** 5),
  'calc-repair-nonlinearfn-4': 2 * Math.log((5 - 4) / 243) / Math.log(1 / 3),

  ...fixedSolutions('teach-systems', [
    (87 - 11 * 6) / 3, (77 - 13 * 5) / 3, (86 - 11 * 4) / 7, (92 - 11 * 7) / 5, (98 - 14 * 3) / 7, (134 - 13 * 8) / 5,
  ]),
  ...fixedSolutions('teach-nonlineareq', [2 + Math.sqrt(25), 7 + Math.sqrt(16), 5 + Math.sqrt(9), 8 + Math.sqrt(49), 12 + Math.sqrt(16), 3 + Math.sqrt(36)]),
  ...fixedSolutions('teach-nonlinearfn', [-9, 2, -12, 6, -4, 7]),
  ...fixedSolutions('teach-percentages', [200 * 1.20 * .90, 160 * 1.25 * .85, 150 * 1.20 * .95, 240 * 1.25 * .90, 400 * 1.25 * .80, 120 * 1.50 * .80]),

  ...fixedSolutions('lab-diagnose-systems', [(108 - 17 * 4) / (9 - 4), (15 * 25 - 235) / (25 - 5)]),
  ...fixedSolutions('lab-diagnose-nonlinear', [2 * Math.sqrt(3 ** 2 + 4 * 70), 2 * Math.sqrt(3 ** 2 + 4 * 88)]),
  'lab-diagnose-statisticalclaims-1': 'Festival traffic may increase sales and also coincide with displaying the board.',
  'lab-diagnose-linear-1': (112 - 28) / 12,
  'lab-diagnose-lineartwo-1': linearAt(2, 11, 6, 23, 0),
  'lab-diagnose-inequalities-1': Math.floor((40 - 16) / 3),
  'lab-diagnose-linearfunctions-1': linearAt(3, 18, 7, 10, 1),
  'lab-diagnose-equivalent-1': 2 * 8 - 4,
  'lab-diagnose-nonlinearfn-1': 8 * (2 ** 3 - 2 ** 1),
  'lab-diagnose-rates-1': 42 / 7 * 17,
  'lab-diagnose-percentages-1': 240 * .7 * .75,
  'lab-diagnose-distributions-1': (5 * 24 + 36) / 6,
  'lab-diagnose-models-1': linearAt(1, 18, 7, 54, 5),
  'lab-diagnose-probability-1': 6 / 24,
  'lab-diagnose-inference-1': 54 - 6,
  'lab-diagnose-area-1': 4 * 6 * (2 * 7),
  'lab-diagnose-triangles-1': 36 * 15 / 9,
  'lab-diagnose-trig-1': 7 / Math.hypot(7, 24),
  'lab-diagnose-circles-1': (4 - (-2)) ** 2 + (11 - 3) ** 2,

  'pattern-guide-requested-value': (63 - 45) / .75,
  'pattern-guide-domain-restriction': 5 + 5,
  'pattern-guide-slope-and-start': (24 - 56) / 8,
  'pattern-check-requested-value': 2.5 * (6 - 2),
  'pattern-check-domain-restriction': -4,
  'pattern-check-slope-and-start': linearAt(3, 42, 7, 90, 0),

  ...fixedSolutions('lab-transfer-systems', [
    dot([1, 1], linearSystem(2, 1, 12, 1, -1, -3)), linearSystem(2, 3, 102, 3, 2, 98)[1],
    linearAt(18 - 3, 0, 10 - 11, 4, 0),
  ]),
  ...fixedSolutions('lab-transfer-nonlinear', [
    Math.sqrt(2 ** 2 - 4 * (-15)), Math.sqrt(9 ** 2 - 4 * 14), 2 * Math.sqrt(5 ** 2 - 3 ** 2),
  ]),
  'lab-transfer-linear-1': (14 - 10) / (8 - 6),
  'lab-transfer-lineartwo-1': linearAt(-4, 0, 0, 10, 6),
  'lab-transfer-inequalities-1': 9 - 4 / 2 + 1,
  'lab-transfer-linearfunctions-1': linearAt(26, 4, 8, 10, 2),
  'lab-transfer-equivalent-1': 5,
  'lab-transfer-equivalent-2': 2 * (6 - 2),
  'lab-transfer-nonlinearfn-1': 2 * Math.sqrt((29 - 11) / 2),
  'lab-transfer-rates-1': 12 * 8 / 1.5,
  'lab-transfer-percentages-1': 102 / .85,
  'lab-transfer-percentages-2': 100 * (150 / (150 + 150) - 120 / (120 + 180)),
  'lab-transfer-distributions-1': arithmeticMean([5, 11, 14, 20, 28]),
  'lab-transfer-models-1': 91 - linearAt(2, 68, 8, 104, 5),
  'lab-transfer-probability-1': (6 - 4) / 6,
  'lab-transfer-inference-1': (39 - 27) / 2,
  'lab-transfer-area-1': 210 / 14,
  'lab-transfer-triangles-1': Math.round(2 * (180 - 46) / 3),
  'lab-transfer-trig-1': 20 / Math.sqrt(29 ** 2 - 20 ** 2),
  'lab-transfer-circles-1': (18 / 2) ** 2,
  'lab-transfer-statisticalclaims-1': 'The timer can explain the difference in this trial, with broader generalization limited by recruitment.',

  ...fixedSolutions('accuracy-routine-math', [104 - 7 * 11, -8, 80 * .075, 12 / 15]),
  ...fixedSolutions('accuracy-usual-math', [88 - 5 * 11, -11, 46 * .15, Math.sqrt(17 ** 2 - 15 ** 2) / 17]),
  ...fixedSolutions('accuracy-flagged-math', [(92 - 32) / 4, 8, 84 * 1.25, 20 / 15]),
  ...fixedSolutions('accuracy-round2-usual-math', [(188 - 28 * 5) / 4, -3 * 2, (18 - 7) / 18, 18 * 11 - 6 * 4]),
  ...fixedSolutions('accuracy-round2-flagged-math', [(146 - 23 * 4) / 6, -4 * 2, (16 - 5) / 16, 21 * 12 - 8 * 5]),
  ...fixedSolutions('precision-desmos', [(194 - 24 * 6) / 5, positiveRoot(1, -8, 13 - 1), 3 * Math.log((6 - 1) / 20) / Math.log(.5)]),
  ...fixedSolutions('method-lab-1', [
    (364 - 31 * 9) / 5, '4x', item => closestOption(item, 492 * 1.098), item => closestOption(item, positiveRoot(1, -6 - 2, 9 - 7)),
  ]),
  ...fixedSolutions('method-lab-2', [
    (328 - 28 * 7) / 11, '9t', item => closestOption(item, 805 * 1.049), item => closestOption(item, -Math.sqrt(15 - 4)),
  ]),
  ...fixedSolutions('recovery-math', [
    1 + (6 + 2) ** 2 / 4, 240 * .15, (28 - 16) / (3 - 1), 24 / Math.hypot(7, 24), linearAt(-1, 8, 5, -4, 0),
  ]),
  ...fixedSolutions('recovery-math-second', [
    2 * Math.sqrt(81), 160 * .75, (164 - 28 * 5) / (7 - 5), 9 / Math.hypot(9, 40), linearAt(2, 17, 6, 37, 0),
  ]),
};

test('the calculator, teaching, skill lab, accuracy and recovery Math items agree with independent solutions', () => {
  for (const id of Object.keys(fixedSpecializedMathSolutions)) {
    assert.ok(questionById[id], `Missing bank item ${id}`);
    solveFixed(questionById[id], fixedSpecializedMathSolutions);
  }
  assert.equal(Object.keys(fixedSpecializedMathSolutions).length, 149);
});
