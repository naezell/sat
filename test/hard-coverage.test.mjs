import assert from 'node:assert/strict';
import test from 'node:test';
import { auditBank, reservedOverlap } from '../src/content-quality.mjs';
import { dailyPractice, freshHardPractice } from '../src/daily-bank.mjs';
import { hardCoverageMath } from '../src/hard-coverage-math.mjs';
import { hardCoverageReading } from '../src/hard-coverage-reading.mjs';
import { expandedPractice } from '../src/hard-skill-practice.mjs';
import { mockItems } from '../src/mock.mjs';
import { emptyState, grade } from '../src/model.mjs';
import { questionById } from '../src/question-bank.mjs';

test('new coverage reaches the requested thin skills and stays outside mock forms', () => {
  const additions = [...hardCoverageMath, ...hardCoverageReading];
  assert.deepEqual(auditBank(additions, { requireChoiceReasons: true }).flatMap(row => row.issues), []);
  const counts = Object.groupBy(additions, item => item.skill);
  assert.deepEqual(Object.fromEntries(Object.entries(counts).map(([skill, items]) => [skill, items.length])),
    { inequalities: 4, percentages: 4, linearTwo: 4, linearFunctions: 4, central: 6, words: 6, purpose: 6 });
  assert.ok(additions.every(item => dailyPractice.some(daily => daily.id === item.id) && questionById[item.id]));
  assert.deepEqual(reservedOverlap({ additions, mock: mockItems }), []);
  const answers = [19, 12, 232, 14, 160, 45, 17.5, 18, '7/3', 6, 18, 13, 13, 9, 35, 8];
  assert.ok(hardCoverageMath.every((item, index) => grade(item, answers[index])));
  assert.ok(grade(questionById['depth-probability-1-1'], '8/23'));
  assert.ok(grade(questionById['depth-probability-1-1'], '.3478'));
});

test('targeted practice can use daily-only items and honors exposure across practice modes', () => {
  const old = new Set(expandedPractice.map(item => item.id));
  const pool = dailyPractice.filter(item => item.skill === 'central' && item.level === 'Hard' && !old.has(item.id));
  const exposed = { ...emptyState(), coachOpened: [...old], labOpened: [pool[0].id.toUpperCase()],
    attempts: [{ ref: ' ' + pool[1].id.toUpperCase() + ' ' }], pilotOpened: [pool[2].id] };
  const next = freshHardPractice(exposed, 'central');
  assert.deepEqual(next.map(item => item.id), pool.slice(3, 7).map(item => item.id));
  assert.ok(next.every(item => !item.reserved && !item.guided && !mockItems.some(mock => mock.id === item.id)));
});
