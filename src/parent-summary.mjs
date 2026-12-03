import { bluebookTrend, getReviews, skills } from './model.mjs';
import { studySnapshot, rankDailySkills } from './daily-session.mjs';
import { practiceProgress } from './practice-progress.mjs';
import { calendarSummary, calendarTasks } from './official-cadence.mjs';
import { weeklyReview } from './coach-reports.mjs';

export function parentSummary(state, today, savedAt = null) {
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

