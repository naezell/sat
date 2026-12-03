import { masteryLabels } from './skill-mastery.mjs';
import { bluebookTrend, getReviews, skills } from './model.mjs';
import { studySnapshot, rankDailySkills } from './daily-session.mjs';
import { practiceProgress } from './practice-progress.mjs';
import { calendarSummary, calendarTasks } from './official-cadence.mjs';
import { weeklyReview } from './coach-reports.mjs';

export function parentSummary(state, today, savedAt = null, mastery) {
  const grouped = practiceProgress(state.attempts, today);
  const summary = calendarSummary(state, today, Date.now());
  const checks = state.calendarChecks ?? {};
  const due = getReviews(state.attempts, state.retestDates).find(row => row.due <= today);
  const needsWork = rankDailySkills(state.attempts, today).filter(row => row.errors);
  const focus = needsWork[0];
  const held = [...new Set(weeklyReview(state, today).transfer.filter(row => row.held).map(row => skills[row.skill].label))];
  const age = Date.now() - Date.parse(savedAt);
  return {
    held,
    ...(mastery ? { mastery: {
      counts: Object.fromEntries(Object.keys(masteryLabels).map(tier => [tier, Object.values(mastery).filter(row => row.tier === tier).length])),
      traps: Object.entries(mastery).filter(([, row]) => row.highMisses >= 2).sort((a, b) => b[1].highMisses - a[1].highMisses)
        .slice(0, 3).map(([skill, row]) => ({ label: skills[skill].label, count: row.highMisses })),
      upcoming: getReviews(state.attempts, state.retestDates).slice(0, 4).map(row => ({ label: skills[row.skill].label, due: row.due })),
    } } : {}),
    next: summary.pendingReview ? 'Finish the Bluebook debrief.' :
      due ? 'Complete the fresh retest for ' + skills[due.skill].label.toLowerCase() + '.' :
      focus ? 'Practice ' + skills[focus.skill].label.toLowerCase() + ' on fresh questions.' :
      state.runs.some(row => row.kind === 'progress-baseline') ? 'Continue the next recommended practice on Today.' :
      'Start the two-section baseline quick check.',
    savedAt, stale: Number.isFinite(age) && age > 7 * 86400000,
    study: studySnapshot(state, today), sections: grouped.sections,
    bluebook: bluebookTrend(state.scores).filter(row => row.date <= today).slice(-6)
      .map(({ date, math, reading, total }) => ({ date, math, reading, total })),
    skills: needsWork.slice(0, 3).map(row => skills[row.skill].label),
    sat: summary.target,
    deadlines: calendarTasks(summary.target).filter(task => task.due >= today &&
      !checks[summary.target + '/' + task.id]?.checked).slice(0, 5).map(({ title, due }) => ({ title, due })),
    practice: summary.nextTest?.date,
    debrief: summary.pendingReview?.debriefDue,
  };
}

