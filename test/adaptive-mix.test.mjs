import assert from 'node:assert/strict';
import test from 'node:test';
import { buildAdaptiveMix } from '../src/adaptive-mix.mjs';
import { emptyState, skills } from '../src/model.mjs';

const generate = (skill, size, prefix, level) => Array.from({ length: size }, (_, i) => ({
  id: prefix + i, skill, prompt: prefix + String.fromCharCode(97 + i), level,
}));
const bank = [...generate('systems', 12, 'systems-', 'Medium'), ...generate('words', 12, 'words-', 'Hard')];
const due = [...generate('systems', 1, 'due-math-', 'Hard'), ...generate('words', 1, 'due-reading-', 'Hard')];
const mastery = { systems: { theta: 1.73 }, words: { theta: 2.73 } };
const lookup = Object.fromEntries([...bank, ...due].map(item => [item.id, item]));

test('adaptive mix has ten unique items, two due checks, and both SAT sections', () => {
  const rows = buildAdaptiveMix(bank, emptyState(), mastery, lookup, due, ['words']);
  assert.equal(rows.length, 10);
  assert.deepEqual(rows.map(row => row.role), ['warm-up', 'warm-up', ...Array(5).fill('core'), 'stretch', 'retest', 'retest']);
  assert.equal(rows.filter(row => skills[row.item.skill].section === 'Math').length, 5);
  assert.equal(new Set(rows.map(row => row.item.id)).size, 10);
  assert.ok(rows.filter(row => row.role === 'core').every(row => Math.abs(row.probability - .85) < .001));
});

test('no overdue items fills with core, shortages shorten, and weak sprints stick to one skill', () => {
  const rows = buildAdaptiveMix(bank, emptyState(), mastery, lookup);
  assert.equal(rows.filter(row => row.role === 'core').length, 7);
  const short = buildAdaptiveMix(bank.slice(0, 2), { ...emptyState(), coachOpened: [bank[0].id] }, mastery, lookup);
  assert.equal(short.length, 1);
  const sprint = buildAdaptiveMix(bank, emptyState(), mastery, lookup, due, [], 'words');
  assert.equal(sprint.length, 4);
  assert.ok(sprint.every(row => row.item.skill === 'words'));
});
