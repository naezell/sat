import { dailyPractice, freshHardPractice } from '../src/daily-bank.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, grade, getReviews, skills, validateState } from '../src/model.mjs';
import { figureItems } from '../src/figure-practice.mjs';
import { expandedPractice, hardSkillItems } from '../src/hard-skill-practice.mjs';
import { questionFigure, figureIssues } from '../src/question-figures.mjs';
import { statisticalClaimsItems, statisticalClaimsLesson } from '../src/statistics-practice.mjs';
import { auditBank, reservedOverlap } from '../src/content-quality.mjs';
import { lessonItems, nextLessonChecks } from '../src/lessons.mjs';
import { mockBank } from '../src/mock.mjs';
import { diagnosisItems, mixedTransferItems } from '../src/skill-lab.mjs';
import { dailyMix } from '../src/daily-session.mjs';
import { coachItems } from '../src/coach-items.mjs';

const bank = [...expandedPractice, ...statisticalClaimsItems];

test('each figure skill has eight original items with a majority at Hard difficulty', () => {
  const bySkill = Object.groupBy(figureItems, item => item.skill);
  assert.deepEqual(Object.keys(bySkill).sort(), ['area', 'circles', 'evidence', 'models', 'triangles', 'trig']);
  for (const items of Object.values(bySkill)) {
    assert.equal(items.length, 8);
    assert.ok(items.filter(item => item.level === 'Hard').length >= 5);
  }
  for (const skill of ['nonlinearFn', 'nonlinearEq', 'systems', 'equivalent', 'circles', 'trig', 'evidence', 'inferences', 'synthesis', 'boundaries']) {
    assert.ok(expandedPractice.filter(item => item.skill === skill && item.level === 'Hard').length >= 3, skill);
  }
  assert.deepEqual(auditBank(bank).flatMap(row => row.issues), []);
});

