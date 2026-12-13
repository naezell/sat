import assert from 'node:assert/strict';
import test from 'node:test';
import { familyAuthRoute, familyIdentity } from '../worker/family-auth.mjs';
import worker from '../worker/family.mjs';
import { emptyState } from '../src/model.mjs';
import { reconcileProgress } from '../src/family-client.mjs';

const host = 'https://sat.example';
const env = { FIREBASE_PROJECT_ID: 'sat-test', FIREBASE_API_KEY: 'test-key', SAT_ALLOWED_UIDS: 'student-a, student-b' };
const token = (uid, overrides = {}) => {
  const now = Math.floor(Date.now() / 1000);
  const claims = { aud: 'sat-test', iss: 'https://securetoken.google.com/sat-test', sub: uid, exp: now + 3600, auth_time: now, ...overrides };
  return 'eyJhbGciOiJSUzI1NiJ9.' + Buffer.from(JSON.stringify(claims)).toString('base64url') + '.test-signature';
};
const req = (path, json, headers = {}) => new Request(host + path, {
  ...(json === undefined ? {} : { method: 'POST', body: JSON.stringify(json) }),
  headers: { origin: host, 'content-type': 'application/json', ...headers },
});
const json = (data, status = 200) => Response.json(data, { status });

function mockFirebase(options = {}) {
  return async (raw, request) => {
    const path = new URL(raw).pathname;
    if (path.endsWith(':signInWithPassword')) {
      const { email, password } = JSON.parse(request.body);
      if (password !== 'sample-only') return json({}, 400);
      const uid = email.split('@')[0];
      return json({ idToken: token(uid, options.claims), refreshToken: 'refresh-test', expiresIn: '3600' });
    }
    if (path.endsWith(':lookup')) {
      if (options.rejectLookup) return json({}, 400);
      const { idToken } = JSON.parse(request.body);
      const uid = JSON.parse(Buffer.from(idToken.split('.')[1], 'base64url')).sub;
      return json({ users: [{ localId: uid, email: uid + '@example.com', emailVerified: !options.unverified,
        validSince: options.validSince }] });
    }
    if (path.endsWith(':sendOobCode')) {
      options.onEmail?.(JSON.parse(request.body));
      return json({});
    }
    if (path.endsWith('/token')) return json({ id_token: token('student-a'), expires_in: '3600' });
    throw new Error(path);
  };
}
const login = (identity, name, password = 'sample-only') => familyAuthRoute(
  req('/api/account/login', { email: name + '@example.com', password }), identity, '/api/account/login');

test('login issues secure HTTP-only session cookies only for verified allowed Firebase accounts', async () => {
  const identity = familyIdentity(env, mockFirebase());
  const accepted = await login(identity, 'student-a');
  assert.equal(accepted.status, 200);
  assert.equal((await accepted.json()).account.uid, 'student-a');
  const cookies = accepted.headers.getSetCookie();
  assert.equal(cookies.length, 2);
  assert.ok(cookies.every(value => /Secure; HttpOnly; SameSite=Lax/.test(value)));
  assert.equal((await login(identity, 'outside')).status, 401);
  assert.equal((await login(identity, 'student-a', 'wrong')).status, 401);
  assert.equal((await login(familyIdentity(env, mockFirebase({ claims: { aud: 'wrong' } })), 'student-a')).status, 401);
  assert.equal((await login(familyIdentity(env, mockFirebase({ rejectLookup: true })), 'student-a')).status, 401);
});

test('an approved unverified user gets verification email without session access', async () => {
  let emailRequest;
  const identity = familyIdentity(env, mockFirebase({ unverified: true, onEmail: body => { emailRequest = body; } }));
  const response = await login(identity, 'student-b');
  assert.equal(response.status, 403);
  assert.equal(response.headers.getSetCookie().length, 0);
  assert.equal(emailRequest.requestType, 'VERIFY_EMAIL');
});

test('session renewal, password reset and logout enforce origin and keep reset responses generic', async () => {
  let emailRequest;
  const identity = familyIdentity(env, mockFirebase({ onEmail: body => { emailRequest = body; } }));
  const path = '/api/account/session';
  const response = await familyAuthRoute(req(path, undefined, { cookie: '__Host-sat-refresh=refresh-test' }), identity, path);
  assert.equal((await response.json()).account.uid, 'student-a');
  assert.match(response.headers.getSetCookie()[0], /^__Host-sat-id=/);
  const reset = '/api/account/reset';
  assert.equal((await familyAuthRoute(req(reset, { email: 'student-b@example.com' }, { origin: 'https://other.example' }), identity, reset)).status, 403);
  const resetResponse = await familyAuthRoute(req(reset, { email: 'student-b@example.com' }), identity, reset);
  assert.match((await resetResponse.json()).message, /^If this email has an account/);
  assert.deepEqual(emailRequest, { requestType: 'PASSWORD_RESET', email: 'student-b@example.com' });
  const logout = '/api/account/logout';
  const cleared = await familyAuthRoute(req(logout, {}), identity, logout);
  assert.ok(cleared.headers.getSetCookie().every(value => value.includes('Max-Age=0')));
});

