import { focusedLessons } from './focused-lessons.mjs';
import { addDays, attemptFreshness, grade, passedRetest } from './model.mjs';
import { practiceExposure } from './daily-session.mjs';
import { unseenQuestionFamilies } from './question-families.mjs';

export function startFocusedLesson(skill, mode, attempts) {
  if (!Object.hasOwn(focusedLessons, skill) || !['probe', 'step', 'contrast'].includes(mode)) return null;
  const lesson = focusedLessons[skill];
  const seen = new Set(attempts.map(row => row.ref));
  const application = lesson.applications.findIndex(item => !seen.has(item.id));
  return { skill, phase: mode, answers: [], application: Math.max(0, application) };
}

export function restoreFocusedLesson(value) {
  if (!value || !Object.hasOwn(focusedLessons, value.skill) ||
      !['probe', 'step', 'retry', 'application', 'contrast'].includes(value.phase)) return null;
  const lesson = focusedLessons[value.skill];
  const { skill, phase, application, answers, answer, followUp } = value;
  const validChoice = choice => typeof choice === 'string' && /^[0-3]$/.test(choice);
  if (!Number.isInteger(application) || !lesson.applications[application] ||
      !Array.isArray(answers) || answers.length > lesson.contrast.length ||
      !answers.every(validChoice) || (answer !== undefined && (!validChoice(answer) || phase === 'contrast'))) return null;
  return { skill, phase, application, answers, answer, followUp: phase === 'contrast' && followUp === true,
    ...(typeof value.activityId === 'string' && /^[a-z0-9-]{1,80}$/i.test(value.activityId) ? { activityId: value.activityId } : {}) };
}

export function focusedQuestion(session) {
  const lesson = focusedLessons[session.skill];
  if (session.phase === 'contrast') return lesson.contrast[session.answers.length];
  if (session.phase === 'application') return lesson.applications[session.application];
  return lesson[session.phase];
}

export function answerFocusedQuestion(session, response) {
  const item = focusedQuestion(session);
  if (!item || session.answer !== undefined || !/^[0-3]$/.test(response) || !item.choices[Number(response)]) return null;
  if (session.phase === 'contrast') return { ...session, answers: [...session.answers, response] };
  return { ...session, answer: response };
}

export function nextFocusedQuestion(session) {
  const item = focusedQuestion(session);
  if (session.answer === undefined || !item || session.phase === 'application') return null;
  const correct = grade(item, session.answer);
  const phase = correct || session.phase === 'retry' ? 'application' : session.phase === 'probe' ? 'step' : 'retry';
  return { ...session, phase, answer: undefined };
}

export function focusedApplicationAttempt(session, next, attempts, id, date, sequenceAt) {
  if (next.phase !== 'application') return null;
  const item = focusedQuestion(next);
  if (session.answer !== undefined || next.answer === undefined) return null;
  return {
    id, date, sequenceAt, ref: item.id, skill: item.skill, level: item.level,
    response: next.answer, outcome: grade(item, next.answer) ? 'correct' : 'miss',
    timed: false, guided: true, fresh: !attempts.some(row => row.ref === item.id),
  };
}

function confirmedTarget(item, row) {
  return passedRetest(row) && grade(item, row.response) && (!row.initialResponse || grade(item, row.initialResponse));
}

export function focusedProgress(lesson, state, today, lookup) {
  const order = (a, b) => a.date.localeCompare(b.date) || (a.sequenceAt ?? 0) - (b.sequenceAt ?? 0);
  const records = attemptFreshness(state.attempts.filter(row => row.skill === lesson.skill && row.date <= today).sort(order));
  const applications = new Set(lesson.applications.map(item => item.id));
  const applied = records.find(row => row.guided && row.outcome === 'correct' && applications.has(row.ref));
  if (!applied) return { lesson, applied: null, passes: [], due: null, target: null };

  let scheduled = addDays(applied.date, 2);
  const targetItems = new Map(lesson.checks.map(item => [item.id, item]));
  const passes = [];
  const dueDate = () => (state.retestDates ?? []).find(row =>
    row.skill === lesson.skill && row.stage === passes.length + 1 && row.original === scheduled)?.date ?? scheduled;

  for (const row of records) {
    const item = targetItems.get(row.ref);
    if (!item || !row.focusedCheck || !row.fresh || !row.timed || row.guided || row.hintsUsed ||
        row.trial || row.setupShown || row.date < dueDate()) continue;
    if (confirmedTarget(item, row)) {
      passes.push({ item, date: row.date });
      if (passes.length === 2) break;
      scheduled = addDays(row.date, 5);
    } else {
      passes.length = 0;
      scheduled = addDays(row.date, 2);
    }
  }
  if (passes.length === 2) return { lesson, applied, passes, due: null, target: null };
  const [target] = unseenQuestionFamilies(lesson.checks, practiceExposure(state), lookup);
  return { lesson, applied, passes, due: dueDate(), target: target ?? null };
}
