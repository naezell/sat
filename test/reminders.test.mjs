import assert from 'node:assert/strict';
import { generateKeyPairSync, randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { bluebookCalendar, satTarget } from '../src/official-cadence.mjs';
import { emptyState } from '../src/model.mjs';
import { pushEndpoint, reminderClock, reminderFor, reminderResponse, runReminders, sendReminder,
  validateReminderOptions, validateSubscription } from '../worker/reminders.mjs';

const now = Date.parse('2026-12-01T00:15:00Z');
const endpoint = 'https://web.push.apple.com/test-subscription';
const email = 'family@example.test';
const options = { zone: 'America/Chicago', time: '18:00', retests: true, debriefs: true };
const device = { zone: options.zone, preferred_time: options.time, retests: 1, debriefs: 1 };
const owner = 'firebase:project:student';
const auth = { uid: 'student' };

function keyPair() {
  const { privateKey } = generateKeyPairSync('ec', { namedCurve: 'P-256' });
  const { x, y, d } = privateKey.export({ format: 'jwk' });
  const publicKey = Buffer.concat([Buffer.from([4]), Buffer.from(x, 'base64url'), Buffer.from(y, 'base64url')]).toString('base64url');
  return { publicKey, privateKey: d };
}
const server = keyPair();
const subscription = { endpoint, keys: { p256dh: keyPair().publicKey, auth: randomBytes(16).toString('base64url') } };
const state = emptyState();
state.attempts = ['one', 'two'].map(ref => ({ id: ref, ref, skill: 'systems', date: '2026-11-28', outcome: 'miss', fresh: true, confidence: 'high' }));
const target = satTarget(state);
state.bluebookCheckpoints = [{ target, scheduled: bluebookCalendar(state, target)[0].date,
  actualDate: '2026-11-29', finishedAt: now - 86400_000, form: 'Practice Test 4' }];

function fixture(t) {
  const sqlite = new DatabaseSync(':memory:');
  t.after(() => sqlite.close());
  sqlite.exec(readFileSync(new URL('../drizzle/0002_reminders.sql', import.meta.url), 'utf8'));
  sqlite.exec('CREATE TABLE sat_sync (owner_id TEXT PRIMARY KEY, data TEXT)');
  sqlite.prepare('INSERT INTO sat_sync VALUES(?,?)').run(owner, JSON.stringify(state));
  const DB = { prepare: sql => ({ bind: (...params) => ({
    first: async () => sqlite.prepare(sql).get(...params),
    all: async () => ({ results: sqlite.prepare(sql).all(...params) }),
    run: async () => ({ meta: sqlite.prepare(sql).run(...params) }),
  }) }) };
  return { DB, FIREBASE_PROJECT_ID: 'project', SAT_ALLOWED_UIDS: 'student, sibling',
    VAPID_PUBLIC_KEY: server.publicKey, VAPID_PRIVATE_KEY: server.privateKey };
}

function post(body, origin = 'https://test.example') {
  return new Request('https://test.example/api/reminders', { method: 'POST',
    headers: { origin, 'content-type': 'application/json' }, body: JSON.stringify(body) });
}

test('accepts only valid supported provider endpoints and complete local reminder settings', () => {
  assert.deepEqual(validateReminderOptions(options), options);
  for (const change of [{ zone: 'Not/AZone' }, { time: '18:13' }, { time: '24:00' }, { retests: false, debriefs: false }]) {
    assert.equal(validateReminderOptions({ ...options, ...change }), null);
  }
  assert.equal(validateSubscription(subscription).endpoint, endpoint);
  assert.equal(validateSubscription({ ...subscription, keys: { ...subscription.keys, auth: 'short' } }), null);
  for (const bad of ['http://web.push.apple.com/token', 'https://web.push.apple.com.other.test/token', 'https://user@web.push.apple.com/token',
    'https://web.push.apple.com:81/token', 'https://web.push.apple.com/token?forward=yes', 'https://127.0.0.1/token']) assert.equal(pushEndpoint(bad), null);
});

test('schedules in the student’s zone across daylight saving and sends only actionable categories', () => {
  assert.deepEqual(reminderClock(now, 'America/Chicago'), { date: '2026-11-30', minute: 1095 });
  assert.deepEqual(reminderClock(Date.parse('2027-07-02T00:15:00Z'), 'America/Chicago'), { date: '2027-07-01', minute: 1155 });
  assert.equal(reminderFor(device, state, now - 30 * 60_000), null);
  assert.equal(reminderFor(device, emptyState(), now), null);
  const alert = reminderFor(device, state, now);
  assert.equal(alert.page, 'today');
  assert.match(alert.body, /retest and a Bluebook debrief/);
  assert.equal(reminderFor({ ...device, retests: false }, state, now).page, 'debrief');
  assert.equal(reminderFor({ ...device, debriefs: false }, state, now).body, 'A fresh retest is ready.');
  assert.equal(reminderFor({ ...device, retest_key: alert.retestKey, debrief_key: alert.debriefKey }, state, now + 86400_000), null);
  assert.equal(reminderFor({ ...device, last_sent_day: alert.date }, state, now), null);
  const completed = { ...state, bluebookCheckpoints: [{ ...state.bluebookCheckpoints[0], debriefedAt: now }] };
  assert.equal(reminderFor({ ...device, retests: false }, completed, now), null);
});

test('subscription management isolates accounts, checks origin and rate-limits test alerts', async t => {
  const env = fixture(t);
  const enable = { action: 'enable', ...options, subscription };
  assert.equal((await reminderResponse(post(enable, 'https://other.example'), env, auth)).status, 403);
  const initial = await reminderResponse(new Request('https://test.example/api/reminders'), env, auth);
  assert.deepEqual(await initial.json(), { available: true, publicKey: server.publicKey });
  assert.equal((await reminderResponse(post(enable), env, auth)).status, 200);
  assert.equal((await reminderResponse(post(enable), env, { uid: 'sibling' })).status, 409);
  assert.deepEqual(await (await reminderResponse(post({ action: 'status', endpoint }), env, { uid: 'sibling' })).json(), { enabled: false });
  let received = 0;
  const send = async (_env, item, message) => {
    assert.equal(item.endpoint, endpoint);
    assert.equal(JSON.stringify(message).includes(email), false);
    received++;
    return 201;
  };
  assert.deepEqual(await (await reminderResponse(post({ action: 'test', endpoint }), env, auth, send)).json(), { sent: true });
  assert.equal((await reminderResponse(post({ action: 'test', endpoint }), env, auth, send)).status, 429);
  assert.equal(received, 1);
  await reminderResponse(post({ action: 'disable', endpoint }), env, { uid: 'sibling' });
  assert.equal((await (await reminderResponse(post({ action: 'status', endpoint }), env, auth)).json()).enabled, true);
  await reminderResponse(post({ action: 'disable', endpoint }), env, auth);
  assert.equal((await (await reminderResponse(post({ action: 'status', endpoint }), env, auth)).json()).enabled, false);
});

test('scheduled delivery reads synced work, suppresses duplicates and removes expired endpoints', async t => {
  const env = fixture(t);
  const enable = { action: 'enable', ...options, subscription };
  let sends = 0;
  const record = async (_env, item, message) => {
    assert.equal(item.endpoint, endpoint);
    assert.match(message.body, /retest and a Bluebook debrief/);
    sends++;
    return 201;
  };
  await runReminders(env, now, record);
  assert.equal(sends, 0);
  await reminderResponse(post(enable), env, auth);
  await runReminders(env, now - 30 * 60_000, record);
  assert.equal(sends, 0);
  await Promise.all([runReminders(env, now, record), runReminders(env, now, record)]);
  await runReminders(env, now + 86400_000, record);
  assert.equal(sends, 1);
  await reminderResponse(post({ action: 'disable', endpoint }), env, auth);
  await reminderResponse(post(enable), env, auth);
  await runReminders(env, now, async () => 410);
  assert.equal((await (await reminderResponse(post({ action: 'status', endpoint }), env, auth)).json()).enabled, false);
});

test('Web Push uses a signed authorization and encrypts the payload before transport', async t => {
  const env = fixture(t);
  const secret = 'private synthetic message';
  const status = await sendReminder(env, subscription, { body: secret, page: 'today' }, async (url, init) => {
    assert.equal(url, endpoint);
    assert.equal(init.method.toUpperCase(), 'POST');
    assert.equal(init.redirect, 'error');
    const headers = new Headers(init.headers);
    assert.match(headers.get('authorization'), /^vapid /i);
    assert.equal(headers.get('content-encoding'), 'aes128gcm');
    assert.equal(Buffer.from(init.body).includes(secret), false);
    return new Response(null, { status: 201 });
  });
  assert.equal(status, 201);
});

test('Chrome and Firefox subscriptions use approved HTTPS hosts and provider-specific paths', () => {
  for (const url of [
    'https://fcm.googleapis.com/fcm/send/example:123-xyz',
    'https://updates.push.services.mozilla.com/wpush/v2/example_123',
    'https://push.services.mozilla.com/wpush/v1/example_123',
  ]) {
    assert.equal(pushEndpoint(url), url);
    assert.ok(validateSubscription({ ...subscription, endpoint: url }));
  }
  for (const url of [
    'https://fcm.googleapis.com/different/path',
    'https://fcm.googleapis.com.evil.example/fcm/send/example',
    'https://updates.push.services.mozilla.com/other-path/example',
    'https://updates.push.services.mozilla.com/wpush/v2/example?extra=1',
  ]) assert.equal(pushEndpoint(url), null);
});
