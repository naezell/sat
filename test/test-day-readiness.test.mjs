import assert from 'node:assert/strict';
import test from 'node:test';
import { emptyState, grade, skills, validateState } from '../src/model.mjs';
import { conditions, testDayDetails } from '../src/test-day-details.mjs';
import { testDayReport } from '../src/test-day.mjs';
import { weekPlan } from '../src/study-plan.mjs';
import { firstSession, advanceWalkthrough } from '../src/walkthrough.mjs';
import { mockAudit } from '../src/mock-audit.mjs';
import { mockBank, mockById } from '../src/mock.mjs';
import { reservedOverlap } from '../src/content-quality.mjs';
import { hardReadingItems } from '../src/hard-reading-module.mjs';
import { readingFollowups } from '../src/reading-followups.mjs';
import { dailyPractice } from '../src/daily-bank.mjs';
import { recoverySet } from '../src/recovery-sprint.mjs';

const today = '2026-12-01';
const all = Object.keys(conditions);
const sitting = (id, form, date, math, reading, checks = all) => ({
  id, form, date, source: 'bluebook', total: math + reading, math, reading, comparable: true,
  testDay: { checks, issues: [], section: '' },
});

test('readiness compares first, completed sittings before the official SAT and displays signed section gaps', () => {
  const state = validateState({ ...emptyState(), scores: [
    sitting('first', 'Bluebook Test 7', '2026-11-01', 760, 750),
    sitting('second', '8', '2026-11-20', 770, 750),
    sitting('paused', '9', '2026-11-21', 790, 790, all.filter(flag => flag !== 'uninterrupted')),
    sitting('retry', '07', '2026-11-22', 800, 800),
    { id: 'official', date: '2026-11-26', source: 'official', total: 1490, math: 740, reading: null, form: '',
      testDay: { issues: ['stuck', 'none'], section: 'math' } },
    sitting('after', '10', '2026-11-28', 760, 760),
  ] });
  const report = testDayReport(state, today);
  assert.deepEqual(report.recent.map(row => row.id), ['after', 'second']);
  assert.deepEqual(report.matched.map(({ row, differences }) => [row.id, differences]), [
    ['second', { total: -30, math: -30, reading: 0 }],
    ['first', { total: -20, math: -20, reading: 0 }],
  ]);
  assert.equal(report.atGoal, true);
  assert.equal(report.excluded, 2);
  assert.equal(report.section, 'math');
  assert.match(report.cue, /recovery sprint/);
  assert.deepEqual(state.scores.find(row => row.id === 'official').testDay, testDayDetails({ issues: ['stuck'], section: 'math' }));
});

test('section comparison counts every eligible sitting and uses only its associated debrief notes', () => {
  const scores = [
    sitting('a', 'Bluebook Test 7', '2026-11-01', 760, 750),
    sitting('b', '8', '2026-11-10', 770, 740),
    sitting('c', '9', '2026-11-15', 750, 750),
    { id: 'official', date: '2026-11-26', source: 'official', total: null, math: 740, reading: null },
    sitting('after', '10', '2026-11-28', 760, 760),
  ];
  const attempt = (date, form, skill, module, outcome, question, slow = false) => ({
    date, ref: `Bluebook · ${form}, ${module}, Q${question}`, skill, outcome, slow,
  });
  const attempts = [
    attempt('2026-11-01', '07', 'systems', 'Math Module 2', 'guess', 4),
    attempt('2026-11-01', 'Test 7', 'systems', 'Math Module 2', 'miss', 5),
    attempt('2026-11-15', '9', 'central', 'Reading and Writing Module 1', 'correct', 1, true),
    attempt('2026-11-28', '10', 'systems', 'Math Module 2', 'guess', 1),
  ];
  const { matched, sections } = testDayReport({ ...emptyState(), scores, attempts }, today);
  assert.equal(matched.length, 3);
  assert.deepEqual(sections.map(row => [row.count, row.low, row.high]), [[3, -30, -10], [0, null, null]]);
  assert.deepEqual(sections[0].focus, { skill: 'systems', count: 2 });
  assert.equal(sections[0].guesses, 1);
  assert.equal(sections[1].pace, 1);
});

