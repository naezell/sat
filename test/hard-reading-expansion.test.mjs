import assert from 'node:assert/strict';
import test from 'node:test';
import { auditBank, reservedOverlap } from '../src/content-quality.mjs';
import { dailyPractice } from '../src/daily-bank.mjs';
import { dailyMix } from '../src/daily-session.mjs';
import { hardReadingExpansion } from '../src/hard-reading-expansion.mjs';
import { freshHardPractice } from '../src/hard-skill-practice.mjs';
import { mockItems } from '../src/mock.mjs';
import { emptyState, grade, skills } from '../src/model.mjs';
import { questionById } from '../src/question-bank.mjs';

test('60 new original Hard reading questions are open practice with an explanation for every choice', () => {
  const counts = Object.fromEntries(Object.entries(Object.groupBy(hardReadingExpansion, item => item.skill))
    .map(([skill, rows]) => [skill, rows.length]));
  assert.deepEqual(counts, { form: 12, synthesis: 12, connections: 12, central: 6, purpose: 6, words: 6, transitions: 6 });
  assert.deepEqual(auditBank(hardReadingExpansion, { requireChoiceReasons: true }).flatMap(row => row.issues), []);
  const daily = new Set(dailyPractice.map(item => item.id));
  const mocks = new Set(mockItems.map(item => item.id));
  for (const item of hardReadingExpansion) {
    assert.equal(skills[item.skill].section, 'Reading and Writing');
    assert.equal(item.level, 'Hard');
    assert.equal(item.explanation, item.choiceReasons[item.answer]);
    assert.equal(questionById[item.id], item);
    assert.ok(daily.has(item.id) && !mocks.has(item.id));
    assert.ok(item.choices.every((_, index) => grade(item, String(index)) === (index === item.answer)));
  }
  const newIds = new Set(hardReadingExpansion.map(item => item.id));
  assert.deepEqual(reservedOverlap({
    expansion: hardReadingExpansion,
    previous: dailyPractice.filter(item => !newIds.has(item.id)),
    mocks: mockItems,
  }).filter(match => match.groups.includes('expansion')), []);
});

test('targeted and daily sessions can draw the new questions and skip previously opened ones', () => {
  const all = freshHardPractice(emptyState(), 'form');
  const item = all.find(item => item.id.startsWith('rw-hard-expansion-'));
  assert.ok(item);
  const state = { ...emptyState(), coachOpened: [item.id] };
  assert.ok(freshHardPractice(state, 'form').every(other => other.id !== item.id));
  const available = dailyPractice.filter(item => skills[item.skill].section === 'Math' ||
    item.id.startsWith('rw-hard-expansion-'));
  const mix = dailyMix(available, state, ['form'], '2026-12-01');
  const reading = mix.items.filter(item => skills[item.skill].section === 'Reading and Writing');
  assert.equal(reading.length, 4);
  assert.ok(reading.every(question => question.id.startsWith('rw-hard-expansion-') && question.id !== item.id));
});
