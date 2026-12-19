import { fitDailySession, minutesByStep } from './daily-coaching.mjs';
import { dailyStepKey, rankDailySkills } from './daily-session.mjs';
import { addDays, getReviews, skills } from './model.mjs';
import { scoreBenchmarks, sectionGoals } from './score-benchmarks.mjs';
import { flexibleAllocation, sections, taperActive } from './study-allocation.mjs';

const mixed = { kind: 'mixed' };
const warmUp = { kind: 'warm-up' };
const mixedRuns = new Set(['daily-mix', 'mastery-mix', 'coach-mix', 'balanced-diagnostic', 'mock']);
const dateFormat = new Intl.DateTimeFormat(undefined, { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });

function dayMode(state, date) {
  const target = state.study?.testDate;
  if (date === target) return 'test';
  if (state.restDays?.[date]?.resting) return 'rest';
  return taperActive(target, date) ? 'taper' : 'practice';
}

function practiceHistory(state, today) {
  const since = addDays(today, -6);
  const actual = state.runs.filter(row => row.date >= since && row.date <= today && row.kind !== 'warm-up');
  const days = new Set([
    ...actual.map(row => row.date),
    ...state.attempts.filter(row => row.date >= since && row.date <= today && !row.trial && row.outcome !== 'skipped')
      .map(row => row.date),
    ...(state.vocabReviews ?? []).filter(row => row.date >= since && row.date <= today).map(row => row.date),
  ]);
  const blocks = actual.flatMap(row => {
    const [kind, skill] = row.dailyStep?.split(':') ?? [];
    const activity = kind ?? (mixedRuns.has(row.kind) ? 'mixed' : row.kind === 'lesson' ? 'focus' : row.kind);
    return ['mixed', 'retest', 'focus'].includes(activity) ? [{ date: row.date, kind: activity, skill }] : [];
  });
  return { days, blocks };
}

function focusEvidence(state, today, strategy) {
  const ranks = new Map(rankDailySkills(state.attempts, today).map(row => [row.skill, row]));
  const { official, bluebook } = scoreBenchmarks(state.scores, today);
  const goals = sectionGoals(state);
  const reports = [official, bluebook].filter(Boolean).sort((a,b) => b.date.localeCompare(a.date));
  const latest = reports.find(row => row.math != null && row.reading != null);
  const gap = latest ? (goals.math - latest.math) - (goals.reading - latest.reading) : 0;
  const scoreBias = Math.abs(gap) >= 20 ? Math.sign(gap) * .1 : 0;
  const share = Math.min(.7, Math.max(.3, flexibleAllocation(state.attempts, today).math + scoreBias));
  const domains = { ...reports[1]?.domainSignals, ...reports[0]?.domainSignals };
  return { ranks, share: strategy?.mathShare ?? share, domains, priorities: strategy?.priorities ?? [] };
}

function orderFocus(steps, blocks, { ranks, share, domains, priorities }) {
  const focused = blocks.filter(row => row.kind === 'focus' && skills[row.skill]);
  const remaining = [...steps];
  const ordered = [];
  while (remaining.length) {
    const targeted = [...focused, ...ordered];
    const count = targeted.filter(row => skills[row.skill].section === sections[0]).length;
    const need = share * (targeted.length + 1) - count;
    const section = Math.abs(need - .5) < 1e-8 ? undefined : sections[Number(need < .5)];
    const hasErrors = row => Boolean(ranks.get(row.skill)?.errors);
    const available = row => !targeted.some(other => other.skill === row.skill);
    const signal = row => domains[skills[row.skill].domain] === 'focus';
    const preferred = row => skills[row.skill].section === section;
    remaining.sort((a, b) =>
      Number(preferred(b)) - Number(preferred(a)) ||
      Number(priorities.includes(b.skill)) - Number(priorities.includes(a.skill)) ||
      Number(hasErrors(b)) - Number(hasErrors(a)) ||
      Number(available(b)) - Number(available(a)) ||
      Number(signal(b)) - Number(signal(a)) ||
      (ranks.get(b.skill)?.priority ?? 0) - (ranks.get(a.skill)?.priority ?? 0));
    ordered.push(remaining.shift());
  }
  return ordered;
}

function orderSteps(steps, history, evidence, date, budget) {
  const recent = history.blocks.filter(row => row.date >= addDays(date, -6));
  const retests = steps.filter(step => step.kind === 'retest');
  const guided = steps.filter(step => step.kind === 'focus');
  const distinct = guided.filter(step => !retests.some(retest => retest.skill === step.skill));
  const focus = orderFocus(distinct.length ? distinct : guided, recent, evidence);
  const last = kind => recent.filter(row => row.kind === kind)
    .reduce((latest, row) => row.date > latest ? row.date : latest, '');
  const lastMixed = last('mixed');
  const needsMix = budget >= 20 || lastMixed < addDays(date, -3) ||
    [...history.days].filter(day => day > lastMixed && day < date).length >= 2;
  const reviewFirst = last('retest') <= last('focus');
  const [first, second] = reviewFirst ? [retests, focus] : [focus, retests];
  const targeted = Array.from({ length: Math.max(first.length, second.length) },
    (_, index) => [first[index], second[index]].filter(Boolean)).flat();
  const rest = steps.filter(step => !['mixed', 'retest', 'focus'].includes(step.kind));
  const mix = steps.filter(step => step.kind === 'mixed');
  return [...(needsMix ? mix : []), ...targeted, ...(needsMix ? [] : mix), ...rest];
}

