import assert from 'node:assert/strict';
import test from 'node:test';
import { restoreRun } from '../src/active-run.mjs';
import { calibrationMath, calibrationReading, evidencePractice, syntaxPractice, hardMathInputs } from '../src/calibration-practice.mjs';
import { auditBank } from '../src/content-quality.mjs';
import { dailyPractice } from '../src/daily-bank.mjs';
import { buildDailyPlan, dailyMix, studySnapshot } from '../src/daily-session.mjs';
import { methodLabItems, nextMethodLab } from '../src/math-method-lab.mjs';
import { addDays, emptyState, grade, skills, validateState } from '../src/model.mjs';
import { officialCalibration, officialTransferSkill } from '../src/official-calibration.mjs';
import { nextHardBatch } from '../src/official-cadence.mjs';
import { readingModules } from '../src/reading-modules.mjs';
import { nextReadingTrial, readingSequence, reviewChecks } from '../src/review-strategies.mjs';
import { flexibleAllocation, setRestDay, taperActive } from '../src/study-allocation.mjs';
import { mergeBackups } from '../src/sync-tools.mjs';

const today = '2026-12-14';
const result = (ref, skill, date, outcome, extra) => ({ id: ref, ref, skill, date, outcome, level: 'Hard', timed: true, fresh: true, ...extra });

test('official calibration flags comparable drift, routes a single batch and offers fresh transfer', () => {
  const state = emptyState(), byId = {};
  for (let i = 0; i < 20; i++) {
    const ref = 'app-' + i;
    state.attempts.push(result(ref, 'evidence', today, i < 18 ? 'correct' : 'miss'));
    byId[ref] = { skill: 'evidence', choices: ['A', 'B'], level: 'Hard' };
  }
  state.officialAssignments = [0, 1].map(index => ({
    id: 'b' + index, skill: 'evidence', level: 'Hard', date: '2026-12-10', completed: '2026-12-12',
    calibration: true, batchSize: 6,
  }));
  for (let i = 0; i < 12; i++) state.attempts.push(result('Official bank · ' + i, 'evidence', '2026-12-11',
    i < 7 ? 'correct' : i === 11 ? 'skipped' : 'miss', { assignmentId: 'b' + Math.floor(i / 6) }));
  state.attempts.push(result('Bluebook form 5', 'evidence', today, 'miss'),
    result('Official bank · self selected', 'evidence', today, 'miss', { assignmentId: 'manual' }));
  const saved = validateState(state);
  const rows = officialCalibration(saved, today, byId);
  assert.deepEqual(rows, [{ skill: 'evidence', appCount: 20, officialCount: 12, appAccuracy: .9, officialAccuracy: 7 / 12,
    delta: .9 - 7 / 12, drift: true }]);
  assert.equal(nextHardBatch(saved, today, rows).skill, 'evidence');
  const open = { id: 'open', date: today, skill: 'systems', level: 'Hard', calibration: true, batchSize: 6 };
  assert.equal(nextHardBatch({ ...saved, officialAssignments: [...saved.officialAssignments, open] }, today, rows).id, 'open');
  assert.equal(officialTransferSkill(saved, today, () => true), 'evidence');
  assert.equal(officialTransferSkill(saved, today, () => false), undefined);
  const withoutBlank = { ...saved, attempts: saved.attempts.filter(row => row.outcome !== 'skipped') };
  assert.equal(officialCalibration(withoutBlank, today, byId)[0].delta, null, 'incomplete batch is excluded');
  const guided = { ...saved, attempts: saved.attempts.map(row => row.ref.startsWith('app') ? { ...row, guided: true } : row) };
  assert.equal(officialCalibration(guided, today, byId)[0].delta, null);
  const withCheck = { ...saved, attempts: [...saved.attempts, result('transfer', 'evidence', today, 'correct', { transferCheck: true })] };
  assert.equal(officialTransferSkill(withCheck, today, () => true), undefined);
});

