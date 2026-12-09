import { privateJson } from './family-auth.mjs';

const hex = bytes => Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2, '0')).join('');
const encoder = new TextEncoder();
const digest = async value => hex(await crypto.subtle.digest('SHA-256', encoder.encode(value)));
const emailKey = value => typeof value === 'string' ? value.trim().toLowerCase() : '';
const message = (error, status = 400) => privateJson({ error }, status);
export const commercialEnabled = env => env.SAT_COMMERCIAL === 'true';

const assetCookie = '__Host-sat-assets';
const assetSessionAge = 5 * 60;
const signingKey = secret => crypto.subtle.importKey('raw', encoder.encode(secret),
  { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);

export async function commercialAssetCookie(env, account, now = Date.now()) {
  if (!env.SAT_ASSET_SECRET || !account.paid) return null;
  const expiry = Math.min(Math.floor(account.endsAt / 1000), Math.floor(now / 1000) + assetSessionAge);
  const signature = hex(await crypto.subtle.sign('HMAC', await signingKey(env.SAT_ASSET_SECRET), encoder.encode(String(expiry))));
  return assetCookie + '=' + expiry + '.' + signature + '; Max-Age=' + Math.max(0, expiry - Math.floor(now / 1000)) +
    '; Path=/; Secure; HttpOnly; SameSite=Lax';
}

export async function commercialAssetAccess(request, env, now = Date.now()) {
  if (!env.SAT_ASSET_SECRET) return false;
  const cookie = request.headers.get('cookie')?.split(';').map(value => value.trim()).find(value => value.startsWith(assetCookie + '='));
  const [expiry, signature] = (cookie?.slice(assetCookie.length + 1) ?? '').split('.');
  if (!/^\d{10}$/.test(expiry) || Number(expiry) <= now / 1000 || !/^[a-f0-9]{64}$/.test(signature ?? '')) return false;
  const bytes = Uint8Array.from(signature.match(/../g), byte => parseInt(byte, 16));
  return crypto.subtle.verify('HMAC', await signingKey(env.SAT_ASSET_SECRET), bytes, encoder.encode(expiry));
}

async function readBody(request, limit) {
  const reader = request.body?.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = '';
  if (!reader) return text;
  while (true) {
    const { value, done } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      throw new RangeError('Request too large');
    }
    text += decoder.decode(value, { stream: true });
  }
}

export async function commercialAccount(env, account, now = Date.now()) {
  const db = env.DB;
  const parent = await db.prepare('SELECT id FROM commercial_families WHERE parent_uid = ?').bind(account.uid).first();
  const child = parent ? null : await db.prepare('SELECT family_id FROM commercial_students WHERE uid = ?').bind(account.uid).first();
  const family = parent?.id ?? child?.family_id;
  const pass = family ? await db.prepare("SELECT MAX(ends_at) AS endsAt FROM commercial_orders WHERE family_id = ? AND status = 'paid' AND ends_at > ?")
    .bind(family, now).first() : null;
  return { ...account, parent: Boolean(parent), family, paid: Boolean(pass?.endsAt), endsAt: pass?.endsAt ?? null };
}

const dateEnd = value => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? '')) return NaN;
  const parsed = Date.parse(value + 'T00:00:00Z');
  return Number.isFinite(parsed) && new Date(parsed).toISOString().slice(0, 10) === value ? parsed + 86400000 : NaN;
};

function httpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
  } catch { return null; }
}

export function commercialSite(env, now = Date.now()) {
  const testDate = dateEnd(env.SAT_PASS_TEST_DATE) > now ? env.SAT_PASS_TEST_DATE : null;
  const privacy = httpsUrl(env.SAT_PRIVACY_URL);
  const terms = httpsUrl(env.SAT_TERMS_URL);
  const support = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(env.SAT_SUPPORT_EMAIL ?? '') ? env.SAT_SUPPORT_EMAIL : null;
  const live = /^(sk|rk)_live_/.test(env.STRIPE_SECRET_KEY ?? '');
  const checkoutReady = Boolean(testDate && env.STRIPE_SECRET_KEY && env.STRIPE_WEBHOOK_SECRET &&
    env.SAT_ASSET_SECRET?.length >= 32 && /^price_[a-zA-Z0-9]+$/.test(env.SAT_STRIPE_PRICE ?? '') && (!live || (privacy && terms && support && httpsUrl(env.SAT_PUBLIC_ORIGIN))));
  return { testDate, checkoutReady, privacy, terms, support };
}

