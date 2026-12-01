import { configuredFamily, familyAuthRoute, familyIdentity, privateJson } from './family-auth.mjs';
import { isParent, parentResponse, progressOwner, tutorResponse } from './family-features.mjs';
import { reminderResponse, runReminders } from './reminders.mjs';
import { handleSync } from './sync.mjs';

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (['/api/sat-sync', '/api/family-report', '/api/tutor', '/api/reminders'].includes(pathname) || pathname.startsWith('/api/account/')) {
      if (!configuredFamily(env)) return privateJson({ error: 'Family sign-in setup is incomplete.' }, 503);
      const identity = familyIdentity(env);
      try {
        if (pathname.startsWith('/api/account/')) return await familyAuthRoute(request, identity, pathname,
          account => ({ ...account, parent: isParent(env, account.uid) }));
        const { account, cookies } = await identity.session(request);
        if (!account || request.headers.get('x-sat-account') !== account.uid) {
          return privateJson({ error: 'Sign in again to sync this account.' }, 401, cookies);
        }
        const result = pathname === '/api/family-report' ? await parentResponse(request, env, account) :
          pathname === '/api/tutor' ? await tutorResponse(request, env, account) :
          pathname === '/api/reminders' ? await reminderResponse(request, env, account) :
          await handleSync(request, env.DB, progressOwner(env, account.uid));
        const headers = new Headers(result.headers);
        for (const cookie of cookies) headers.append('set-cookie', cookie);
        return new Response(result.body, { status: result.status, headers });
      } catch {
        return privateJson({ error: 'Account or cloud storage is temporarily unavailable. Try again shortly.' }, 503);
      }
    }
    return env.ASSETS.fetch(request);
  },
  async scheduled(event, env) {
    await runReminders(env, event.scheduledTime);
  },
};