const activityLabels = {
  retest: step => 'Fresh check · ' + skills[step.skill].label,
  focus: step => 'Guided practice · ' + skills[step.skill].label,
  mixed: () => 'Timed Math and Reading and Writing',
  'warm-up': () => 'Untimed warm-up',
  vocab: () => 'Words in Context review',
};

function outlook(state, today, selected, budget, history, evidence, reviews, steps, canRetest) {
  const dates = Array.from({ length: 7 }, (_, index) => addDays(today, index));
  const target = state.study?.testDate;
  const sessions = state.study?.sessions ?? 4;
  const futurePractice = dates.slice(1).filter(date => dayMode(state, date) === 'practice' &&
    (!target || target < today || date < target) && !(date < state.study?.deferredUntil));
  const todayCounts = dayMode(state, today) === 'practice' && !(today < state.study?.deferredUntil);
  const slots = Math.min(futurePractice.length, sessions - Number(todayCounts));
  const practiceDays = new Set(Array.from({ length: slots }, (_, index) =>
    futurePractice[Math.ceil((index + 1) * futurePractice.length / (slots + 1)) - 1]));
  const projected = { days: new Set(history.days), blocks: [...history.blocks] };
  const plannedRetests = new Set();
  const eligible = canRetest ?? (skill => steps.some(step => step.kind === 'retest' && step.skill === skill));
  const upcomingReviews = reviews.filter(row => row.due <= dates.at(-1) && eligible(row.skill));
  const focus = steps.filter(step => step.kind === 'focus');
  const rows = dates.map(date => {
    const mode = dayMode(state, date);
    const due = upcomingReviews.filter(row => row.due <= date && !plannedRetests.has(row.skill))
      .map(({ skill }) => ({ kind: 'retest', skill }));
    const message = mode === 'rest' ? 'Planned rest' : mode === 'test' ? 'SAT test day' :
      mode === 'practice' && date < state.study?.deferredUntil ? 'Deferred' :
      target >= today && date > target ? 'After the SAT' :
      date !== today && mode === 'practice' && !practiceDays.has(date) ? 'Flexible day' : '';
    const pending = message ? [] : date === today ? selected :
      fitDailySession(mode === 'taper' ? [...due.slice(0, 1), warmUp] :
        orderSteps([...due, ...focus, mixed], projected, evidence, date, budget), [], date, budget);
    if (pending.some(step => step.kind !== 'warm-up')) projected.days.add(date);
    for (const step of pending) {
      projected.blocks.push({ date, ...step });
      if (step.kind === 'retest') plannedRetests.add(step.skill);
    }
    const names = pending.map(step => activityLabels[step.kind](step)).join(' + ');
    const minutes = pending.reduce((sum, step) => sum + minutesByStep[step.kind], 0);
    const description = message || (mode === 'taper' ? 'Light prep · ' : '') +
      (minutes ? names + ' · ' + minutes + ' min' : 'Daily session complete');
    const label = date === today ? 'Today' : dateFormat.format(new Date(date + 'T12:00:00Z'));
    return `<li><strong><time datetime="${date}">${label}</time></strong> · ${description}</li>`;
  });
  const practiced = history.days.size === 1 ? '1 day' : history.days.size + ' days';
  return `<details class="card weekly-outlook"><summary>Your next 7 days</summary>
    <p class="muted small">${practiced} practiced in the last 7 days. Aim for ${sessions} sessions a week at ${budget} min each.</p>
    <p class="muted small">Upcoming activities adjust as you practice, take rest days, and complete fresh checks.</p>
    <ol class="line-list">${rows.join('')}</ol></details>`;
}

export function weeklyCoach(state, today, candidates, budget, { canRetest, strategy } = {}) {
  const history = practiceHistory(state, today);
  const evidence = focusEvidence(state, today, strategy);
  const reviews = getReviews(state.attempts.filter(row => row.date <= today), state.retestDates);
  const unique = [...new Map(candidates.map(step => [dailyStepKey(step), step])).values()];
  const due = new Map(reviews.map(row => [row.skill, row.due]));
  const steps = unique.sort((a, b) => (due.get(a.skill) ?? '9999').localeCompare(due.get(b.skill) ?? '9999'));
  const mode = dayMode(state, today);
  const checked = state.runs.some(row => row.date === today &&
    (row.kind === 'retest' || row.dailyStep?.startsWith('retest:')));
  const ordered = mode === 'practice' ? orderSteps(steps, history, evidence, today, budget) :
    mode === 'taper' ? [...(checked ? [] : steps.filter(step => step.kind === 'retest').slice(0, 1)), warmUp] : [];
  const selected = fitDailySession(ordered, state.runs, today, budget, state);
  return { steps: ordered, mode, html: outlook(state, today, selected, budget, history, evidence, reviews, steps, canRetest) };
}