async function checkout(request, env, account, now) {
  const end = dateEnd(env.SAT_PASS_TEST_DATE);
  if (!commercialSite(env, now).checkoutReady) {
    return message('Checkout is not available right now.', 503);
  }
  const origin = new URL(httpsUrl(env.SAT_PUBLIC_ORIGIN) ?? request.url).origin;
  if (origin !== new URL(request.url).origin) return message('Open the official SAT Practice Coach site to check out.', 403);
  if (account.paid) return message('Your family already has an active pass.', 409);
  const authorization = 'Bearer ' + env.STRIPE_SECRET_KEY;
  const priceResponse = await fetch('https://api.stripe.com/v1/prices/' + env.SAT_STRIPE_PRICE,
    { headers: { authorization } });
  const price = await priceResponse.json();
  if (!priceResponse.ok || price.type !== 'one_time' || price.unit_amount !== 4900 || price.currency !== 'usd' || !price.active) {
    return message('Checkout is not available right now.', 503);
  }
  const db = env.DB;
  await db.prepare("INSERT OR IGNORE INTO commercial_orders (id,family_id,ends_at,created_at,status) VALUES (?,?,?,?,'pending')")
    .bind(crypto.randomUUID(), account.family, end, now).run();
  const order = await db.prepare("SELECT id,status FROM commercial_orders WHERE family_id = ? AND ends_at = ? AND status IN ('pending','paid')")
    .bind(account.family, end).first();
  if (order?.status !== 'pending') return message('Your pass is already active. Refresh to continue.', 409);
  const fields = new URLSearchParams({
    mode: 'payment',
    'payment_method_types[0]': 'card',
    customer_email: account.email,
    'line_items[0][price]': env.SAT_STRIPE_PRICE,
    'line_items[0][quantity]': '1',
    'metadata[order_id]': order.id,
    'payment_intent_data[metadata][order_id]': order.id,
    success_url: origin + '/?payment=processing#family',
    cancel_url: origin + '/#family',
  });
  if (/^(sk|rk)_live_/.test(env.STRIPE_SECRET_KEY)) fields.set('consent_collection[terms_of_service]', 'required');
  const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: { authorization, 'idempotency-key': 'sat-' + order.id, 'content-type': 'application/x-www-form-urlencoded' },
    body: fields,
  });
  const session = await response.json();
  if (!response.ok || !session.url || new URL(session.url).origin !== 'https://checkout.stripe.com') {
    return message('Checkout could not be opened. Try again later.', 502);
  }
  return privateJson({ url: session.url });
}

export async function verifyStripeSignature(body, header, secret, now = Date.now()) {
  if (!secret || !header || header.length > 2048) return false;
  const fields = header.split(',').map(value => value.trim().split('='));
  const timestamp = fields.find(([key]) => key === 't')?.[1];
  if (!/^\d{1,12}$/.test(timestamp ?? '') || Math.abs(now / 1000 - Number(timestamp)) > 300) return false;
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  for (const [label, value] of fields) {
    if (label !== 'v1' || !/^[a-f0-9]{64}$/i.test(value)) continue;
    const signature = Uint8Array.from(value.match(/../g), byte => parseInt(byte, 16));
    if (await crypto.subtle.verify('HMAC', key, signature, encoder.encode(timestamp + '.' + body))) return true;
  }
  return false;
}

export async function stripeWebhook(request, env) {
  if (request.method !== 'POST') return message('Method unavailable.', 405);
  let body;
  try { body = await readBody(request, 128000); } catch { return message('Request too large.', 413); }
  if (!await verifyStripeSignature(body, request.headers.get('stripe-signature'), env.STRIPE_WEBHOOK_SECRET)) {
    return message('Invalid payment notification.', 400);
  }
  let event;
  try { event = JSON.parse(body); } catch { return message('Invalid payment notification.', 400); }
  const data = event?.data?.object;
  if (!data || event.livemode !== Boolean(env.STRIPE_SECRET_KEY?.startsWith('sk_live_') || env.STRIPE_SECRET_KEY?.startsWith('rk_live_'))) {
    return message('Unexpected payment environment.', 400);
  }
  const db = env.DB;
  const id = data.metadata?.order_id;
  if (['checkout.session.completed', 'checkout.session.async_payment_succeeded'].includes(event.type) &&
      data.payment_status === 'paid' && data.mode === 'payment' && data.currency === 'usd' && data.amount_total === 4900 &&
      typeof id === 'string' && typeof data.payment_intent === 'string') {
    await db.prepare(`UPDATE commercial_orders SET status = CASE WHEN EXISTS
      (SELECT 1 FROM commercial_refunds WHERE payment_intent = ?) THEN 'refunded' ELSE 'paid' END,
      payment_intent = ? WHERE id = ? AND status IN ('pending','expired')`)
      .bind(data.payment_intent, data.payment_intent, id).run();
  } else if (event.type === 'checkout.session.expired' && typeof id === 'string') {
    await db.prepare("UPDATE commercial_orders SET status = 'expired' WHERE id = ? AND status = 'pending'").bind(id).run();
  } else if (event.type === 'charge.refunded' && data.refunded === true && typeof data.payment_intent === 'string') {
    await db.batch([
      db.prepare('INSERT OR IGNORE INTO commercial_refunds (payment_intent) VALUES (?)').bind(data.payment_intent),
      db.prepare("UPDATE commercial_orders SET status = 'refunded' WHERE payment_intent = ? AND status = 'paid'").bind(data.payment_intent),
    ]);
  }
  return privateJson({ received: true });
}

