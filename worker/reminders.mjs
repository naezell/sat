import { unpackProgress } from '../src/sync-storage.mjs';
import { buildPushPayload } from '@block65/webcrypto-web-push';
import { dailyDue } from '../src/daily-session.mjs';
import { validateState } from '../src/model.mjs';
import { bluebookCalendar, satTarget } from '../src/official-cadence.mjs';
import { privateJson } from './family-auth.mjs';
import { progressOwner } from './family-features.mjs';

export const appOrigin = 'https://sat-practice-coach-family.vvgdg8b5dc.workers.dev';
const interval = 15 * 60 * 1000;
const maxDevices = 4;

function pushProvider(url) {
  if (/^[a-z0-9-]+\.push\.apple\.com$/.test(url.hostname)) return true;
  if (url.hostname === 'fcm.googleapis.com') return url.pathname.startsWith('/fcm/send/');
  return ['updates.push.services.mozilla.com', 'push.services.mozilla.com'].includes(url.hostname) &&
    /^\/wpush\/v[12]\//.test(url.pathname);
}

export function pushEndpoint(raw) {
  if (typeof raw !== 'string' || raw.length > 512) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== 'https:' || url.username || url.password || url.port || url.hash || url.search ||
      !pushProvider(url) || !/^\/[A-Za-z0-9/_+=.%:-]+$/.test(url.pathname)) return null;
    return url.href;
  } catch { return null; }
}

function keyOfSize(encoded, size) {
  if (typeof encoded !== 'string' || !/^[\w-]+$/.test(encoded)) return false;
  try { return atob(encoded.replaceAll('-', '+').replaceAll('_', '/')).length === size; }
  catch { return false; }
}

export function validateSubscription(input) {
  const endpoint = pushEndpoint(input?.endpoint);
  if (!endpoint || !keyOfSize(input?.keys?.p256dh, 65) || !keyOfSize(input?.keys?.auth, 16)) return null;
  return { endpoint, expirationTime: null, keys: { p256dh: input.keys.p256dh, auth: input.keys.auth } };
}

export function validateReminderOptions(input) {
  if (typeof input?.zone !== 'string' || input.zone.length > 64 ||
      typeof input.time !== 'string' || !/^(?:[01]\d|2[0-3]):(?:00|15|30|45)$/.test(input.time) ||
      typeof input.retests !== 'boolean' || typeof input.debriefs !== 'boolean' || (!input.retests && !input.debriefs)) return null;
  try {
    const zone = new Intl.DateTimeFormat('en-US', { timeZone: input.zone }).resolvedOptions().timeZone;
    return { zone, time: input.time, retests: input.retests, debriefs: input.debriefs };
  } catch { return null; }
}

export function reminderClock(timestamp, zone) {
  const fields = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
    timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date(timestamp)).map(({ type, value }) => [type, value]));
  return { date: [fields.year, fields.month, fields.day].join('-'), minute: +fields.hour * 60 + +fields.minute };
}

export function reminderFor(row, state, now) {
  const clock = reminderClock(now, row.zone);
  const [hours, minutes] = row.preferred_time.split(':').map(Number);
  const elapsed = clock.minute - (hours * 60 + minutes);
  if (elapsed < 0 || elapsed >= 90 || row.last_sent_day === clock.date) return null;
  const retestKey = row.retests ? dailyDue(state, clock.date).map(item => item.skill + '/' + item.stage + '/' + item.due).sort().join(',') : '';
  const debriefKey = row.debriefs ? bluebookCalendar(state, satTarget(state))
    .filter(slot => slot.record && !slot.record.debriefedAt && slot.record.finishedAt <= now)
    .map(slot => slot.record.scheduled + '/' + slot.record.finishedAt).sort().join(',') : '';
  const retests = Boolean(retestKey && retestKey !== row.retest_key);
  const debrief = Boolean(debriefKey && debriefKey !== row.debrief_key);
  if (!retests && !debrief) return null;
  const body = retests && debrief ? 'You have a fresh retest and a Bluebook debrief to review.' :
    retests ? 'A fresh retest is ready.' : 'Your Bluebook debrief is ready to review.';
  return { date: clock.date, retestKey, debriefKey, body, page: debrief && !retests ? 'debrief' : 'today' };
}

