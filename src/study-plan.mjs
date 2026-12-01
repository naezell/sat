import { addDays, attemptFreshness, getReviews, skills } from './model.mjs';
import { reportFocus } from './march-plan.mjs';
import { isDebriefPacing } from './bluebook-debrief.mjs';

export const defaults = { testDate: '', sessions: 4 };
const cadence = { 3: [0, 2, 5], 4: [0, 1, 3, 5], 5: [0, 1, 2, 4, 6] };

const strong = entry => entry.outcome === 'correct' && entry.confidence !== 'low';
const fragile = entry => ['miss', 'guess', 'help'].includes(entry.outcome) ||
  (entry.outcome === 'correct' && entry.confidence === 'low');

export function skillEvidence(attempts) {
  const counts = new Map();
  for (const entry of attemptFreshness(attempts)) {
    if (!entry.fresh || entry.guided || !fragile(entry)) continue;
    const existing = counts.get(entry.skill) ?? { skill: entry.skill, events: 0, last: '' };
    existing.events++;
    existing.last = entry.date;
    counts.set(entry.skill, existing);
  }
  return [...counts.values()].sort((a, b) => b.events - a.events ||
    b.last.localeCompare(a.last) || skills[a.skill].label.localeCompare(skills[b.skill].label));
}

export function sessionInsights(attempts) {
  const domains = new Map();
  for (const entry of attempts) {
    if (entry.trial) continue;
    const skill = skills[entry.skill];
    const row = domains.get(skill.domain) ?? { title: skill.domainName, total: 0, correct: 0, guessed: 0, skipped: 0 };
    row.total++;
    row.correct += Number(strong(entry));
    row.guessed += Number(entry.outcome === 'guess' || (entry.outcome === 'correct' && entry.confidence === 'low'));
    row.skipped += Number(entry.outcome === 'skipped');
    domains.set(skill.domain, row);
  }
  const slow = attempts.filter(entry => !entry.trial && entry.outcome !== 'skipped' && entry.seconds >= 1).sort(
    (a, b) => b.seconds - a.seconds,
  ).slice(0, 3);
  return { domains: [...domains.values()], focus: skillEvidence(attempts.filter(entry => !entry.trial)), slow };
}

export function sectionPriority(attempts, fallback) {
  const rows = attemptFreshness(attempts).filter(row => row.fresh && row.timed && !row.guided && !row.trial);
  const section = name => {
    const sample = rows.filter(row => skills[row.skill].section === name);
    return { count: sample.length, misses: sample.filter(row => !strong(row)).length };
  };
  const math = section('Math');
  const reading = section('Reading and Writing');
  if (math.count < 6 || reading.count < 6) return fallback;
  const difference = reading.misses / reading.count - math.misses / math.count;
  return difference >= 0.2 ? 'Reading and Writing' : difference <= -0.2 ? 'Math' : fallback;
}