test('fresh four-question Math mixes aim for three choices at the same difficulty and fall back without repeats', () => {
  const make = (section, level, mcq, index) => ({
    id: [section, level, mcq, index].join('-'), level, skill: section, ...(mcq ? { choices: ['0', '1', '2', '3'] } : {}),
  });
  const pool = ['systems', 'evidence'].flatMap(skill => ['Hard', 'Medium'].flatMap(level =>
    Array.from({ length: 8 }, (_, index) => make(skill, level, index >= 4, index))));
  const first = dailyMix(pool, emptyState(), [], today).items;
  const math = first.filter(item => item.skill === 'systems');
  assert.equal(math.filter(item => item.choices).length, 3);
  assert.equal(math.filter(item => item.level === 'Hard').length, 2);
  const second = dailyMix(pool, { ...emptyState(), coachOpened: first.map(item => item.id) }, [], today);
  assert.equal(second.repeated, false);
  assert.ok(second.items.every(item => !first.includes(item)));
  const fallback = dailyMix(pool.filter(item => item.skill !== 'systems' || !item.choices), emptyState(), [], today);
  assert.equal(fallback.items.length, 8);
  assert.equal(fallback.items.filter(item => item.skill === 'systems' && item.choices).length, 0);
});

test('new daily answers have reviewed rationales and Math keys agree with independent calculations', () => {
  const checks = {
    triangles: ([a, b, h]) => Math.sqrt(4 * a * a + 4 * b * b) / 2 * h,
    circles: ([a, b, scale]) => Math.sqrt((Math.hypot(a, b) * scale) ** 2 - (b * scale) ** 2),
    area: ([a, b, c]) => [a*b, a*c, b*c].map(side => 2 * (4 * side - side)).reduce((sum, face) => sum + face),
    nonlinearEq: ([a, b, c]) => ((-2 * (b + c)) ** 2 / 4) - a - a,
    inference: ([a, b, c]) => a - 2 - (b * Math.sqrt(c)) / Math.sqrt(c),
    distributions: ([a, b, c]) => ((a - (a - 3)) * Math.sqrt(c) + 4) + Math.sqrt(b * b * c),
  };
  for (const [i, item] of calibrationMath.entries()) {
    const [skill, input] = hardMathInputs[i];
    assert.ok(Math.abs(Number(item.choices[item.answer]) - checks[skill](input)) < 1e-8, item.id);
  }
  const readingKeys = ['Exposure', 'It explains why evidence', 'Highlighting may help', 'A filing', 'synthesize', 'The increase alone',
    'The crystals formed after', 'Evidence consistent', 'qualified', 'Comparing fountains', 'To identify', 'Thus'];
  for (const [i, item] of calibrationReading.entries()) assert.ok(item.choices[item.answer].startsWith(readingKeys[i]), item.id);
  const evidenceKeys = ['11 points', '80%', '1.2 Wh', '4, 1, and 4', 'highest percentage', 'at midday', '8°C',
    'one-quarter', '15 per minute', '16 points', 'no change at East', '3 of 30'];
  for (const [i, item] of evidencePractice.entries()) assert.ok(item.choices[item.answer].includes(evidenceKeys[i]), item.id);
  const syntaxKeys = ['Some oscillations', 'The proprietor’s support', 'Before the inland observation', 'It rules out',
    'If the cooling rates differed', 'The keeper delayed', 'It establishes the latest', 'The clips’ date',
    'They could leave', 'Why repeating', 'A gathering place', 'tempered', 'bath, and', 'week, revealed',
    'entrance. A', 'the artists,', 'itself;', 'spring. She', 'an account that', 'case:', 'proof,',
    'networks;', 'of tile. Although', 'itself, but'];
  syntaxPractice.forEach((item, i) => assert.ok(item.choices[item.answer].startsWith(syntaxKeys[i]), item.id));
  const all = [...calibrationMath, ...calibrationReading, ...evidencePractice, ...syntaxPractice];
  assert.equal(all.filter(item => skills[item.skill].section === 'Reading and Writing').length, 48);
  assert.deepEqual(auditBank(all, { requireChoiceReasons: true }).flatMap(row => row.issues), []);
  assert.ok(all.every(item => dailyPractice.includes(item)));
});

test('recent independent evidence shifts weekly flexible practice gradually while preserving retests and mixed work', () => {
  const state = emptyState();
  assert.equal(flexibleAllocation([], today).math, .5);
  for (let week = 1; week <= 3; week++) {
    for (let i = 0; i < 16; i++) {
      const date = addDays(today, -7 * week + i % 6);
      state.attempts.push(result('m' + week + '-' + i, 'systems', date, 'miss'));
      state.attempts.push(result('r' + week + '-' + i, 'evidence', date, 'correct'));
    }
  }
  assert.equal(flexibleAllocation(state.attempts, addDays(today, -14)).math, .6);
  assert.equal(flexibleAllocation(state.attempts, today).math, .7);
  assert.equal(flexibleAllocation(state.attempts.map(row => ({ ...row, assignmentId: 'manual' })), today).math, .5);
  const due = ['evidence', 'inference', 'nonlinearEq'].map(skill => ({ skill }));
  const ranked = [{ skill: 'inferences', errors: 5 }, { skill: 'systems', errors: 4 }];
  assert.deepEqual(buildDailyPlan(today, due, ranked, () => true, () => true, state).steps,
    [...due.map(({ skill }) => ({ kind: 'retest', skill })), { kind: 'focus', skill: 'systems' }, { kind: 'mixed' }]);
});

