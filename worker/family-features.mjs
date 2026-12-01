import { addHardChoiceReasons } from '../src/hard-choice-reasons.mjs';
import { unpackProgress } from '../src/sync-storage.mjs';
import { dailyPractice } from '../src/daily-bank.mjs';
import { emptyState, localDate, addDays, bluebookTrend, grade, skills, validateState } from '../src/model.mjs';
import { studySnapshot, rankDailySkills } from '../src/daily-session.mjs';
import { practiceProgress } from '../src/practice-progress.mjs';
import { calendarSummary, calendarTasks } from '../src/official-cadence.mjs';
import { questions } from '../src/questions.mjs';
import { readingPractice } from '../src/mock-reading.mjs';
import { lessonItems } from '../src/lessons.mjs';
import { coachItems } from '../src/coach-items.mjs';
import { expandedPractice } from '../src/hard-skill-practice.mjs';
import { hardMathItems } from '../src/hard-math-module.mjs';
import { readingModules } from '../src/reading-modules.mjs';
import { mockItems } from '../src/mock.mjs';
import { adaptiveItems } from '../src/adaptive.mjs';
import { proofRetests } from '../src/reading-proof.mjs';
import { privateJson } from './family-auth.mjs';

const reviewedItems = new Map([...adaptiveItems, ...proofRetests, ...dailyPractice, ...questions, ...readingPractice, ...lessonItems, ...coachItems, ...expandedPractice,
  ...hardMathItems, ...Object.values(readingModules).flat(), ...mockItems].map(addHardChoiceReasons).map(item => [item.id, item]));

export const progressOwner = (env, uid) => 'firebase:' + env.FIREBASE_PROJECT_ID + ':' + uid;
export const isParent = (env, uid) => Boolean(env.SAT_PARENT_UID && uid === env.SAT_PARENT_UID);
const approvedIds = text => String(text ?? '').split(',').map(value => value.trim()).filter(Boolean);
const tutorDailyLimit = 12;

async function savedProgress(env, uid) {
  const saved = await env.DB.prepare('SELECT data FROM sat_sync WHERE owner_id = ?').bind(progressOwner(env, uid)).first();
  return saved?.data && saved.data !== 'null' ? validateState(await unpackProgress(saved.data)) : emptyState();
}

export function parentSummary(state, today) {
  const grouped = practiceProgress(state.attempts, today);
  const summary = calendarSummary(state, today, Date.now());
  const checks = state.calendarChecks ?? {};
  return {
    study: studySnapshot(state, today), sections: grouped.sections,
    bluebook: bluebookTrend(state.scores).filter(row => row.date <= today).slice(-6)
      .map(({ date, math, reading, total }) => ({ date, math, reading, total })),
    skills: rankDailySkills(state.attempts, today).filter(row => row.errors).slice(0, 3).map(row => skills[row.skill].label),
    sat: summary.target,
    deadlines: calendarTasks(summary.target).filter(task => task.due >= today &&
      !checks[summary.target + '/' + task.id]?.checked).slice(0, 5).map(({ title, due }) => ({ title, due })),
    practice: summary.nextTest?.date,
    debrief: summary.pendingReview?.debriefDue,
  };
}

export async function parentResponse(request, env, account) {
  if (!isParent(env, account.uid)) return privateJson({ error: 'Parent access is required.' }, 403);
  if (request.method !== 'GET') return privateJson({ error: 'Method unavailable.' }, 405);
  const current = localDate();
  const supplied = new URL(request.url).searchParams.get('date');
  const today = [addDays(current, -1), current, addDays(current, 1)].includes(supplied) ? supplied : current;
  const allowed = new Set(approvedIds(env.SAT_ALLOWED_UIDS));
  const students = [...new Set(approvedIds(env.SAT_STUDENT_UIDS))]
    .filter(uid => uid !== account.uid && allowed.has(uid)).slice(0, 2);
  const labels = approvedIds(env.SAT_STUDENT_LABELS);
  return privateJson({ students: await Promise.all(students.map(async (uid, index) => ({
    name: labels[index] ?? 'Student ' + (index + 1), ...parentSummary(await savedProgress(env, uid), today),
  }))) });
}

const moves = {
  target: 'What precise quantity or claim does the question ask for? Check whether your answer addresses that target.',
  evidence: 'Which words or data in the prompt support your choice? Look for a detail that would rule it out.',
  constraint: 'What condition must a valid answer satisfy? Apply that condition to your chosen answer.',
  check: 'How could you test your answer against the original information? Try one quick substitution or comparison.',
};

export function tutorAttempt(state, id) {
  const row = state.attempts.find(entry => entry.id === id);
  const item = reviewedItems.get(row?.ref);
  const response = row?.initialResponse ?? (row?.guided && !row?.timed ? row.response : '');
  if (!item || item.skill !== row.skill || row.outcome !== 'miss' || row.trial ||
      typeof response !== 'string' || !response || !['low', 'medium', 'high'].includes(row.confidence) ||
      grade(item, response)) return null;
  const numeric = /^[+−-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\/[+−-]?(?:\d+(?:\.\d*)?|\.\d+))?$/.test(response);
  const choice = item.choices ? (/^[0-3]$/.test(response) ? item.choices[Number(response)] : null) : numeric ? response : null;
  return choice ? { row, item, choice, response } : null;
}

