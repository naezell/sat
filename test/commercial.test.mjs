import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { commercialAccount, commercialAssetAccess, commercialAssetCookie, commercialRoute, stripeWebhook } from '../worker/commercial.mjs';
import { familyAuthRoute } from '../worker/family-auth.mjs';
import { parentResponse } from '../worker/family-features.mjs';
import worker from '../worker/family.mjs';

const origin = 'https://sat.example.com';
const parent = { uid: 'parent', email: 'parent@example.com' };
const otherParent = { uid: 'other-parent', email: 'other-parent@example.com' };
const student = { uid: 'student', email: 'student@example.com' };

function environment(t) {
  const sqlite = new DatabaseSync(':memory:');
  t.after(() => sqlite.close());
  for (const name of ['0000_private_sync', '0004_commercial_families']) {
    sqlite.exec(readFileSync(new URL('../drizzle/' + name + '.sql', import.meta.url), 'utf8'));
  }
  function prepare(sql) {
    return { bind(...args) {
      return {
        async first() { return sqlite.prepare(sql).get(...args); },
        async all() { return { results: sqlite.prepare(sql).all(...args) }; },
        async run() { return { meta: sqlite.prepare(sql).run(...args) }; },
      };
    } };
  }
  const env = { DB: { prepare, async batch(tasks) {
    sqlite.exec('BEGIN');
    try { for (const task of tasks) await task.run(); sqlite.exec('COMMIT'); }
    catch (error) { sqlite.exec('ROLLBACK'); throw error; }
  } }, FIREBASE_PROJECT_ID: 'test', STRIPE_SECRET_KEY: 'sk_test_local',
  STRIPE_WEBHOOK_SECRET: 'whsec_local', SAT_ASSET_SECRET: 'a'.repeat(32),
  SAT_STRIPE_PRICE: 'price_test', SAT_PASS_TEST_DATE: '2099-03-14' };
  return { env, sqlite };
}

const post = (path, data, from = origin) => new Request(origin + path, {
  method: 'POST', headers: { origin: from, 'content-type': 'application/json' }, body: JSON.stringify(data),
});

async function route(env, user, action, data, from) {
  const path = '/api/commercial/' + action;
  return commercialRoute(post(path, data, from), env, await commercialAccount(env, user), path);
}

function eventRequest(env, type, object, { secret = env.STRIPE_WEBHOOK_SECRET, age = 0, livemode = false } = {}) {
  const data = JSON.stringify({ type, livemode, data: { object } });
  const now = Math.floor(Date.now() / 1000) - age;
  const sig = createHmac('sha256', secret).update(now + '.' + data).digest('hex');
  return new Request(origin + '/api/commercial/stripe-webhook', {
    method: 'POST', body: data, headers: { 'stripe-signature': 't=' + now + ',v1=' + sig },
  });
}

test('only the invited verified email can take the family seat and the parent report is scoped', async t => {
  const { env } = environment(t);
  assert.equal((await route(env, parent, 'create', { adult: true }, 'https://unrelated.example')).status, 403);
  assert.equal((await route(env, parent, 'create', { adult: false })).status, 409);
  await route(env, parent, 'create', { adult: true });
  await route(env, otherParent, 'create', { adult: true });
  assert.equal((await route(env, student, 'invite', { email: student.email })).status, 403);
  const { url } = await (await route(env, parent, 'invite', { email: 'STUDENT@example.com' })).json();
  const confirmation = { token: new URL(url).hash.slice('#join='.length), studentAgeConfirmed: true, label: 'Learner' };
  assert.equal((await route(env, { uid: 'unknown', email: 'unknown@example.com' }, 'join', confirmation)).status, 409);
  assert.equal((await route(env, student, 'join', confirmation)).status, 200);
  assert.equal((await route(env, student, 'join', confirmation)).status, 400);
  assert.equal((await route(env, { ...student, uid: 'second-student' }, 'join', confirmation)).status, 409);
  assert.equal((await commercialAccount(env, student)).paid, false);
  const report = async user => parentResponse(new Request(origin + '/api/family-report'), env, await commercialAccount(env, user), true);
  assert.equal((await (await report(parent)).json()).students[0].name, 'Learner');
  assert.deepEqual((await (await report(otherParent)).json()).students, []);
  assert.equal((await report(student)).status, 403);
});

