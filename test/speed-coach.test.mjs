import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, validateState } from '../src/model.mjs';
import { calculatorItems } from '../src/desmos-course.mjs';
import { firstMoves, calculatorMoves } from '../src/speed-exercises.mjs';
import { leavePaceQuestion, startReviewPass, replayForItem, summarizeReplay,
  availableComparisons, comparisonResults } from '../src/speed-coach.mjs';

const run = (coach = true) => ({
  coach, items: ['a', 'b', 'c', 'd'], index: 0, endsAt: 12_000,
  visitAt: 0, elapsed: {}, firstPass: {}, answers: { a: '1' },
});
const item = id => ({ id, answer: 1 });

test('a coached review snapshots answers and time separately for each module', () => {
  const active = run();
  leavePaceQuestion(active, 2300);
  active.index = 1;
  active.visitAt = 2300;
  assert(startReviewPass(active, 'reading1', 4400));
  assert(!startReviewPass(active, 'reading1', 5000));
  assert.equal(active.passes.reading1.secondsLeft, 8);
  active.answers.a = '2';
  active.answers.b = '1';
  active.index = 0;
  active.visitAt = 4400;
  leavePaceQuestion(active, 6200);
  active.index = 1;
  active.visitAt = 6200;
  leavePaceQuestion(active, 7500);
  assert.deepEqual(replayForItem(active, item('a'), 'reading1'), { visited: true, first: 2, last: 2, before: 'correct' });
  assert.deepEqual(replayForItem(active, item('b'), 'reading1'), { visited: true, first: 2, last: 1, before: 'blank' });
  assert.deepEqual(replayForItem(active, item('c'), 'reading1'), { visited: false, first: 0, last: 0, before: 'blank' });
  active.items = ['different'];
  active.index = 0;
  active.endsAt = 20_000;
  active.visitAt = 7500;
  assert(startReviewPass(active, 'math1', 10_000));
  assert.equal(active.passes.math1.secondsLeft, 10);
  assert(!Object.hasOwn(active.passes.math1.answers, 'a'));
  assert.equal(replayForItem(active, item('a'), 'reading1').before, 'correct');
});

test('rehearsal reports first visits, counts recovered and reversed answers, and excludes trial items', () => {
  const active = run(false);
  assert(!startReviewPass(active, 'session', 1000));
  leavePaceQuestion(active, 3200);
  active.index = 1;
  active.visitAt = 3200;
  leavePaceQuestion(active, 5100);
  active.index = 1;
  active.visitAt = 7300;
  active.answers.b = '1';
  leavePaceQuestion(active, 12_500);
  assert.deepEqual(replayForItem(active, item('b'), 'session'), { visited: true, first: 1, last: 5, before: 'blank' });
  const items = ['a', 'b', 'c', 'd'].map((id, index) => ({
    outcome: ['miss', 'correct', 'skipped', 'skipped'][index],
    pace: replayForItem(active, item(id), 'session'),
    trial: id === 'd',
  }));
  const report = summarizeReplay(items);
  assert.equal(report.recovered, 1);
  assert.equal(report.reversed, 1);
  assert.equal(report.blank, 1);
  assert.equal(report.measured, 3);
  assert.deepEqual(report.slowest, [items[1], items[0]]);
});

test('comparison pairs use distinct similarly demanding items and only independently correct pairs enter median timing', () => {
  const pairs = availableComparisons([], []);
  const lookup = new Map(calculatorItems.map(item => [item.id, item]));
  assert.equal(new Set(pairs.flat()).size, 8);
  assert(pairs.every(([left, right]) => lookup.get(left).level === lookup.get(right).level));
  assert.equal(availableComparisons([{ ref: pairs[0][0] }], [pairs[1][0]]).length, 2);
  const attempts = [
    { question: pairs[0][0], seconds: 30, outcome: 'correct' },
    { question: pairs[0][1], seconds: 20, outcome: 'correct' },
    { question: pairs[1][0], seconds: 3, outcome: 'guess' },
    { question: pairs[1][1], seconds: 2, outcome: 'correct' },
    { question: pairs[2][0], seconds: 70, outcome: 'correct' },
    { question: pairs[2][1], seconds: 50, outcome: 'correct' },
  ];
  assert.deepEqual(comparisonResults(attempts), { completed: 3, valid: 2, algebra: 50, desmos: 35 });
});

test('pace metadata round trips with an older set and leaves unrelated records valid', () => {
  const attempt = {
    id: 'session-a', ref: 'a', skill: 'boundaries', date: '2026-11-29', outcome: 'correct',
    pace: { visited: true, first: 12, last: 4, before: 'miss' }, paceNote: 'checking',
  };
  const older = { id: 'older', date: attempt.date, title: 'Older practice', kind: 'reading',
    total: 9, correct: 5, flagged: 0, flaggedCorrect: 0, recovered: 0 };
  const next = { ...older, id: 'session', reviewLeft: { session: 121 } };
  const newState = validateState({ ...emptyState(), attempts: [attempt], runs: [older, next] });
  assert.deepEqual(newState.attempts[0].pace, attempt.pace);
  assert.equal(newState.attempts[0].paceNote, 'checking');
  assert.equal(newState.runs[0].reviewLeft, undefined);
  assert.deepEqual(newState.runs[1].reviewLeft, next.reviewLeft);
  assert.deepEqual(validateState(JSON.parse(JSON.stringify(newState))), newState);
});

test('both sections have distinct first moves and the calculator outputs agree with independent calculations', () => {
  for (const cards of Object.values(firstMoves)) {
    assert.equal(cards.length, 6);
    for (const card of cards) {
      assert.equal(new Set(card.options).size, 3);
      assert.ok(card.options[card.answer]);
    }
  }
  assert.deepEqual(calculatorMoves.map(card => card.answer),
    [(22 + 20) / 2, 18 * (1.5 ** 2 - 1.5), 7 + (6 - 1) * (16 - 7) / (4 - 1)]);
});
