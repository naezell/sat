import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { addDays, emptyState, validateState } from '../src/model.mjs';
import { handleSync } from '../worker/sync.mjs';
import { syncCapacity, syncBodyLimit } from '../src/sync-storage.mjs';
import { mergeBackups, parseScoreSummary } from '../src/sync-tools.mjs';
import { auditBank } from '../src/content-quality.mjs';

test('private sync isolates accounts and rejects stale or cross-origin writes', async () => {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(readFileSync(new URL('../drizzle/0000_private_sync.sql', import.meta.url), 'utf8'));
  const db = { prepare(sql) { const statement = sqlite.prepare(sql); return {
    bind(...values) { return { first: () => statement.get(...values),
      run: () => ({ meta: { changes: statement.run(...values).changes } }) }; },
  }; } };
  const fetch = (owner, payload, origin = 'https://example.com') => handleSync(new Request('https://example.com/api/sat-sync', {
    method: payload ? 'PUT' : 'GET', headers: { ...(owner ? { 'oai-authenticated-user-id': owner } : {}),
      origin, 'content-type': 'application/json' }, ...(payload ? { body: JSON.stringify(payload) } : {}),
  }), db);
  assert.equal((await fetch('')).status, 401);
  const snapshot = { revision: 0, state: emptyState() };
  assert.equal((await fetch('student', snapshot, 'https://other.example')).status, 403);
  assert.equal((await fetch('student', snapshot)).status, 200);
  assert.equal((await fetch('student', snapshot)).status, 409);
  assert.equal((await fetch('parent')).status, 200);
  assert.equal((await (await fetch('parent')).json()).state, null);
  assert.equal((await (await fetch('student')).json()).revision, 1);
  assert.equal((await fetch('student', { ...snapshot, revision: 1 })).status, 200);
  assert.equal((await fetch('student', { state: null, revision: 2 })).status, 200);
  const deleted = await (await fetch('student')).json();
  assert.deepEqual(deleted, { revision: 3, state: null });
  assert.equal((await fetch('student', { ...snapshot, revision: 2 })).status, 409);
  assert.equal((await fetch('student', { ...snapshot, revision: 3 })).status, 200);
  sqlite.close();
});

test('backup conflict recovery preserves new records and follows the chosen preference', () => {
  const score = id => ({ id, date: '2026-11-30', source: 'official', total: 1350, math: null, reading: null });
  const device = { ...emptyState(), scores: [score('a'), score('b')] };
  const cloud = { ...emptyState(), scores: [{ ...score('a'), total: 1390 }, score('c')] };
  const merged = mergeBackups(device, cloud, 'cloud');
  assert.equal(merged.scores.length, 3);
  assert.equal(merged.scores.find(x => x.id === 'a').total, 1390);
  assert.equal(mergeBackups(device, cloud).scores.find(x => x.id === 'a').total, 1350);
});

test('score intake picks only labeled fields and question audit reports exact duplicates', () => {
  assert.deepEqual(parseScoreSummary('Test 7\nTotal 1400\nMath: 690\nReading & Writing: 710\nDate: 2026-11-30\nQ14'), {
    form: '7', total: '1400', math: '690', reading: '710', date: '2026-11-30',
  });
  assert.deepEqual(parseScoreSummary('Choose 900 items in 7 groups'), {});
  const item = { id: 'q1', skill: 'linear', prompt: 'Solve x + 2 = 4.', answer: 2, explanation: 'Subtract 2.' };
  const rows = auditBank([item, { ...item, id: 'q2', answer: NaN }]);
  assert.deepEqual(rows[0].issues, ['Duplicate question text']);
  assert.deepEqual(rows[1].issues, ['Duplicate question text', 'Invalid answer or choices']);
});

test('5,000 attempts with pace records sync without discarding notes or playback detail', async t => {
  const sqlite = new DatabaseSync(':memory:');
  t.after(() => sqlite.close());
  sqlite.exec(readFileSync(new URL('../drizzle/0000_private_sync.sql', import.meta.url), 'utf8'));
  const db = { prepare(sql) { const statement = sqlite.prepare(sql); return {
    bind(...values) { return { first: () => statement.get(...values),
      run: () => ({ meta: { changes: statement.run(...values).changes } }) }; },
  }; } };
  const state = validateState({ ...emptyState(), attempts: Array.from({ length: 5000 }, (_, i) => ({
    id: 'mock-student-session-' + Math.floor(i / 40) + '-item-' + i,
    ref: 'question-' + i, skill: 'systems', level: 'Medium', date: addDays('2026-11-01', Math.floor(i / 40)),
    outcome: i % 5 ? 'correct' : 'miss', response: String(i % 4), firstResponse: String(i % 4),
    confidence: 'high', timed: true, fresh: true, seconds: 30 + i % 89, slow: i % 5 === 0,
    pace: { visited: true, first: 29, last: i % 25, before: 'miss' },
    work: 'I wrote both equations, then used elimination and substituted the value back.',
    cue: 'Check which quantity the question asks for.',
  })) });
  const url = 'https://example.com/api/sat-sync';
  const payload = JSON.stringify({ revision: 0, state });
  assert.ok(Buffer.byteLength(payload) > 900_000);
  assert.equal(await syncCapacity(state), 'ok');
  const put = await handleSync(new Request(url, { method: 'PUT', body: payload,
    headers: { origin: new URL(url).origin, 'content-type': 'application/json' } }), db, 'student');
  assert.equal(put.status, 200);
  const row = sqlite.prepare('SELECT data FROM sat_sync WHERE owner_id = ?').get('student');
  assert.match(row.data, /^gzip:/);
  const get = await handleSync(new Request(url), db, 'student');
  assert.deepEqual((await get.json()).state, state);
  assert.equal(await syncCapacity({ notes: 'α'.repeat(syncBodyLimit * .43) }), 'near');
  assert.equal(await syncCapacity({ notes: 'α'.repeat(syncBodyLimit * .51) }), 'full');
});