test('SVGs have accessible titles and descriptions, charts include exact values, and tables use scoped headers', () => {
  const samples = Object.groupBy(figureItems, item => item.figure.type);
  assert.deepEqual(Object.keys(samples).sort(), ['bar', 'geometry', 'line', 'scatter', 'table']);
  for (const [type, items] of Object.entries(samples)) {
    for (const { figure } of items) {
      assert.deepEqual(figureIssues(figure), []);
      const html = questionFigure(figure);
      if (type !== 'table') {
        assert.match(html, /<svg viewBox="0 0 360 218" role="img" aria-label="/);
        assert.match(html, /<title>.+<\/title><desc>.+<\/desc>/);
      }
      if (type !== 'geometry') {
        assert.match(html, /<table>/);
        assert.match(html, /<th scope="row">/);
        assert.match(html, /<th scope="col">/);
      }
      if (type === 'geometry') assert.match(html, /Read diagram description/);
      if (type === 'line') assert.match(html, /<polyline /);
    }
  }
  const invalid = { type: 'geometry', title: 'Invalid', description: 'Invalid marks', shapes: [['circle', 2, -1, 3]] };
  assert.deepEqual(figureIssues(invalid), ['Invalid geometry figure']);
  assert.equal(questionFigure(invalid), '');
  assert.match(auditBank([{ ...bank[0], figure: null }])[0].issues.join(' '), /title and text description/);
  assert.ok(questionFigure({ ...samples.table[0].figure, title: '<script>' }).includes('&lt;script&gt;'));
});

test('independent Math solutions agree with every figure and standalone Hard key', () => {
  const numerical = {
    models: [21 - (24 - (24 - 9) / 4), 18 * 2 ** 5, (30 - 12) / 3 - (42 - 38) / 2, 44 - 8 * 5,
      (19 + 20 + 28 + 29 - 18 - 23 - 26 - 32) / 4, 7 - (35 - 29) / 4, (42 - 20) / (3 - 2), 100 * 0.8 ** 3],
    triangles: [Math.hypot(12, 16) / 2, Math.sqrt(15 ** 2 - 9 ** 2) + 9 + 15, 180 - (3 * 20 + 16),
      180 - (180 - 126) - 52, 48 * 13 / (5 + 12 + 13), 6 * 17 - 2 - (4 * 17 + 12), 96 * 2 / 16, 3 * 22 - 5 - (2 * 22 + 14)],
    circles: [144 * 120 / 360, 2 * 9, 2 * 14 / 4, 2 * Math.sqrt(169 - 25), (11 - 7) * (11 + 7),
      Math.hypot(8, 15), 146 / 2, (13 - 1) ** 2 + (0 + 5) ** 2],
    trig: [17 * 15 / Math.hypot(8, 15), 25 ** 2 - 7 ** 2, Math.sqrt(41 ** 2 - 9 ** 2) - 9, 2 * 20 * 0.6,
      Math.sqrt(29 ** 2 - 20 ** 2) + 20, 18 * Math.sqrt((18 / (3 / 5)) ** 2 - 18 ** 2) / 2, 10 * Math.sqrt(26 ** 2 - 10 ** 2), 90 * 13 / 30],
    area: [18 * 12 / 4, 2 * Math.sqrt(4 ** 2 + 4 * 96), 1620 / (15 * 12), (27 - 4) * (19 - 4),
      630 * 2 / (9 * 10), 24 * Math.sqrt(216 / (24 * 16)), (18 - 13) * 8 * 11, 1 - 2 * 9 ** 2 / (30 * 18)],
  };
  const algebra = {
    nonlinearFn: [9 + (-63 - 9) * 3 ** 2 / 6 ** 2, 162 * Math.cbrt(162 / 48), -7 + 100 * (18 + 7) / 25],
    nonlinearEq: [(1 - 2 * 3 ** 2), 12, 9 ** 2 - 2 * 18],
    systems: [3 * ((11 + 25) / 12) - 6 * (5 * 3 - 11) / 3, (18 - 3 * 2) / 4, -9 * 8 / 12],
    equivalent: [(3 * 5 ** 2 - 5 * 5 - 28) / (5 - 4) - 3 * 5, 2 * (2 * 3 + 1 - .5), -5 * (10 - 3)],
  };
  assert.equal(Math.sqrt(5 * 12 + 4) + 4, 12);
  for (const [skill, answers] of Object.entries(numerical)) {
    figureItems.filter(item => item.skill === skill).forEach((item, i) =>
      assert.ok(grade(item, String(+answers[i].toFixed(8))), item.id));
  }
  for (const [skill, answers] of Object.entries(algebra)) {
    hardSkillItems.filter(item => item.id.startsWith('p3-hard-') && item.skill === skill).forEach((item, i) =>
      assert.ok(grade(item, String(+answers[i].toFixed(8))), item.id));
  }
});

test('Reading and statistics keys match the exact comparison, convention, or study design', () => {
  const [garden, daily, alive, buildings, reading, museum, water, stations] = figureItems.filter(item => item.skill === 'evidence');
  const rows = item => item.figure.rows;
  assert.ok(rows(garden)[0][2] / rows(garden)[0][1] > rows(garden)[1][2] / rows(garden)[1][1]);
  assert.deepEqual(rows(daily).slice(1).map((row, i) => row[1] - rows(daily)[i][1]), [10, 5, 10]);
  assert.equal(rows(alive).filter(row => row[1] >= 40 * .7).length, 2);
  assert.deepEqual(rows(buildings).slice(0, 2).map(([, before, after]) => (before - after) / before), [.25, .175]);
  assert.equal(rows(reading).at(-1)[1], 40);
  assert.ok(rows(reading).slice(2, 4).every(([, pages]) => pages > 40));
  assert.deepEqual(rows(museum).map(([, people, visits]) => visits / people), [.8, .5]);
  assert.deepEqual(rows(water).slice(2).map(row => row[1]), [25, 25, 30]);
  assert.deepEqual(rows(stations).reduce(([count, clear], [, n, c]) => [count + n, clear + c], [0, 0]), [50, 32]);
  const quantitative = ['In East, 30 of 40 plants were native', 'The increase was 10', 'Plots B and D had 30 and 28', 'The library saved 30', 'The five-hour observation had fewer pages than both',
    'Nonmembers accounted for 40 visitors versus 20', 'The level stayed at 25', 'All sites, 64%'];
  const check = (items, matches) => items.forEach((item, index) => assert.ok(item.choices[item.answer].trim().startsWith(matches[index]), item.id));
  check([garden, daily, alive, buildings, reading, museum, water, stations], quantitative);
  check(hardSkillItems.filter(item => item.id.startsWith('p3-hard-') && item.choices), ['When pieces of identical shape', 'Letters in which', 'Repeated measurements',
    'More species were documented', 'The ultraviolet test alone', 'Based on the observed results', 'The 1930 Finch listing',
    'Although both groups watched', 'Although North Pier opened first', ', but it', ':', '—']);
  check(statisticalClaimsItems, ['The routine can affect', 'The sleep association', 'Prior grades', 'Random assignment of seedlings',
    'Park users who volunteered', 'Retrieval quizzes likely improved', 'Randomly assign recruited customers']);
  check(diagnosisItems.filter(item => item.skill === 'statisticalClaims'), ['Festival traffic']);
  check(mixedTransferItems.filter(item => item.skill === 'statisticalClaims'), ['The timer can explain']);
});

test('statistical claims has guided examples and fresh delayed checks reserved apart from both mocks', () => {
  const skill = 'statisticalClaims';
  assert.match(skills[skill].label, /observational studies and experiments/);
  assert.equal(statisticalClaimsLesson.steps.length, 4);
  const guided = statisticalClaimsItems.filter(item => item.guided);
  const reserve = lessonItems.filter(item => item.skill === skill && !item.guided);
  assert.equal(guided.length, 3);
  assert.equal(reserve.length, 4);
  assert.equal(getReviews([{ date: '2026-12-01', skill, ref: guided[0].id, guided: true, fresh: true, outcome: 'correct' }])[0].due, '2026-12-03');
  assert.equal(nextLessonChecks(reserve, [{ ref: reserve[0].id }], skill).length, 3);
  const p3Ids = new Set(bank.map(item => item.id));
  const overlap = reservedOverlap({ practice: expandedPractice, retests: lessonItems.filter(item => !item.guided),
    mockA: Object.values(mockBank('a')).flat(), mockB: Object.values(mockBank('b')).flat(), mixedTransferItems });
  assert.deepEqual(overlap.filter(row => p3Ids.has(row.left) || p3Ids.has(row.right)), []);
});

test('timed fresh sets share exposure with Today and never pick reserved questions', () => {
  const state = emptyState();
  const set = freshHardPractice(state, 'evidence');
  assert.equal(set.length, 4);
  const seen = validateState({ ...state, coachOpened: set.slice(0, 2).map(item => item.id), retestOpened: [set[2].id] });
  const next = freshHardPractice(seen, 'evidence');
  assert.ok(next.every(item => !set.slice(0, 3).includes(item)));
  const mixed = dailyMix([...coachItems, ...expandedPractice], seen, ['circles', 'evidence']);
  assert.ok(mixed.items.some(item => item.figure));
  assert.ok(mixed.items.every(item => !item.guided && !set.slice(0, 3).includes(item)));
  const exhaust = { ...state, coachOpened: dailyPractice.map(item => item.id) };
  assert.deepEqual(freshHardPractice(exhaust, 'evidence'), []);
});
