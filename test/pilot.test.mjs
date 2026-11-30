import test from 'node:test';
import assert from 'node:assert/strict';
import { lessonItems } from '../src/lessons.mjs';
import { emptyState, skills, validateState } from '../src/model.mjs';
import { lessonHints, revealLessonHint, usesLessonHints } from '../src/guided-hints.mjs';

const run = (kind = 'lesson', properties = {}) => ({ kind, firstAttempts: {}, feedback: {}, ...properties });
const example = lessonItems.find(item => item.id === 'lesson-equivalent-1');

test('reviewed hints are authored for five guided lesson questions in each section', () => {
  const available = lessonItems.filter(item => usesLessonHints(run(), item));
  assert.equal(available.length, 10);
  for (const section of ['Math', 'Reading and Writing']) {
    assert.equal(available.filter(item => skills[item.skill].section === section).length, 5);
  }
  for (const item of available) {
    const state = run('lesson', { firstAttempts: { [item.id]: { answer: '0', confidence: 'low' } } });
    const hints = lessonHints(state, item);
    assert.equal(hints.length, 2);
    assert.notEqual(hints[0], hints[1]);
    assert(!hints.includes(item.explanation));
  }
});

test('hints unlock one at a time after an independent attempt and do not modify it', () => {
  const state = run();
  state.feedback[example.id] = 'retry';
  assert.deepEqual(lessonHints(state, example), []);
  assert.equal(revealLessonHint(state, example), false);

  const first = { answer: '8', confidence: 'low' };
  state.firstAttempts[example.id] = { ...first };
  for (const count of [1, 2]) {
    assert.equal(revealLessonHint(state, example), true);
    assert.equal(state.hintCounts[example.id], count);
  }
  assert.equal(revealLessonHint(state, example), false);
  assert.deepEqual(state.firstAttempts[example.id], first);

  for (const other of [run('retest'), run('module'), run('review', { walkStage: 'retest' }),
    run('lesson', { endsAt: 1 }), run('lesson', { walkStage: 'retest' })]) {
    other.feedback[example.id] = 'retry';
    other.firstAttempts[example.id] = first;
    assert.equal(revealLessonHint(other, example), false);
  }
});

test('question reports and hint counts survive backups without a migration requirement', () => {
  const baseline = emptyState();
  assert.deepEqual(validateState(baseline), baseline);
  const date = '2026-11-30';
  const report = { id: 'report', date, question: example.id, category: 'answer', context: 'Guided practice', note: 'Check value' };
  const backup = {
    ...baseline,
    attempts: [{ id: 'attempt', date, skill: example.skill, ref: example.id, outcome: 'miss',
      hintsUsed: 2, guided: true, response: '8' }],
    questionFeedback: [report],
  };
  const restored = validateState(JSON.parse(JSON.stringify(backup)));
  assert.deepEqual(restored.questionFeedback, [report]);
  assert.equal(restored.attempts[0].response, '8');
  assert.equal(restored.attempts[0].outcome, 'miss');
  assert.equal(restored.attempts[0].hintsUsed, 2);
  assert.throws(() => validateState({ ...backup, questionFeedback: [report, report] }), /duplicate/);
  assert.throws(() => validateState({ ...backup, questionFeedback: [{ ...report, category: 'spam' }] }), /invalid question feedback/);
});
