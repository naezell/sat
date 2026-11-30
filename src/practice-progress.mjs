import { addDays, attemptFreshness, causes, skills } from './model.mjs';

function snapshot(rows) {
  const fresh = rows.filter(row => row.outcome !== 'skipped');
  const timed = rows.filter(row => row.timed && row.seconds > 0);
  return { total: fresh.length, correct: fresh.filter(row => row.outcome === 'correct' && row.confidence !== 'low').length,
    timed: timed.length, blanks: rows.length - fresh.length,
    seconds: timed.length ? Math.round(timed.reduce((sum, row) => sum + row.seconds, 0) / timed.length) : null };
}

export function practiceProgress(attempts, today) {
  const recent = addDays(today, -13);
  const earlier = addDays(today, -27);
  const rows = attemptFreshness(attempts).filter(row =>
    row.fresh && !row.guided && !row.trial && row.date >= earlier && row.date <= today);
  const sections = ['Math', 'Reading and Writing'].map(section => {
    const entries = rows.filter(row => skills[row.skill].section === section);
    return { section, current: snapshot(entries.filter(row => row.date >= recent)),
      previous: snapshot(entries.filter(row => row.date < recent)) };
  });
  const patterns = new Map();
  for (const row of rows.filter(row => row.date >= recent && ['miss', 'guess', 'help'].includes(row.outcome))) {
    const reason = row.cause && causes[row.cause] ? row.cause : '';
    const key = row.skill + '/' + reason;
    const pattern = patterns.get(key) ?? { skill: row.skill, cause: reason, count: 0 };
    pattern.count++;
    patterns.set(key, pattern);
  }
  return { sections, patterns: [...patterns.values()].filter(row => row.count >= 2)
    .sort((a, b) => b.count - a.count || a.skill.localeCompare(b.skill)) };
}
