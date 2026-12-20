import assert from 'node:assert/strict';
import test from 'node:test';
import { buildDailyPlan, dailyDue, dailyFreshCounts, dailyMix, dailyStepKey, latestBluebookSections, nextDailyStep,
  pauseStudy, rankDailySkills, recentIndependentAccuracy, recoveredQuestions, studySeconds, studySnapshot } from '../src/daily-session.mjs';
import { emptyState, skills, validateState } from '../src/model.mjs';
import { mergeBackups } from '../src/sync-tools.mjs';
import { coachItems } from '../src/coach-items.mjs';

const today = '2026-11-30';
const attempt = (ref, skill, outcome = 'miss', updates = {}) => ({
  id: ref, date: today, ref, skill, outcome, fresh: true, confidence: 'high', ...updates,
});
const summary = (id, kind, dailyStep, extra = {}) => ({
  id, date: today, title: 'Run', kind, dailyStep, total: 3, correct: 1,
  flagged: 0, flaggedCorrect: 0, recovered: 0, ...extra,
});

test('recent original independent attempts rank by SAT frequency and error rate', () => {
  const rows = [
    attempt('one', 'systems'), attempt('two', 'systems', 'correct'),
    attempt('one', 'systems'), attempt('better', 'equivalent', 'guess'),
    attempt('geo', 'circles'), attempt('old', 'nonlinearFn', 'miss', { date: '2026-10-21' }),
    attempt('guided', 'nonlinearFn', 'miss', { guided: true }),
    attempt('assist', 'nonlinearFn', 'miss', { setupShown: true }),
    attempt('hint', 'nonlinearFn', 'miss', { hintsUsed: 1 }),
    attempt('trial', 'nonlinearFn', 'miss', { trial: true }),
    attempt('skip', 'nonlinearFn', 'skipped'), attempt('official', 'boundaries', 'correct', { confidence: 'low' }),
  ];
  const ranked = rankDailySkills(rows, today);
  assert.deepEqual(ranked.filter(row => row.errors).map(row => row.skill), ['equivalent', 'systems', 'boundaries', 'circles']);
  assert.equal(ranked[1].total, 2);
  assert.equal(rankDailySkills([], today).filter(row => row.coverage === 'untested').length, Object.keys(skills).length);
});

test('daily plan orders fresh due retests, guided focus, then timed mix and resumes unfinished steps', () => {
  const date = '2026-11-26';
  const history = [attempt('a', 'systems', 'miss', { date }), attempt('b', 'systems', 'miss', { date }),
    attempt('c', 'circles', 'miss', { date }), attempt('d', 'circles', 'miss', { date })];
  const state = { attempts: history };
  const due = dailyDue(state, today);
  const canRetest = skill => skill !== 'circles';
  const plan = buildDailyPlan(today, due, rankDailySkills(history, today), canRetest, skill => skill !== 'circles');
  assert.deepEqual(plan.steps.map(dailyStepKey), ['retest:systems', 'focus:systems', 'focus:boundaries', 'mixed']);
  assert.equal(dailyStepKey(nextDailyStep(plan, [], due, canRetest)), 'retest:systems');
  const finished = summary('ret', 'retest', 'retest:systems');
  assert.equal(dailyStepKey(nextDailyStep(plan, [finished], due, canRetest)), 'focus:systems');
  assert.equal(dailyStepKey(nextDailyStep(plan, [], [], canRetest)), 'focus:systems');
  const done = plan.steps.map(step => ({ date: today, dailyStep: dailyStepKey(step) }));
  assert.equal(nextDailyStep(plan, done, due, canRetest), undefined);
});

test('no scores or evidence are needed and four due retests leave space for focus and the mixed set', () => {
  const available = () => true;
  assert.deepEqual(buildDailyPlan(today, [], [], available, available).steps.map(dailyStepKey),
    ['focus:systems', 'focus:boundaries', 'mixed']);
  const due = ['systems', 'circles', 'evidence', 'boundaries', 'trig'].map(skill => ({ skill }));
  assert.deepEqual(buildDailyPlan(today, due, [{ skill: 'trig' }], available, available).steps.map(dailyStepKey),
    ['retest:systems', 'retest:circles', 'retest:evidence', 'retest:boundaries', 'focus:trig', 'mixed']);
});