test('checkout retries use the same order and only a valid payment activates the pass', async t => {
  const { env, sqlite } = environment(t);
  await route(env, parent, 'create', { adult: true });
  const providerCalls = [];
  const original = globalThis.fetch;
  t.after(() => { globalThis.fetch = original; });
  globalThis.fetch = async (url, init) => {
    if (url.endsWith('/v1/prices/price_test')) return Response.json({ active: true, type: 'one_time', unit_amount: 4900, currency: 'usd' });
    assert.equal(url, 'https://api.stripe.com/v1/checkout/sessions');
    providerCalls.push([init.headers['idempotency-key'], init.body.get('metadata[order_id]')]);
    return Response.json({ url: 'https://checkout.stripe.com/test' });
  };
  const first = await route(env, parent, 'checkout', {});
  assert.equal(first.status, 200);
  assert.equal((await route(env, parent, 'checkout', {})).status, 200);
  assert.deepEqual(providerCalls[0], providerCalls[1]);
  assert.equal((await commercialAccount(env, parent)).paid, false);
  const session = { metadata: { order_id: providerCalls[0][1] }, payment_intent: 'pi_test',
    payment_status: 'paid', amount_total: 4900, mode: 'payment', currency: 'usd' };
  const payment = async (data, options) => stripeWebhook(eventRequest(env, 'checkout.session.completed', data, options), env);
  assert.equal((await payment(session, { secret: 'untrusted' })).status, 400);
  assert.equal((await payment(session, { age: 301 })).status, 400);
  assert.equal((await payment(session, { livemode: true })).status, 400);
  await payment({ ...session, amount_total: 49 });
  assert.equal((await commercialAccount(env, parent)).paid, false);
  await payment(session);
  await payment(session);
  const paid = await commercialAccount(env, parent);
  assert.equal(paid.paid, true);
  assert.equal((await commercialAccount(env, parent, paid.endsAt)).paid, false);
  assert.equal(sqlite.prepare('SELECT COUNT(*) AS count FROM commercial_orders').get().count, 1);
  const cookie = (await commercialAssetCookie(env, paid)).split(';')[0];
  const asset = new Request(origin + '/src/app.mjs', { headers: { cookie } });
  assert.equal(await commercialAssetAccess(asset, env), true);
  assert.equal(await commercialAssetAccess(asset, env, Date.now() + 301_000), false);
  assert.equal(await commercialAssetAccess(new Request(asset, { headers: { cookie: cookie.replace(/a$/, 'b') + 'x' } }), env), false);
  await stripeWebhook(eventRequest(env, 'charge.refunded', { payment_intent: 'pi_test', refunded: false }), env);
  assert.equal((await commercialAccount(env, parent)).paid, true);
  await stripeWebhook(eventRequest(env, 'charge.refunded', { payment_intent: 'pi_test', refunded: true }), env);
  await payment(session);
  assert.equal((await commercialAccount(env, parent)).paid, false);
});

test('refund arriving before checkout completion keeps the pass inactive', async t => {
  const { env, sqlite } = environment(t);
  await route(env, parent, 'create', { adult: true });
  const { family } = await commercialAccount(env, parent);
  sqlite.prepare("INSERT INTO commercial_orders VALUES (?, ?, ?, ?, 'pending', NULL)").run('order', family, Date.now() + 86400000, Date.now());
  await stripeWebhook(eventRequest(env, 'charge.refunded', { payment_intent: 'pi_early', refunded: true }), env);
  await stripeWebhook(eventRequest(env, 'checkout.session.completed', {
    metadata: { order_id: 'order' }, payment_intent: 'pi_early', payment_status: 'paid',
    amount_total: 4900, mode: 'payment', currency: 'usd',
  }), env);
  assert.equal((await commercialAccount(env, parent)).paid, false);
  assert.equal(sqlite.prepare('SELECT status FROM commercial_orders').get().status, 'refunded');
});

test('private family signup stays disabled and unpaid visitors cannot download the study app', async t => {
  const { env } = environment(t);
  const path = '/api/account/signup';
  const request = post(path, { email: 'x@example.com', password: 'password', ageConfirmed: true });
  assert.equal((await familyAuthRoute(request, {}, path)).status, 404);
  const assets = { fetch: () => new Response('asset') };
  const commercial = { ...env, FIREBASE_API_KEY: 'key', SAT_COMMERCIAL: 'true', ASSETS: assets };
  assert.equal((await worker.fetch(new Request(origin + '/src/commercial-entry.mjs'), commercial)).status, 200);
  assert.equal((await worker.fetch(new Request(origin + '/src/app.mjs'), commercial)).status, 403);
  assert.equal((await worker.fetch(new Request(origin + '/api/commercial/status'), commercial)).status, 401);
  assert.equal((await worker.fetch(new Request(origin + '/api/commercial/status'), { ...env, ASSETS: assets })).status, 404);
});
