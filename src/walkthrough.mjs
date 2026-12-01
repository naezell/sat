import { addDays, skills } from './model.mjs';

export const firstSession = started => ({
  started, skipBaseline: false, diagnosticId: '', skill: '', repairId: '', due: '', lastRetestId: '', completed: '', openedRetests: [],
});

export function walkthroughPhase(state, today) {
  const walk = state.walkthrough;
  if (!walk) return 'intro';
  if (walk.completed) return 'complete';
  if (!state.scores.length && !walk.skipBaseline) return 'baseline';
  if (!walk.diagnosticId) return 'diagnostic';
  if (!walk.repairId) return 'repair';
  return walk.due > today ? 'waiting' : 'retest';
}

export function diagnosticFocus(attempts, supported) {
  const evidence = new Map();
  for (const attempt of attempts) {
    if (!supported.has(attempt.skill) || attempt.outcome === 'skipped') continue;
    const entry = evidence.get(attempt.skill) ?? { skill: attempt.skill, misses: 0, guesses: 0, slow: 0, priority: 0 };
    if (attempt.outcome === 'miss') {
      entry.misses++;
      entry.priority += attempt.confidence === 'high' ? 4 : 3;
    } else if (attempt.outcome === 'guess' || attempt.confidence === 'low') {
      entry.guesses++;
      entry.priority += 2;
    } else if (attempt.slow || attempt.seconds >= 120) {
      entry.slow++;
      entry.priority++;
    }
    evidence.set(attempt.skill, entry);
  }
  return [...evidence.values()].filter(entry => entry.priority > 0)
    .sort((a, b) => b.priority - a.priority || skills[a.skill].label.localeCompare(skills[b.skill].label))[0] ?? null;
}

export function walkthroughReason(attempts, focus) {
  const item = diagnosticFocus(attempts, new Set([focus]));
  if (!item) return 'Use this as a stretch check on a core skill.';
  const reasons = [];
  if (item.misses) reasons.push(item.misses + (item.misses === 1 ? ' miss' : ' misses'));
  if (item.guesses) reasons.push(item.guesses + (item.guesses === 1 ? ' low-confidence answer' : ' low-confidence answers'));
  if (item.slow) reasons.push(item.slow + (item.slow === 1 ? ' slow correct answer' : ' slow correct answers'));
  return 'Your diagnostic showed ' + reasons.join(' and ') + ' on this skill.';
}

const verified = (attempt, focus) => attempt?.skill === focus && attempt.fresh &&
  !attempt.guided && attempt.outcome === 'correct' && ['medium', 'high'].includes(attempt.confidence);

export function advanceWalkthrough(state, stage, id, attempts, today, supported) {
  const walk = state.walkthrough;
  if (!walk || walkthroughPhase(state, today) !== stage) return walk;
  if (stage === 'diagnostic' && attempts.some(attempt => attempt.outcome !== 'skipped')) {
    const focus = diagnosticFocus(attempts, supported)?.skill ??
      attempts.find(attempt => supported.has(attempt.skill) && attempt.outcome !== 'skipped')?.skill ?? [...supported][0];
    return focus ? { ...walk, diagnosticId: id, skill: focus } : walk;
  }
  if (stage === 'repair' && attempts.some(attempt => attempt.skill === walk.skill && attempt.outcome !== 'skipped')) {
    return { ...walk, repairId: id, due: addDays(today, 2) };
  }
  if (stage === 'retest') {
    const check = attempts.find(attempt => attempt.skill === walk.skill && attempt.outcome !== 'skipped');
    if (!check || !check.fresh || check.guided) return walk;
    return { ...walk, lastRetestId: check.id, ...(verified(check, walk.skill) ?
      { completed: today } : { due: addDays(today, 2) }) };
  }
  return walk;
}

export function pickWalkRetest(items, history, skill, opened = []) {
  const seen = new Set([...history.map(entry => entry.ref), ...opened].map(ref => ref.trim().toLowerCase()));
  return items.find(item => item.skill === skill && !seen.has(item.id.toLowerCase()));
}