test('rest days bridge the streak without adding minutes and the taper uses the two saved pre-test dates', () => {
  let state = emptyState();
  state.attempts = [result('previous', 'systems', today, 'correct')];
  state = setRestDay(state, addDays(today, 1), true, 100);
  state = setRestDay(state, addDays(today, 2), true, 101);
  assert.throws(() => setRestDay(state, addDays(today, 3), true, 102), /Two rest days/);
  const undone = setRestDay(state, addDays(today, 2), false, 110);
  assert.equal(mergeBackups(undone, state, 'cloud').restDays[addDays(today, 2)].resting, false);
  state.attempts.push(result('next', 'systems', addDays(today, 3), 'correct'));
  assert.equal(studySnapshot(state, addDays(today, 3)).streak, 2);
  assert.equal(studySnapshot(state, addDays(today, 3)).minutes, 0);
  for (const [day, expected] of [[-3,false],[-2,true],[-1,true],[0,false],[1,false]]) {
    assert.equal(taperActive(today, addDays(today, day)), expected);
  }
  assert.equal(taperActive('', today), false);
});

test('reading order uses two previously unseen matched forms and recognizes both conditions', () => {
  const sequence = readingSequence(readingModules.a, 'grammar');
  assert.equal(sequence[0], 14);
  assert.equal(sequence[13], 0);
  assert.equal(new Set(sequence).size, 27);
  assert.equal(readingSequence(readingModules.a, 'linear')[0], 0);
  assert.deepEqual(nextReadingTrial(emptyState(), 'grammar'), { form: 'a', order: 'grammar' });
  const state = { ...emptyState(), readingModuleOpened: ['a'], runs: [{ readingForm: 'a', readingOrder: 'grammar' }] };
  assert.deepEqual(nextReadingTrial(state), { form: 'b', order: 'linear' });
  assert.equal(nextReadingTrial({ ...state, runs: [] }), undefined);
  assert.match(reviewChecks('Math').join(' '), /signs, units/);
  assert.match(reviewChecks('Reading and Writing').join(' '), /exact words/);
});

test('Math method forms are fresh and their keys agree with independent calculations', () => {
  const expected = [17, '4x', '$540', 4 + Math.sqrt(14), 12, '9t', 845, -Math.sqrt(11)];
  for (const [i, item] of methodLabItems.entries()) {
    const key = item.choices[item.answer];
    if (typeof expected[i] === 'string') assert.equal(key, expected[i]);
    else assert.ok(Math.abs(Number(key.replace('−', '-')) - expected[i]) < .01, item.id);
    assert.equal(grade(item, String(item.answer)), true);
  }
  const first = nextMethodLab(emptyState());
  const second = nextMethodLab({ ...emptyState(), labOpened: first.map(item => item.id) });
  assert.deepEqual(first.map(item => item.method), second.map(item => item.method));
  assert.ok(second.every(item => !first.includes(item)));
});

test('timed draft restores answer, flag, note, position and absolute deadline and rejects completed drafts', () => {
  const active = { id: 'run', kind: 'reading-module', stage: 0, index: 0, items: ['q'], endsAt: 1000, studySince: 1, visitAt: 1,
    answers: { q: '1' }, certainty: {}, firstAttempts: {}, feedback: {}, flagsAt: { q: '1' }, flagged: { q: true },
    firstPass: {}, elapsed: {}, tools: { questions: { q: { note: 'scope' } } } };
  const values = ['{bad', JSON.stringify(active)];
  const specs = { 'reading-module': {}, mock: {} };
  const restored = restoreRun(values, specs, { q: {} }, new Set(), []);
  assert.equal(restored.endsAt, 1000);
  assert.equal(restored.answers.q, '1');
  assert.equal(restored.flagged.q, true);
  assert.equal(restored.tools.questions.q.note, 'scope');
  assert.equal(restored.visitAt, undefined);
  assert.equal(restored.studySince, undefined);
  assert.equal(restoreRun(values, specs, { q: {} }, new Set(['run']), []), undefined);
});
