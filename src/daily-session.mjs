import { distinctQuestionFamilies, familyFreshAttempts, unseenQuestionFamilies } from './question-families.mjs';
import { allocatedFocus, weekStart } from './study-allocation.mjs';
import { addDays, attemptFreshness, getReviews, localDate, passedRetest, skills } from './model.mjs';

export const defaultWeeklyGoal = 180;
// College Board publishes domain-level shares, not individual skill frequencies.
const domainShares = { algebra: .35, advanced: .35, data: .15, geometry: .15,
  info: .26, craft: .28, expression: .20, conventions: .26 };
const independent = row => row.fresh && !row.guided && !row.trial && !row.hintsUsed && !row.setupShown;

export function rankDailySkills(attempts, today) {
  const since = addDays(today, -27);
  const bySkill = new Map();
  for (const row of attemptFreshness(attempts.filter(row => row.date <= today))) {
    if (!independent(row) || !['correct', 'guess', 'miss'].includes(row.outcome)) continue;
    const count = bySkill.get(row.skill) ?? { errors: 0, total: 0 };
    count.lastIndependent = row.date;
    if (row.date >= since) {
      count.total++;
      if (row.outcome !== 'correct' || row.confidence === 'low') count.errors++;
    }
    bySkill.set(row.skill, count);
  }
  return Object.entries(skills).map(([skill, { domain }]) => {
    const record = bySkill.get(skill) ?? { total: 0, errors: 0 };
    const { total, errors, lastIndependent } = record;
    const coverage = !lastIndependent ? 'untested' : lastIndependent <= addDays(today, -21) ? 'stale' : null;
    const weight = domainShares[domain];
    return { skill, ...record, coverage,
      priority: weight * (errors / (total + 2) + (coverage ? .15 : 0)) };
  }).filter(row => row.errors || row.coverage)
    .sort((a, b) => Number(Boolean(b.errors)) - Number(Boolean(a.errors)) ||
      b.priority - a.priority || b.total - a.total || a.skill.localeCompare(b.skill));
}

export function dailyDue(state, today) {
  return getReviews(state.attempts.filter(row => row.date <= today), state.retestDates).filter(row => row.due <= today);
}

