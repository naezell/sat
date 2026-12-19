import assert from 'node:assert/strict';
import test from 'node:test';
import { auditBank } from '../src/content-quality.mjs';
import { eliteMath } from '../src/elite-math.mjs';
import { eliteReading } from '../src/elite-reading.mjs';
import { eliteWriting } from '../src/elite-writing.mjs';
import { grade, skills } from '../src/model.mjs';
import { questionFigure } from '../src/question-figures.mjs';

const eliteItems = [...eliteMath, ...eliteReading, ...eliteWriting];
const positionReference = /\b(?:first|second|third|fourth|last)\s+(?:option|choice|answer)\b|\b(?:option|choice)\s+[A-D]\b/i;

function supportedEntries(answer) {
  const sign = answer < 0 ? '-' : '';
  const magnitude = Math.abs(answer);
  const candidates = [String(answer)];
  for (let places = 1; places <= 4; places++) {
    const scale = 10 ** places;
    const truncated = Math.floor(magnitude * scale) / scale;
    for (const decimal of [magnitude, truncated]) {
      const fixed = decimal.toFixed(places);
      candidates.push(sign + fixed, sign + fixed.replace(/^0\./, '.'));
    }
  }
  for (let denominator = 2; denominator <= 999; denominator++) {
    candidates.push(sign + Math.round(magnitude * denominator) + '/' + denominator);
  }
  return candidates.filter(entry => entry.length <= (sign ? 6 : 5));
}

function numericChoice(choice) {
  const value = choice.trim().replaceAll('−', '-').replaceAll(',', '');
  if (!/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:\/[1-9]\d*)?%?$/.test(value)) return undefined;
  const [numerator, denominator = 1] = value.replace(/%$/, '').split('/');
  return Number(numerator) / Number(denominator) / (value.endsWith('%') ? 100 : 1);
}

function printedNumbers(item) {
  const text = [item.passage, item.prompt].filter(Boolean).join(' ');
  return (text.replaceAll('−', '-').match(/-?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?(?:\/\d+)?/g) ?? [])
    .map(numericChoice);
}

function systemSolution(a, b, u, c, d, v) {
  const determinant = a * d - b * c;
  assert.notEqual(determinant, 0, 'The given system must have a unique solution');
  return [(u * d - b * v) / determinant, (a * v - u * c) / determinant];
}

