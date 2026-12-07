import test from 'node:test';
import assert from 'node:assert/strict';
import { grade, skills, getReviews, emptyState, validateState } from '../src/model.mjs';
import { questions } from '../src/questions.mjs';
import { readingPractice } from '../src/mock-reading.mjs';
import { lessons, lessonItems, nextLessonChecks, graphDemos } from '../src/lessons.mjs';
import { mockBank, mockForms, mockItems, mockSections, mockStages, isTrial, routeModule, mockBreakdown } from '../src/mock.mjs';

const answer = item => String(item.answer);

test('each branch yields 98 distinct questions in 134 minutes plus the 10-minute break', () => {
  assert.deepEqual(mockStages.map(stage => stage.minutes), [32, 32, 10, 35, 35]);
  assert.equal(Object.values(mockForms).flat().length, 147);
  const catalogue = [...mockItems, ...questions, ...readingPractice, ...lessonItems];
  assert.equal(new Set(catalogue.map(item => item.id)).size, catalogue.length);
  for (const item of catalogue) {
    assert.ok(Object.hasOwn(skills, item.skill), item.id);
    assert.ok(item.explanation.length > 15, item.id);
    if (item.choices) {
      assert.equal(new Set(item.choices).size, 4, item.id);
      assert.ok(item.answer >= 0 && item.answer < 4, item.id);
    } else assert.ok(Number.isFinite(item.answer), item.id);
    if (item.passage) assert.ok(item.passage.split(/\s+/).length >= 25, item.id);
  }
  for (const reading of ['lower', 'upper']) for (const math of ['lower', 'upper']) {
    const routes = { reading, math };
    const modules = mockSections(routes);
    assert.deepEqual(modules.map(module => module.items.length), [27, 27, 22, 22]);
    assert.deepEqual(modules.map(module => module.items.filter(item => isTrial(module.key, item.id)).length), [2, 2, 2, 2]);
    const items = modules.flatMap(module => module.items);
    assert.equal(new Set(items.map(item => item.id)).size, 98);
    const report = mockBreakdown(routes, items.map(item => ({ question: item.id, outcome: 'correct' })));
    assert.deepEqual(report.modules.map(row => [row.correct, row.total]), [[25, 25], [25, 25], [20, 20], [20, 20]]);
    assert.equal(report.domains.length, 8);
    assert.equal(report.domains.map(domain => domain.total).reduce((sum, n) => sum + n, 0), 90);
  }
});

test('routing honors exact boundary counts independently and excludes trial responses', () => {
  for (const [key, threshold] of [['reading1', 18], ['math1', 14]]) {
    const first = mockForms[key];
    const active = first.filter(item => !isTrial(key, item.id));
    const trials = first.filter(item => isTrial(key, item.id));
    const answers = Object.fromEntries([...active.slice(0, threshold - 1), ...trials].map(item => [item.id, answer(item)]));
    assert.equal(routeModule(key, answers), 'lower');
    answers[active[threshold - 1].id] = answer(active[threshold - 1]);
    assert.equal(routeModule(key, answers), 'upper');
  }
});

test('independently derived keys agree for all 66 mock Math items and 21 starter lesson questions', () => {
  const expected = {
    math1: [(21+9)/5, 75*.88, 180-43-68, '4x − 23', 9+12, '3/4', 3, (130-90)/4, '169π', -7, 'y = 3x − 10', 70-48,
      '240(1.5)^(h/2)', Math.floor((233-38)/14), '7/25', 10/2, 4, 3+(44-32)/4, 8-2**2, 13-14, 4, 2*8**2+4*8*9],
    math2Lower: [(39-4)/7, 13*42/7, '7a + 12', 180-52-76, 4+18, 160*1.15, Math.sqrt(81), (14+2)/2, 12*7-3*2,
      (-1+3)**2-4, (15-6)/(4-1), 12, 'x⁵', 'x < 7', 20/2, -9, (95-60)/5, '3/8', '500(0.8)ᵗ', 5*7-2, 'n² + 10n + 24', '8/17'],
    math2Upper: [10, 1/(1/12-1/20), 't³', 9*(20/12-1), '10/3', 100*Math.sqrt(.09), 3+12, 24-3, -4-5, 3*4*-4,
      '11/3', 18*7-(16*8-10-21), 4+5, Math.floor((270-14*12)/(27-12)), '31/20', 1-4+10-2, 2*16+8, 34+3*9,
      (27-1)*(43-19)/6, 7+4*5, 7-2, '9/2'],
  };
  for (const [key, values] of Object.entries(expected)) {
    const oldBank = mockBank('a', 3)[key];
    assert.equal(values.length, oldBank.length);
    for (const [index, item] of oldBank.entries()) {
      const strict = item.choices?.[item.answer] ?? item.answer;
      if (typeof strict === 'number' || typeof values[index] === 'number') {
        assert.ok(Math.abs(Number(strict)-Number(values[index])) < 1e-8, item.id);
      } else assert.equal(strict, values[index], item.id);
    }
  }
  const guidedExpected = [9,5,10,17,9,2,11, 4,-2,36,7,6,-1,5, 12,13,9,18,13,2.5,12];
  assert.deepEqual(lessonItems.slice(0, 21).map(item => item.answer), guidedExpected);
});

test('guidance schedules a distinct reserved check and cannot complete it', () => {
  const skill = Object.keys(lessons)[0];
  const target = lessonItems.filter(item => item.skill === skill);
  assert.equal(target.filter(item => item.guided).length, 3);
  assert.equal(target.filter(item => !item.guided).length, 4);
  const first = { id: '1', date: '2026-11-20', skill, ref: target[0].id, outcome: 'correct', confidence: 'high', fresh: true, guided: true };
  const another = { ...first, id: '2', ref: target[1].id, date: '2026-11-23' };
  assert.deepEqual(getReviews([first, another]), [{ skill, due: '2026-11-22', stage: 1 }]);
  const [check] = nextLessonChecks(lessonItems.filter(item => !item.guided), [first, another], skill);
  assert.notEqual(check.id, first.ref);
  assert.deepEqual(getReviews([first, another, { ...first, id: '3', guided: false, ref: check.id, date: '2026-11-23', timed: true, reviewPass: 1 }]),
    [{ skill, due: '2026-11-28', stage: 2 }]);
});

test('graph models and practice answer keys agree', () => {
  for (const demo of Object.values(graphDemos)) {
    const k = demo.target ?? demo.answer;
    for (const [x, y] of demo.points(k)) {
      assert.ok(Math.abs(demo.f(x, k)-y) < 1e-8);
      assert.ok(Math.abs(demo.g(x, k)-y) < 1e-8);
    }
    assert.ok(grade(demo, String(demo.answer)));
  }
  assert.equal(graphDemos.parameter.points(2).length, 0);
  assert.equal(graphDemos.parameter.points(0).length, 1);
});

test('backup accepts a complete mock and remains compatible with old short runs', () => {
  const small = { id: 'old', date: '2026-11-20', title: 'Math diagnostic', total: 12, correct: 9, flagged: 0, flaggedCorrect: 0, recovered: 0 };
  const full = { ...small, id: 'full', total: 90, correct: 60, mock: { reading: 'upper', math: 'lower' } };
  const data = { ...emptyState(), runs: [small, full] };
  assert.deepEqual(validateState(data), data);
  assert.throws(() => validateState({ ...data, runs: [{ ...full, total: 98 }] }), /invalid drill result/);
});
