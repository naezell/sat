import { addDays, attemptFreshness, bluebookTrend, skills, causes } from './model.mjs';

const hints = {
  setup: 'Write the requested quantity or claim before setting up the problem.',
  execution: 'Check the final quantity, signs, units, and restrictions against the prompt.',
  method: 'Compare two ways to start, then use the faster one you can verify.',
  pacing: 'Practice flagging a time sink and returning after the first pass.',
  concept: 'Study a worked example, close it, and solve a different problem independently.',
  unsure: 'Explain your reasoning without looking at the solution, then check it on a fresh item.',
  untagged: 'Open a missed question and identify the first step where your reasoning went off track.',
};
const labels = { ...causes, unsure: 'Correct but unsure', untagged: 'Miss with cause still unknown' };
const issueToCause = { target: 'execution', sign: 'execution', entry: 'execution', boundary: 'execution',
  scope: 'setup', relationship: 'setup' };
const paceToCause = { checking: 'execution', calculator: 'method', evidence: 'setup' };

export function readinessReport(state, today) {
  const trend = bluebookTrend(state.scores.filter(row => row.date <= today));
  const latest = trend.at(-1);
  const best = [...trend].reverse().sort((a, b) => b.total - a.total)[0];
  const split = latest && latest.math !== null && latest.reading !== null ?
    [['Math', latest.math, state.goal - latest.reading], ['Reading and Writing', latest.reading, state.goal - latest.math]]
      .map(([section, score, ifOtherHolds]) => ({ section, score, gain: Math.max(0, Math.min(800, ifOtherHolds) - score),
        needsBoth: ifOtherHolds > 800 })) : [];
  const evidence = new Map();
  for (const row of attemptFreshness(state.attempts)) {
    if (row.date < addDays(today, -20) || row.date > today || !row.fresh || row.guided || row.trial) continue;
    const isMiss = row.outcome === 'miss' || row.outcome === 'skipped';
    const unsure = row.outcome === 'guess' || row.outcome === 'correct' && row.confidence === 'low';
    const cause = row.cause || issueToCause[row.checkIssue] || paceToCause[row.paceNote] || row.paceNote ||
      (unsure ? 'unsure' : row.outcome === 'skipped' && row.timed ? 'pacing' : isMiss ? 'untagged' : '');
    if ((!isMiss && !unsure && cause !== 'pacing') || !Object.hasOwn(hints, cause)) continue;
    const section = skills[row.skill].section;
    const key = section + '/' + cause;
    const pattern = evidence.get(key) ?? { section, cause, label: labels[cause], cue: hints[cause], misses: 0, records: [] };
    pattern.misses += Number(isMiss);
    pattern.records.push({ ref: row.ref, date: row.date, skill: row.skill });
    evidence.set(key, pattern);
  }
  const priorities = [...evidence.values()].sort((a, b) => b.records.length - a.records.length || b.misses - a.misses).slice(0, 2);
  return { latest, best, recent: trend.slice(-4).reverse(), gap: latest ? Math.max(0, state.goal - latest.total) : null, split, priorities };
}