// Solve from the public question text and figures. Each solver reads the
// rendered givens, and none uses the item's key or the author's source data.
const algebraSolutions = {
  'printing-contracts'(item, band) {
    const [flatA, priceA, flatB, priceB, budget] = printedNumbers(item);
    const savings = Array.from({ length: Math.floor((budget - flatB) / priceB) }, (_, i) => i + 1)
      .map(n => [n, flatA + n * priceA - flatB - n * priceB]).filter(([, saving]) => saving > 0);
    return [savings[0][0], savings.length, Math.max(...savings.map(([, saving]) => saving))][band];
  },
  'matching-linear-equations'(item, band) {
    const [a, b, u, c, v, requested, offset] = printedNumbers(item);
    const x = (u - b) / a;
    const k = v - c * x;
    return [k, k - requested, requested * (x + offset) - k][band];
  },
  'midpoint-linear-function'(item, band) {
    const [x1, x2, average, changeInput, zero, rise, multiplier, shift] = printedNumbers(item);
    const slope = rise / (changeInput - zero);
    const intercept = average - slope * (x1 + x2) / 2;
    const f = x => intercept + slope * x;
    return [f(multiplier), multiplier * f(-shift), (intercept - multiplier * f(-shift)) / ((multiplier - 1) * slope)][band];
  },
  'perpendicular-line'(item, band) {
    const [a, b, c, x, y] = printedNumbers(item);
    // A perpendicular line has normal (b, -a), so it contains (x, y)
    // exactly when bX - aY = bx - ay.
    const u = b * x - a * y;
    return [-u / a, u / b, systemSolution(a, b, c, b, -a, u)[0]][band];
  },
  'bundle-unit-prices'(item, band) {
    const [a, b, u, c, d, v, candles, holders] = printedNumbers(item);
    const [x, y] = systemSolution(a, b, u, c, d, v);
    return [x - y, candles * x + holders * y, u + v - 2 * y][band];
  },
  'elimination-targets'(item, band) {
    const [a, b, u, c, d, v, xFactor, yFactor, divisor, adjustment] = printedNumbers(item);
    const [x, y] = systemSolution(a, b, u, c, d, v);
    const value = xFactor * x + yFactor * y;
    return band < 2 ? value : (value + adjustment) / divisor;
  },
  'parallel-family'(item, band) {
    const [a, b, u, c, parameter] = printedNumbers(item);
    const yAtZero = -u / b;
    return [b * c / a, -parameter * yAtZero, -parameter / yAtZero][band];
  },
  'production-mix'(item, band) {
    const [total, standardTime, customTime, limit, minimum, newTime] = printedNumbers(item);
    const times = Array.from({ length: total - minimum + 1 }, (_, i) => i + minimum)
      .map(custom => [total - custom, (total - custom) * standardTime + custom * (band === 2 ? newTime : customTime)])
      .filter(([, time]) => time <= limit);
    return [times.at(-1)[0], times.at(-1)[1] - times[0][1], times.length][band];
  },
  'offset-trends'(item, band) {
    const [startA, rateA, yearA, startB, rateB, yearB, reference] = printedNumbers(item);
    const difference = date => startA + rateA * (date - yearA) - startB - rateB * (date - yearB);
    if (band < 2) return difference(reference) / (band === 0 ? 1 : rateA - rateB);
    // At any shared length z, the calendar year for B minus that for A
    // is linear in z. Solve using that inverse difference, rather than
    // converting the two time variables to a common origin.
    const gapAtZero = yearB - startB / rateB - yearA + startA / rateA;
    return (reference - gapAtZero) / (1 / rateB - 1 / rateA);
  },
  'intercept-triangle'(item, band) {
    const [area, negativeSlope, requested] = printedNumbers(item);
    const slope = Math.abs(negativeSlope);
    const xIntercept = Math.sqrt(2 * area / slope);
    const yIntercept = 2 * area / xIntercept;
    return [xIntercept, area * ((xIntercept + requested) / xIntercept) ** 2, yIntercept / (slope + requested)][band];
  },
  'mixture-substitution'(item, band) {
    const [volume, a, b, solute, amount, removed, replacement, concentration] = printedNumbers(item);
    const [, highVolume] = systemSolution(1, 1, volume, a, b, solute * 100);
    if (band === 0) return highVolume;
    if (band === 1) return (a * (volume - highVolume - amount) + b * (highVolume + amount)) / volume;
    assert.ok(removed === b && replacement === a && concentration > b && concentration <= 100, item.id);
    return systemSolution(1, 1, amount, a, concentration, amount * b)[1];
  },
  'staged-spending'(item, band) {
    const [fee, firstFraction, secondFraction, finalBalance, gift] = printedNumbers(item);
    const opening = fee + finalBalance / ((1 - firstFraction) * (1 - secondFraction));
    const secondBase = (opening - fee) * (1 - firstFraction);
    return [opening, opening - finalBalance, (secondBase + gift) * secondFraction / opening][band];
  },
  'weighted-stage-lengths'(item, band) {
    const [overnightCount, difference, multiplier, total] = printedNumbers(item);
    const combinedLength = total / (overnightCount + 1);
    const first = (combinedLength + difference) / (1 + multiplier);
    const second = combinedLength - first;
    return [first, second, 2 * second - combinedLength][band];
  },
};

