import assert from 'node:assert/strict';
import test from 'node:test';
import { auditBank } from '../src/content-quality.mjs';
import { mockBank, mockRevision } from '../src/mock.mjs';
import { questionBank, questionById, wrongChoiceReason } from '../src/question-bank.mjs';

test('every multiple-choice practice item in the app passes the full choice-explanation audit', () => {
  const items = questionBank.filter(item => item.choices);
  assert.ok(items.length >= 1018);
  assert.deepEqual(auditBank(items, { requireChoiceReasons: true }).filter(row => row.issues.length)
    .map(({ item, issues }) => [item.id, issues]), []);
  for (const item of items) {
    assert.equal(questionById[item.id], item);
    assert.equal(item.choiceReasons[item.answer], item.explanation, item.id);
    assert.equal(wrongChoiceReason(item, item.answer), undefined, item.id);
    assert.equal(wrongChoiceReason(item, ''), undefined, item.id);
    assert.equal(wrongChoiceReason(item, item.choices.length), undefined, item.id);
    for (const index of item.choices.keys()) {
      if (index !== item.answer) assert.equal(wrongChoiceReason(item, String(index)), item.choiceReasons[index], item.id);
    }
  }
});

test('item explanations and choice reasons identify options by content', () => {
  const items = new Set(questionBank);
  for (let revision = 1; revision <= mockRevision; revision++) {
    for (const form of ['a', 'b']) {
      for (const item of Object.values(mockBank(form, revision)).flat()) items.add(item);
    }
  }
  const position = /\b(?:first|second|third|fourth|last)\s+(?:statement|option|finding|choice|answer)\b|\bchoice\s+[A-D]\b/i;
  const hits = [...items].flatMap(item => [item.explanation, ...(item.choiceReasons ?? [])]
    .filter(reason => position.test(reason))
    .map(reason => `${item.id}: ${reason}`));
  assert.deepEqual([...new Set(hits)], []);
});

test('shared mock variants and the two-choice precision drills resolve reasons after answer shuffling', () => {
  const fallback = questionById['mock-b-reading-lower-24'];
  assert.match(wrongChoiceReason(fallback, fallback.choices.indexOf('Instead,')), /added.*rather than replacing/);
  const numeric = questionById['mock-b-math-core-8'];
  assert.match(wrongChoiceReason(numeric, numeric.choices.indexOf('20')), /60 meters/);
  const precision = questionById['precision-distractor-3'];
  assert.equal(precision.choices.length, 2);
  assert.match(wrongChoiceReason(precision, '0'), /difference directly compares/);
  assert.equal(wrongChoiceReason(precision, '1'), undefined);
});
