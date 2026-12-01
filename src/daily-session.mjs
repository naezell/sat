import { addDays, attemptFreshness, getReviews, localDate, skills } from './model.mjs';

export const defaultWeeklyGoal = 180;
// College Board publishes domain-level shares, not individual skill frequencies.
const domainShares = { algebra: .35, advanced: .35, data: .15, geometry: .15,
  info: .26, craft: .28, expression: .20, conventions: .26 };
const independent = row => row.fresh && !row.guided && !row.trial && !row.hintsUsed && !row.setupShown;

export function rankDailySkills(attempts, today) {
  const recent = attempts.filter(row => row.date <= today);
  const since = addDays(today, -27);
  const bySkill = new Map();
  for (const row of attemptFreshness(recent)) {
    if (row.date < since || !independent(row) || row.outcome === 'skipped') continue;
    const count = bySkill.get(row.skill) ?? { skill: row.skill, errors: 0, total: 0 };
    count.total++;
    if (row.outcome !== 'correct' || row.confidence === 'low') count.errors++;
    bySkill.set(row.skill, count);
  }
  return [...bySkill.values()].filter(row => row.errors).map(row => ({
    ...row, priority: domainShares[skills[row.skill].domain] * row.errors / (row.total + 2),
  })).sort((a, b) => b.priority - a.priority || b.total - a.total || a.skill.localeCompare(b.skill));
}

export function dailyDue(state, today) {
  return getReviews(state.attempts, state.retestDates).filter(row => row.due <= today);
}

export function buildDailyPlan(date, due, ranked, canRetest, canFocus) {
  const retests = due.filter(row => canRetest(row.skill)).slice(0, 4)
    .map(row => ({ kind: 'retest', skill: row.skill }));
  const ordered = [...new Set([...ranked.map(row => row.skill), 'systems', 'boundaries'])];
  const focus = ordered.filter(canFocus).slice(0, retests.length >= 3 ? 1 : 2)
    .map(skill => ({ kind: 'focus', skill }));
  return { date, steps: [...retests, ...focus, { kind: 'mixed' }] };
}

export const dailyStepKey = step => step.kind === 'mixed' ? 'mixed' : step.kind + ':' + step.skill;

export function nextDailyStep(plan, runs, due, canRetest) {
  const done = new Set(runs.filter(row => row.date === plan.date).map(row => row.dailyStep));
  const dueSkills = new Set(due.map(row => row.skill));
  return plan.steps.find(step => !done.has(dailyStepKey(step)) &&
    (step.kind !== 'retest' || (dueSkills.has(step.skill) && canRetest(step.skill))));
}

const dailySections = ['Math', 'Reading and Writing'];
const difficultyLevels = ['Easy', 'Medium', 'Hard'];
const difficultyWindow = 20;
const masteryAccuracy = .85;

export function recentIndependentAccuracy(attempts, today = localDate()) {
  const counts = Object.fromEntries(dailySections.map(section => [section,
    Object.fromEntries(difficultyLevels.map(level => [level, { total: 0, correct: 0 }]))]));
  const recent = attemptFreshness(attempts.filter(row => row.date <= today)).reverse();
  for (const row of recent) {
    if (!independent(row) || !['correct', 'guess', 'miss'].includes(row.outcome)) continue;
    const tally = counts[skills[row.skill]?.section]?.[row.level];
    if (!tally || tally.total === difficultyWindow) continue;
    tally.total++;
    tally.correct += Number(row.outcome !== 'miss');
  }
  return counts;
}

function dailyCandidates(bank, state, today) {
  const accuracy = recentIndependentAccuracy(state.attempts, today);
  const mastery = Object.fromEntries(dailySections.map(section => {
    const { correct, total } = accuracy[section].Medium;
    return [section, total === difficultyWindow && correct / total >= masteryAccuracy];
  }));
  const seen = new Set([
    ...state.attempts.map(row => row.ref), ...(state.coachOpened ?? []), ...(state.retestOpened ?? []),
    ...(state.labOpened ?? []), ...(state.pilotOpened ?? []), ...(state.calculatorSeen ?? []),
    ...(state.walkthrough?.openedRetests ?? []),
  ].map(ref => ref.trim().toLowerCase()));
  const eligible = bank.filter(item => !item.guided && !item.reserved &&
    (item.level !== 'Easy' || !mastery[skills[item.skill].section]));
  const candidates = [...new Map(eligible.map(item => [item.id.toLowerCase(), item])).values()];
  return { candidates, fresh: candidates.filter(item => !seen.has(item.id.toLowerCase())), mastery };
}

export function dailyFreshCounts(bank, state, today) {
  const counts = { Math: 0, 'Reading and Writing': 0 };
  for (const item of dailyCandidates(bank, state, today).fresh) counts[skills[item.skill].section]++;
  return counts;
}

const dailyLevel = item => item.level === 'Hard' || item.level === 'Easy' ? item.level : 'Medium';