function verifySolvedAnswer(item, expected) {
  const approximately = (left, right) => Number.isFinite(left) && Math.abs(left - right) < 1e-7;
  if (!item.choices) {
    assert.ok(approximately(item.answer, expected), `${item.id}: expected ${expected}, keyed ${item.answer}`);
    assert.ok(supportedEntries(expected).some(candidate => grade(item, candidate)), item.id);
    return;
  }
  const matches = item.choices.flatMap((choice, index) => (typeof expected === 'number' ?
    approximately(numericChoice(choice), expected) : choice === expected) ? [index] : []);
  assert.equal(matches.length, 1, `${item.id}: expected one option for ${expected}, found ${matches.length}`);
  assert.ok(grade(item, String(matches[0])), `${item.id}: expected ${expected}, keyed ${item.choices[item.answer]}`);
}

test('the Elite bank has 600 distinct, gradable Hard items with explanation coverage', () => {
  assert.deepEqual([eliteMath.length, eliteReading.length, eliteWriting.length], [300, 150, 150]);
  const expectedDomains = [
    new Set(['algebra', 'advanced', 'data', 'geometry']),
    new Set(['info', 'craft']),
    new Set(['expression', 'conventions']),
  ];
  for (const [index, items] of [eliteMath, eliteReading, eliteWriting].entries()) {
    assert.deepEqual(new Set(items.map(item => skills[item.skill]?.domain)), expectedDomains[index]);
    const bands = Object.groupBy(items, item => item.tier);
    const expectedPerBand = items.length / 3;
    assert.deepEqual(Object.fromEntries(Object.entries(bands).map(([tier, rows]) => [tier, rows.length])),
      { 1400: expectedPerBand, 1500: expectedPerBand, 1550: expectedPerBand });
  }
  for (const item of eliteReading) {
    assert.ok(item.proof?.trim() && item.passage.includes(item.proof), item.id);
  }
  assert.deepEqual(auditBank(eliteItems, { requireChoiceReasons: true })
    .filter(({ issues }) => issues.length).map(({ item, issues }) => [item.id, issues]), []);
  for (const item of eliteItems) {
    assert.equal(item.level, 'Hard', item.id);
    if (item.figure) assert.match(questionFigure(item.figure), /<figure\b/, item.id);
    if (!item.choices) continue;
    assert.equal(item.choiceReasons[item.answer], item.explanation, item.id);
    assert.deepEqual(item.choices.map((_, index) => grade(item, String(index))),
      item.choices.map((_, index) => index === item.answer), item.id);
    assert.equal(new Set(item.choiceReasons.map(reason => reason.trim().toLowerCase())).size, 4, item.id);
    for (const reason of item.choiceReasons) assert.doesNotMatch(reason, positionReference, item.id);
  }
});

test('all 50 Elite Math families have six variants and use distinct, enterable answer options', () => {
  const families = Object.groupBy(eliteMath, item => item.family);
  assert.equal(Object.keys(families).length, 50);
  for (const [family, items] of Object.entries(families)) {
    assert.ok(items[0].family?.trim(), items[0].id);
    assert.equal(items.length, 6, family);
    assert.equal(new Set(items.map(item => item.skill)).size, 1, family);
    assert.deepEqual(items.map(item => item.tier).toSorted(), [1400, 1400, 1500, 1500, 1550, 1550], family);
  }
  const entries = eliteMath.filter(item => !item.choices);
  assert.ok(entries.length);
  for (const item of entries) {
    assert.ok(supportedEntries(item.answer).some(candidate => grade(item, candidate)), item.id);
  }
  for (const item of eliteMath.filter(item => item.choices)) {
    const values = item.choices.map(numericChoice).filter(value => value !== undefined);
    for (const [index, value] of values.entries()) {
      assert.ok(values.slice(index + 1).every(other => Math.abs(value - other) > 1e-10), item.id);
    }
  }
});

