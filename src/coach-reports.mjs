import { addDays, attemptFreshness, bluebookTrend, getReviews, skills } from './model.mjs';
import { bluebookFormKey } from './bluebook-debrief.mjs';

const ordered = (rows, today) => attemptFreshness(rows.filter(row => row.date <= today));
const strong = row => row.outcome === 'correct' && row.confidence !== 'low';
const independent = row => row.fresh && !row.guided && !row.trial;
const fragile = row => ['miss', 'guess', 'help'].includes(row.outcome) || (row.outcome === 'correct' && row.confidence === 'low');

export function confidencePatterns(attempts, today) {
  const bySkill = new Map();
  for (const row of ordered(attempts, today).filter(row => independent(row) && row.date >= addDays(today, -20))) {
    if (row.outcome === 'skipped' || row.confidence === 'unknown') continue;
    const stat = bySkill.get(row.skill) ?? { skill: row.skill, high: 0, highMiss: 0, low: 0, lowCorrect: 0 };
    stat.high += Number(row.confidence === 'high');
    stat.highMiss += Number(row.confidence === 'high' && row.outcome === 'miss');
    stat.low += Number(row.confidence === 'low');
    stat.lowCorrect += Number(row.confidence === 'low' && ['correct', 'guess'].includes(row.outcome));
    bySkill.set(row.skill, stat);
  }
  return [...bySkill.values()].filter(row => row.highMiss || row.lowCorrect)
    .sort((a, b) => b.highMiss - a.highMiss || b.lowCorrect - a.lowCorrect);
}

export function weeklyReview(state, today) {
  const since = addDays(today, -6);
  const timeline = ordered(state.attempts, today);
  const recent = timeline.filter(row => row.date >= since && independent(row));
  const previous = timeline.filter(row => row.date < since && row.date >= addDays(since, -7) && independent(row));
  const focus = new Map();
  for (const attempt of [...previous, ...recent].filter(fragile)) {
    const key = attempt.skill + '/' + (attempt.cause || '');
    const row = focus.get(key) ?? { skill: attempt.skill, cause: attempt.cause || '', thisWeek: 0, lastWeek: 0 };
    row[attempt.date >= since ? 'thisWeek' : 'lastWeek']++;
    focus.set(key, row);
  }
  const transfer = recent.filter(row => row.transferCheck && row.timed).map(row => ({ skill: row.skill, date: row.date, held: strong(row) }));
  const official = state.scores.filter(row => row.source === 'official' && row.date <= today).sort((a, b) => a.date.localeCompare(b.date)).at(-1);
  const bluebook = bluebookTrend(state.scores.filter(row => row.date <= today)).at(-1);
  return {
    since, today, patterns: [...focus.values()].filter(row => row.thisWeek >= 2 || row.lastWeek >= 2)
      .sort((a, b) => b.thisWeek - a.thisWeek || b.lastWeek - a.lastWeek),
    transfer, reviews: getReviews(timeline, state.retestDates), official, bluebook,
  };
}

function approach(row) {
  if (row.diagnosis) return row.alternate ? 'Alternate first-step explanation' : 'First-step diagnosis';
  if (row.guided && row.ref.startsWith('read-proof-guided-')) return 'Guided evidence and distractor practice';
  if (row.guided && row.ref.startsWith('lesson-')) return 'Worked lesson';
  if (row.guided && row.ref.startsWith('teach-')) return 'Guided misconception practice';
  if (row.repairedOn) return 'Mistake review and prevention cue';
  return '';
}

export function plateauReport(state, today) {
  const rows = ordered(state.attempts, today).filter(row => row.fresh && !row.trial && row.date >= addDays(today, -34));
  const grouped = new Map();
  for (const row of rows) {
    const items = grouped.get(row.skill) ?? [];
    items.push(row);
    grouped.set(row.skill, items);
  }
  const result = [];
  for (const [skill, list] of grouped) {
    const approaches = new Map();
    for (const row of list) {
      const name = approach(row);
      if (!name || row.outcome === 'skipped') continue;
      const date = row.repairedOn || row.date;
      if (date <= today) approaches.set(name, { name, date, cue: row.cue || '' });
      if (!row.alternate && row.alternateReviewedOn && row.alternateReviewedOn <= today) {
        const alternate = 'Alternate first-step explanation';
        approaches.set(alternate, { name: alternate, date: row.alternateReviewedOn, cue: '' });
      }
    }
    if (approaches.size < 2) continue;
    const latest = [...approaches.values()].map(row => row.date).sort().at(-1);
    const attempts = list.filter(row => independent(row) && row.timed && row.date > latest);
    const lastSuccess = attempts.findLastIndex(strong);
    const misses = attempts.slice(lastSuccess + 1).filter(fragile);
    if (new Set(misses.map(row => row.date)).size < 2) continue;
    result.push({ skill, skillLabel: skills[skill].label, approaches: [...approaches.values()],
      remaining: misses.map(row => ({ date: row.date, outcome: row.outcome, cause: row.cause || '', cue: row.cue || '' })) });
  }
  return result;
}

const exposureRank = { fresh: 0, opened: 1, completed: 2 };
export function formInventory(state, today) {
  const items = new Map();
  function record(form, status, date) {
    const key = bluebookFormKey(form);
    if (!key || date > today) return;
    const prior = items.get(key);
    if (prior && (exposureRank[prior.status] > exposureRank[status] ||
      (prior.status === status && date < prior.date))) return;
    items.set(key, { form, status, date });
  }
  for (const row of state.officialForms ?? []) record(row.form, row.status, row.date);
  for (const row of state.attempts) {
    const form = row.ref.match(/^Bluebook\s*[·:]\s*(.+?),\s*(?:Math|Reading and Writing)\s*Module\s*[12]\s*,/i)?.[1];
    if (form) record(form, 'opened', row.date);
  }
  for (const row of state.scores) if (row.source === 'bluebook') record(row.form, 'completed', row.date);
  return [...items.values()].sort((a, b) => a.form.localeCompare(b.form, undefined, { numeric: true }));
}