export function weekPlan(state, today, lessonSkills) {
  const options = state.study ?? defaults;
  const start = options.deferredUntil && options.deferredUntil > today ? options.deferredUntil : today;
  const days = (cadence[options.sessions] ?? cadence[defaults.sessions])
    .map(daysAway => addDays(start, daysAway)).filter(day => day <= addDays(today, 6))
    .filter(date => !options.testDate || options.testDate < today || date < options.testDate);
  const recent = state.attempts.filter(item => item.date >= addDays(today, -21) && item.date <= today);
  const priority = sectionPriority(recent, reportFocus(state.scores, today).section);
  const reviews = getReviews(state.attempts.filter(item => item.date <= today), state.retestDates);
  const reviewSkills = new Set(reviews.map(item => item.skill));
  const report = reportFocus(state.scores, today);
  const domainOrder = new Map(report.priorities.map(([domain], index) => [domain, index]));
  const focus = skillEvidence(recent).filter(item => !reviewSkills.has(item.skill)).sort((a, b) =>
    b.events - a.events || (domainOrder.get(skills[a.skill].domain) ?? 9) - (domainOrder.get(skills[b.skill].domain) ?? 9) ||
    Number(skills[b.skill].section === priority) - Number(skills[a.skill].section === priority));
  const entries = [];
  const usedSkills = new Set();
  const baseline = state.runs.some(item => item.title === 'Math diagnostic') ||
    recent.some(item => skills[item.skill].section === 'Math' && !item.guided);
  const mathTimeSinks = attemptFreshness(recent).filter(item => item.fresh && !item.guided && !item.trial &&
    item.outcome !== 'skipped' && skills[item.skill].section === 'Math' &&
    ((item.timed && item.seconds >= 120) || isDebriefPacing(item))).length;
  let mathDone = baseline;
  let readingCount = 0;
  const readingTarget = priority === 'Reading and Writing' ? Math.min(2, Math.max(1, days.length - 1)) : 1;
  for (const [index, date] of days.entries()) {
    const due = reviews.find(item => item.due <= date && !usedSkills.has(item.skill));
    if (due) {
      usedSkills.add(due.skill);
      if (skills[due.skill].section === 'Reading and Writing') readingCount++;
      entries.push({ date, kind: 'review', skill: due.skill, minutes: 10 });
      continue;
    }
    if (readingCount < readingTarget && (days.length - index <= readingTarget - readingCount ||
      (priority === 'Reading and Writing' && index === 0))) {
      const needsBaseline = !recent.some(item => skills[item.skill].section === 'Reading and Writing' && item.timed && !item.guided);
      entries.push(needsBaseline && readingCount === 0 && priority === 'Reading and Writing' ?
        { date, kind: 'reading-module', minutes: 40 } : { date, kind: 'reading', minutes: 15 });
      readingCount++;
      continue;
    }
    if (!mathDone) {
      entries.push({ date, kind: 'diagnostic', minutes: 30 });
      mathDone = true;
      continue;
    }
    const weak = focus.find(item => !usedSkills.has(item.skill));
    if (weak) {
      usedSkills.add(weak.skill);
      if (skills[weak.skill].section === 'Reading and Writing') readingCount++;
      entries.push({ date, kind: lessonSkills.has(weak.skill) ? 'lesson' : 'official', skill: weak.skill, minutes: 20 });
    } else if (!entries.some(entry => entry.kind === 'module' || entry.kind === 'pacing')) {
      entries.push(mathTimeSinks >= 2 ? { date, kind: 'pacing', minutes: 25 } : { date, kind: 'module', minutes: 45 });
    } else if (readingCount < readingTarget) {
      entries.push({ date, kind: 'reading', minutes: 15 });
      readingCount++;
    } else {
      entries.push({ date, kind: 'official', minutes: 20 });
    }
  }
  return options.minutes ? entries.map(entry => {
    if (entry.kind === 'review') return entry;
    const reading = entry.kind.startsWith('reading') || (entry.skill && skills[entry.skill].section === 'Reading and Writing') ||
      (entry.kind === 'official' && !entry.skill && priority === 'Reading and Writing');
    if (options.minutes === 10 || (entry.minutes > options.minutes && entry.kind === 'lesson')) {
      return { ...entry, kind: 'short-check', section: reading ? 'reading' : 'math', minutes: 10 };
    }
    if (entry.kind === 'reading-module' && options.minutes === 20) return { ...entry, kind: 'reading', minutes: 20 };
    if (entry.kind === 'module' && options.minutes === 20) return { ...entry, kind: 'pacing', minutes: 20 };
    return { ...entry, minutes: Math.min(entry.minutes, options.minutes) };
  }) : entries;
}

export function endVisit(run, at) {
  const id = run.items[run.index];
  if (!id || run.visitAt === undefined || !run.endsAt) return;
  const delta = Math.max(0, Math.min(at, run.endsAt) - run.visitAt);
  const elapsed = run.elapsed ??= {};
  elapsed[id] = (elapsed[id] ?? 0) + delta;
  delete run.visitAt;
}
