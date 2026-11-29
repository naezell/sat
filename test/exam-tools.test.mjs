import test from 'node:test';
import assert from 'node:assert/strict';
import { addHighlight, highlightParts, limitAnswerEntry, navigatorItems, timerStatus, testQuestion, toggleChoice } from '../src/exam-tools.mjs';
import { expressionValue, graphEquations, graphPoints } from '../src/practice-calculator.mjs';

test('crossing out the selected choice clears it and undo leaves the other question intact', () => {
  const run = { items: ['a', 'b', 'c'], answers: { a: '0', b: '1' }, flagged: { a: true } };
  testQuestion(run, 'a').note = 'Recheck the requested coordinate.';
  toggleChoice(run, 'a', 0);
  assert.deepEqual(run.answers, { b: '1' });
  assert.deepEqual(navigatorItems(run, 'unanswered').map(item => item.index), [0, 2]);
  assert.deepEqual(navigatorItems(run, 'flagged').map(item => item.index), [0]);
  toggleChoice(run, 'a', 0);
  assert.deepEqual(testQuestion(run, 'a'), { note: 'Recheck the requested coordinate.', excluded: [] });
  assert.equal(run.answers.b, '1');
});

test('overlapping highlights survive reload without duplicating any text', () => {
  const text = 'One two three';
  const ranges = addHighlight([[0, 3], [8, 13]], [3, 7]);
  assert.deepEqual(ranges, [[0, 7], [8, 13]]);
  assert.deepEqual(highlightParts(text, JSON.parse(JSON.stringify(ranges))), [
    { text: 'One two', marked: true }, { text: ' ', marked: false }, { text: 'three', marked: true },
  ]);
  assert.equal(highlightParts('< 0', [[0, 2]]).map(part => part.text).join(''), '< 0');
});

test('a hidden timer returns exactly at five minutes and answer size accounts for a minus sign', () => {
  const run = { endsAt: 1_000_000, tools: { hideTimer: true } };
  assert.deepEqual(timerStatus(run, 699_999), { remaining: 301, finalFive: false, hidden: true });
  assert.deepEqual(timerStatus(run, 700_000), { remaining: 300, finalFive: true, hidden: false });
  assert.deepEqual(timerStatus(run, 1_000_000), { remaining: 0, finalFive: true, hidden: false });
  assert.equal(limitAnswerEntry('0.66667'), '0.666');
  assert.equal(limitAnswerEntry('−.333333'), '−.3333');
  assert.equal(limitAnswerEntry('2/3'), '2/3');
});

test('scientific practice handles powers, signed exponents, implicit multiplication, and degree mode', () => {
  for (const [expression, expected] of [
    ['sqrt(81)+2^3', 17], ['2^3^2', 512], ['-2^2', -4], ['2^-3', 1/8],
    ['2(3+1)', 8], ['ln(e)+log(100)', 3], ['3×4÷2', 6], ['2π', 2*Math.PI], ['1.2e3', 1200],
  ]) assert.equal(expressionValue(expression), expected, expression);
  assert(Math.abs(expressionValue('sin(30)', true) - 0.5) < 1e-10);
  assert.throws(() => expressionValue('sin(30'), /parenthesis/);
  assert.throws(() => expressionValue('x+1'), /finite/);
  assert.throws(() => expressionValue('1/0'), /finite/);
  assert.throws(() => expressionValue('alert(3)'), /numbers/);
});

test('graphing finds visible intersections without treating a pole as a root', () => {
  const plot = graphEquations('y=x^2\ny=4');
  assert.deepEqual(graphPoints(plot, 10).map(p => [Math.round(p.x), Math.round(p.y)]), [[-2, 4], [2, 4]]);
  assert.deepEqual(graphPoints(graphEquations('x=2\ny=2x+1'), 10), [{ x: 2, y: 5 }]);
  assert.deepEqual(graphPoints(graphEquations('y=1/(x-0.1)\ny=0'), 10), []);
  const offscreen = graphEquations('y=x-20\ny=-x+22');
  assert.deepEqual(graphPoints(offscreen, 10), []);
  assert.deepEqual(graphPoints(offscreen, 40).map(p => [Math.round(p.x), Math.round(p.y)]), [[21, 1]]);
});
