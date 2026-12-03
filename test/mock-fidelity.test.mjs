import assert from 'node:assert/strict';
import test from 'node:test';
import { advancedMockReading, advancedReading, mockContextReading } from '../src/advanced-reading.mjs';
import { auditBank } from '../src/content-quality.mjs';
import { dailyPractice } from '../src/daily-bank.mjs';
import { mockAudit } from '../src/mock-audit.mjs';
import { isTrial, mockBank, mockExposureKey, mockSections, previousMockExposure } from '../src/mock.mjs';
import { emptyState, validateState } from '../src/model.mjs';
import { unseenQuestionFamilies } from '../src/question-families.mjs';
import { readBluebookSummary } from '../src/report-import.mjs';
import { testDayReport } from '../src/test-day.mjs';
import { conditions } from '../src/test-day-details.mjs';

test('both revised mocks preserve scored blueprint and trial identity and use mixed difficulty', () => {
  assert.ok(mockAudit().every(row => row.sequenceOkay && row.mixed && !row.misses.length));
  const mean = items => items.reduce((n, item) => n + ({ Easy: 0, Medium: 1, Hard: 2 }[item.level]), 0) / items.length;
  for (const form of ['a', 'b']) {
    for (const section of ['reading', 'math']) {
      const bank = mockBank(form);
      const [core, lower, upper] = [section + '1', section + '2Lower', section + '2Upper'].map(key => mean(bank[key]));
      assert.ok(lower < core && core < upper, form + section);
      for (const key of [section + '1', section + '2Lower', section + '2Upper']) {
        assert.equal(bank[key].filter(item => isTrial(key, item.id, form)).length, 2);
        for (const item of bank[key].filter(item => item.mockTrial)) {
          assert.ok(Object.keys(mockBank(form, 3)).some(old => isTrial(old, item.id, form, 3)));
        }
      }
    }
    assert.equal(mockExposureKey(form), form + '4');
    assert.equal(mockSections({ reading: 'upper', math: 'lower' }, form, 3).flatMap(row => row.items).length, 98);
  }
  assert.equal(previousMockExposure({ ...emptyState(), mockOpened: ['b3'] }, 'b'), true);
  assert.equal(Boolean(previousMockExposure({ ...emptyState(), mockOpened: ['b'] }, 'b')), false);
  assert.deepEqual(validateState({ ...emptyState(), mockOpened: ['a4', 'b4'] }).mockOpened, ['a4', 'b4']);
});

test('advanced original reading items have explicit rationales and reserve eight items for mocks', () => {
  const reserved = [...advancedMockReading, ...mockContextReading];
  assert.deepEqual(auditBank([...advancedReading, ...reserved], { requireChoiceReasons: true }).flatMap(row => row.issues), []);
  assert.equal(reserved.length, 8);
  assert.ok(reserved.every(item => !dailyPractice.some(row => row.id === item.id)));
  for (const form of ['a', 'b']) {
    assert.ok(mockBank(form).reading1.some(item => item.prompt.includes('most nearly mean')));
    assert.ok(mockBank(form).reading2Upper.some(item => item.id.startsWith('advanced-reading-') && item.figure));
  }
});

test('mastery filters out number swaps and explicit related families across formats', () => {
  const original = { id: 'seen', skill: 'linear', family: 'inventory', prompt: 'A box has 18 blue tokens out of 27.' };
  const numberSwap = { id: 'swap', skill: 'linear', prompt: 'A box has 20 blue tokens out of 31.' };
  const rephrased = { id: 'graph', skill: 'linear', family: 'inventory', prompt: 'Read the graph to compare the tokens.' };
  const distinct = { id: 'fresh', skill: 'linear', prompt: 'What input produces an output of 6?' };
  assert.deepEqual(unseenQuestionFamilies([original, numberSwap, rephrased, distinct], [' SEEN '], { seen: original }), [distinct]);
});

test('spring 2027 auxiliary science results remain separate in score imports', () => {
  const report = 'Test Date: 2027-03-06\nTotal SAT Score\n1510\nMath Section Score\n770\nReading and Writing Section Score\n740';
  for (const field of ['Science Practices and Foundations Score: 85', '85 Science Practices and Foundations', 'Science Practices and Foundations\n85']) {
    assert.deepEqual(readBluebookSummary(report + '\n' + field), { date: '2027-03-06', total: '1510', math: '770', reading: '740' });
    assert.deepEqual(readBluebookSummary(field), {});
  }
});

test('readiness gives a testable pacing hypothesis and reports whether late blanks recur', () => {
  const official = { date: '2026-11-26', source: 'official', math: 780, reading: 700, total: 1480,
    testDay: { issues: ['rushed'], section: 'reading' } };
  const practice = { date: '2026-11-19', source: 'bluebook', form: '8', math: 780, reading: 750, total: 1530,
    comparable: true, testDay: { checks: Object.keys(conditions), issues: [] } };
  const state = { ...emptyState(), scores: [official, practice] };
  assert.equal(testDayReport(state, '2026-12-02').followUp.activity, 'reading-module');
  const checked = { ...state, readingModuleOpened: ['hard'],
    runs: [{ id: 'check', date: '2026-12-01', kind: 'reading-module', readingForm: 'hard' }],
    attempts: Array.from({length: 27}, (_, i) => ({ id: 'check-' + i, ref: 'q-' + i, date: '2026-12-01',
      fresh: true, timed: true, skill: 'words', outcome: i > 23 ? 'skipped' : 'correct' })) };
  const followUp = testDayReport(checked, '2026-12-02').followUp;
  assert.equal(followUp.activity, 'bluebook');
  assert.deepEqual(followUp.observed, { date: '2026-12-01', total: 27, blank: 3, lateBlank: 3 });
});