export async function commercialRoute(request, env, account, path, now = Date.now()) {
  if (request.method === 'GET' && path === '/api/commercial/status') {
    const linked = account.parent && await env.DB.prepare('SELECT 1 AS linked FROM commercial_students WHERE family_id = ?')
      .bind(account.family).first();
    return privateJson({ parent: account.parent, member: Boolean(account.family), paid: account.paid,
      endsAt: account.endsAt, studentLinked: Boolean(linked), ...commercialSite(env, now) });
  }
  if (request.method !== 'POST') return message('Method unavailable.', 405);
  if (request.headers.get('origin') !== new URL(request.url).origin ||
      !request.headers.get('content-type')?.startsWith('application/json')) return message('Open the app to continue.', 403);
  let data;
  try { data = JSON.parse(await readBody(request, 4096)); } catch { return message('Invalid request.'); }
  const db = env.DB;
  if (path === '/api/commercial/create') {
    if (account.family || data?.adult !== true) return message('An adult account holder must create the family.', 409);
    await db.prepare(`INSERT OR IGNORE INTO commercial_families (id,parent_uid,created_at) SELECT ?,?,?
      WHERE NOT EXISTS (SELECT 1 FROM commercial_students WHERE uid = ?)`)
      .bind(crypto.randomUUID(), account.uid, now, account.uid).run();
    return privateJson({ ok: true });
  }
  if (path === '/api/commercial/join') {
    if (account.family || data?.studentAgeConfirmed !== true || !/^[a-f0-9]{64}$/.test(data?.token ?? '')) {
      return message('Use an invitation for a student aged 15–17.');
    }
    const label = typeof data.label === 'string' ? data.label.trim().slice(0, 32) : '';
    const changes = await db.prepare(`INSERT OR IGNORE INTO commercial_students (uid,family_id,label,joined_at)
      SELECT ?,family_id,?,? FROM commercial_invites WHERE token_hash = ? AND email = ? AND expires_at > ?
      AND NOT EXISTS (SELECT 1 FROM commercial_families WHERE parent_uid = ?)`)
      .bind(account.uid, label || 'Student', now, await digest(data.token), emailKey(account.email), now, account.uid).run();
    if (!changes.meta.changes) return message('This invitation is expired, already used, or belongs to a different email.', 409);
    await db.prepare('DELETE FROM commercial_invites WHERE family_id = (SELECT family_id FROM commercial_students WHERE uid = ?)')
      .bind(account.uid).run();
    return privateJson({ ok: true });
  }
  if (!account.parent) return message('A linked parent account is required.', 403);
  if (path === '/api/commercial/checkout') return checkout(request, env, account, now);
  if (path !== '/api/commercial/invite') return message('Not found.', 404);
  const email = emailKey(data?.email);
  if (email === emailKey(account.email) || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return message('Enter a different, valid student email address.');
  }
  await db.prepare('DELETE FROM commercial_invites WHERE family_id = ? AND expires_at <= ?').bind(account.family, now).run();
  const token = hex(crypto.getRandomValues(new Uint8Array(32)));
  const changes = await db.prepare(`INSERT INTO commercial_invites (token_hash,family_id,email,expires_at)
    SELECT ?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM commercial_students WHERE family_id = ?)
    AND (SELECT COUNT(*) FROM commercial_invites WHERE family_id = ? AND expires_at > ?) < 5`)
    .bind(await digest(token), account.family, email, now + 7 * 86400000, account.family, account.family, now).run();
  if (!changes.meta.changes) return message('A student is already linked, or this family has five open invitations.', 409);
  return privateJson({ url: new URL('/#join=' + token, request.url).href });
}