test('the Worker partitions D1 by verified UID and blocks stale tabs and anonymous users', async t => {
  t.mock.method(globalThis, 'fetch', mockFirebase());
  const data = new Map();
  const DB = { prepare: () => ({ bind: (owner, payload) => ({
    first: async () => data.get(owner),
    run: async () => { data.set(owner, { revision: 1, data: payload }); return { meta: { changes: 1 } }; },
  }) }) };
  const settings = { ...env, DB };
  const path = '/api/sat-sync';
  const send = (uid, account, body) => worker.fetch(new Request(host + path, {
    ...(body ? { method: 'PUT', body: JSON.stringify(body) } : {}),
    headers: { origin: host, 'content-type': 'application/json',
      ...(uid ? { cookie: '__Host-sat-id=' + token(uid) } : {}), 'x-sat-account': account,
      'oai-authenticated-user-id': 'arbitrary-legacy-header' },
  }), settings);
  assert.equal((await send(null, 'student-a')).status, 401);
  assert.equal((await send('student-b', 'student-a')).status, 401);
  assert.equal((await send('student-a', 'student-a', { revision: 0, state: { ...emptyState(), goal: 1530 } })).status, 200);
  assert.equal((await send('student-b', 'student-b', { revision: 0, state: { ...emptyState(), goal: 1360 } })).status, 200);
  assert.equal((await (await send('student-a', 'student-a')).json()).state.goal, 1530);
  assert.equal((await (await send('student-b', 'student-b')).json()).state.goal, 1360);
  assert.equal(data.has('arbitrary-legacy-header'), false);
  assert.equal((await worker.fetch(req(path), {})).status, 503);
});

test('new problem reports reach only the linked parent, and older reports stay private', async t => {
  t.mock.method(globalThis, 'fetch', mockFirebase());
  const saved = new Map();
  const DB = { prepare: sql => ({ bind: (...args) => ({
    first: async () => saved.get(args[0]),
    run: async () => {
      const [owner, data, revision] = sql.startsWith('UPDATE') ? [args[1], args[0], args[2]] : [...args, 0];
      saved.set(owner, { revision: revision + 1, data });
      return { meta: { changes: 1 } };
    },
  }) }) };
  const settings = { ...env, DB, SAT_ALLOWED_UIDS: env.SAT_ALLOWED_UIDS + ',parent',
    SAT_PARENT_UID: 'parent', SAT_STUDENT_UIDS: 'student-a' };
  const request = (path, account, state, revision = 0) => worker.fetch(new Request(host + path, {
    headers: { origin: host, 'content-type': 'application/json', cookie: '__Host-sat-id=' + token(account), 'x-sat-account': account },
    ...(state ? { method: 'PUT', body: JSON.stringify({ revision, state }) } : {}),
  }), settings);
  const session = account => request('/api/account/session', account).then(response => response.json());
  assert.equal((await session('student-a')).account.canShareProblemReports, true);
  assert.equal((await session('student-b')).account.canShareProblemReports, false);
  const earlier = { id: 'earlier', date: '2026-12-12', question: 'some-question', category: 'answer', context: 'Practice', note: 'Saved privately' };
  const shared = { id: 'shared', date: '2026-12-12', question: 'page:learn', category: 'app', context: 'Learn', note: 'The button did not open', shareWithParent: true };
  const state = { ...emptyState(), questionFeedback: [earlier, shared] };
  assert.equal((await request('/api/sat-sync', 'student-a', state)).status, 200);
  const studentCopy = await (await request('/api/sat-sync', 'student-a')).json();
  assert.deepEqual(studentCopy.state.questionFeedback, state.questionFeedback);
  const previousClient = { ...state, questionFeedback: [earlier, { ...shared, shareWithParent: undefined }] };
  assert.equal((await request('/api/sat-sync', 'student-a', previousClient, studentCopy.revision)).status, 200);
  assert.equal((await request('/api/family-report', 'student-b')).status, 403);
  const report = await (await request('/api/family-report', 'parent')).json();
  assert.deepEqual(report.students[0].problemReports, [shared]);
});

test('automatic sync preserves other devices’ edits and merges newly written records', () => {
  const score = (id, total) => ({ id, total, date: '2026-11-30', source: 'other', math: null, reading: null });
  const base = { ...emptyState(), scores: [score('first', 1340)] };
  const local = { ...base, weeklyGoal: 200, scores: [...base.scores, score('second', 1410)] };
  const cloud = { ...base, goal: 1550, scores: [score('first', 1350)] };
  const combined = reconcileProgress(base, local, cloud);
  assert.deepEqual(combined.scores.map(row => row.total), [1350, 1410]);
  assert.equal(combined.goal, 1550);
  assert.equal(combined.weeklyGoal, 200);
});

test('mastery endpoint uses the signed-in account and requires GET', async t => {
  t.mock.method(globalThis, 'fetch', mockFirebase());
  const owners = [];
  const DB = { prepare: () => ({ bind: owner => ({
    first: async () => {
      owners.push(owner);
      return { revision: 3, data: JSON.stringify(emptyState()) };
    },
  }) }) };
  const get = (uid, account, method = 'GET') => worker.fetch(new Request(host + '/api/skill-mastery', {
    method, headers: { ...(uid ? { cookie: '__Host-sat-id=' + token(uid) } : {}), 'x-sat-account': account },
  }), { ...env, DB });
  assert.equal((await get(null, 'student-a')).status, 401);
  assert.equal((await get('student-b', 'student-a')).status, 401);
  assert.equal((await get('student-a', 'student-a', 'PUT')).status, 405);
  const data = await (await get('student-a', 'student-a')).json();
  assert.equal(data.revision, 3);
  assert.equal(Object.keys(data.skills).length, 29);
  assert.equal(owners.length, 1);
  assert.ok(owners[0].endsWith(':student-a'));
});