export function tutorLocalDay(timestamp, zone, requestZone) {
  for (const timeZone of [zone, requestZone]) {
    if (typeof timeZone !== 'string' || timeZone.length > 64 || !/^[A-Za-z0-9_+\/-]+$/.test(timeZone)) continue;
    try {
      const date = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone, year: 'numeric', month: '2-digit',
        day: '2-digit' }).formatToParts(timestamp).map(({ type, value }) => [type, value]));
      return [date.year, date.month, date.day].join('-');
    } catch { /* Try the request time zone, then UTC. */ }
  }
  return new Date(timestamp).toISOString().slice(0, 10);
}

export async function tutorResponse(request, env, account) {
  if (request.method !== 'POST') return privateJson({ error: 'Method unavailable.' }, 405);
  if (request.headers.get('origin') !== new URL(request.url).origin ||
      !request.headers.get('content-type')?.startsWith('application/json')) return privateJson({ error: 'Open the SAT app to continue.' }, 403);
  const reader = request.body?.getReader();
  if (!reader) return privateJson({ error: 'Choose a saved answer.' }, 400);
  let body = '';
  const decoder = new TextDecoder();
  try {
    for (let chunk = await reader.read(); !chunk.done; chunk = await reader.read()) {
      body += decoder.decode(chunk.value, { stream: true });
      if (body.length > 512) { await reader.cancel(); return privateJson({ error: 'Request is too large.' }, 413); }
    }
    body += decoder.decode();
  } catch { return privateJson({ error: 'Choose a saved answer.' }, 400); }
  let input;
  try { input = JSON.parse(body); } catch { return privateJson({ error: 'Choose a saved answer.' }, 400); }
  if (typeof input?.id !== 'string' || input.id.length > 80 || !['hint', 'solution'].includes(input.step)) {
    return privateJson({ error: 'Choose a saved answer.' }, 400);
  }
  const attempt = tutorAttempt(await savedProgress(env, account.uid), input.id);
  if (!attempt) return privateJson({ error: 'Save your answer and confidence, then wait for sync. The tutor supports selected original practice questions.' }, 409);
  const { item, choice, row } = attempt;
  const owner = progressOwner(env, account.uid);
  const day = tutorLocalDay(Date.now(), input.zone, request.cf?.timezone);
  if (input.step === 'solution') {
    const opened = await env.DB.prepare('SELECT 1 AS opened FROM sat_tutor_hints WHERE owner_id = ? AND day = ? AND attempt_id = ?')
      .bind(owner, day, row.id).first();
    if (!opened) return privateJson({ error: 'Open a hint before revealing the worked answer.' }, 409);
    return privateJson({ answer: item.choices?.[item.answer] ?? item.answer, explanation: item.explanation,
      reason: item.choiceReasons?.[Number(attempt.response)] });
  }

  const existing = await env.DB.prepare('SELECT move, ai FROM sat_tutor_hints WHERE owner_id = ? AND day = ? AND attempt_id = ?')
    .bind(owner, day, row.id).first();
  if (existing) return privateJson({ hint: moves[existing.move] ?? moves.check, ai: Boolean(existing.ai), choice });

  const reserved = await env.DB.prepare(`INSERT INTO sat_tutor_hints (owner_id, day, attempt_id, move, ai)
    SELECT ?, ?, ?, ?, 0 WHERE (SELECT COUNT(*) FROM sat_tutor_hints WHERE owner_id = ? AND day = ?) < ?
    ON CONFLICT(owner_id, day, attempt_id) DO NOTHING`).bind(owner, day, row.id, 'check', owner, day, tutorDailyLimit).run();
  if (reserved.meta.changes !== 1) return privateJson({ error: 'Daily tutor limit reached. Worked answers are available in your practice results.' }, 429);
  let move = item.passage ? 'evidence' : 'check';
  let ai = false;
  if (env.AI) {
    try {
      const response = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
        max_tokens: 8,
        temperature: 0,
        messages: [
          { role: 'system', content: 'Select one Socratic coaching move for the supplied incorrect answer. Reply with one word only. target = reread the requested result, evidence = check passage or data, constraint = test a required condition, check = substitute or validate. Never give the solution.' },
          { role: 'user', content: JSON.stringify({ question: [item.passage, item.prompt].filter(Boolean).join('\n').slice(0, 1800),
            context: item.figure?.description?.slice(0, 400), incorrectAnswer: String(choice).slice(0, 220) }) },
        ],
      });
      const suggested = typeof response?.response === 'string' ? response.response.trim().toLowerCase().replace(/\.$/, '') : '';
      if (Object.hasOwn(moves, suggested)) { move = suggested; ai = true; }
    } catch { /* A reviewed coaching prompt remains available. */ }
  }
  await env.DB.prepare('UPDATE sat_tutor_hints SET move = ?, ai = ? WHERE owner_id = ? AND day = ? AND attempt_id = ?')
    .bind(move, Number(ai), owner, day, row.id).run();
  return privateJson({ hint: moves[move], ai, choice });
}
