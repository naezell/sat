import assert from 'node:assert/strict';
import test from 'node:test';
import { dailyPractice } from '../src/daily-bank.mjs';
import { dailyFreshCounts, dailyMix } from '../src/daily-session.mjs';
import { rotationQuestions } from '../src/rotation-questions.mjs';
import { dailyVariants } from '../src/daily-variants.mjs';
import { auditBank, reservedOverlap } from '../src/content-quality.mjs';
import { addDays, emptyState, grade, skills, validateState } from '../src/model.mjs';
import { mockItems } from '../src/mock.mjs';
import { lessonItems } from '../src/lessons.mjs';
import { adaptiveItems } from '../src/adaptive.mjs';
import { methodRepairItems } from '../src/math-method-repair.mjs';
import { proofRetests } from '../src/reading-proof.mjs';
import { mixedTransferItems } from '../src/skill-lab.mjs';
import { readingModules } from '../src/reading-modules.mjs';
import { hardMathItems } from '../src/hard-math-module.mjs';
import { accuracyItems } from '../src/accuracy-practice.mjs';
import { readingDiagnostic, readingTransfer } from '../src/reading-clinic.mjs';
import { diagnosisItems } from '../src/skill-lab.mjs';
import { teachingItems } from '../src/teaching.mjs';
import { calculatorItems } from '../src/desmos-course.mjs';
import { readingClinicItems } from '../src/reading-clinic.mjs';

test('open daily banks contain unique prompts and do not draw from reserved forms and checks', () => {
  const protectedItems = [...mockItems, ...lessonItems, ...adaptiveItems.filter(item => ['reserve', 'setup', 'concept'].includes(item.mode)),
    ...methodRepairItems.filter(item => item.topic === 'repair-retest'), ...proofRetests, ...mixedTransferItems,
    ...Object.values(readingModules).flat(), ...hardMathItems, ...accuracyItems, ...readingDiagnostic,
    ...readingTransfer, ...diagnosisItems, ...teachingItems, ...readingClinicItems,
    ...calculatorItems.filter(item => item.topic !== 'mixed')];
  const protectedIds = new Set(protectedItems.map(item => item.id));
  assert.equal(dailyPractice.some(item => protectedIds.has(item.id)), false);
  assert.deepEqual(auditBank(dailyPractice, { requireChoiceReasons: true }).flatMap(row => row.issues), []);
  assert.deepEqual(reservedOverlap({ newItems: [...dailyVariants, ...rotationQuestions], protectedItems }), []);
});

test('fresh daily runs stay balanced and shorten before repeating', () => {
  let state = emptyState();
  state.coachOpened = [];
  const seen = new Set();
  let full = 0;
  for (;;) {
    const mix = dailyMix(dailyPractice, state, ['systems', 'inferences']);
    if (mix.repeated) break;
    assert.ok(mix.items.length > 0 && mix.items.length <= 8);
    full += Number(mix.items.length === 8);
    const math = mix.items.filter(item => skills[item.skill].section === 'Math');
    assert.equal(math.length * 2, mix.items.length);
    for (const item of mix.items) {
      assert.equal(seen.has(item.id), false);
      seen.add(item.id);
      state.coachOpened.push(item.id);
    }
    state = validateState(JSON.parse(JSON.stringify(state)));
  }
  assert.ok(full >= 95, '95 fresh eight-question sets with four questions per section');
  assert.ok(seen.size >= 95 * 8);
});

test('known exposures are excluded even if they have no scored attempt', () => {
  const ids = dailyPractice.slice(0, 7).map(item => item.id);
  const state = { ...emptyState(),
    attempts: [{ ref: ids[0].toUpperCase() }], retestOpened: [ids[1]], coachOpened: [ids[2]],
    labOpened: [ids[3]], pilotOpened: [ids[4]], calculatorSeen: [ids[5]], walkthrough: { openedRetests: [ids[6]] },
  };
  const bank = [ ...dailyPractice.slice(0, 7), dailyPractice.find(item => skills[item.skill].section === 'Reading and Writing'),
    { id: 'extra', skill: 'systems' } ];
  assert.deepEqual(dailyMix(bank, state, []).items.map(item => item.id), ['extra', bank.at(-2).id]);
  assert.deepEqual(dailyFreshCounts(bank, state), { Math: 1, 'Reading and Writing': 1 });
  state.coachOpened.push('extra', bank.at(-2).id);
  assert.deepEqual(dailyFreshCounts(bank, state), { Math: 0, 'Reading and Writing': 0 });
  assert.equal(dailyMix(bank, state, []).repeated, true);
});

test('original Math keys match independent numerical solutions', () => {
  const r1 = (7 - Math.sqrt(57)) / 2;
  const r2 = (7 + Math.sqrt(57)) / 2;
  for (const x of [r1, r2]) assert.ok(Math.abs((x - 5) / (x - 2) - 4 / (x + 2)) < 1e-10);
  const answers = [
    r1 * r2,
    (4 ** 2 - 2 * 4) - (4 - 1) ** 2,
    [Math.sqrt(13), -Math.sqrt(13), Math.sqrt(5), -Math.sqrt(5)].reduce((sum, x) => sum + x ** 2, 0),
    -(15 - 2 * (3 / 2) ** 2) / (3 / 2) / 2 - 3 / 2,
    2 * Math.log2(Math.sqrt(32)),
    (-1 - 3) * (-1 - 4),
    5 * 8 - 3,
    (9 ** 2 - 16) / ((Math.sqrt(9) - 2) * (Math.sqrt(9) + 2)) - 9,
  ];
  dailyVariants.filter(item => !item.choices).forEach((item, index) =>
    assert.equal(grade(item, String(+answers[index].toFixed(8))), true, item.id));
});

