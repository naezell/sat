import { addDays, attemptFreshness, domains, skills } from './model.mjs';

export const marchTest = '2027-03-06';
export const domainSignals = { focus: 'Lower on this report', watch: 'Middle on this report', strength: 'Higher on this report' };
const ranks = { focus: 0, watch: 1, strength: 2 };
const weights = { algebra: 35, advanced: 35, data: 15, geometry: 15, info: 26, craft: 28, expression: 20, conventions: 26 };

export function reportFocus(scores, today) {
  const chronological = [...scores].reverse().filter(score => score.date <= today && score.source !== 'other')
    .sort((a, b) => b.date.localeCompare(a.date) || Number(b.source === 'official') - Number(a.source === 'official'));
  const baseline = chronological[0];
  const report = chronological.find(score => Object.keys(score.domainSignals ?? {}).length);
  const total = baseline?.total ?? null;
  const math = baseline?.math ?? (total !== null && baseline?.reading ? total - baseline.reading : null);
  const reading = baseline?.reading ?? (total !== null && baseline?.math ? total - baseline.math : null);
  const section = math !== null && reading !== null && math !== reading ?
    (reading < math ? 'Reading and Writing' : 'Math') : undefined;
  const priorities = Object.entries(report?.domainSignals ?? {}).filter(([, signal]) => signal !== 'strength')
    .sort(([left, a], [right, b]) => ranks[a] - ranks[b] ||
      Number(domains[right].section === section) - Number(domains[left].section === section) ||
      weights[right] - weights[left]);
  return { baseline, report, section, priorities };
}

const independentCorrect = attempt => attempt.outcome === 'correct' && attempt.confidence !== 'low';
export const hadPacingIssue = attempt => Boolean(attempt.paceNote) || attempt.cause === 'pacing' ||
  (Number.isFinite(attempt.seconds) ? attempt.seconds >= (skills[attempt.skill].section === 'Math' ? 120 : 90) : attempt.slow);
const isEvent = attempt => ['miss', 'guess', 'help'].includes(attempt.outcome) ||
  (attempt.outcome === 'correct' && (attempt.confidence === 'low' || hadPacingIssue(attempt)));

export function skillProgress(attempts, today) {
  const records = new Map();
  for (const attempt of attemptFreshness(attempts)) {
    if (!attempt.fresh || attempt.guided || attempt.trial || attempt.date < addDays(today, -42) ||
        attempt.date > today || attempt.outcome === 'skipped') continue;
    const row = records.get(attempt.skill) ?? { skill: attempt.skill, total: 0, correct: 0, timed: 0,
      timedCorrect: 0, days: new Set(), events: 0, lastEvent: null, lastTimed: null };
    row.total++;
    row.correct += Number(independentCorrect(attempt));
    if (attempt.timed) {
      row.timed++;
      row.timedCorrect += Number(independentCorrect(attempt));
      row.days.add(attempt.date);
      row.lastTimed = attempt;
    }
    if (isEvent(attempt)) {
      row.events++;
      row.lastEvent = attempt;
    }
    records.set(attempt.skill, row);
  }
  return [...records.values()].map(({ days, ...row }) => ({
    ...row,
    timedDays: days.size,
    status: row.timed < 3 || days.size < 2 ? 'Gathering evidence' :
      row.timedCorrect / row.timed >= 0.8 && !isEvent(row.lastTimed) ?
        'Consistent in timed practice' : 'Practice again',
  })).sort((a, b) => b.events - a.events || b.total - a.total || skills[a.skill].label.localeCompare(skills[b.skill].label));
}

export function marchFocus(state, today) {
  const report = reportFocus(state.scores, today);
  const rows = skillProgress(state.attempts, today);
  const ranked = new Map(report.priorities.map(([domain], index) => [domain, index]));
  const active = rows.filter(row => row.events && row.status !== 'Consistent in timed practice');
  active.sort((a, b) => b.events - a.events ||
    (ranked.get(skills[a.skill].domain) ?? 9) - (ranked.get(skills[b.skill].domain) ?? 9) ||
    Number(skills[b.skill].section === report.section) - Number(skills[a.skill].section === report.section));
  return { ...report, rows, focus: active.slice(0, 2) };
}
