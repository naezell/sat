import assert from 'node:assert/strict';
import test from 'node:test';
import { dailyPractice } from '../src/daily-bank.mjs';
import { demoStudent } from '../src/demo-students.mjs';
import { emptyState, skills, validateState } from '../src/model.mjs';
import { parentSummary } from '../src/parent-summary.mjs';
import { progressCheckReport, progressForms } from '../src/progress-checks.mjs';
import { reasoningItems } from '../src/reading-reasoning.mjs';

test('progress checks match blueprints, exclude rehearsal and preserve raw section timings', () => {
  const [first, later] = Object.values(progressForms);
  assert.deepEqual(first.map(item => [item.skill, Boolean(item.choices)]), later.map(item => [item.skill, Boolean(item.choices)]));
  assert.ok([...first, ...later].every(item => !dailyPractice.some(row => row.id === item.id)));
  assert.equal(new Set([...first, ...later].map(item => item.id)).size, 16);
  const date = '2026-12-02';
  const attempts = first.map((item, index) => ({ id: 'first-' + item.id, ref: item.id, skill: item.skill,
    date, timed: true, outcome: index % 4 === 0 ? 'skipped' : 'correct', seconds: 56 }));
  const runs = [{ id: 'first', date, title: 'Baseline', kind: 'progress-baseline', total: 8, correct: 6, flagged: 0, flaggedCorrect: 0, recovered: 0 },
    { id: 'repeat', date, title: 'Later', kind: 'progress-followup', total: 8, correct: 8, flagged: 0, flaggedCorrect: 0, recovered: 0, repeated: true }];
  const report = progressCheckReport(validateState({ ...emptyState(), attempts, runs }));
  assert.deepEqual(report[0].sections.map(row => [row.count, row.correct, row.blank, row.seconds]), [[4, 3, 1, 224], [4, 3, 1, 224]]);
  assert.equal(report[1].run, undefined);
});

test('demo and parent summary cover both coaching paths and distinguish stale from undated', () => {
  const now = new Date();
  const date = now.toISOString().slice(0, 10);
  const stale = new Date(+now - 8 * 86400000).toISOString();
  for (const profile of ['reading', 'math']) {
    const state = validateState(demoStudent(profile, date));
    const report = parentSummary(state, date, stale);
    assert.match(report.next, profile === 'reading' ? /central ideas/ : /systems/);
    assert.equal(report.stale, true);
    assert.equal(report.held.length, 1);
    assert.equal(parentSummary(state, date).stale, false);
  }
});

test('reasoning lessons give three fading stages and cite actual passage text', () => {
  for (const items of Object.values(Object.groupBy(reasoningItems, item => skills[item.skill].label))) {
    assert.deepEqual(items.map(item => item.reasoningStage), [0, 1, 2]);
    assert.ok(items.every(item => item.evidence.every(phrase => item.passage.includes(phrase))));
    assert.ok(items.every(item => item.choices.includes(item.closest) && item.choices[item.answer] !== item.closest));
  }
});
