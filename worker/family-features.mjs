import { lessons } from '../src/lessons.mjs';
import { teachBack } from './teach-back.mjs';
import { masteryProjection } from './mastery.mjs';
import { questionById, wrongChoiceReason } from '../src/question-bank.mjs';
import { unpackProgress } from '../src/sync-storage.mjs';
import { emptyState, localDate, addDays, grade, skills, validateState } from '../src/model.mjs';
import { parentSummary } from '../src/parent-summary.mjs';
export { parentSummary };
import { approvedIds, familyStudentIds, privateJson } from './family-auth.mjs';

export const progressOwner = (env, uid) => 'firebase:' + env.FIREBASE_PROJECT_ID + ':' + uid;
export const isParent = (env, uid) => Boolean(env.SAT_PARENT_UID && uid === env.SAT_PARENT_UID);
const tutorDailyLimit = 12;

async function savedProgress(env, uid) {
  const saved = await env.DB.prepare('SELECT data, revision FROM sat_sync WHERE owner_id = ?').bind(progressOwner(env, uid)).first();
  const raw = saved?.data ? await unpackProgress(saved.data) : null;
  return { state: raw ? validateState(raw) : emptyState(), savedAt: raw?.syncSavedAt ?? null, revision: saved?.revision ?? 0 };
}

export async function parentResponse(request, env, account) {
  if (!isParent(env, account.uid)) return privateJson({ error: 'Parent access is required.' }, 403);
  if (request.method !== 'GET') return privateJson({ error: 'Method unavailable.' }, 405);
  const current = localDate();
  const supplied = new URL(request.url).searchParams.get('date');
  const today = [addDays(current, -1), current, addDays(current, 1)].includes(supplied) ? supplied : current;
  const students = familyStudentIds(env);
  const labels = approvedIds(env.SAT_STUDENT_LABELS);
  return privateJson({ students: await Promise.all(students.map(async (uid, index) => {
    const { state, savedAt, revision } = await savedProgress(env, uid);
    const mastery = state.masteryEnabled ? await masteryProjection(env.DB, progressOwner(env, uid), { state, revision }, today) : undefined;
    return { name: labels[index] ?? 'Student ' + (index + 1), ...parentSummary(state, today, savedAt, mastery) };
  })) });
}

const moves = {
  target: 'What precise quantity or claim does the question ask for? Check whether your answer addresses that target.',
  evidence: 'Which words or data in the prompt support your choice? Look for a detail that would rule it out.',
  constraint: 'What condition must a valid answer satisfy? Apply that condition to your chosen answer.',
  check: 'How could you test your answer against the original information? Try one quick substitution or comparison.',
};

export function tutorAttempt(state, id) {
  const row = state.attempts.find(entry => entry.id === id);
  const item = row && Object.hasOwn(questionById, row.ref) ? questionById[row.ref] : null;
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
      if (body.length > 4096) { await reader.cancel(); return privateJson({ error: 'Request is too large.' }, 413); }
    }
    body += decoder.decode();
  } catch { return privateJson({ error: 'Choose a saved answer.' }, 400); }
  let input;
  try { input = JSON.parse(body); } catch { return privateJson({ error: 'Choose a saved answer.' }, 400); }
  if(input?.step==='board'){
    if(typeof input.id!=='string'||!Object.hasOwn(lessons,input.id)||typeof input.text!=='string'||!input.text.trim()||input.text.length>500)
      return privateJson({error:'Choose a lesson and enter up to 500 characters.'},400);
    const lesson=lessons[input.id],owner=progressOwner(env,account.uid),day=tutorLocalDay(Date.now(),request.cf?.timezone,'America/Chicago');
    const key=[owner,day,'board:'+input.id];
    if(env.AI){
      await env.DB.prepare(`INSERT OR IGNORE INTO sat_tutor_hints (owner_id, day, attempt_id, move, ai)
        SELECT ?, ?, ?, 'check', 0 WHERE (SELECT COUNT(*) FROM sat_tutor_hints WHERE owner_id=? AND day=?) < ?`).bind(...key,owner,day,tutorDailyLimit).run();
    }
    return teachBack(env,key,{text:input.text},{section:skills[input.id].section,question:lesson.problem,solution:lesson.steps.join(' '),skill:skills[input.id].label,board:true});
  }
  if (typeof input?.id !== 'string' || input.id.length > 80 || !['hint', 'solution', 'explain'].includes(input.step)) {
    return privateJson({ error: 'Choose a saved answer.' }, 400);
  }
  const attempt = tutorAttempt((await savedProgress(env, account.uid)).state, input.id);
  if (!attempt) return privateJson({ error: 'Save your answer and confidence, then wait for sync. The tutor supports selected original practice questions.' }, 409);
  const { item, choice, row } = attempt;
  const owner = progressOwner(env, account.uid);
  const day = tutorLocalDay(Date.now(), input.zone, request.cf?.timezone);
  if (input.step === 'explain') {
    return teachBack(env, [owner, day, row.id], input, {
      section: skills[item.skill].section, skill: skills[item.skill].label, confidence: row.confidence,
      passage: item.passage, figure: item.figure?.description, question: item.prompt, choices: item.choices,
      chosen: choice, misconception: wrongChoiceReason(item, attempt.response),
      correct: item.choices?.[item.answer] ?? item.answer, solution: item.explanation,
    });
  }
  if (input.step === 'solution') {
    const opened = await env.DB.prepare('SELECT 1 AS opened FROM sat_tutor_hints WHERE owner_id = ? AND day = ? AND attempt_id = ?')
      .bind(owner, day, row.id).first();
    if (!opened) return privateJson({ error: 'Open a hint before revealing the worked answer.' }, 409);
    return privateJson({ answer: item.choices?.[item.answer] ?? item.answer, explanation: item.explanation,
      reason: wrongChoiceReason(item, attempt.response) });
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
