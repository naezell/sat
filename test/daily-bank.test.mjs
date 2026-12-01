import assert from 'node:assert/strict';
import test from 'node:test';
import { dailyPractice } from '../src/daily-bank.mjs';
import { dailyMix } from '../src/daily-session.mjs';
import { dailyVariants } from '../src/daily-variants.mjs';
import { auditBank, reservedOverlap } from '../src/content-quality.mjs';
import { emptyState, grade, skills } from '../src/model.mjs';
import { mockItems } from '../src/mock.mjs';
import { lessonItems } from '../src/lessons.mjs';
import { adaptiveItems } from '../src/adaptive.mjs';
import { methodRepairItems } from '../src/math-method-repair.mjs';
import { proofRetests } from '../src/reading-proof.mjs';
import { mixedTransferItems } from '../src/skill-lab.mjs';
import { readingModules } from '../src/reading-modules.mjs';
import { hardMathItems } from '../src/hard-math-module.mjs';

test('open daily banks contain unique prompts and do not draw from reserved forms and checks', () => {
  const protectedItems = [...mockItems, ...lessonItems, ...adaptiveItems.filter(item => item.mode === 'reserve'),
    ...methodRepairItems.filter(item => item.topic === 'repair-retest'), ...proofRetests, ...mixedTransferItems,
    ...Object.values(readingModules).flat(), ...hardMathItems];
  const protectedIds = new Set(protectedItems.map(item => item.id));
  assert.equal(dailyPractice.some(item => protectedIds.has(item.id)), false);
  assert.deepEqual(auditBank(dailyPractice).flatMap(row => row.issues), []);
  assert.deepEqual(reservedOverlap({ newItems: dailyVariants, protectedItems }), []);
});

test('fresh daily runs stay balanced and shorten before repeating', () => {
  const state = emptyState();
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
  }
  assert.ok(full >= 17);
  assert.ok(seen.size >= 138);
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