test('timed set interleaves sections and skills, excludes reserved items, and labels exhausted sets as rehearsal', () => {
  const { items, repeated } = dailyMix(coachItems, emptyState(), ['systems', 'evidence']);
  const reserved = { ...items[0], id: 'reserved', reserved: true };
  assert.equal(repeated, false);
  assert.equal(items.length, 8);
  assert.equal(new Set(items.map(item => item.skill)).size, 8);
  assert.deepEqual(items.slice(0, 2).map(item => item.skill), ['systems', 'evidence']);
  assert.ok(items.every((item, index) => skills[item.skill].section === (index % 2 ? 'Reading and Writing' : 'Math')));
  const opened = items.slice(0, 2).map(item => item.id);
  const next = dailyMix([reserved, ...coachItems], { ...emptyState(), coachOpened: opened }, ['systems', 'evidence']);
  assert.ok(next.items.every(item => !opened.includes(item.id) && item.id !== 'reserved'));
  const exhausted = dailyMix(coachItems, { ...emptyState(), coachOpened: coachItems.map(item => item.id) }, []);
  assert.equal(exhausted.repeated, true);
  assert.equal(exhausted.items.length, 8);
});

test('difficulty evidence uses the latest 20 independent first answers per section and level', () => {
  const medium = Array.from({ length: 21 }, (_, i) =>
    attempt('math-' + i, 'systems', i === 0 || i >= 18 ? 'miss' : i === 17 ? 'guess' : 'correct', { level: 'Medium' }));
  const attempts = [
    ...medium,
    attempt('math-19', 'systems', 'correct', { level: 'Medium' }),
    attempt('guided', 'systems', 'miss', { level: 'Medium', guided: true }),
    attempt('hinted', 'systems', 'miss', { level: 'Medium', hintsUsed: 1 }),
    attempt('setup', 'systems', 'miss', { level: 'Medium', setupShown: true }),
    attempt('trial', 'systems', 'miss', { level: 'Medium', trial: true }),
    attempt('repeated', 'systems', 'miss', { level: 'Medium', fresh: false }),
    attempt('skip', 'systems', 'skipped', { level: 'Medium' }),
    attempt('help', 'systems', 'help', { level: 'Medium' }),
    attempt('later', 'systems', 'miss', { level: 'Medium', date: '2026-12-01' }),
    attempt('hard', 'equivalent', 'miss', { level: 'Hard' }),
    attempt('easy', 'boundaries', 'correct', { level: 'Easy' }),
    attempt('rw', 'evidence', 'correct', { level: 'Medium' }),
  ];
  assert.deepEqual(recentIndependentAccuracy(attempts, today), {
    Math: { Easy: { correct: 0, total: 0, promotion: 0 }, Medium: { correct: 17, total: 20, promotion: 16 }, Hard: { correct: 0, total: 1, promotion: 0 } },
    'Reading and Writing': {
      Easy: { correct: 1, total: 1, promotion: 1 }, Medium: { correct: 1, total: 1, promotion: 1 }, Hard: { correct: 0, total: 0, promotion: 0 },
    },
  });
});

const pool = Object.entries({
  Math: ['systems', 'linear', 'equivalent', 'trig'],
  'Reading and Writing': ['evidence', 'inferences', 'boundaries', 'transitions'],
}).flatMap(([, keys]) => ['Easy', 'Medium', 'Hard'].flatMap(level =>
  keys.map(skill => ({ id: level + '-' + skill, skill, level }))));

const evidence = (skill, correct, total = 20) => Array.from({ length: total }, (_, i) =>
  attempt(skill + '-' + i, skill, i < correct ? 'correct' : 'miss', { level: 'Medium' }));

