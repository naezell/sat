import assert from 'node:assert/strict';
import test from 'node:test';
import { emptyState, grade, skills, validateState } from '../src/model.mjs';
import { mockBank, mockBreakdown, mockExposureKey, mockFormIds, mockRevision, mockSections,
  openedMockBank, previousMockExposure, routeModule } from '../src/mock.mjs';
import { mockAudit, freshMockComparison } from '../src/mock-audit.mjs';
import { questionBank, questionById } from '../src/question-bank.mjs';
import { auditBank } from '../src/content-quality.mjs';
import { mergeBackups } from '../src/sync-tools.mjs';
import { dailyPractice } from '../src/daily-bank.mjs';

function fitsEntry(item) {
  const n = Math.abs(item.answer);
  const fits = s => s.length <= 5 && grade(item, (item.answer < 0 ? '-' : '') + s);
  if (fits(String(n))) return true;
  for (let digits = 1; digits <= 4; digits++) {
    const scale = 10 ** digits;
    for (const x of [n, Math.floor(n * scale) / scale]) {
      const s = x.toFixed(digits);
      if (fits(s) || fits(s.replace(/^0\./, '.'))) return true;
    }
  }
  for (let d = 2; d < 1000; d++) if (fits(Math.round(n * d) + '/' + d)) return true;
  return false;
}

test('all bank items have distinct stems, valid metadata, explanations and enterable answers', () => {
  const errors = auditBank(questionBank, { requireChoiceReasons: true })
    .filter(row => row.issues.length).map(row => [row.item.id, row.issues]);
  assert.deepEqual(errors, []);
  assert.deepEqual(questionBank.filter(i => !i.choices && !fitsEntry(i)).map(i => i.id), []);
});

test('all four forms meet domain and item counts, branch independently and exclude trials', () => {
  assert.deepEqual(mockFormIds, ['a', 'b', 'c', 'd']);
  const reserved = new Set(dailyPractice.map(i => i.id));
  for (const row of mockAudit()) {
    assert.deepEqual(row.misses, [], JSON.stringify(row));
    assert.ok(row.mixed && row.sequenceOkay);
  }
  for (const form of mockFormIds) {
    const bank = mockBank(form);
    assert.equal(openedMockBank(mockExposureKey(form)), bank);
    for (const [key, items] of Object.entries(bank)) {
      assert.equal(items.filter(i => i.mockTrial).length, 2);
      assert.equal(items.length, key.startsWith('math') ? 22 : 27);
      for (const i of items) {
        assert.ok(!reserved.has(i.id), i.id);
        reserved.add(i.id);
        assert.equal(questionById[i.id].answer, i.answer);
        assert.equal(skills[i.skill].section, key.startsWith('math') ? 'Math' : 'Reading and Writing');
        if (key.startsWith('reading')) {
          const length = i.passage.trim().split(/\s+/).length;
          assert.ok(length >= 25 && length <= 150, i.id + ' ' + length);
        }
      }
    }
    for (const [key, threshold] of [['reading1', 18], ['math1', 14]]) {
      const items = bank[key];
      const score = n => Object.fromEntries([...items.filter(i => i.mockTrial),
        ...items.filter(i => !i.mockTrial).slice(0, n)].map(i => [i.id, String(i.answer)]));
      assert.equal(routeModule(key, score(threshold - 1), form), 'lower');
      assert.equal(routeModule(key, score(threshold), form), 'upper');
      const mean = rows => rows.reduce((sum, i) => sum + ['Easy','Medium','Hard'].indexOf(i.level), 0) / rows.length;
      const prefix = key.slice(0, -1);
      assert.ok(mean(bank[prefix + '2Lower']) < mean(items) && mean(items) < mean(bank[prefix + '2Upper']));
    }
    for (const reading of ['lower','upper']) for (const math of ['lower','upper']) {
      const routes = { reading, math };
      const rows = mockSections(routes, form).flatMap(m => m.items);
      assert.equal(new Set(rows.map(i => i.id)).size, 98);
      const attempts = rows.map(i => ({ question: i.id, outcome: i.mockTrial ? 'miss' : 'correct' }));
      const result = mockBreakdown(routes, attempts, form);
      assert.deepEqual(result.modules.map(m => m.correct), [25, 25, 20, 20]);
    }
  }
});

