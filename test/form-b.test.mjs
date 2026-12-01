import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, validateState, grade, skills } from '../src/model.mjs';
import { mockBank, mockSections, routeModule, isTrial, mockBreakdown } from '../src/mock.mjs';
import { practiceProgress } from '../src/practice-progress.mjs';

const textKey = q => q.passage || q.prompt;
const submitted = item => String(item.answer);

test('Form B has isolated banks, both routes in both sections, and 90 scored items per sitting', () => {
  const a = Object.values(mockBank('a')).flat();
  const b = Object.values(mockBank('b')).flat();
  assert.equal(b.length, 147);
  const given = [...a, ...b].map(textKey);
  assert.equal(new Set(given).size, given.length);
  for (const [key, threshold] of [['reading1', 18], ['math1', 14]]) {
    const scored = mockBank('b')[key].filter(item => !isTrial(key, item.id, 'b'));
    const answers = count => Object.fromEntries(scored.slice(0, count).map(item => [item.id, submitted(item)]));
    assert.equal(routeModule(key, answers(threshold), 'b'), 'upper');
    assert.equal(routeModule(key, answers(threshold - 1), 'b'), 'lower');
    assert.equal(routeModule(key, answers(threshold)), 'lower');
  }
  for (const reading of ['lower', 'upper']) for (const math of ['lower', 'upper']) {
    const routes = { reading, math };
    const sections = mockSections(routes, 'b');
    assert.deepEqual(sections.map(section => section.items.length), [27, 27, 22, 22]);
    const attempts = sections.flatMap(section => section.items.map(item => ({ question: item.id, outcome: 'correct' })));
    const report = mockBreakdown(routes, attempts, 'b');
    assert.equal(report.modules.reduce((sum, row) => sum + row.correct, 0), 90);
    assert.equal(report.domains.length, 8);
  }
});

test('Form B Math keys agree with separate derivations', () => {
  for (const [key, seed] of [['math1', 1], ['math2Lower', 4], ['math2Upper', 7]]) {
    const questions = mockBank('b', 1)[key];
    assert.equal(questions.filter(q => !q.choices).length, 6);
    assert.equal(new Set(questions.map(q => skills[q.skill].domain)).size, 4);
    questions.forEach((item, i) => {
      const n = seed + i % 3;
      const expected = [(n*n+7*n+12)/(n+3), 3+(n+2), 115*.8, 184/4, (10*n+18)/2,
        (n+5)**2-9, n+5, (54+6*n)*(8+n)/(24+3*n), (n+2)*4, -4+n+7,
        5*n+12-3*(n+2), 2*n+8-2*(n+3), (9*(n+18)-(n+12))/8,
        Math.floor((7*(n+18)+5)/7), (2*n+8)**2/4, 3/Math.hypot(3,4), 36*4/12,
        100*(Math.sqrt(1.44)-1), (15+n)-(n+5), (2*n+16)-(4*n+16)/2,
        (1+Math.sqrt(1+4*((n+5)**2-(n+5))))/2, 8*(40+n)];
      if (seed === 7) Object.assign(expected, { 0: (11*n+6+5*n-6)/8,
        2: 100*(1-(1+(n+12)/100)*(1-(n+12)/100)), 3: 3*(n+15)/(4-1),
        6: (44-20)*5*(n+4)/(60-20), 9: Number((6+Math.sqrt((n+3)**2+16)).toFixed(1)),
        11: (2*n+4.5-2.5)/2, 14: (n+10)+2*(n/2)**2-2*n*(n/2),
        18: (3*n+45)-(n+15)-12, 21: 12*n*1.5**2*2 });
      const answer = item.choices ? item.choices.findIndex(choice => Math.abs(Number(choice)-expected[i]) < 1e-7) : expected[i];
      assert(grade(item, String(answer)), item.id);
    });
  }
});

test('saved Form B reports preserve identity, while older reports default to the first bank', () => {
  const summary = { date: '2026-11-30', title: 'Mock', kind: 'mock', total: 90, correct: 0, flagged: 0,
    flaggedCorrect: 0, recovered: 0, mock: { reading: 'lower', math: 'upper' } };
  const state = validateState({ ...emptyState(), mockOpened: ['b'],
    runs: [{ ...summary, id: 'legacy' }, { ...summary, id: 'new', mockForm: 'b', repeated: true }] });
  assert.equal(state.runs[0].mockForm, undefined);
  assert.equal(state.runs[1].mockForm, 'b');
  assert.equal(state.runs[1].repeated, true);
  assert.deepEqual(state.mockOpened, ['b']);
});

test('Progress excludes rehearsals and guided work and labels a measured pace sample', () => {
  const rows = [
    { ref: 'past', date: '2026-11-11', outcome: 'correct', seconds: 90, timed: true },
    { ref: 'first', date: '2026-11-30', outcome: 'miss', seconds: 120, timed: true, cause: 'execution' },
    { ref: 'second', date: '2026-11-30', outcome: 'guess', cause: 'execution' },
    { ref: 'third', date: '2026-11-30', outcome: 'correct', guided: true },
    { ref: 'fourth', date: '2026-11-30', outcome: 'correct', fresh: false },
  ].map(row => ({ skill: 'systems', fresh: true, ...row }));
  const { sections, patterns } = practiceProgress(rows, '2026-11-30');
  assert.deepEqual(sections[0].current, { total: 2, correct: 0, timed: 1, blanks: 0, seconds: 120 });
  assert.equal(sections[0].previous.correct, 1);
  assert.deepEqual(patterns, [{ skill: 'systems', cause: 'execution', count: 2 }]);
});