function pushReady(env) {
  return Boolean(env.VAPID_PUBLIC_KEY && env.VAPID_PRIVATE_KEY);
}

export async function sendReminder(env, subscription, message, fetcher = fetch) {
  const verified = validateSubscription(subscription);
  if (!verified) return 410;
  const request = await buildPushPayload({ data: JSON.stringify(message), options: { ttl: 3600 } }, verified, {
    subject: env.VAPID_SUBJECT || appOrigin,
    publicKey: env.VAPID_PUBLIC_KEY, privateKey: env.VAPID_PRIVATE_KEY,
  });
  // Push provider endpoints are validated on enrollment and again here. Redirects cannot forward keys to other hosts.
  const response = await fetcher(verified.endpoint, { ...request, redirect: 'error', signal: AbortSignal.timeout(8000) });
  return response.status;
}

const remove = (env, owner, endpoint) => env.DB.prepare('DELETE FROM sat_push_devices WHERE owner_id = ? AND endpoint = ?')
  .bind(owner, endpoint).run();

async function bodyOf(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let body = '';
  let bytes = 0;
  for (let chunk = await reader.read(); !chunk.done; chunk = await reader.read()) {
    bytes += chunk.value.byteLength;
    if (bytes > 4096) { await reader.cancel(); return null; }
    body += decoder.decode(chunk.value, { stream: true });
  }
  try { return JSON.parse(body + decoder.decode()); }
  catch { return null; }
}

export async function reminderResponse(request, env, account, send = sendReminder) {
  if (request.method === 'GET') return privateJson({ available: pushReady(env), publicKey: env.VAPID_PUBLIC_KEY ?? null });
  if (request.method !== 'POST') return privateJson({ error: 'Method unavailable.' }, 405);
  if (request.headers.get('origin') !== new URL(request.url).origin ||
      !request.headers.get('content-type')?.startsWith('application/json')) return privateJson({ error: 'Open the SAT app to continue.' }, 403);
  if (!pushReady(env)) return privateJson({ error: 'Reminders are unavailable right now.' }, 503);
  const input = await bodyOf(request);
  const endpoint = pushEndpoint(input?.endpoint ?? input?.subscription?.endpoint);
  if (!endpoint) return privateJson({ error: 'This device needs a supported Web Push subscription.' }, 400);
  const owner = progressOwner(env, account.uid);
  if (input.action === 'disable') {
    await remove(env, owner, endpoint);
    return privateJson({ enabled: false });
  }
  if (input.action === 'status' || input.action === 'test') {
    const row = await env.DB.prepare('SELECT subscription, zone, preferred_time, retests, debriefs FROM sat_push_devices WHERE owner_id = ? AND endpoint = ?')
      .bind(owner, endpoint).first();
    if (!row) return privateJson({ enabled: false });
    if (input.action === 'status') return privateJson({ enabled: true, zone: row.zone, time: row.preferred_time,
      retests: Boolean(row.retests), debriefs: Boolean(row.debriefs) });
    const now = Date.now();
    const claimed = await env.DB.prepare('UPDATE sat_push_devices SET last_test_at = ? WHERE owner_id = ? AND endpoint = ? AND last_test_at <= ?')
      .bind(now, owner, endpoint, now - 60_000).run();
    if (claimed.meta.changes !== 1) return privateJson({ error: 'Wait a minute before sending another test.' }, 429);
    const status = await send(env, JSON.parse(row.subscription), { body: 'SAT Practice Coach reminders are on.', page: 'today' });
    if (status === 404 || status === 410) {
      await remove(env, owner, endpoint);
      return privateJson({ error: 'This subscription expired. Enable reminders again.' }, 410);
    }
    return status >= 200 && status < 300 ? privateJson({ sent: true }) :
      privateJson({ error: 'The notification service did not accept the test alert. Try again later.' }, 502);
  }
  const subscription = validateSubscription(input.subscription);
  const options = validateReminderOptions(input);
  if (input.action !== 'enable' || !subscription || !options || subscription.endpoint !== endpoint) {
    return privateJson({ error: 'Choose a valid time, time zone, and at least one reminder.' }, 400);
  }
  const result = await env.DB.prepare(`INSERT INTO sat_push_devices
    (endpoint, owner_id, subscription, zone, preferred_time, retests, debriefs, updated_at)
    SELECT ?, ?, ?, ?, ?, ?, ?, ?
    WHERE (SELECT COUNT(*) FROM sat_push_devices WHERE owner_id = ?) < ?
      OR EXISTS (SELECT 1 FROM sat_push_devices WHERE endpoint = ? AND owner_id = ?)
    ON CONFLICT(endpoint) DO UPDATE SET subscription=excluded.subscription, zone=excluded.zone,
      preferred_time=excluded.preferred_time, retests=excluded.retests, debriefs=excluded.debriefs, updated_at=excluded.updated_at
    WHERE sat_push_devices.owner_id=excluded.owner_id`)
    .bind(endpoint, owner, JSON.stringify(subscription), options.zone, options.time,
      Number(options.retests), Number(options.debriefs), Date.now(), owner, maxDevices, endpoint, owner).run();
  if (result.meta.changes !== 1) return privateJson({ error: 'This device is linked to another account, or you have reached the device limit.' }, 409);
  return privateJson({ enabled: true, ...options });
}