test('the 85% threshold applies independently to each section and requires the full window', () => {
  for (const [math, reading, hardMath, hardReading] of [[17, 16, 3, 2], [16, 17, 2, 3], [16, 16, 2, 2]]) {
    const state = { ...emptyState(), attempts: [...evidence('systems', math), ...evidence('evidence', reading)] };
    const { items, repeated } = dailyMix(pool, state, [], today);
    assert.equal(repeated, false);
    assert.equal(items.length, 8);
    assert.equal(items.filter(item => item.level === 'Hard' && skills[item.skill].section === 'Math').length, hardMath);
    assert.equal(items.filter(item => item.level === 'Hard' && skills[item.skill].section === 'Reading and Writing').length, hardReading);
    assert.ok(items.every(item => item.level !== 'Easy'));
  }
  const short = { ...emptyState(), attempts: evidence('systems', 19, 19) };
  assert.equal(dailyMix(pool, short, [], today).items.filter((item, i) => i % 2 === 0 && item.level === 'Hard').length, 2);
});

test('difficulty targets yield to fresh supply and mastered sections exclude Easy even in rehearsal', () => {
  const state = { ...emptyState(), attempts: evidence('systems', 18) };
  const scarce = pool.filter(item => !(item.level === 'Hard' && skills[item.skill].section === 'Math'));
  assert.equal(dailyFreshCounts(scarce, state, today).Math, 4);
  const fresh = dailyMix(scarce, state, [], today);
  assert.equal(fresh.repeated, false);
  assert.ok(fresh.items.filter((_, i) => i % 2 === 0).every(item => item.level === 'Medium'));
  const rehearsal = dailyMix(scarce, { ...state, coachOpened: scarce.filter(item => item.level !== 'Easy').map(item => item.id) }, [], today);
  assert.equal(rehearsal.repeated, true);
  assert.equal(rehearsal.items.length, 8);
  assert.ok(rehearsal.items.filter((_, i) => i % 2 === 0).every(item => item.level === 'Medium'));
});

test('timed blanks count against promotion while untimed unanswered items do not', () => {
  const attempts = [
    ...evidence('systems', 20),
    ...Array.from({ length: 4 }, (_, index) => attempt('blank-' + index, 'systems', 'skipped', { level: 'Medium', timed: true })),
    attempt('not-timed', 'systems', 'skipped', { level: 'Medium', timed: false }),
  ];
  assert.deepEqual(recentIndependentAccuracy(attempts, today).Math.Medium, { correct: 16, total: 20, promotion: 16 });
  const mixed = dailyMix(pool, { ...emptyState(), attempts }, [], today);
  assert.equal(mixed.items.filter((item, index) => index % 2 === 0 && item.level === 'Hard').length, 2);
});

test('daily availability counts distinct families including exposures outside the mixed bank', () => {
  const mathItem = (id, number) => ({ id, skill: 'systems', level: 'Medium', prompt: 'Solve x + ' + number + ' = 20.' });
  const [a, b, outside] = [mathItem('a', 1), mathItem('b', 4), mathItem('outside', 2)];
  const readingItem = { id: 'evidence', skill: 'evidence', level: 'Medium', prompt: 'Find the supporting sentence.' };
  const bank = [a, b, readingItem];
  assert.deepEqual(dailyFreshCounts(bank, emptyState(), today), { Math: 1, 'Reading and Writing': 1 });
  assert.deepEqual(dailyMix(bank, emptyState(), [], today).items, [a, readingItem]);
  const state = { ...emptyState(), labOpened: [outside.id] };
  const lookup = { outside };
  assert.equal(dailyFreshCounts(bank, state, today, lookup).Math, 0);
  assert.equal(dailyMix(bank, state, [], today, lookup).repeated, true);
  assert.deepEqual(dailyMix(bank, state, [], today, lookup).items, [a, readingItem]);
});

test('gap uses the latest entered Bluebook split, ignores other sources and does not invent missing scores', () => {
  const scores = [
    { source: 'bluebook', date: '2026-11-24', math: 680, reading: 720 },
    { source: 'bluebook', date: '2026-11-25', math: 710, reading: null },
    { source: 'official', date: '2026-11-27', math: 720, reading: 740 },
    { source: 'bluebook', date: today, math: null, reading: null, total: 1350 },
  ];
  assert.equal(latestBluebookSections(scores, today), scores[1]);
  assert.equal(latestBluebookSections([scores[2]], today), undefined);
});

