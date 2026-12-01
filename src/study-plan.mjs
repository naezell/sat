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
  const reading = 'Reading and Writing';
  const hasEvidence = section => recent.some(row => skills[row.skill].section === section && row.timed && row.fresh &&
    !row.guided && !row.trial && row.outcome !== 'skipped');
  const pacing = section => attemptFreshness(recent).filter(row => skills[row.skill].section === section &&
    row.fresh && !row.guided && !row.trial && row.outcome !== 'skipped' &&
    ((row.timed && row.seconds >= (section === 'Math' ? 120 : 90)) || isDebriefPacing(row))).length;
  const sampled = { Math: hasEvidence('Math'), [reading]: hasEvidence(reading) };
  const pace = { Math: pacing('Math'), [reading]: pacing(reading) };
  const slots = { Math: 0, [reading]: 0 };
  const readingShare = priority === reading ? .65 : priority === 'Math' ? .35 : .5;
  for (const [index, date] of days.entries()) {
    const due = reviews.find(item => item.due <= date && !usedSkills.has(item.skill));
    if (due) {
      usedSkills.add(due.skill);
      slots[skills[due.skill].section]++;
      entries.push({ date, kind: 'review', skill: due.skill, minutes: 10 });
      continue;
    }
    if (!priority && !sampled.Math && !sampled[reading] && pace.Math < 2 && pace[reading] < 2) {
      entries.push({ date, kind: 'balanced-diagnostic', minutes: 18 });
      sampled.Math = sampled[reading] = true;
      continue;
    }
    const section = index === 0 && (pace.Math >= 2) !== (pace[reading] >= 2) ? (pace.Math >= 2 ? 'Math' : reading) :
      slots[reading] < (slots.Math + slots[reading] + 1) * readingShare ? reading : 'Math';
    slots[section]++;
    const weak = focus.find(item => skills[item.skill].section === section && !usedSkills.has(item.skill));
    if (!sampled[section]) {
      const kind = section === reading ? 'reading-module' : 'diagnostic';
      entries.push({ date, kind, minutes: section === reading ? 40 : 30 });
      sampled[section] = true;
    } else if (pace[section] >= 2) {
      entries.push({ date, kind: section === reading ? 'reading' : 'pacing', minutes: section === reading ? 15 : 25 });
      pace[section] = 0;
    } else if (weak) {
      usedSkills.add(weak.skill);
      entries.push({ date, kind: lessonSkills.has(weak.skill) ? 'lesson' : 'official', skill: weak.skill, minutes: 20 });
    } else {
      entries.push({ date, kind: section === reading ? 'reading' : 'module', minutes: section === reading ? 15 : 35 });
    }
  }
  return options.minutes ? entries.map(entry => {
    if (entry.kind === 'review') return entry;
    if (entry.kind === 'balanced-diagnostic' && options.minutes === 10) return { ...entry, kind: 'short-check', section: 'both', minutes: 10 };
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