test('each Elite Algebra key follows from the givens as displayed', () => {
  const solverNames = new Set(Object.keys(algebraSolutions));
  const algebra = eliteMath.filter(item => skills[item.skill].domain === 'algebra');
  assert.equal(algebra.length, 6 * solverNames.size);
  for (const item of algebra) {
    const family = item.family.replace(/^elite-(?:math|m)-/, '');
    assert.ok(solverNames.has(family), item.id);
    const band = [1400, 1500, 1550].indexOf(item.tier);
    verifySolvedAnswer(item, algebraSolutions[family](item, band));
  }
});

// Independently evaluated from the displayed equations, in variant order.
// Exact strings are used when the answer is itself an algebraic expression.
const advancedKeys = {
  'quadratic-increments':[2,3,124,231,-1/12,6.2],
  'line-parabola-tangency':[7,7,-51,-235,15,12],
  'mapped-quadratic-roots':[8/3,2.5,1,2,6,7],
  'radical-domain':[8,10,10,12,1,24],
  'cancelled-domain':[2,4,3,2,21,5],
  'factor-remainder':[-1,7,2944,882,127,366],
  'shifted-cubic-coefficients':[-42,-60,298,3*(60+78+130),-2264,-3*(700+29)],
  'reciprocal-roots':[.7,10/21,1/4+1/81,1/16+1/121,13,23],
  'root-separation':[10,12,2*6*16,4*3*15,96,195],
  'power-of-a-power':[9.25,11.5,13.25,22.5,63/8,49/8],
  'nested-radical-powers':['4x^(13/4)','9x^(4)',21,14,16,81],
  'exponential-time-base':[28,72,'9 · 2^((m − 360)/240)','5 · 3^((m − 240)/180)',27,17],
  'exponential-baseline':[2,3,14,16,10,8],
  'exponential-crossing':[3,2,6,5,8,9],
  'sums-and-squares':[24,44,144,144,3439,2413],
  'integer-revenue-constraint':[784,1280,13,14,180,252],
  'paired-rational-terms':['12/(x² − 9)','24/(x² − 16)',17/5,8/3,7,16/5],
};
test('advanced items agree with independently worked keys', () => {
  const errors=[];
  const rows=eliteMath.filter(item=>skills[item.skill].domain==='advanced');
  assert.equal(rows.length,102);
  for(const item of rows) {
    try { verifySolvedAnswer(item,advancedKeys[item.family.slice(8)][Number(item.id.at(-1))]); }
    catch(error){errors.push(error.message);}
  }
  assert.deepEqual(errors,[]);
});

const appliedKeys = {
  'combined-pumps':[11,19,29,41,55,71],
  'round-trip':[111,167,222,278,333,389],
  'reverse-base':[22000,23000,24000,25000,26000,27000],
  'weighted-discount':[360,480,600,720,840,960],
  'overlapping-means':[27,28,29,30,31,32],
  'median-bound':[44,48,52,56,60,64],
  'residual-shift':[28,43,58,73,88,103],
  'rescale-model':[120,130,140,150,160,170],
  'conditional-union':[4/30,6/35,8/40,10/45,12/50,14/55],
  'survey-endpoints':[1920,2940,4000,5100,6240,7420],
  'similar-solids':[54,128,250,432,686,1024],
  'cylinder-transfer':[192,432,768,1200,1728,2352],
  frame:[44,60,76,92,108,124],
  'bisected-side':[25,30,35,40,45,50],
  'exterior-system':[63,67,71,75,79,83],
  altitude:[7.2,9.6,12,14.4,16.8,19.2],
  complementary:[10,15,20,25,30,35],
  'chord-distance':[6,8,10,12,14,16],
  'complete-square':[4,5,6,7,8,9],
  'arc-sector':[28,35,42,49,56,63],
};
test('data and geometry keys match the worked results',()=>{
  const rows=eliteMath.filter(item=>['data','geometry'].includes(skills[item.skill].domain));
  assert.equal(rows.length,120);
  for(const item of rows) verifySolvedAnswer(item,appliedKeys[item.family.slice(8)][Number(item.id.at(-1))]);
});
