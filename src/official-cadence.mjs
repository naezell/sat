import { addDays, attemptFreshness, skills } from './model.mjs';
import { bluebookFormKey } from './bluebook-debrief.mjs';
import { marchTest, reportFocus } from './march-plan.mjs';
import { rankDailySkills } from './daily-session.mjs';

export const satDates = {
  [marchTest]: '2027-02-19',
  '2027-05-01': '2027-04-16',
  '2027-06-05': '2027-05-21',
};

export const hardBatchSize = 6;
const dayMs = 86_400_000;
const skillFilters = {
  central: 'Central Ideas and Details',
  evidence: 'Command of Evidence',
  purpose: 'Text Structure and Purpose',
  words: 'Words in Context',
  connections: 'Cross-Text Connections',
  form: 'Form, Structure, and Sense',
  inequalities: 'Linear inequalities in one or two variables',
  distributions: 'One-variable data: distributions and measures of center and spread',
  models: 'Two-variable data: models and scatterplots',
  inference: 'Inference from sample statistics and margin of error',
  rates: 'Ratios, rates, proportional relationships, and units',
};

export function bankFilters(skill, level) {
  const entry = skills[skill];
  return ['SAT', entry.section, entry.domainName, skillFilters[skill] ?? entry.label, level];
}

export function satTarget(state) {
  return state.study?.testDate || marchTest;
}

export function calendarTasks(target) {
  const device = addDays(target, -30);
  const setup = addDays(target, -5);
  return [
    { id: 'device-check', due: device, title: 'Install Bluebook and run Test Your Device', resource: 'devicePrep' },
    { id: 'device-loan', due: device, title: 'Register and request a College Board device if needed', resource: 'deviceLoan', optional: true },
    ...(satDates[target] ? [{ id: 'registration', due: satDates[target], title: 'Register for the SAT', resource: 'satDates',
      detail: 'College Board deadline · 11:59 p.m. Eastern' }] : []),
    { id: 'exam-setup', opens: setup, due: addDays(target, -1), title: 'Complete Bluebook exam setup and get your admission ticket', resource: 'testDay' },
    { id: 'ticket', due: target, title: 'Pack your Bluebook admission ticket', resource: 'testDay' },
    { id: 'photo-id', due: target, title: 'Pack an acceptable physical photo ID', resource: 'testDay' },
    { id: 'charge', due: target, title: 'Fully charge your testing device', resource: 'devicePrep' },
    { id: 'calculator', due: target, title: 'Plan to use Bluebook’s calculator or pack an approved calculator', resource: 'calculatorPolicy' },
  ];
}

export function bluebookCalendar(state, target) {
  const saved = new Map((state.bluebookCheckpoints ?? []).filter(row => row.target === target).map(row => [row.scheduled, row]));
  const legacy = saved.has(addDays(target, -7));
  const finalSpots = legacy ? (saved.has(addDays(target, -14)) ? [14, 7] : [7]) : [14];
  return [91, 70, 49, 28, ...finalSpots].map(offset => {
    const date = addDays(target, -offset);
    const record = saved.get(date);
    return { date, record, debriefDue: record ? record.finishedAt + dayMs : null };
  });
}

export function calendarSummary(state, today, now) {
  const target = satTarget(state);
  const checks = state.calendarChecks ?? {};
  const slots = bluebookCalendar(state, target);
  const pendingReview = slots.filter(row => row.record && !row.record.debriefedAt)
    .sort((a, b) => a.debriefDue - b.debriefDue)[0];
  const nextTest = slots.find(row => !row.record && row.date >= today);
  const nextDeadline = calendarTasks(target).find(task => task.due >= today && task.due <= addDays(today, 7) &&
    !checks[target + '/' + task.id]?.checked && !task.optional);
  return { target, remaining: Math.round((Date.parse(target) - Date.parse(today)) / dayMs),
    pendingReview, overdue: Boolean(pendingReview && pendingReview.debriefDue < now), nextTest, nextDeadline };
}

export function nextHardBatch(state, today, calibration = []) {
  const open = (state.officialAssignments ?? []).find(row => row.level === 'Hard' && row.batchSize && !row.completed);
  if (open) return { ...open, existing: true };
  const ranked = rankDailySkills(state.attempts, today).filter(row => row.errors);
  const focus = reportFocus(state.scores, today);
  const domain = focus.priorities[0]?.[0];
  const drift = calibration.find(row => row.drift);
  const completed = (state.officialAssignments ?? []).filter(row => row.completed && row.completed <= today);
  const reading = completed.filter(row => skills[row.skill]?.section === 'Reading and Writing').length;
  const skill = drift?.skill ?? ranked[0]?.skill ?? Object.keys(skills).find(key => skills[key].domain === domain) ??
    (reading <= completed.length - reading ? 'evidence' : 'systems');
  return { skill, level: 'Hard', batchSize: hardBatchSize, evidence: ranked.find(row => row.skill === skill), drift };
}

export function batchProgress(attempts, id) {
  return attemptFreshness(attempts).filter(row => row.assignmentId === id && row.fresh && row.outcome !== 'skipped').length;
}

export function checkpointRecord(state, input, now) {
  const { scheduled, form, finishedAt, actualDate } = input;
  const target = satTarget(state);
  const checkpoint = bluebookCalendar(state, target).find(row => row.date === scheduled);
  if (!checkpoint || checkpoint.record) throw new Error('Choose an open practice date on the calendar.');
  if (!form || !Number.isSafeInteger(finishedAt) || finishedAt <= 0 || finishedAt > now || actualDate > target) {
    throw new Error('Enter the Bluebook form and a completion date and time that has already passed.');
  }
  const checkpoints = state.bluebookCheckpoints ?? [];
  if (checkpoints.some(row => row.actualDate === actualDate && bluebookFormKey(row.form) === bluebookFormKey(form))) {
    throw new Error('This Bluebook form is already recorded for that day.');
  }
  return { target, scheduled, form, finishedAt, actualDate };
}

export function finishCheckpoint(state, checkpoint, form, date, now) {
  if (!checkpoint) return state;
  if (checkpoint.actualDate !== date || bluebookFormKey(checkpoint.form) !== bluebookFormKey(form)) {
    throw new Error('Use the form and practice date recorded on the calendar to complete this checkpoint.');
  }
  return { ...state, bluebookCheckpoints: state.bluebookCheckpoints.map(row =>
    row.target === checkpoint.target && row.scheduled === checkpoint.scheduled ? { ...row, debriefedAt: now } : row) };
}
