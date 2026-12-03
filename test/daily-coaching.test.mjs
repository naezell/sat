import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, getReviews, validateState } from '../src/model.mjs';
import { dailyReason, fitDailySession, quickDebriefNotes } from '../src/daily-coaching.mjs';
import { buildDebrief } from '../src/bluebook-debrief.mjs';
import { conditions } from '../src/test-day-details.mjs';
import { recoveryTrend, repeatedTestDayIssues } from '../src/test-day.mjs';
import { mockBank, mockById, mockRevision } from '../src/mock.mjs';
import { reservedOverlap } from '../src/content-quality.mjs';
import { mistakePatterns } from '../src/mistake-patterns.mjs';

const today = '2026-12-01';
test('Today fits the budget, retaining completed time when a learner changes the budget', () => {
  const steps = [{ kind: 'retest', skill: 'evidence' }, { kind: 'focus', skill: 'linear' }, { kind: 'mixed' }, { kind: 'vocab' }];
  assert.deepEqual(fitDailySession(steps, [], today, 10), [steps[0], steps[3]]);
  assert.deepEqual(fitDailySession(steps, [], today, 20), [steps[0], steps[1], steps[3]]);
  const completed = [{ date: today, dailyStep: 'retest:evidence' }];
  assert.deepEqual(fitDailySession(steps, completed, today, 40), steps.slice(1));
  assert.match(dailyReason(steps[1], [{ skill: 'linear', errors: 2 }]), /^2 recent independent/);
});

test('quick debrief chooses just one repair and schedules a later fresh check', () => {
  const notes = [
    { module: 'math-2', question: '9', skill: 'systems', outcome: 'slow', cause: 'pacing' },
    { module: 'reading-1', question: '6', skill: 'evidence', outcome: 'miss', cause: 'setup' },
  ];
  const quick = quickDebriefNotes(notes, today);
  assert.equal(quick.target, notes[1]);
  const scores = { math: null, reading: null, total: null };
  let counter = 0;
  const state = buildDebrief(emptyState(), { notes, scores, form: '7', date: today }, () => String(++counter));
  Object.assign(state.attempts[1], { repairedOn: today, cue: quick.cue });
  const saved = validateState(state);
  assert.deepEqual(getReviews(saved.attempts), [{ skill: 'evidence', due: quick.due, stage: 1 }]);
  assert.throws(() => quickDebriefNotes([...notes, ...notes], today));
});

test('test-day diagnosis groups distinct forms by section and module and compares fresh recovery only', () => {
  const score = (id, form, date, module) => ({ id, form, date, source: 'bluebook', comparable: true,
    total: 1500, math: 750, reading: 750, testDay: { checks: Object.keys(conditions), issues: ['rushed'], section: 'reading', module } });
  const state = validateState({ ...emptyState(), scores: [
    score('a', '7', '2026-11-15', '2'), score('b', '8', '2026-11-22', '2'),
    score('c', 'Bluebook Practice Test 8', '2026-11-23', '2'), score('d', '9', '2026-11-27', '1'),
  ] });
  assert.deepEqual(repeatedTestDayIssues(state, today), [
    { section: 'reading', module: '2', issue: 'rushed', count: 2, last: '2026-11-22' },
  ]);
  const accuracy = { form: 'recovery', section: 'reading', reviewed: true, blank: 2, reversed: 0, recovered: 1 };
  assert.equal(recoveryTrend([{ date: today, accuracy }, { date: today, accuracy, repeated: true }], 'reading', today).length, 1);
});

test('rebuilt Form B preserves legacy question IDs and protects fresh testing and focused checks', () => {
  assert.equal(mockRevision, 4);
  const prior = [1, 2].flatMap(version => Object.values(mockBank('b', version)).flat());
  const current = Object.values(mockBank('b', 3)).flat();
  assert.equal(current.length, 147);
  assert.ok(current.every(row => !prior.some(old => old.id === row.id)));
  assert.ok(prior.every(row => mockById[row.id]));
  assert.ok(Object.entries(mockBank('b', 3)).filter(([key]) => key.startsWith('math')).every(([, bank]) =>
    bank.filter(row => !row.choices).length === 6));
  const groups = Object.fromEntries(Object.entries(mockBank('b', 3)));
  assert.deepEqual(reservedOverlap(groups), []);
  const patterns = Object.values(mistakePatterns);
  assert.equal(patterns.length, 6);
  assert.ok(patterns.every(row => row.example && row.cue && row.practice.id !== row.check.id));
  const backup = validateState({ ...emptyState(), mockOpened: ['b', 'b3'], labOpened: [patterns[0].practice.id, 'recovery-read-second-01'] });
  assert.deepEqual(backup.mockOpened, ['b', 'b3']);
  assert.equal(backup.labOpened.length, 2);
});

test('rebuilt Math module answer keys match separate arithmetic checks', () => {
  const expected = {
    math1: [25*18-360, (72-60)/3, 45*.8, Math.ceil((186-43)/16), 430-(120/8)*3,
      15/5, 172/4+3, '75 − 60x', 1/(1/4-1/6), 'x', '1/(a√a)', 15/5,
      4-9, 7, 'p−6', 300*.8**2, 3600/24, 8, '3/7', 9*6*11/2, '56π', (180-5)/5],
    math2Lower: [38-11, '(2,11)', 13+6*4, 12+7, 54/6, 19-3, 'y=2x−4', -Math.sqrt(49),
      '2m²+2m', 3**3-2, '4x(x+3)', 34/2, -7, 50*2**3, 2*(13+4), 'n⁵', .35*80,
      (6+7+9+10)/4, 15-12, 5/13, 180-45-68, (36/4)**2],
    math2Upper: [30/5-(30/5)*2/3, 3+3, '−1/5', (14-2)/3, Math.round(32/77*100), (10-6)*14/35,
      14/2, 4+12, '1/x²', (-5-1)/2, 6**2, 300*42/70, '2/3', '(x²+3x+9)/(x+3)',
      (14**2)-2*33, 4-(-1), '3/7', 61*3-8, '50% through 52%', 200*(45/75)**2, Math.sqrt(15+25+9), '12/13'],
  };
  for (const [name, answers] of Object.entries(expected)) {
    const items = mockBank('b', 3)[name];
    assert.equal(items.length, answers.length);
    for (const [index, item] of items.entries()) {
      const key = item.choices ? item.choices[item.answer] : item.answer;
      if (typeof key === 'number') assert.ok(Math.abs(key-answers[index])<1e-8, item.id);
      else assert.equal(key, String(answers[index]), item.id);
    }
  }
});
