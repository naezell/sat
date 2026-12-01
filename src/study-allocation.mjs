import { addDays, attemptFreshness, skills } from './model.mjs';

export const sections = ['Math', 'Reading and Writing'];

export function weekStart(date) {
  const weekday = new Date(date + 'T12:00:00Z').getUTCDay();
  return addDays(date, -((weekday + 6) % 7));
}

function sampleShare(attempts, lastDay) {
  const firstDay = addDays(lastDay, -20);
  const recent = attempts.filter(row => row.date >= firstDay && row.date <= lastDay && row.fresh &&
    row.timed && !row.guided && !row.hintsUsed && !row.setupShown && !row.trial &&
    !row.assignmentId && ['correct', 'guess', 'miss', 'skipped'].includes(row.outcome));
  const counts = sections.map(section => {
    const sample = recent.filter(row => skills[row.skill]?.section === section);
    return [sample.length, sample.filter(row => row.outcome !== 'correct' || row.confidence === 'low').length];
  });
  if (counts.some(([total]) => total < 12)) return { mathShare: .5, enough: false };
  const [math, reading] = counts.map(([total, misses]) => (misses + 2) / (total + 8));
  return { mathShare: Math.min(.7, Math.max(.3, math / (math + reading))), enough: true };
}

export function flexibleAllocation(attempts, today) {
  const monday = weekStart(today);
  const history = attemptFreshness(attempts.filter(row => row.date < monday));
  let math = .5;
  // Reconstruct a fixed allocation per calendar week from completed prior weeks.
  const earliest = addDays(monday, -56);
  for (let week = addDays(weekStart(earliest), 7); week <= monday; week = addDays(week, 7)) {
    const sample = sampleShare(history, addDays(week, -1));
    math = Math.max(math - .1, Math.min(math + .1, sample.mathShare));
  }
  return { math, reading: 1 - math };
}

export function allocatedFocus(ordered, count, state, today) {
  const monday = weekStart(today);
  const { math } = flexibleAllocation(state.attempts, today);
  const completed = state.runs.filter(row => row.date >= monday && row.date <= today && row.dailyStep?.startsWith('focus:'));
  let mathMinutes = 0;
  let totalMinutes = 0;
  for (const row of completed) {
    // A legacy guided block lacks timing. Count it as one nominal block.
    const minutes = row.studySeconds > 0 ? row.studySeconds / 60 : 8;
    totalMinutes += minutes;
    if (skills[row.dailyStep.slice(6)]?.section === sections[0]) mathMinutes += minutes;
  }
  const remaining = [...ordered];
  const selected = [];
  while (selected.length < count && remaining.length) {
    const projected = totalMinutes + 8;
    const mathNeed = math * projected - mathMinutes;
    const section = mathNeed >= projected - totalMinutes - mathNeed ? sections[0] : sections[1];
    // Preserve the highest-ranked skill for the first slot when targeting a tie.
    const index = Math.abs(mathNeed - 4) < 1e-8 ? 0 :
      Math.max(0, remaining.findIndex(skill => skills[skill].section === section));
    const [skill] = remaining.splice(index, 1);
    selected.push(skill);
    totalMinutes += 8;
    if (skills[skill].section === sections[0]) mathMinutes += 8;
  }
  return selected;
}

export function taperActive(target, today) {
  return Boolean(target && today >= addDays(target, -2) && today < target);
}

export function setRestDay(state, today, resting, now) {
  const days = state.restDays ?? {};
  const monday = weekStart(today);
  if (resting && !days[today]?.resting && Object.entries(days).filter(([date, row]) =>
    date >= monday && date <= addDays(monday, 6) && row.resting).length >= 2) {
    throw new Error('Two rest days are already planned for this week.');
  }
  return { ...state, restDays: { ...days, [today]: { resting, at: now } } };
}
