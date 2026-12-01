import { attemptFreshness, skills } from './model.mjs';
import { isTrial, mockBank } from './mock.mjs';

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

export function mockAudit(attempts = []) {
  const history = attemptFreshness(attempts);
  return ['a', 'b'].flatMap(form => Object.entries(blueprint).flatMap(([section, bounds]) =>
    ['Lower', 'Upper'].map(route => {
      const bank = mockBank(form);
      const first = section + '1';
      const second = section + '2' + route;
      const scored = [first, second].map(key => bank[key].filter(item => !isTrial(key, item.id, form)));
      const domains = countBy(scored.flat(), item => skills[item.skill].domain);
      const misses = Object.entries(bounds).filter(([key, [min, max]]) => domains[key] < min || domains[key] > max)
        .map(([key]) => key);
      const families = countBy([...bank[first], ...bank[second]].filter(item => item.family), item => item.family);
      const sharedFamilies = Object.entries(families).filter(([, count]) => count > 1).map(([family, count]) => ({ family, count }));
      const ids = new Set(scored[1].map(item => item.id));
      const observed = history.filter(row => ids.has(row.ref) && row.fresh && !row.guided && row.timed &&
        row.outcome !== 'skipped' && Number.isFinite(row.seconds)).map(row => row.seconds).sort((a, b) => a - b);
      const mid = Math.floor(observed.length / 2);
      return { form, section, route, domains, misses, sharedFamilies, moduleTwoDifficulty: countBy(scored[1], item => item.level),
        multipleChoice: scored.flat().filter(item => item.choices).length, timingSample: observed.length,
        medianSeconds: observed.length ? (observed[mid] + observed.at(-(mid + 1))) / 2 : null };
    })));
}