test('one unverifiable sitting on a form cannot be turned into a benchmark by retaking it', () => {
  const state = validateState({ ...emptyState(), scores: [
    sitting('first', '07', '2026-11-01', 740, 740, ['first']),
    sitting('repeat', 'Practice test 7', '2026-11-10', 800, 800),
    { ...sitting('historic', '8', '2026-11-15', 760, 760), testDay: undefined },
  ] });
  assert.deepEqual(testDayReport(state, today).recent, []);
});

test('onboarding and no-score planning cover both sections and a Reading skill survives backup', () => {
  const state = { ...emptyState(), walkthrough: { ...firstSession(today), skipBaseline: true } };
  const walkthrough = advanceWalkthrough(state, 'diagnostic', 'check', [
    { skill: 'systems', outcome: 'correct' }, { skill: 'connections', outcome: 'miss', confidence: 'high' },
  ], today, new Set(['systems', 'connections']));
  assert.equal(walkthrough.skill, 'connections');
  assert.equal(validateState({ ...state, walkthrough }).walkthrough.skill, 'connections');
  const week = weekPlan(state, today, new Set());
  assert.equal(week[0].kind, 'balanced-diagnostic');
  assert.ok(week.some(row => row.kind === 'module'));
  assert.ok(week.some(row => row.kind === 'reading'));
  assert.equal(weekPlan({ ...state, study: { sessions: 4, testDate: '', minutes: 10 } }, today, new Set())[0].section, 'both');
});

test('revised mocks meet published domain ranges, surface authored family reuse, and retain original questions', () => {
  const rows = mockAudit();
  assert.equal(rows.length, 16);
  assert.ok(rows.every(row => !row.misses.length), JSON.stringify(rows.map(row => [row.form, row.section, row.route, row.misses])));
  assert.ok(rows.filter(row => row.form === 'b').every(row => row.sharedFamilies.length === 0));
  for (const [module, answers] of Object.entries({ math1: ['240(3/4)^(n−1)', '2z − 3'],
    math2Lower: ['12', '5'], math2Upper: ['x^(1/2)', '8.5'] })) {
    for (const [index, answer] of answers.entries()) {
      const slot = [7, 9][index];
      const item = mockBank('b', 2)[module][slot];
      assert.equal(item.choices[item.answer], answer);
      const old = mockBank('b', 1)[module][slot];
      assert.notEqual(old.id, item.id);
      assert.equal(mockById[old.id].prompt, old.prompt);
    }
  }
  assert.equal(reservedOverlap({ sameModule: mockBank('b', 2).reading1 }, { includeAuthoredFamilies: true })[0].kind,
    'Shared authored question family');
});

test('harder Reading, delayed follow-ups, and both recovery sprints are separate from daily practice', () => {
  const daily = new Set(dailyPractice.map(item => item.id));
  assert.deepEqual(Object.fromEntries(Object.entries(Object.groupBy(hardReadingItems, item => skills[item.skill].domain))
    .map(([key, items]) => [key, items.length])), { craft: 8, info: 7, expression: 5, conventions: 7 });
  assert.equal(hardReadingItems.filter(item => item.level === 'Hard').length, 23);
  assert.equal(new Set(readingFollowups.map(item => item.skill)).size, 6);
  for (const section of ['math', 'reading']) {
    const { items, repeated } = recoverySet(emptyState(), section);
    assert.equal(items.length, 5);
    assert.equal(repeated, false);
    const second = recoverySet({ ...emptyState(), labOpened: [items[0].id] }, section);
    assert.equal(second.repeated, false);
    assert.ok(second.items.every(row => !items.some(first => first.id === row.id)));
    assert.equal(recoverySet({ ...emptyState(), labOpened: [items[0].id, second.items[0].id] }, section).repeated, true);
    assert.ok(items.every(item => !daily.has(item.id)));
    if (section === 'math') for (const [i, answer] of [17, 36, 6, '24/25', 6].entries()) assert.ok(grade(items[i], answer));
  }
  assert.ok([...hardReadingItems, ...readingFollowups].every(item => !daily.has(item.id)));
});
