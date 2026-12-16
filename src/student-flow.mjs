import { addDays, attemptFreshness } from './model.mjs';
import { practiceExposure, rankDailySkills } from './daily-session.mjs';
import { distinctQuestionFamilies, familyFreshAttempts, unseenQuestionFamilies, questionFamilyKeys } from './question-families.mjs';

export function comebackSet(bank, state, today, lookup) {
  const ranked = rankDailySkills(state.attempts, today);
  const pool = distinctQuestionFamilies(unseenQuestionFamilies(bank.filter(item =>
    !item.guided && !item.reserved && ['Easy', 'Medium', 'Hard'].includes(item.level)), practiceExposure(state), lookup));
  const focus = ranked.find(row => row.errors && pool.filter(item => item.skill === row.skill).length >= 2)?.skill ??
    ranked.find(row => pool.filter(item => item.skill === row.skill).length >= 2)?.skill;
  const candidates = pool.filter(item => item.skill === focus);
  const target = candidates.find(item => item.level === 'Medium') ?? candidates[0];
  const follow = candidates.find(item => item !== target && item.level === 'Hard' && Boolean(item.figure) !== Boolean(target?.figure)) ??
    candidates.find(item => item !== target && item.level === 'Hard') ?? candidates.find(item => item !== target);
  const warm = pool.find(item => item.skill !== focus && item.level === 'Easy') ??
    pool.find(item => item.skill !== focus && item.level === 'Medium');
  const essentials = [warm, target, follow].filter(Boolean);
  const used = new Set(essentials.flatMap(questionFamilyKeys));
  return [...essentials, ...pool.filter(item => questionFamilyKeys(item).every(key => !used.has(key)))].slice(0, 3);
}

export function improvementRecap(state, today, lookup) {
  const end = addDays(today, -6);
  const start = addDays(today, -13);
  const samples = new Map();
  for (const row of familyFreshAttempts(attemptFreshness(state.attempts), lookup)) {
    if (row.date < start || row.date > today || !row.fresh || !row.timed || !lookup[row.ref] ||
        row.trial || row.guided || row.hintsUsed || row.setupShown || !['correct', 'miss', 'guess'].includes(row.outcome)) continue;
    const key = row.skill + '/' + lookup[row.ref].level;
    const sample = samples.get(key) ?? { skill: row.skill, level: lookup[row.ref].level, current: [], previous: [] };
    sample[row.date >= end ? 'current' : 'previous'].push(row.outcome === 'correct' && row.confidence !== 'low');
    samples.set(key, sample);
  }
  const rows = [...samples.values()].map(row => ({ ...row, current: row.current.slice(-4), previous: row.previous.slice(-4) }))
    .filter(row => row.current.length === 4 && row.previous.length === 4)
    .map(row => ({ skill: row.skill, level: row.level, current: row.current.filter(Boolean).length, previous: row.previous.filter(Boolean).length }));
  return rows.filter(row => row.current > row.previous).sort((a, b) => (b.current - b.previous) - (a.current - a.previous))[0];
}

export function withActivity(state, details, now = Date.now()) {
  const prior = state.activity?.find(row => row.id === details.id);
  if (prior && ((prior.status !== 'incomplete' && details.status === 'incomplete') ||
      Object.entries(details).every(([key, value]) => value === prior[key]))) return state;
  return { ...state, activity: [...(state.activity ?? []).filter(row => row.id !== details.id), { ...details, at: now }] };
}

export function mergeActivity(first = [], second = []) {
  const merged = new Map();
  for (const row of [...first, ...second]) {
    const old = merged.get(row.id);
    if (!old || (old.status === 'incomplete' && row.status !== 'incomplete') ||
        ((old.status === 'incomplete') === (row.status === 'incomplete') && row.at >= old.at)) merged.set(row.id, row);
  }
  return [...merged.values()].sort((a, b) => b.at - a.at).slice(0, 30);
}
