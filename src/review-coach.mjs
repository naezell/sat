import { addDays, skills } from './model.mjs';

// Never consult correctness to select a blind second pass. Include a neutral
// comparison question when flags/uncertainty don't cover the whole set.
export function blindSample(rows) {
  const eligible = rows.filter(row => row.timed && !row.trial && !row.guided && !row.hintsUsed);
  const priority = eligible.filter(row => row.slow || row.confidence === 'low' || !row.answer);
  const others = eligible.filter(row => !priority.includes(row));
  const picks = priority.slice(0, 3);
  if (others.length) picks.push(others[Math.floor(others.length / 2)]);
  for (const row of eligible) if (picks.length < 3 && !picks.includes(row)) picks.push(row);
  return eligible.filter(row => picks.includes(row));
}

export function secondLook(row) {
  if (typeof row.blindCorrect !== 'boolean') return '';
  const first = ['correct','guess'].includes(row.outcome);
  if (first) return row.blindCorrect ? 'Correct both times. Keep the method you can explain.' :
    'Right under time, missed on review. Look for evidence before changing an answer.';
  return row.blindCorrect ? 'Solved without the clock. Check whether timing or setup got in the way.' :
    'Still unresolved. Try the worked example and check the first step.';
}

// Self-recalls schedule instruction only. They never count as independent attempts.
export function cardSchedule(state, today) {
  const deck = Object.keys(skills).map(skill => {
    const reviews = (state.cardReviews ?? []).filter(row => row.skill === skill && row.date <= today)
      .sort((a,b) => a.date.localeCompare(b.date));
    const last = reviews.at(-1);
    let streak = 0;
    for (const review of reviews) streak = review.correct ? streak + 1 : 0;
    const struggle = state.attempts.filter(row => row.skill === skill && !row.trial && row.date <= today &&
      (!last || row.date > last.date) && (row.outcome !== 'correct' || row.confidence === 'low' || row.slow));
    const due = struggle.length ? today : last ? addDays(last.date, [1,2,4,7,14,30][Math.min(5,streak)]) : null;
    return {skill,due,errors:struggle.length,reviewed:last?.date === today};
  });
  return deck.sort((a,b) => b.errors - a.errors || (a.due ?? 'z').localeCompare(b.due ?? 'z'));
}

// Keep both sections at SAT pace inside the daily ten-minute slot, retaining
// reserved retests and the adaptive stretch question when present.
export function dailySelection(items, plan) {
  const roles = new Map(plan?.map(row => [row.item.id, row]));
  const chosen = new Set();
  for (const section of ['Math','Reading and Writing']) {
    const group = items.filter(item => skills[item.skill].section === section);
    const priority = item => {
      const row = roles.get(item.id);
      return row?.role === 'retest' ? 3 : row?.coverage ? 2 : row?.role === 'stretch' ? 1 : 0;
    };
    group.sort((a,b) => priority(b) - priority(a));
    for (const item of group.slice(0,3)) chosen.add(item);
  }
  return items.filter(item => chosen.has(item));
}