test('C and D retain separate exposure and fresh reports through backup and merge', () => {
  function backup(form) {
    const mock = { reading: 'upper', math: 'lower' };
    const date = '2026-12-18';
    const run = { id: 'run-' + form, date, title: 'Mock', kind: 'mock', total: 90, correct: 0,
      flagged: 0, flaggedCorrect: 0, recovered: 0, mock, mockForm: form, mockRevision };
    const attempts = mockSections(mock, form).flatMap(m => m.items).map(i => ({
      id: run.id + '-' + i.id, date, skill: i.skill, ref: i.id, level: i.level,
      outcome: 'skipped', seconds: 0, timed: true, trial: i.mockTrial, fresh: true,
    }));
    return validateState(JSON.parse(JSON.stringify({ ...emptyState(), runs: [run], attempts,
      mockOpened: [mockExposureKey(form)] })));
  }
  const c = backup('c');
  assert.ok(previousMockExposure(c, 'c'));
  assert.ok(!previousMockExposure(c, 'd'));
  const merged = mergeBackups(c, backup('d'));
  assert.deepEqual(merged.runs.map(r => r.mockForm).sort(), ['c', 'd']);
  assert.deepEqual(merged.mockOpened.sort(), ['c4', 'd4']);
  assert.deepEqual(freshMockComparison(merged).map(r => r.blank), [27,27,22,22,27,27,22,22]);
});

// Independent solutions by module, separate from the authors’ shuffling code.
// Text fragments identify a single option. Numeric solutions also cover SPRs.
const solved = {
  c: {
    reading: ['CDABDBACADBDACDCABDACBDBACB','BCDACBACDBACDACDBACBDACDBAB','DABDACBCADCABDCBABDCACDABCB'],
    math: [
      [8,12,'7u² − 17u',42,18,'halved every 3',6,64,-3,5.5,7,10,-23,0.8,40,'10π',33,'13/33',8,-13.5,16,5],
      [12,88,'7a² + 4a',9,'(−2, 13)',18,22,-2,25,18,272,'v¹²',6,'(x − 7)²',60.8,'17 + 4g ≤ 54',6,'Plot H',-2,75,29,'Fourth'],
      [6000,18,20,'30%','y = −x/2 − 1','3t³',18.5,21,'(−7, 12)',12,90,49,45,-6,28,-24,6,'r = 3s/2',28,'average growth among the seedlings in the study',32,8],
    ],
  },
  d: {
    reading: ['CADBBDBAABCDACACCBACDBBDACD','DCDBDABBAADBDCAACDBABCCBDCA','DACBCACCDBCDBDDBACDABADBABC'],
    math: [
      ['4x − 5y = 20',62,15,13,5.5,3,'4.50 + 2.75m',2800,16,'May 11','a + b = 17 and 4a + 6b = 90',3750,'z√z',11,'(23 − x)/5',96,'320(1/2)^(t/6)','48%',6,1,24,65],
      [34,14,7,20,35,'5u + 10',9,'−7 and 3','13/20',24,4,'0 < m ≤ 25','3x − 2','y = 2x² − 7x + 9',15,3.5,3,'greater than 27',5,'64π',30,'5 and 6'],
      [8,12,3,'1/5','2y = x + 5','13w − w²',21,5,14,'23 minutes',-16,14,15,-24,120,'15t + 30',48,'21 ≤ n ≤ 36','F(t + 4)',36.6,6,8],
    ],
  },
};

test('independent solution records agree with all 294 new mock questions', () => {
  for (const [form, solutions] of Object.entries(solved)) {
    const bank = mockBank(form);
    for (const [m, suffix] of ['1','2Lower','2Upper'].entries()) {
      const verbal = bank['reading' + suffix];
      assert.equal(verbal.map(q => 'ABCD'[q.answer]).join(''), solutions.reading[m]);
      bank['math' + suffix].forEach((q, i) => {
        const value = solutions.math[m][i];
        const actual = q.choices?.[q.answer] ?? q.answer;
        if (typeof value === 'number') assert.equal(Number(String(actual).replace('−','-')), value, q.id);
        else if (q.choices.includes(value)) assert.equal(actual, value, q.id);
        else assert.deepEqual(q.choices.filter(s => s.includes(value)), [actual], q.id);
      });
    }
  }
});
