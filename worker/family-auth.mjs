const idCookie = '__Host-sat-id';
const refreshCookie = '__Host-sat-refresh';
const cookieAge = 7 * 24 * 60 * 60;

export function privateJson(body, status = 200, cookies = []) {
  const headers = new Headers({ 'content-type': 'application/json', 'cache-control': 'no-store' });
  for (const cookie of cookies) headers.append('set-cookie', cookie);
  return new Response(JSON.stringify(body), { status, headers });
}

const cookie = (name, value, age) => `${name}=${value}; Max-Age=${age}; Path=/; Secure; HttpOnly; SameSite=Lax`;
const clearSession = () => [cookie(idCookie, '', 0), cookie(refreshCookie, '', 0), cookie('__Host-sat-assets', '', 0)];
const issuedCookies = (tokens, refreshAge) => [
  cookie(idCookie, tokens.idToken, Math.min(3600, Number(tokens.expiresIn) || 3600)),
  cookie(refreshCookie, tokens.refreshToken, refreshAge),
];

function readCookie(request, name) {
  return (request.headers.get('cookie') ?? '').split(';').map(part => part.trim())
    .find(part => part.startsWith(name + '='))?.slice(name.length + 1);
}

export function configuredFamily(env) {
  return Boolean(env.FIREBASE_API_KEY && env.FIREBASE_PROJECT_ID && (env.SAT_COMMERCIAL === 'true' || env.SAT_ALLOWED_UIDS?.trim()) && env.DB);
}

export function familyIdentity(env, fetcher = fetch) {
  const key = encodeURIComponent(env.FIREBASE_API_KEY);
  const allowed = new Set(String(env.SAT_ALLOWED_UIDS ?? '').split(',').map(uid => uid.trim()).filter(Boolean));
  async function call(url, value, form = false) {
    const response = await fetcher(url + '?key=' + key, {
      method: 'POST',
      headers: { 'content-type': form ? 'application/x-www-form-urlencoded' : 'application/json' },
      body: form ? new URLSearchParams(value) : JSON.stringify(value),
    });
    if (response.status >= 500 || response.status === 429) throw new Error('Sign-in provider unavailable.');
    return response.ok ? response.json() : null;
  }
  const accounts = (method, value) => call('https://identitytoolkit.googleapis.com/v1/accounts:' + method, value);

  async function lookup(idToken) {
    if (!idToken || !/^[\w.-]{20,3500}$/.test(idToken)) return null;
    // Firebase validates the supplied token through its own project-scoped API.
    // Check its project and subject as well, using the claims only after lookup succeeds.
    const result = await accounts('lookup', { idToken });
    const user = result?.users?.[0];
    if (!user || user.disabled || (env.SAT_COMMERCIAL !== 'true' && !allowed.has(user.localId)) || !user.email) return null;
    try {
      const payload = idToken.split('.')[1].replaceAll('-', '+').replaceAll('_', '/');
      const claims = JSON.parse(atob(payload));
      if (claims.aud !== env.FIREBASE_PROJECT_ID ||
          claims.iss !== 'https://securetoken.google.com/' + env.FIREBASE_PROJECT_ID ||
          claims.sub !== user.localId || !Number.isFinite(claims.auth_time) ||
          (user.validSince && claims.auth_time < Number(user.validSince)) || !Number.isFinite(claims.exp) || claims.exp <= Date.now() / 1000) return null;
    } catch { return null; }
    return { uid: user.localId, email: user.email, verified: user.emailVerified === true };
  }

  return {
    async session(request) {
      const active = await lookup(readCookie(request, idCookie));
      if (active?.verified) return { account: active, cookies: [] };
      const refreshToken = readCookie(request, refreshCookie);
      if (!refreshToken) return { account: null, cookies: [] };
      const fresh = await call('https://securetoken.googleapis.com/v1/token',
        { grant_type: 'refresh_token', refresh_token: refreshToken }, true);
      const account = await lookup(fresh?.id_token);
      if (!account?.verified) return { account: null, cookies: clearSession() };
      return { account, cookies: [cookie(idCookie, fresh.id_token, Math.min(3600, Number(fresh.expires_in) || 3600))] };
    },
    async login(email, password) {
      const tokens = await accounts('signInWithPassword', { email, password, returnSecureToken: true });
      const account = await lookup(tokens?.idToken);
      if (!account) return privateJson({ error: 'Sign-in failed. Check your email and password or ask for access.' }, 401);
      if (!account.verified) {
        await accounts('sendOobCode', { requestType: 'VERIFY_EMAIL', idToken: tokens.idToken });
        return privateJson({ error: 'Verify your email with the link Firebase sends, then sign in again.' }, 403);
      }
      return privateJson({ account }, 200, issuedCookies(tokens, cookieAge));
    },
    async signup(email, password) {
      const tokens = await accounts('signUp', { email, password, returnSecureToken: true });
      if (tokens?.idToken) await accounts('sendOobCode', { requestType: 'VERIFY_EMAIL', idToken: tokens.idToken });
      return privateJson({ message: 'Check your inbox to verify your email, then sign in here. If you already have an account, sign in or reset your password.' });
    },
    async reset(email) {
      await accounts('sendOobCode', { requestType: 'PASSWORD_RESET', email });
      return privateJson({ message: 'If this email has an account, a password reset link will arrive shortly.' });
    },
  };
}

export async function familyAuthRoute(request, identity, path, projectAccount = account => account, site = null) {
  if (path === '/api/account/session' && request.method === 'GET') {
    const { account, cookies } = await identity.session(request);
    return privateJson({ account: account ? await projectAccount(account, cookies) : null, ...(site ? { commercial: true, site } : {}) }, 200, cookies);
  }
  if (request.method !== 'POST') return privateJson({ error: 'Method unavailable.' }, 405);
  if (request.headers.get('origin') !== new URL(request.url).origin ||
      !request.headers.get('content-type')?.startsWith('application/json')) {
    return privateJson({ error: 'Open the SAT app to continue.' }, 403);
  }
  if (path === '/api/account/logout') return privateJson({ account: null }, 200, clearSession());
  const signup = site && path === '/api/account/signup';
  if (!signup && !['/api/account/login', '/api/account/reset'].includes(path)) return privateJson({ error: 'Not found.' }, 404);
  const reader = request.body?.getReader();
  let size = 0;
  let buffer = '';
  const decoder = new TextDecoder();
  try {
    while (reader) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 4096) {
        await reader.cancel();
        return privateJson({ error: 'Sign-in request is too large.' }, 413);
      }
      buffer += decoder.decode(value, { stream: true });
    }
    const { email, password, ageConfirmed } = JSON.parse(buffer + decoder.decode());
    if (typeof email !== 'string' || email.length > 254 || !email.includes('@')) {
      return privateJson({ error: 'Enter a valid email address.' }, 400);
    }
    if (path === '/api/account/reset') return identity.reset(email.trim());
    if (typeof password !== 'string' || !password || password.length > 256) {
      return privateJson({ error: 'Enter your password.' }, 400);
    }
    if (signup && ageConfirmed !== true) return privateJson({ error: 'Confirm your eligibility to create an account.' }, 400);
    if (signup && password.length < 8) return privateJson({ error: 'Use at least 8 characters for your password.' }, 400);
    return signup ? identity.signup(email.trim(), password) : identity.login(email.trim(), password);
  } catch {
    return privateJson({ error: 'Enter a valid email and password.' }, 400);
  }
}