test('each independent fresh retest pass can recover one earlier miss on the same skill', () => {
  const old = { date: '2026-11-27' };
  const pass = { reviewPass: 1, timed: true };
  const rows = [
    attempt('miss', 'systems', 'miss', old),
    attempt('miss', 'systems', 'miss', old),
    attempt('guided', 'equivalent', 'miss', { ...old, guided: true }),
    attempt('guided-pass', 'systems', 'correct', { ...pass, guided: true }),
    attempt('seen-pass', 'systems', 'correct', { ...pass, fresh: false }),
    attempt('low', 'systems', 'correct', { ...pass, confidence: 'low' }),
    attempt('regular', 'systems', 'correct'),
    attempt('pass-other', 'equivalent', 'correct', pass),
  ];
  assert.equal(recoveredQuestions(rows, today), 0);
  rows.push(attempt('pass-one', 'systems', 'correct', pass), attempt('pass-two', 'systems', 'correct', pass));
  assert.equal(recoveredQuestions(rows, today), 1);
});

test('study time counts active intervals, caps expired timers and keeps the streak until the day is missed', () => {
  const run = { studySince: 1000, endsAt: 90000 };
  assert.equal(pauseStudy(run, 31000), true);
  assert.equal(pauseStudy(run, 60000), false);
  run.studySince = 70000;
  assert.equal(studySeconds(run, 120000), 50);
  const records = {
    runs: [summary('older', 'retest', undefined, { date: '2026-11-29', studySeconds: 300 }),
      summary('today', 'lesson', undefined, { studySeconds: 120 }),
      summary('legacy', 'retest', undefined)],
    attempts: [attempt('q1', 'systems', 'correct', { id: 'legacy-q1', seconds: 71 }),
      attempt('q2', 'systems', 'correct', { id: 'today-q2', seconds: 34 })],
  };
  assert.deepEqual(studySnapshot(records, today), { minutes: 3, goal: 180, streak: 2, recovered: 0 });
  assert.deepEqual(studySnapshot({ ...records, weeklyGoal: 90 }, '2026-12-01'), { minutes: 3, goal: 90, streak: 2, recovered: 0 });
  assert.equal(studySnapshot(records, '2026-12-02').streak, 0);
});

test('phase-one progress and exposure round-trip through backups and cloud merge', () => {
  const plan = buildDailyPlan(today, [], [], () => true, () => true);
  const record = summary('focus', 'lesson', 'focus:systems', { studySeconds: 90 });
  const progress = { ...emptyState(), weeklyGoal: 210, dailyPlan: plan, runs: [record], retestOpened: ['lesson-reserve-1'] };
  assert.deepEqual(validateState(progress), progress);
  assert.deepEqual(mergeBackups(progress, { ...emptyState(), dailyPlan: { ...plan, date: '2026-11-29' },
    retestOpened: ['lesson-reserve-2'] }, 'cloud').dailyPlan, plan);
  assert.deepEqual(mergeBackups(progress, { ...emptyState(), retestOpened: ['lesson-reserve-2'] }).retestOpened,
    ['lesson-reserve-2', 'lesson-reserve-1']);
  assert.equal(validateState({ ...progress, dailyPlan: { ...plan, steps: [{ kind: 'focus', skill: 'invalid' }] } }).dailyPlan,
    undefined);
});


test('untested and stale skills receive domain-weighted priority based on independent attempts', () => {
  const entries = rankDailySkills([
    attempt('old', 'linearTwo', 'correct', { date: '2026-11-09' }),
    attempt('guided', 'linearTwo', 'correct', { guided: true }),
    attempt('recent', 'rates', 'correct', { date: '2026-11-10' }),
  ], today);
  assert.equal(entries.find(row => row.skill === 'linearTwo').coverage, 'stale');
  assert.equal(entries.find(row => row.skill === 'systems').coverage, 'untested');
  assert.equal(entries.some(row => row.skill === 'rates'), false);
  assert.ok(entries.find(row => row.skill === 'systems').priority > entries.find(row => row.skill === 'inference').priority);
});
