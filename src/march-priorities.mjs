import { addDays, attemptFreshness, domains, getReviews, passedRetest, skills } from './model.mjs';
import { rankDailySkills } from './daily-session.mjs';
import { repairCandidates } from './coach.mjs';
import { familyFreshAttempts } from './question-families.mjs';
import { calibrationBatchRows } from './official-calibration.mjs';
import { scoreBenchmarks } from './score-benchmarks.mjs';

const sections = ['Math', 'Reading and Writing'];

export function marchPriorities(state, today, lookup) {
  const attempts = familyFreshAttempts(attemptFreshness(state.attempts.filter(row => row.date <= today)), lookup);
  const recent = attempts.filter(row => row.fresh && !row.trial && !row.guided && !row.hintsUsed && !row.setupShown &&
    row.date >= addDays(today, -21));
  const reviews = getReviews(state.attempts.filter(row => row.date <= today), state.retestDates);
  const ranked = rankDailySkills(attempts, today);
  const benchmarks = scoreBenchmarks(state.scores, today);
  const pending = repairCandidates(attempts, today).filter(row => row.outcome !== 'correct' || row.confidence === 'low' ||
    recent.filter(other => other.skill === row.skill && (other.slow || other.cause === 'pacing')).length >= 2);
  const repaired = [...state.attempts].toReversed().filter(row => row.repairedOn && row.repairedOn <= today &&
    row.repairedOn >= addDays(today, -21)).sort((a, b) => b.repairedOn.localeCompare(a.repairedOn))[0];
  const pass = repaired && recent.findLast(row => row.skill === repaired.skill && row.date >= repaired.repairedOn &&
    row.reviewPass && passedRetest(row));
  const pendingRepair = pending[0];
  const replacement = pendingRepair && (!repaired || pendingRepair.date > (pass?.date ?? repaired.repairedOn));
  let correction = replacement ? { entry: pendingRepair, status: 'repair' } : null;
  if (repaired && !replacement) {
    const review = reviews.find(row => row.skill === repaired.skill);
    const batches = (state.officialAssignments ?? []).filter(batch => pass && batch.skill === repaired.skill &&
      batch.date >= pass.date && batch.completed && batch.completed <= today && batch.calibration);
    const confirmed = batches.some(batch => {
      const rows = calibrationBatchRows(state.attempts, batch);
      return rows.length && rows.every(row => row.outcome === 'correct');
    });
    correction = { entry: repaired, review, status: !pass || review?.stage === 1 ? 'check' : confirmed ? 'official' : 'held' };
  }

  const focus = sections.flatMap(section => {
    const belongs = skill => skills[skill].section === section;
    const due = reviews.find(row => row.due <= today && belongs(row.skill));
    const weak = ranked.find(row => row.errors && belongs(row.skill));
    const blank = recent.findLast(row => row.timed && row.outcome === 'skipped' && belongs(row.skill));
    const skill = due?.skill ?? weak?.skill ?? blank?.skill;
    if (skill) {
      const rows = recent.filter(row => row.skill === skill);
      return [{ section, skill, due: due?.due,
        misses: rows.filter(row => row.outcome === 'miss').length,
        guesses: rows.filter(row => row.outcome === 'guess' || row.outcome === 'correct' && row.confidence === 'low').length,
        blanks: rows.filter(row => row.outcome === 'skipped' && row.timed).length,
      }];
    }
    const report = [benchmarks.official, benchmarks.bluebook].find(row => Object.keys(row?.domainSignals ?? {})
      .some(domain => domains[domain].section === section));
    const domain = Object.keys(report?.domainSignals ?? {}).find(domain =>
      domains[domain].section === section && report.domainSignals[domain] === 'focus');
    return domain ? [{ section, domain }] : [];
  }).sort((a, b) => Number(Boolean(b.due)) - Number(Boolean(a.due)) ||
    (b.misses ?? 0) + (b.guesses ?? 0) - (a.misses ?? 0) - (a.guesses ?? 0));
  return { focus, correction };
}
