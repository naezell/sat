import { difficultyRank, readingDomainOrder } from './mock-blueprint.mjs';
import { attemptFreshness, skills } from './model.mjs';
import { isTrial, mockFormIds, mockBank, mockRevision, mockSections } from './mock.mjs';

const blueprint = {
  reading: { info: [12, 14], craft: [13, 15], expression: [8, 12], conventions: [11, 15] },
  math: { algebra: [13, 15], advanced: [13, 15], data: [5, 7], geometry: [5, 7] },
};
export const mockBlueprintUrl = 'https://satsuite.collegeboard.org/media/pdf/assessment-framework-for-digital-sat-suite.pdf';

function countBy(rows, key) {
  const counts = {};
  for (const row of rows) counts[key(row)] = (counts[key(row)] ?? 0) + 1;
  return counts;
}

export function mockAudit(attempts = [], runs = []) {
  const current = new Set(runs.filter(run => run.mockRevision === mockRevision && !run.repeated).map(run => run.id));
  const history = attemptFreshness(attempts.filter(row => current.has(row.id.slice(0, -(row.ref.length + 1)))));
  return mockFormIds.flatMap(form => Object.entries(blueprint).flatMap(([section, bounds]) =>
    ['Lower', 'Upper'].map(route => {
      const bank = mockBank(form);
      const first = section + '1';
      const second = section + '2' + route;
      const scored = [first, second].map(key => bank[key].filter(item => !isTrial(key, item.id, form)));
      const domains = countBy(scored.flat(), item => skills[item.skill].domain);
      const misses = Object.entries(bounds).filter(([key, [min, max]]) => (domains[key] ?? 0) < min || domains[key] > max)
        .map(([key]) => key);
      const moduleOneDifficulty = countBy(scored[0], item => item.level);
      const moduleTwoDifficulty = countBy(scored[1], item => item.level);
      const keyRank = item => section === 'reading' ? readingDomainOrder.indexOf(skills[item.skill].domain) : difficultyRank[item.level];
      const sequenceOkay = [bank[first], bank[second]].every(items =>
        items.every((item, index) => index === 0 || keyRank(items[index - 1]) <= keyRank(item)));
      const mixed = [moduleOneDifficulty, moduleTwoDifficulty].every(counts => Object.keys(counts).length === 3);
      const families = countBy([...bank[first], ...bank[second]].filter(item => item.family), item => item.family);
      const sharedFamilies = Object.entries(families).filter(([, count]) => count > 1).map(([family, count]) => ({ family, count }));
      const ids = new Set(scored[1].map(item => item.id));
      const observed = history.filter(row => ids.has(row.ref) && row.fresh && !row.guided && row.timed &&
        row.outcome !== 'skipped' && Number.isFinite(row.seconds)).map(row => row.seconds).sort((a, b) => a - b);
      const mid = Math.floor(observed.length / 2);
      return { form, section, route, domains, misses, sharedFamilies, moduleOneDifficulty, moduleTwoDifficulty, sequenceOkay, mixed,
        multipleChoice: scored.flat().filter(item => item.choices).length, timingSample: observed.length,
        medianSeconds: observed.length ? (observed[mid] + observed.at(-(mid + 1))) / 2 : null };
    })));
}

export function freshMockComparison(state) {
  return mockFormIds.flatMap(form => {
    const run = state.runs.filter(row => row.mockForm === form && row.mockRevision === mockRevision &&
      row.mock && !row.repeated).sort((a, b) => a.date.localeCompare(b.date)).at(-1);
    if (!run) return [];
    const attempts = new Map(state.attempts.filter(row => row.id.startsWith(run.id + '-')).map(row => [row.ref, row]));
    return mockSections(run.mock, form, mockRevision).flatMap(({ key, title, items }) => {
      if (!items.every(item => attempts.has(item.id))) return [];
      const blank = item => attempts.get(item.id).outcome === 'skipped';
      const timed = items.map(item => attempts.get(item.id).seconds).filter(Number.isInteger);
      return [{ form, date: run.date, title, blank: items.filter(blank).length,
        lateBlank: items.slice(Math.ceil(items.length * .75)).filter(blank).length,
        seconds: timed.length ? timed.reduce((sum, seconds) => sum + seconds, 0) : null,
      }];
    });
  });
}
