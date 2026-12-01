import assert from 'node:assert/strict';
import test from 'node:test';
import { vocabulary, wordQueue } from '../src/word-review.mjs';
import { backupReminder } from '../src/backup-status.mjs';
import { studySnapshot } from '../src/daily-session.mjs';
import { reconcileProgress } from '../src/family-client.mjs';
import { emptyState, validateState } from '../src/model.mjs';
import { parentResponse, parentSummary, tutorAttempt, tutorLocalDay, tutorResponse } from '../worker/family-features.mjs';
import { questions } from '../src/questions.mjs';

const day = 86_400_000;
const start = Date.parse('2026-11-30T12:00:00Z');
const saturday = '2026-11-28';
const monday = '2026-11-30';
const tuesday = '2026-12-01';
const wednesday = '2026-12-02';
const vocab = (word, date, correct) => ({ id: word + '/' + date, word, date, correct, seconds: 30 });

test('vocabulary cards have unique keys, original context, and plausible distinct choices', () => {
  assert.equal(new Set(vocabulary.map(card => card.word)).size, vocabulary.length);
  assert.ok(vocabulary.length >= 300);
  for (const card of vocabulary) {
    assert.ok(card.sentences.length >= 1);
    assert.equal(new Set(card.sentences).size, card.sentences.length);
    assert.ok(card.sentences.every(text => text.includes('{' + card.word + '}')));
    assert.equal(new Set([card.meaning, ...card.distractors]).size, card.distractors.length + 1);
    assert.ok(card.distractors.length >= 1);
    assert.ok(card.clue);
  }
});

test('new word batches, early retry after a miss, delayed correct review, and daily limit', () => {
  assert.deepEqual(wordQueue([], saturday), []);
  assert.equal(wordQueue([], monday).length, 3);
  const seen = [vocab('qualify', monday, false), vocab('yield', monday, true)];
  assert.equal(wordQueue(seen, tuesday)[0].card.word, 'qualify');
  assert.equal(wordQueue(seen, tuesday)[0].count, 1);
  assert.ok(wordQueue(seen, wednesday).some(row => row.card.word === 'yield'));
  const five = vocabulary.slice(0, 5).map(card => vocab(card.word, monday, false));
  assert.equal(wordQueue(five, monday).length, 0);
});

test('word review survives restore, merges independent accounts’ device edits and counts study time', () => {
  const base = emptyState();
  const one = validateState({ ...base, vocabReviews: [vocab('yield', monday, true)] });
  const two = validateState({ ...base, vocabReviews: [vocab('qualify', monday, false)] });
  const merged = reconcileProgress(base, one, two);
  assert.equal(merged.vocabReviews.length, 2);
  assert.deepEqual(validateState(merged), merged);
  assert.equal(studySnapshot(merged, monday).minutes, 1);
  assert.equal(studySnapshot(merged, monday).streak, 1);
});

test('backups are due after a week offline or of unsynced changes and exporting clears the reminder', () => {
  assert.equal(backupReminder({ started: start }, start + 7 * day, false), true);
  assert.equal(backupReminder({ started: start, exported: start + 6 * day }, start + 7 * day, false), false);
  assert.equal(backupReminder({ started: start, lastSync: start }, start + 8 * day, true), false);
  assert.equal(backupReminder({ unsyncedSince: start }, start + 7 * day, true), true);
  assert.equal(backupReminder({ unsyncedSince: start, exported: start + 7 * day }, start + 8 * day, true), false);
});

const item = questions[0];
const miss = item.choices ? String((item.answer + 1) % 4) : String(item.answer + 1);
const saved = { id: 'first-try', ref: item.id, skill: item.skill, date: monday,
  response: '0', initialResponse: miss, timed: true, confidence: 'high', outcome: 'miss', fresh: true };
const progress = validateState({ ...emptyState(), attempts: [saved],
  scores: [{ id: 'score-1', date: monday, source: 'bluebook', form: '5', comparable: true, total: 1430, math: 730, reading: 700 },
    { id: 'official', date: monday, source: 'official', form: '', comparable: false, total: 1520, math: 760, reading: 760 }] });

