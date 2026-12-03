import { addDays, getReviews, skills } from './model.mjs';
import { questionFamilyKeys } from './question-families.mjs';

export const masteryModelVersion = 1;
export const difficulty = { Easy: -1, Medium: 0, Hard: 1 };
export const masteryLabels = {
  exploring: 'Exploring', building: 'Building', exam_ready: 'Exam Practice Ready', verified_hard: 'Verified on a Delayed Hard Check',
};
export const expectedAccuracy = (theta, itemDifficulty) => 1 / (1 + Math.exp(itemDifficulty - theta));
export const learningRate = count => 0.45 / (1 + 0.08 * count);

export function classifyAttempt(row) {
  if (!row.fresh || row.trial || !['correct', 'guess', 'miss'].includes(row.outcome)) return null;
  const assisted = Boolean(row.guided || row.hintsUsed || row.setupShown);
  const correct = row.outcome !== 'miss';
  const onPace = row.timed && Number.isInteger(row.seconds) &&
    row.seconds <= (skills[row.skill]?.section === 'Math' ? 95 : 72);
  if (correct) {
    const clean = !assisted && onPace && row.outcome === 'correct' && ['medium', 'high'].includes(row.confidence);
    return clean ? { kind: 'clean', score: 1, correct, weight: 1 } :
      { kind: 'fragile', score: 0.65, correct, weight: assisted ? 0 : .5 };
  }
  return row.confidence === 'high'
    ? { kind: 'high_miss', score: -.15, correct, weight: assisted ? 0 : 1 }
    : { kind: 'miss', score: 0, correct, weight: assisted ? 0 : 1 };
}

export function deriveSkillMastery(state, today, lookup = {}) {
  const rows = state.attempts.filter(row => row.date <= today).sort((a, b) =>
    a.date.localeCompare(b.date) || (a.sequenceAt ?? 0) - (b.sequenceAt ?? 0) || a.id.localeCompare(b.id));
  const reviews = new Map(getReviews(rows, state.retestDates).map(row => [row.skill, row.due]));
  const diagnostic = new Set(state.runs.filter(run => !run.repeated &&
    ['diagnostic', 'reading-diagnostic', 'balanced-diagnostic'].includes(run.kind)).map(run => run.id));
  const bySkill = Object.groupBy(rows, row => row.skill);
  return Object.fromEntries(Object.keys(skills).map(skill => {
    const attempts = (bySkill[skill] ?? []).filter(row => Object.hasOwn(lookup, row.ref));
    const seed = attempts.filter(row => row.id.endsWith('-' + row.ref) &&
      diagnostic.has(row.id.slice(0, -row.ref.length - 1)) && classifyAttempt(row)?.weight);
    const first = seed[0];
    let theta = first ? (first.outcome === 'miss' ? -.25 : first.outcome === 'guess' || first.confidence === 'low' ? .1 : .25) : 0;
    let count = Number(Boolean(first)), hardStreak = 0, tier = 'exploring', readySince = '', highMisses = 0;
    const recentClean = [], hardFamilies = new Set(), exposed = new Set();
    for (const row of attempts) {
      const item = lookup[row.ref];
      if (item.skill !== skill || !Object.hasOwn(difficulty, item.level)) continue;
      const keys = questionFamilyKeys(item);
      const unrelated = keys.every(key => !exposed.has(key));
      for (const key of keys) exposed.add(key);
      const quality = classifyAttempt(row);
      if (!quality?.weight || !unrelated || row === first) continue;
      theta = Math.max(-4, Math.min(4, theta + learningRate(count) * quality.weight *
        (Number(quality.correct) - expectedAccuracy(theta, difficulty[item.level]))));
      count++;
      if (quality.kind === 'high_miss' && row.date >= addDays(today, -20)) highMisses++;
      const hard = item.level === 'Hard';
      if (hard && !quality.correct) {
        hardStreak = 0;
        if (tier === 'verified_hard') {
          tier = 'exam_ready';
          readySince = row.date;
        }
      }
      if (quality.kind === 'clean') {
        if (item.level !== 'Easy') recentClean.push(row.date);
        if (hard) {
          hardStreak++;
          hardFamilies.add(keys[0]);
          if (tier === 'exam_ready' && row.masteryRetest && row.date >= addDays(readySince, 3)) tier = 'verified_hard';
        }
      }
      if (count >= 5 && tier === 'exploring' && recentClean.filter(date => date >= addDays(row.date, -20)).length >= 3) tier = 'building';
      if (tier === 'building' && hardFamilies.size >= 2 && theta >= 1) {
        tier = 'exam_ready';
        readySince = row.date;
      }
    }
    return [skill, { theta, attemptCount: count, tier, cleanHardStreak: hardStreak,
      nextRetestDueAt: reviews.get(skill) ?? null, highMisses }];
  }));
}
