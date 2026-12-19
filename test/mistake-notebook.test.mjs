import assert from 'node:assert/strict';
import test from 'node:test';
import { mistakeNotebook, notebookView } from '../src/mistake-notebook.mjs';

const today = '2026-02-20';
const attempt = (id, day, fields = {}) => ({
  id, ref: id, date: '2026-02-' + String(day).padStart(2, '0'), skill: 'linear', outcome: 'miss',
  confidence: 'medium', level: 'Medium', fresh: true, timed: true, ...fields,
});
const state = (...attempts) => ({ attempts });
const status = (input, lookup) => mistakeNotebook(input, today, lookup).entries
  .find(row => row.id === 'original').retention.status;

test('a correction needs a delayed same-skill check of comparable difficulty', () => {
  const original = attempt('original', 10, { level: 'Hard', repairedOn: '2026-02-12' });
  const correct = { level: 'Hard', outcome: 'correct' };
  assert.equal(status(state(original, attempt('overnight', 13, correct),
    attempt('easier', 15, { ...correct, level: 'Medium' }),
    attempt('different skill', 16, { ...correct, skill: 'percentages' }),
    attempt('guided', 16, { ...correct, guided: true }),
    attempt('hinted', 16, { ...correct, hintsUsed: 1 }),
    attempt('untimed', 16, { ...correct, timed: false }),
    attempt('trial', 16, { ...correct, trial: true }),
    attempt('after today', 21, correct))), 'needs-check');
  const held = attempt('new hard question', 16, correct);
  assert.equal(status(state(original, held)), 'held');
  assert.equal(status(state(original, held, attempt('later miss', 17))), 'recurred');
  assert.equal(status(state(original, held, attempt('unvisited blank', 17, { outcome: 'skipped' }))), 'held');
});

test('a repeated item family or a corrected initial answer does not demonstrate delayed retention', () => {
  const original = attempt('original', 10, { repairedOn: '2026-02-10', blindCorrect: true });
  const retest = attempt('new', 15, { outcome: 'correct', response: '4' });
  const item = { skill: 'linear', prompt: 'Solve x + 5 = 9', answer: 4, family: 'same' };
  assert.equal(status(state(original, retest), {
    original: item, new: { ...item, prompt: 'Solve x − 2 = 2' },
  }), 'needs-check');
  assert.equal(status(state(original, { ...retest, initialResponse: '3' }), { new: item }), 'recurred');
  assert.equal(status(state(original, retest), { new: item }), 'held');
});

test('repeated causes and possible prerequisite gaps require distinct recent attempts', () => {
  const concept = { cause: 'concept' };
  const practice = state(attempt('algebra one', 8, concept), attempt('algebra two', 9, concept),
    attempt('algebra repeat', 10, { ...concept, ref: 'algebra one' }),
    attempt('trial', 10, { ...concept, trial: true }),
    attempt('guided', 10, { ...concept, guided: true }),
    attempt('system one', 11, { skill: 'systems', cause: 'setup' }),
    attempt('system two', 12, { skill: 'systems', cause: 'setup' }));
  const report = mistakeNotebook(practice, today);
  assert.deepEqual(report.patterns.map(row => [row.skill, row.cause, row.rows.length]), [
    ['systems', 'setup', 2], ['linear', 'concept', 2],
  ]);
  assert.deepEqual(report.prerequisites.map(row => [row.skill, row.prior]), [['systems', 'linear']]);
  const passed = attempt('new question', 15, { outcome: 'correct' });
  assert.equal(mistakeNotebook(state(...practice.attempts, passed), today).prerequisites.length, 0);
  assert.equal(mistakeNotebook(state(attempt('one', 9, concept), ...practice.attempts.slice(-2)), today).prerequisites.length, 0);
});

test('search and filters match cue text and skill and escape recorded fields', () => {
  const input = state(attempt('original', 8, { skill: 'inferences', checkIssue: 'scope', ref: 'Bluebook <b>',
    cue: 'Quote "<script>"', step: '<img src=x>', blindCorrect: true }), attempt('other', 10));
  const html = notebookView(input, today, {}, 'section:reading', 'Bluebook quote');
  assert.match(html, /1 mistake/);
  assert.match(html, /Bluebook &lt;b&gt;/);
  assert.match(html, /Quote &quot;&lt;script&gt;&quot;/);
  assert.match(html, /&lt;img src=x&gt;/);
  assert.doesNotMatch(html, /<script>|<img src=x>|data-id="other"/);
  assert.match(html, /data-action="practice-mistake-pattern" data-id="claim-scope"/);
  assert.match(html, /You got it right on the second try/);
  assert.match(html, /href="#cards"/);
  assert.match(notebookView(input, today, {}, 'skill:linear', 'not here'), /No mistakes match/);
  assert.doesNotMatch(notebookView({ ...input, labOpened: ['pattern-guide-claim-scope'] }, today, {}),
    /data-id="claim-scope"/);
});

test('fresh check action respects the delayed date and passes the target level', () => {
  const input = state(attempt('original', 13, { repairedOn: '2026-02-19', level: 'Hard' }));
  assert.doesNotMatch(notebookView(input, today, {}, 'all', '', () => true), /data-action="retest"/);
  input.attempts[0].repairedOn = '2026-02-15';
  const html = notebookView(input, today, {}, 'status:needs-check', '', (skill, level) =>
    skill === 'linear' && level === 'Hard');
  assert.match(html, /data-action="retest" data-skill="linear"/);
});

test('the search covers older mistakes and history can page through all matches', () => {
  const input = state(...Array.from({ length: 25 }, (_, index) => attempt('item-' + index, 15)));
  const first = notebookView(input, today, {});
  assert.match(first, /25 mistakes · Page 1 of 2/);
  assert.match(first, /name="page" value="2">Next page/);
  assert.doesNotMatch(first, /data-id="item-0"/);
  const later = notebookView(input, today, {}, 'all', '', undefined, 2);
  assert.match(later, /data-id="item-0"/);
  assert.match(later, /name="page" value="1">Previous page/);
  assert.match(notebookView(input, today, {}, 'all', 'item-0'), /1 mistake/);
});
