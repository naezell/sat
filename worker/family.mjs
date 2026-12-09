import { commercialAccount, commercialAssetAccess, commercialAssetCookie, commercialEnabled, commercialRoute, commercialSite, stripeWebhook } from './commercial.mjs';
import { masteryResponse, refreshMasteryAfterSave } from './mastery.mjs';
import { configuredFamily, familyAuthRoute, familyIdentity, privateJson } from './family-auth.mjs';
import { isParent, parentResponse, progressOwner, tutorResponse } from './family-features.mjs';
import { reminderResponse, runReminders } from './reminders.mjs';
import { handleSync } from './sync.mjs';

export default {
  async fetch(request, env, context) {
    const { pathname } = new URL(request.url);
    const commercial = commercialEnabled(env);
    const commercePath = pathname.startsWith('/api/commercial/');
    if (commercePath && !commercial) return privateJson({ error: 'Not found.' }, 404);
    if (commercePath || ['/api/sat-sync', '/api/skill-mastery', '/api/family-report', '/api/tutor', '/api/reminders'].includes(pathname) || pathname.startsWith('/api/account/')) {
      if (!configuredFamily(env)) return privateJson({ error: 'Family sign-in setup is incomplete.' }, 503);
      const identity = familyIdentity(env);
      try {
        if (pathname === '/api/commercial/stripe-webhook') return await stripeWebhook(request, env);
        if (pathname.startsWith('/api/account/')) return await familyAuthRoute(request, identity, pathname, async (account, cookies) => {
          if (!commercial) return { ...account, parent: isParent(env, account.uid) };
          const { family, parent, paid, endsAt } = await commercialAccount(env, account);
          const assetCookie = await commercialAssetCookie(env, { paid, endsAt });
          if (assetCookie) cookies.push(assetCookie);
          return { ...account, member: Boolean(family), parent, paid, endsAt };
        }, commercial ? commercialSite(env) : null);
        const { account: identityAccount, cookies } = await identity.session(request);
        if (!identityAccount || request.headers.get('x-sat-account') !== identityAccount.uid) {
          return privateJson({ error: 'Sign in again to sync this account.' }, 401, cookies);
        }
        const account = commercial ? await commercialAccount(env, identityAccount) : identityAccount;
        const result = commercePath
          ? await commercialRoute(request, env, account, pathname)
          : await familyData(request, env, context, account, pathname, commercial);
        const headers = new Headers(result.headers);
        for (const cookie of cookies) headers.append('set-cookie', cookie);
        return new Response(result.body, { status: result.status, headers });
      } catch {
        return privateJson({ error: 'Account or cloud storage is temporarily unavailable. Try again shortly.' }, 503);
      }
    }
    if (!commercial || publicCommercialAsset(pathname)) return env.ASSETS.fetch(request);
    if (!configuredFamily(env)) return privateJson({ error: 'Account setup is incomplete.' }, 503);
    try {
      const cookies = [];
      if (!await commercialAssetAccess(request, env)) {
        const session = await familyIdentity(env).session(request);
        cookies.push(...session.cookies);
        const member = session.account && await commercialAccount(env, session.account);
        if (!member?.paid) return privateJson({ error: 'An active practice pass is required.' }, 403, cookies);
        const assetCookie = await commercialAssetCookie(env, member);
        if (assetCookie) cookies.push(assetCookie);
      }
      const response = await env.ASSETS.fetch(request);
      const headers = new Headers(response.headers);
      headers.set('cache-control', 'private, no-store');
      for (const cookie of cookies) headers.append('set-cookie', cookie);
      return new Response(response.body, { status: response.status, headers });
    } catch {
      return privateJson({ error: 'Study materials are temporarily unavailable.' }, 503);
    }
  },
  async scheduled(event, env) {
    if (!commercialEnabled(env)) await runReminders(env, event.scheduledTime);
  },
};

async function familyData(request, env, context, account, pathname, commercial) {
  if (commercial) {
    if (!account.family) return privateJson({ error: 'Join a family to continue.' }, 403);
    if (pathname === '/api/reminders') return privateJson({ error: 'Study reminders are unavailable for this account.' }, 403);
    const readingProgress = request.method === 'GET' && ['/api/sat-sync', '/api/family-report'].includes(pathname);
    if (!account.paid && !readingProgress) return privateJson({ error: 'An active practice pass is required.' }, 403);
  }
  const owner = progressOwner(env, account.uid);
  const afterSave = snapshot => {
    if (snapshot.state && snapshot.state.masteryEnabled === undefined) return;
    const update = refreshMasteryAfterSave(env.DB, owner, snapshot).catch(() => {});
    if (context?.waitUntil) context.waitUntil(update);
    else return update;
  };
  if (pathname === '/api/family-report') return parentResponse(request, env, account, commercial);
  if (pathname === '/api/skill-mastery') return masteryResponse(request, env.DB, owner);
  if (pathname === '/api/tutor') return tutorResponse(request, env, account);
  if (pathname === '/api/reminders') return reminderResponse(request, env, account);
  return handleSync(request, env.DB, owner, afterSave);
}

// Every other asset in the commercial build requires an active account.
function publicCommercialAsset(pathname) {
  return ['/', '/index.html', '/styles.css', '/src/commercial-entry.mjs', '/sat-icon.png'].includes(pathname);
}