export async function runReminders(env, now, send = sendReminder) {
  if (!pushReady(env) || !env.DB) return;
  const owners = String(env.SAT_ALLOWED_UIDS ?? '').split(',').map(uid => uid.trim()).filter(Boolean).slice(0, 3)
    .map(uid => progressOwner(env, uid));
  if (!owners.length) return;
  const placeholders = owners.map(() => '?').join(',');
  const { results } = await env.DB.prepare(`SELECT r.*, s.data FROM sat_push_devices r
    JOIN sat_sync s ON r.owner_id=s.owner_id WHERE r.owner_id IN (${placeholders})
    AND r.last_attempt_at <= ? LIMIT 12`).bind(...owners, now - interval).all();
  for (const row of results) {
    try {
      if (!row.data || row.data === 'null') continue;
      const ready = reminderFor(row, validateState(await unpackProgress(row.data)), now);
      if (!ready) continue;
      const claim = await env.DB.prepare(`UPDATE sat_push_devices SET last_attempt_at = ?
        WHERE owner_id = ? AND endpoint = ? AND updated_at = ? AND last_attempt_at <= ?
        AND (last_sent_day IS NULL OR last_sent_day <> ?)`)
        .bind(now, row.owner_id, row.endpoint, row.updated_at, now - interval, ready.date).run();
      if (claim.meta.changes !== 1) continue;
      const status = await send(env, JSON.parse(row.subscription), { body: ready.body, page: ready.page });
      if (status === 404 || status === 410) await remove(env, row.owner_id, row.endpoint);
      if (status >= 200 && status < 300) {
        await env.DB.prepare(`UPDATE sat_push_devices SET last_sent_day=?, retest_key=?, debrief_key=?
          WHERE owner_id=? AND endpoint=? AND last_attempt_at=?`)
          .bind(ready.date, ready.retestKey, ready.debriefKey, row.owner_id, row.endpoint, now).run();
      }
    } catch {
      // Keep the error generic because provider errors can contain a device endpoint.
      console.warn('SAT reminder skipped after a delivery or storage error');
    }
  }
}
