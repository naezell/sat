import { bluebookTrend } from './model.mjs';

export function completeScore(score) {
  const math = score.math ?? (score.total != null && score.reading != null ? score.total - score.reading : null);
  const reading = score.reading ?? (score.total != null && score.math != null ? score.total - score.math : null);
  return { ...score, math, reading, total: score.total ?? (math != null && reading != null ? math + reading : null) };
}

export function scoreBenchmarks(scores, today) {
  const chronological = scores.filter(row => row.date <= today).toReversed().sort((a, b) => b.date.localeCompare(a.date));
  const official = chronological.find(row => row.source === 'official');
  const bluebook = bluebookTrend(chronological.toReversed()).filter(row => {
    const score = completeScore(row);
    return score.math != null && score.reading != null;
  }).at(-1);
  const practice = chronological.find(row => row.source === 'bluebook');
  return { official: official ? completeScore(official) : null,
    bluebook: bluebook ? completeScore(bluebook) : null,
    practice: !bluebook && practice ? completeScore(practice) : null };
}

export function sectionGoals(state) {
  const math = state.mathGoal ?? Math.round(state.goal / 20) * 10;
  return { math, reading: state.goal - math };
}