test('Reading and Writing keys match independently reviewed choices', () => {
  const keys = [
    'However,', 'For that reason,', 'To answer that question,', 'At the same time,', 'Even so,', 'In this way,', 'Thus,', 'For example,',
    'It could separate the effect', 'She was reasoning about the direction', 'The dye match provides weaker evidence',
    'The observed count increase', 'The longer task revealed', 'The ledgers began counting', 'tentative', 'granular', 'temper',
    'It introduces evidence that narrows', 'It presents a limitation', 'A material can be evidence of a later repair',
    'Actual location recordings', 'showed', 'editing', 'A comparison and swap',
  ];
  const reading = dailyVariants.filter(item => item.choices);
  assert.equal(reading.length, keys.length);
  reading.forEach((item, index) => assert.ok(item.choices[item.answer].startsWith(keys[index]), item.id));
});


test('every added Math item grades the solution derived independently from its stated inputs', () => {
  const solutions = {
    linear: ([fee, rate, total]) => (total - fee) / rate,
    linearFunctions: ([first, start, second, middle, end]) => first + (end - start) * (second - first) / (middle - start),
    systems: ([count, fast, slow, total]) => (total - count * fast) / (slow - fast),
    nonlinearEq: ([difference, area]) => (Math.sqrt(difference ** 2 + 4 * area) - difference) / 2,
    distributions: ([average, count, correction]) => (average * count + correction) / count,
    models: ([initial, base, period, late, early]) => initial * (base ** (late / period) - base ** (early / period)),
    area: ([width, length, volume]) => volume / (width * length),
    circles: ([radius, offset]) => 2 * Math.sqrt(radius ** 2 - offset ** 2),
    inequalities: ([budget, fixed, unit]) => Math.floor((budget - fixed) / unit),
    nonlinearFn: ([scale, intercept, high, low]) => (scale * high ** 2 + intercept) - (scale * low ** 2 + intercept),
    equivalent: ([a, b]) => (1 + a) * (1 + b) - 1,
    triangles: ([offset]) => 180 - offset,
    trig: ([, rise, length]) => rise / length,
    linearTwo: ([xCoefficient, yCoefficient, total, y]) => (total - yCoefficient * y) / xCoefficient,
    rates: ([start, time, endTime]) => start * endTime / time,
    percentages: ([start, increase]) => start * (100 + increase) / 100,
    probability: ([metal, , tagged]) => tagged / metal,
    inference: ([center, error]) => center - error,
  };
  for (const item of rotationQuestions.filter(item => !item.choices)) {

    const inputs = item.prompt.match(/\d+/g).map(Number);
    assert.equal(grade(item, String(solutions[item.skill](inputs))), true, item.id);
  }
});

test('every reading form has the intended answer after shuffling the choices', () => {
  const expected = [
    /more .* in June/, /whereas the document guide/, /images with/, /Permanent identifiers/,
    /need not reflect/, /at some point/, /concrete example of the search problem/, null,
    /^Consequently,$/, /^However,$/, /^in one way:$/, /^is$/,
  ];
  const keys = new Set();
  for (const item of rotationQuestions.filter(item => item.choices)) {
    if (item.skill === 'statisticalClaims') {
      assert.match(item.choices[item.answer], /^The association could reflect/, item.id);
      continue;
    }
    const pattern = +item.id.split('-').at(-1) - 1;
    const answer = item.choices[item.answer];
    if (expected[pattern]) assert.match(answer, expected[pattern], item.id);
    else keys.add(answer);
  }
  assert.equal(keys.size, 28, 'each context has a distinct tested meaning');
});


test('a daily student sees every skill over the 95-day schedule', () => {
  let state = emptyState();
  const firstDay = '2026-12-01';
  const last = new Map();
  for (let day = 0; day < 95; day++) {
    const date = addDays(firstDay, day);
    const { items, repeated } = dailyMix(dailyPractice, state, ['systems', 'evidence'], date);
    assert.equal(repeated, false);
    for (const item of items) {
      last.set(item.skill, date);
      state.attempts.push({ ref: item.id, skill: item.skill, level: item.level, date, fresh: true, outcome: 'correct' });
    }
    if (day >= 13) for (const skill of Object.keys(skills)) assert.ok(last.get(skill) >= addDays(date, -13), skill + '/' + date);
  }
});


test('a missing daily distractor reason fails content QA', () => {
  const item = dailyPractice.find(item => item.choices);
  const reasons = [...item.choiceReasons];
  const wrong = (item.answer + 1) % item.choices.length;
  reasons[wrong] = '';
  assert.deepEqual(auditBank([{ ...item, choiceReasons: reasons }], { requireChoiceReasons: true })[0].issues,
    ['Missing choice explanation']);
});
