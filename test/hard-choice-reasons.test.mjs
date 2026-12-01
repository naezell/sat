import assert from 'node:assert/strict';
import test from 'node:test';
import { addHardChoiceReasons } from '../src/hard-choice-reasons.mjs';
import { auditBank } from '../src/content-quality.mjs';
import { dailyPractice } from '../src/daily-bank.mjs';
import { mockItems } from '../src/mock.mjs';
import { adaptiveItems } from '../src/adaptive.mjs';
import { hardMathItems } from '../src/hard-math-module.mjs';
import { readingModules } from '../src/reading-modules.mjs';
import { lessonItems } from '../src/lessons.mjs';
import { proofRetests } from '../src/reading-proof.mjs';
import { tutorAttempt, tutorResponse } from '../worker/family-features.mjs';
import { emptyState } from '../src/model.mjs';

test('Hard multiple-choice practice, mocks, lessons, and reserved checks have per-choice reasons', () => {
  const items = [...new Set([...dailyPractice, ...mockItems, ...adaptiveItems, ...hardMathItems,
    ...Object.values(readingModules).flat(), ...lessonItems, ...proofRetests])]
    .filter(item => item.level === 'Hard' && item.choices).map(addHardChoiceReasons);
  assert.ok(items.length > 200);
  assert.deepEqual(auditBank(items, { requireChoiceReasons: true }).filter(row =>
    row.issues.includes('Missing choice explanation')), []);
  for (const item of items) assert.equal(item.choiceReasons[item.answer], item.explanation, item.id);
  const example = items.find(item => item.id === 'hard-math-08');
  assert.match(example.choiceReasons[example.choices.indexOf('-2')], /extraneous|negative/);
});

test('tutor solution explains the saved first wrong choice even if the final choice differs', async () => {
  const item = dailyPractice.find(question => question.id === 'daily-hard-reading-01');
  const first = item.choices.indexOf('Consequently,');
  const final = item.choices.indexOf('Likewise,');
  assert.notEqual(first, final);
  const attempt = { id: 'first-miss', ref: item.id, skill: item.skill, date: '2026-11-30',
    outcome: 'miss', confidence: 'high', timed: true, response: String(final), initialResponse: String(first) };
  const state = { ...emptyState(), attempts: [attempt] };
  assert.equal(tutorAttempt(state, attempt.id).choice, 'Consequently,');
  const env = { FIREBASE_PROJECT_ID: 'demo', DB: { prepare: sql => ({ bind: () => ({
    first: async () => sql.startsWith('SELECT data') ? { data: JSON.stringify(state) } : { opened: true },
  }) }) } };
  const response = await tutorResponse(new Request('https://example.test/api/tutor', {
    method: 'POST', headers: { origin: 'https://example.test', 'content-type': 'application/json' },
    body: JSON.stringify({ id: attempt.id, step: 'solution' }),
  }), env, { uid: 'student' });
  assert.equal(response.status, 200);
  const result = await response.json();
  assert.equal(result.reason, item.choiceReasons[first]);
  assert.notEqual(result.reason, item.choiceReasons[final]);
});