export function buildDailyPlan(date, due, ranked, canRetest, canFocus, state) {
  const retests = due.filter(row => canRetest(row.skill)).slice(0, 4)
    .map(row => ({ kind: 'retest', skill: row.skill }));
  const repairs = ranked.filter(row => row.errors || !row.coverage).map(row => row.skill);
  const untested = ranked.filter(row => !row.errors && row.coverage).map(row => row.skill);
  const ordered = [...new Set([...repairs, 'systems', 'boundaries', ...untested])];
  const eligible = ordered.filter(canFocus);
  const count = retests.length >= 3 ? 1 : 2;
  const focus = (state ? allocatedFocus(eligible, count, state, date) : eligible.slice(0, count))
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

export function recentIndependentAccuracy(attempts, today = localDate(), lookup) {
  const counts = Object.fromEntries(dailySections.map(section => [section,
    Object.fromEntries(difficultyLevels.map(level => [level, { total: 0, correct: 0, promotion: 0 }]))]));
  const recent = familyFreshAttempts(attemptFreshness(attempts.filter(row => row.date <= today)), lookup).reverse();
  for (const row of recent) {
    if (!independent(row) || (!['correct', 'guess', 'miss'].includes(row.outcome) &&
      !(row.timed && row.outcome === 'skipped'))) continue;
    const tally = counts[skills[row.skill]?.section]?.[row.level];
    if (!tally || tally.total === difficultyWindow) continue;
    tally.total++;
    tally.correct += Number(row.outcome === 'correct' || row.outcome === 'guess');
    // Older results can still count when they were timed and have no recorded confidence.
    tally.promotion += Number(row.outcome === 'correct' && row.confidence !== 'low' &&
      (['medium', 'high'].includes(row.confidence) || row.timed));
  }
  return counts;
}

export function practiceExposure(state) {
  return new Set([
    ...state.attempts.map(row => row.ref), ...(state.coachOpened ?? []), ...(state.retestOpened ?? []),
    ...(state.labOpened ?? []), ...(state.pilotOpened ?? []), ...(state.calculatorSeen ?? []),
    ...(state.walkthrough?.openedRetests ?? []),
  ].map(ref => ref.trim().toLowerCase()));
}

function distinctDailyQuestions(items) {
  const distinct = new Set(distinctQuestionFamilies(items.filter(item => item.prompt)));
  return items.filter(item => !item.prompt || distinct.has(item));
}

function dailyCandidates(bank, state, today, externalLookup) {
  const lookup = { ...Object.fromEntries(bank.map(item => [item.id.toLowerCase(), item])), ...externalLookup };
  const accuracy = recentIndependentAccuracy(state.attempts, today, lookup);
  const mastery = Object.fromEntries(dailySections.map(section => {
    const { promotion, total } = accuracy[section].Medium;
    return [section, total === difficultyWindow && promotion / total >= masteryAccuracy];
  }));
  const seen = practiceExposure(state);
  const eligible = bank.filter(item => !item.guided && !item.reserved &&
    (item.level !== 'Easy' || !mastery[skills[item.skill].section]));
  const candidates = [...new Map(eligible.map(item => [item.id.toLowerCase(), item])).values()];
  const unseen = candidates.filter(item => !seen.has(item.id.toLowerCase()));
  const newFamilies = new Set(unseenQuestionFamilies(unseen.filter(item => item.prompt), seen, lookup));
  return { candidates: distinctDailyQuestions(candidates),
    fresh: distinctDailyQuestions(unseen.filter(item => !item.prompt || newFamilies.has(item))), mastery };
}

export function dailyFreshCounts(bank, state, today, lookup) {
  const counts = { Math: 0, 'Reading and Writing': 0 };
  for (const item of dailyCandidates(bank, state, today, lookup).fresh) counts[skills[item.skill].section]++;
  return counts;
}

const dailyLevel = item => item.level === 'Hard' || item.level === 'Easy' ? item.level : 'Medium';

export function coverageOrder(attempts, today) {
  const last = new Map();
  for (const row of attemptFreshness(attempts.filter(row => row.date <= today))) {
    if (independent(row) && ['correct', 'guess', 'miss'].includes(row.outcome)) last.set(row.skill, row.date);
  }
  const due = Object.keys(skills).filter(skill => !last.has(skill) || last.get(skill) <= addDays(today, -7));
  due.sort((a, b) => (last.get(a) ?? '').localeCompare(last.get(b) ?? '') ||
    domainShares[skills[b].domain] - domainShares[skills[a].domain]);
  return new Map(due.map((skill, index) => [skill, index]));
}

function chooseDailySection(items, count, hardShare, focus, coverage, coverageSlots, matchMathFormat) {
  const hard = items.filter(item => dailyLevel(item) === 'Hard').length;
  const medium = items.filter(item => dailyLevel(item) === 'Medium').length;
  const nonEasy = Math.min(count, hard + medium);
  const hardTarget = Math.min(hard, Math.max(nonEasy - medium, Math.round(nonEasy * hardShare)));
  const slots = { Hard: hardTarget, Medium: nonEasy - hardTarget, Easy: count - nonEasy };
  const supply = new Map();
  for (const item of items) supply.set(item.skill, (supply.get(item.skill) ?? 0) + 1);
  // Leave roughly twelve weekly review opportunities per skill in a 95-day term.
  const reserve = 12;
  const preserveForCoverage = item => supply.get(item.skill) <= reserve;
  const priority = skill => focus.includes(skill) && (coverage.has(skill) || supply.get(skill) > reserve);
  const ranked = [...items].sort((a, b) =>
    Number(priority(b.skill)) - Number(priority(a.skill)) ||
    (priority(a.skill) && priority(b.skill) ? Number(Boolean(b.figure)) - Number(Boolean(a.figure)) : 0) ||
    supply.get(b.skill) - supply.get(a.skill));
  const selected = new Set();
  const covered = new Set();
  const due = ranked.filter(item => coverage.has(item.skill))
    .sort((a, b) => coverage.get(a.skill) - coverage.get(b.skill));
  for (const item of due) {
    if (selected.size >= Math.min(coverageSlots, count) || covered.has(item.skill)) continue;
    const level = dailyLevel(item);
    if (level === 'Easy') continue;
    const fits = candidate => candidate.skill === item.skill && slots[dailyLevel(candidate)] > 0;
    const withChoices = matchMathFormat && due.find(candidate => fits(candidate) && candidate.choices);
    const withSlot = withChoices || due.find(fits);
    const chosen = withSlot ?? item;
    const chosenLevel = dailyLevel(chosen);
    if (!slots[chosenLevel]) {
      const replace = difficultyLevels.find(key => slots[key] > 0);
      slots[replace]--;
    } else slots[chosenLevel]--;
    selected.add(chosen);
    covered.add(chosen.skill);
  }
  const coveragePicks = new Set(selected);
  for (const [diversify, preserve] of [[true, true], [false, true], [true, false], [false, false]]) {
    for (const item of ranked) {
      const level = dailyLevel(item);
      if (slots[level] === 0 || selected.has(item) || (diversify && covered.has(item.skill)) ||
          (preserve && preserveForCoverage(item))) continue;
      selected.add(item);
      covered.add(item.skill);
      slots[level]--;
    }
  }
  // Preserve the difficulty mix and the reserved coverage picks. Improve the Math
  // format mix with fresh same-level substitutions when the bank supports them.
  if (matchMathFormat && count >= 2) {
    const target = Math.round(count * .75);
    let mcq = [...selected].filter(item => item.choices).length;
    while (mcq !== target) {
      const wantChoices = mcq < target;
      const replacement = ranked.find(item => !selected.has(item) && !preserveForCoverage(item) &&
        Boolean(item.choices) === wantChoices &&
        [...selected].some(current => !coveragePicks.has(current) && Boolean(current.choices) !== wantChoices &&
          dailyLevel(current) === dailyLevel(item)));
      if (!replacement) break;
      const removable = [...selected].filter(current => !coveragePicks.has(current) &&
        Boolean(current.choices) !== wantChoices && dailyLevel(current) === dailyLevel(replacement));
      const outgoing = removable.find(current => current.skill === replacement.skill) ?? removable.at(-1);
      selected.delete(outgoing);
      selected.add(replacement);
      mcq += wantChoices ? 1 : -1;
    }
  }
  return [...selected].sort((a, b) => Number(focus.includes(b.skill)) - Number(focus.includes(a.skill)));
}

export function dailyMix(bank, state, focus, today = localDate(), lookup) {
  const { candidates, fresh, mastery } = dailyCandidates(bank, state, today, lookup);
  const coverage = coverageOrder(state.attempts, today);
  const choose = pool => {
    const [math, reading] = dailySections.map(section => pool.filter(item => skills[item.skill].section === section));
    const count = Math.min(4, math.length, reading.length);
    const [mathItems, readingItems] = [math, reading].map((items, index) =>
      chooseDailySection(items, count, mastery[dailySections[index]] ? .7 : .5, focus, coverage, index === 0 ? 2 : 1, index === 0));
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
    } else if (row.reviewPass && passedRetest(row) && pending[0] < row.date) {
      pending.shift();
      recovered++;
    }
  }
  return recovered;
}

export function studySnapshot(state, today) {
  const monday = weekStart(today);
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
  while (days.has(day) || state.restDays?.[day]?.resting) {
    if (days.has(day)) streak++;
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