function chooseDailySection(items, count, hardShare, focus) {
  const hard = items.filter(item => dailyLevel(item) === 'Hard').length;
  const medium = items.filter(item => dailyLevel(item) === 'Medium').length;
  const nonEasy = Math.min(count, hard + medium);
  const hardTarget = Math.min(hard, Math.max(nonEasy - medium, Math.round(nonEasy * hardShare)));
  const slots = { Hard: hardTarget, Medium: nonEasy - hardTarget, Easy: count - nonEasy };
  const ranked = [...items].sort((a, b) =>
    Number(focus.includes(b.skill)) - Number(focus.includes(a.skill)) ||
    (focus.includes(a.skill) && focus.includes(b.skill) ? Number(Boolean(b.figure)) - Number(Boolean(a.figure)) : 0));
  const selected = new Set();
  const covered = new Set();
  for (const diversify of [true, false]) {
    for (const item of ranked) {
      const level = dailyLevel(item);
      if (slots[level] === 0 || selected.has(item) || (diversify && covered.has(item.skill))) continue;
      selected.add(item);
      covered.add(item.skill);
      slots[level]--;
    }
  }
  return [...selected];
}

export function dailyMix(bank, state, focus, today) {
  const { candidates, fresh, mastery } = dailyCandidates(bank, state, today);
  const choose = pool => {
    const [math, reading] = dailySections.map(section => pool.filter(item => skills[item.skill].section === section));
    const count = Math.min(4, math.length, reading.length);
    const [mathItems, readingItems] = [math, reading].map((items, index) =>
      chooseDailySection(items, count, mastery[dailySections[index]] ? .7 : .5, focus));
    return Array.from({ length: count }, (_, index) => [mathItems[index], readingItems[index]]).flat();
  };
  const items = choose(fresh);
  return items.length ? { items, repeated: false } : { items: choose(candidates), repeated: true };
}

export function latestBluebookSections(scores, today) {
  return scores.filter(row => row.source === 'bluebook' && row.date <= today &&
    (Number.isInteger(row.math) || Number.isInteger(row.reading))).toReversed()
    .sort((a, b) => b.date.localeCompare(a.date))[0];
}

export function recoveredQuestions(attempts, today) {
  const misses = new Map();
  let recovered = 0;
  for (const row of attemptFreshness(attempts.filter(entry => entry.date <= today))) {
    if (!independent(row)) continue;
    const pending = misses.get(row.skill) ?? [];
    if (row.outcome === 'miss') {
      pending.push(row.date);
      misses.set(row.skill, pending);
    } else if (row.reviewPass && row.outcome === 'correct' && row.confidence !== 'low' && pending[0] < row.date) {
      pending.shift();
      recovered++;
    }
  }
  return recovered;
}

export function studySnapshot(state, today) {
  const weekday = new Date(today + 'T12:00:00Z').getUTCDay();
  const monday = addDays(today, -((weekday + 6) % 7));
  const days = new Set();
  const legacySeconds = new Map();
  for (const row of state.attempts) {
    if (row.date <= today && !row.trial && row.outcome !== 'skipped') days.add(row.date);
    // Run items use the UUID followed by a hyphen and the question ref.
    if (!Number.isInteger(row.seconds) || !row.id.endsWith('-' + row.ref)) continue;
    const id = row.id.slice(0, -row.ref.length - 1);
    legacySeconds.set(id, (legacySeconds.get(id) ?? 0) + row.seconds);
  }
  let seconds = 0;
  for (const row of state.vocabReviews ?? []) {
    if (row.date > today) continue;
    days.add(row.date);
    if (row.date >= monday) seconds += row.seconds;
  }
  for (const run of state.runs) {
    if (run.date > today) continue;
    const elapsed = run.studySeconds ?? legacySeconds.get(run.id) ?? 0;
    if (elapsed > 0) days.add(run.date);
    if (run.date >= monday) seconds += elapsed;
  }
  let day = days.has(today) ? today : addDays(today, -1);
  let streak = 0;
  while (days.has(day)) {
    streak++;
    day = addDays(day, -1);
  }
  return { minutes: Math.floor(seconds / 60), goal: state.weeklyGoal ?? defaultWeeklyGoal,
    streak, recovered: recoveredQuestions(state.attempts, today) };
}

export function studySeconds(run, now) {
  const end = Math.min(now, run.endsAt ?? now);
  const active = run.studySince === undefined ? 0 : Math.max(0, end - run.studySince);
  return Math.min(14400, Math.floor(((run.studyMs ?? 0) + active) / 1000));
}

export function pauseStudy(run, now) {
  if (run?.studySince === undefined) return false;
  const end = Math.min(now, run.endsAt ?? now);
  run.studyMs = (run.studyMs ?? 0) + Math.max(0, end - run.studySince);
  delete run.studySince;
  return true;
}
