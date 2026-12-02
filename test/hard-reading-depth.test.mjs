import assert from 'node:assert/strict';
import test from 'node:test';
import { auditBank, reservedOverlap } from '../src/content-quality.mjs';
import { dailyPractice } from '../src/daily-bank.mjs';
import { hardReadingDepth } from '../src/hard-reading-depth.mjs';
import { freshHardPractice } from '../src/hard-skill-practice.mjs';
import { mockItems } from '../src/mock.mjs';
import { emptyState, skills } from '../src/model.mjs';
import { questionFigure } from '../src/question-figures.mjs';

test('new Hard Reading and Writing questions deepen four skills without using the mock bank', () => {
  const grouped = Object.groupBy(hardReadingDepth, item => item.skill);
  assert.deepEqual(Object.fromEntries(Object.entries(grouped).map(([k, v]) => [k, v.length])),
    { evidence: 8, inferences: 8, boundaries: 8, connections: 8 });
  assert.deepEqual(auditBank(hardReadingDepth, { requireChoiceReasons: true }).flatMap(row => row.issues), []);
  const ids = new Set(hardReadingDepth.map(item => item.id));
  const earlier = dailyPractice.filter(item => !ids.has(item.id));
  const active = dailyPractice.filter(item => item.level === 'Hard' && skills[item.skill].section === 'Reading and Writing');
  assert.equal(active.length, 183);
  assert.equal(active.filter(item => ids.has(item.id)).length, 32);
  assert.deepEqual(reservedOverlap({ batch: hardReadingDepth, earlier, mocks: mockItems }).filter(row => row.groups.includes('batch')), []);
  for (const [skill, items] of Object.entries(grouped)) {
    const state = { ...emptyState(), coachOpened: [...earlier.filter(item => item.skill === skill).map(item => item.id), items[0].id] };
    const next = freshHardPractice(state, skill);
    assert.equal(next.length, 4);
    assert.ok(next.every(item => items.slice(1).includes(item)));
  }
});

test('each evidence item renders accessible chart values and its keyed claim matches the data', () => {
  const rows = hardReadingDepth.filter(item => item.skill === 'evidence');
  const changes = (items, columns = [1, 2]) => items.map(row => row[columns[1]] - row[columns[0]]);
  const calculations = [
    r => changes(r),
    r => changes(r),
    r => r.map(([, plans, total]) => 100 * plans / total),
    r => [r[1][1] - r[0][1], r[3][1] - r[2][1]],
    r => [r[1][1] - r[0][1], r[3][1] - r[2][1]],
    r => { const [morning, afternoon] = [1, 2].map(i => r[1][i] - r[0][i]); return [morning, morning + afternoon]; },
    r => { const [main, print, coin] = changes(r); return [print, coin, -main, main + print + coin]; },
    r => changes(r),
  ];
  const expected = [[19, 6], [-12, 7], [35, 40], [7, 1], [6, 2], [16, 20], [24, 6, 30, 0], [14, 1]];
  for (const [index, item] of rows.entries()) {
    assert.deepEqual(calculations[index](item.figure.rows), expected[index]);
    const markup = questionFigure(item.figure);
    assert.match(markup, /<table>/);
    assert.match(markup, /scope="col"/);
    assert.match(markup, /scope="row"/);
  }
  assert.deepEqual(rows.map(row => row.choices[row.answer]), [
    'Attendance rose 19 percentage points at schools without direct service and six points at schools with it.',
    'Removing the coating lowered the reading for rough samples and raised it for smooth samples.',
    'Plans fell from 140 to 120, but their share grew from 35% to 40%.',
    'The first 200-rpm increase gains 7 grams per minute, while the last 200-rpm increase gains only 1.',
    'The diagram improves the brief version by six correct entries and the detailed version by two.',
    'Morning visits accounted for 16 of the 20 extra visits recorded in compost beds.',
    'The Print Room gained 24 visitors and the Coin Room gained six as the main gallery lost 30, leaving the combined count unchanged.',
    'At weak-signal sites, the new instrument detected 14 more calls; at strong-signal sites, it detected one more.',
  ]);
});
