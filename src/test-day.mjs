import { addDays, bluebookTrend } from './model.mjs';

import { qualifies } from './test-day-details.mjs';

const sectionScore = (row, section) => row?.[section] ?? (Number.isInteger(row?.total) &&
  Number.isInteger(row[section === 'math' ? 'reading' : 'math']) ?
  row.total - row[section === 'math' ? 'reading' : 'math'] : null);
const delta = (left, right) => Number.isInteger(left) && Number.isInteger(right) ? left - right : null;
const compare = (official, practice) => ({
  total: delta(official?.total, practice.total),
  math: delta(sectionScore(official, 'math'), sectionScore(practice, 'math')),
  reading: delta(sectionScore(official, 'reading'), sectionScore(practice, 'reading')),
});

export function testDayReport(state, today) {
  const scores = state.scores.filter(row => row.date <= today);
  const verified = bluebookTrend(scores).filter(row => qualifies(row.testDay));
  const recent = verified.slice(-2).reverse();
  const official = scores.filter(row => row.source === 'official').reverse()
    .sort((a, b) => b.date.localeCompare(a.date))[0];
  // Pair a real sitting only with earlier full benchmarks within the preceding six weeks.
  const matched = official ? verified.filter(row => row.date < official.date && row.date >= addDays(official.date, -42))
    .slice(-2).reverse().map(row => ({ row, differences: compare(official, row) })) : [];
  const debrief = [official, ...scores.filter(row => row.source === 'bluebook').reverse()
    .sort((a, b) => b.date.localeCompare(a.date))].filter(row => row?.testDay?.issues.length)
    .sort((a, b) => b.date.localeCompare(a.date))[0];
  const reported = debrief?.testDay.section;
  const differences = matched[0]?.differences;
  const section = ['math', 'reading'].includes(reported) ? reported :
    differences?.math < 0 && (differences.reading === null || differences.math < differences.reading) ? 'math' :
    differences?.reading < 0 && (differences.math === null || differences.reading < differences.math) ? 'reading' : '';
  const issues = debrief?.testDay.issues ?? [];
  const cue = issues.includes('device') ? 'Run Bluebook’s device and exam setup before your next rehearsal.' :
    issues.includes('stuck') || issues.includes('rushed') ? 'Use a recovery sprint to rehearse moving on, returning, and checking the answer you changed.' :
    issues.includes('focus') ? 'Rehearse both sections in one sitting, with the scheduled break, and note the first module where focus faded.' :
    issues.includes('nerves') ? 'Before the next timed rehearsal, choose a brief reset and one first move you can return to if you get stuck.' :
    matched.length ? 'Review the section results and choose one recurring mistake to check again on fresh official questions.' :
    'Take an unused Bluebook form under test-day conditions and save the result.';
  return { official, recent, matched, atGoal: recent.length === 2 && recent.every(row => row.total >= state.goal),
    excluded: scores.filter(row => row.source === 'bluebook').length - verified.length, section, cue };
}