test('parent response is restricted to the configured owner and returns summaries without raw records', async () => {
  let reads = [];
  const env = { FIREBASE_PROJECT_ID: 'demo', SAT_PARENT_UID: 'parent', SAT_ALLOWED_UIDS: 'parent,a,b',
    SAT_STUDENT_UIDS: 'a,b,outside', DB: { prepare: () => ({ bind: uid => ({ first: async () => {
      reads.push(uid); return { data: JSON.stringify(progress) };
    } }) }) } };
  const request = new Request('https://test.local/api/family-report');
  assert.equal((await parentResponse(request, env, { uid: 'a' })).status, 403);
  assert.deepEqual(reads, []);
  assert.equal((await parentResponse(new Request(request, { method: 'POST' }), env, { uid: 'parent' })).status, 405);
  const report = await (await parentResponse(request, env, { uid: 'parent' })).json();
  assert.deepEqual(reads, ['firebase:demo:a', 'firebase:demo:b']);
  assert.equal(report.students.length, 2);
  assert.equal(Object.hasOwn(report.students[0], 'attempts'), false);
  assert.equal(Object.hasOwn(report.students[0], 'scores'), false);
  const one = parentSummary(progress, monday);
  assert.equal(one.bluebook[0].total, 1430);
  assert.equal(one.bluebook.length, 1);
  assert.equal(one.skills.length, 1);
});

test('tutor uses the saved first wrong answer and requires confidence before helping', () => {
  assert.equal(tutorAttempt(progress, saved.id).response, miss);
  assert.equal(tutorAttempt({ attempts: [{ ...saved, confidence: 'unknown' }] }, saved.id), null);
  assert.equal(tutorAttempt({ attempts: [{ ...saved, initialResponse: '' }] }, saved.id), null);
  assert.equal(tutorAttempt({ attempts: [{ ...saved, trial: true }] }, saved.id), null);
  assert.equal(tutorAttempt({ attempts: [{ ...saved, initialResponse: String(item.answer) }] }, saved.id), null);
});

test('AI selects a reviewed Socratic move and the worked answer is released only after a hint', async () => {
  let hint;
  let modelRequest;
  const env = { FIREBASE_PROJECT_ID: 'demo',
    AI: { run: async (_, request) => { modelRequest = request; return { response: 'constraint' }; } },
    DB: { prepare: sql => ({ bind: (...params) => ({
      first: async () => sql.startsWith('SELECT data') ? { data: JSON.stringify(progress) } : hint,
      run: async () => { hint = sql.startsWith('UPDATE') ? { move: params[0], ai: params[1] } : { move: 'check', ai: 0 }; return { meta: { changes: 1 } }; },
    }) }) } };
  const account = { uid: 'student-uid', email: 'private@example.test' };
  const get = step => tutorResponse(new Request('https://test.local/api/tutor', { method: 'POST',
    headers: { origin: 'https://test.local', 'content-type': 'application/json' },
    body: JSON.stringify({ id: saved.id, step }) }), env, account);
  assert.equal((await get('solution')).status, 409);
  const hintResponse = await (await get('hint')).json();
  assert.match(hintResponse.hint, /condition/);
  assert.equal(hintResponse.ai, true);
  assert.equal(Object.hasOwn(hintResponse, 'answer'), false);
  assert.doesNotMatch(JSON.stringify(modelRequest), /student-uid|private@example|first-try/);
  const explanation = await (await get('solution')).json();
  assert.equal(explanation.explanation, item.explanation);
});

test('tutor day rolls over at local midnight and invalid zones fall back safely', () => {
  const before = Date.parse('2026-12-01T05:59:59Z');
  assert.equal(tutorLocalDay(before, 'America/Chicago'), '2026-11-30');
  assert.equal(tutorLocalDay(before + 1000, 'America/Chicago'), '2026-12-01');
  assert.equal(tutorLocalDay(before, 'Asia/Tokyo'), '2026-12-01');
  assert.equal(tutorLocalDay(before, 'not-a-zone', 'America/Chicago'), '2026-11-30');
  assert.equal(tutorLocalDay(before, 'not-a-zone'), '2026-12-01');
});
