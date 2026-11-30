import { addDays, attemptFreshness } from './model.mjs';
import { isBluebookNote } from './bluebook-debrief.mjs';

export const patternLabels = {
  concept: 'Content gap', execution: 'Setup or execution', method: 'Method choice',
  pacing: 'Pacing', unknown: 'Cause still open',
};

export function pointLossPatterns(attempts, today) {
  const cutoff = addDays(today, -21);
  const groups = new Map();
  for (const entry of attemptFreshness(attempts)) {
    if (!entry.fresh || entry.trial || entry.guided || entry.date < cutoff || entry.date > today ||
        !isBluebookNote(entry)) continue;
    const miss = entry.outcome === 'miss';
    const guess = entry.outcome === 'guess';
    if (!miss && !guess && !entry.slow) continue;
    const category = entry.cause === 'setup' ? 'execution' :
      Object.hasOwn(patternLabels, entry.cause) ? entry.cause : entry.slow ? 'pacing' : 'unknown';
    const key = category + '/' + entry.skill;
    const row = groups.get(key) ?? { category, skill: entry.skill, entries: [], misses: 0, guesses: 0, slow: 0 };
    row.entries.push(entry);
    row.misses += Number(miss);
    row.guesses += Number(guess);
    row.slow += Number(!miss && !guess && entry.slow);
    groups.set(key, row);
  }
  return [...groups.values()].sort((a, b) => b.entries.length - a.entries.length || b.misses - a.misses ||
    b.entries.at(-1).date.localeCompare(a.entries.at(-1).date));
}

export function nextMethodRepair(patterns, canCompare) {
  return patterns.find(row => row.category === 'method' && row.entries.length >= 2 &&
    row.entries.some(entry => !entry.repairedOn) && canCompare(row.skill));
}

export function markMethodPractice(attempts, items, date) {
  const complete = new Set(items.filter(item => item.outcome !== 'skipped').map(item => item.ref));
  const skills = new Set(items.filter(item => item.topic === 'repair' && item.pair.every(id => complete.has(id)))
    .map(item => item.skill));
  return attempts.map(entry => isBluebookNote(entry) && entry.cause === 'method' && skills.has(entry.skill) &&
    !entry.repairedOn && entry.date >= addDays(date, -21) && entry.date <= date ?
    { ...entry, repairedOn: date } : entry);
}

export function markProofPractice(attempts, items, date) {
  if (!items.length || items.some(item => item.outcome === 'skipped')) return attempts;
  const skill = items[0].skill;
  return attempts.map(entry => isBluebookNote(entry) && entry.skill === skill && !entry.repairedOn &&
    (entry.outcome === 'miss' || entry.outcome === 'guess') && entry.cause !== 'pacing' &&
    entry.date >= addDays(date, -21) && entry.date <= date ? { ...entry, repairedOn: date } : entry);
}
