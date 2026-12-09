import { packProgress, unpackProgress, syncCapacity, syncCapacityWarning } from './sync-storage.mjs';
import { emptyState, validateState } from './model.mjs';
import { mergeBackups, syncRequest } from './sync-tools.mjs';

const accountEvent = 'sat-family-account-change';
export const familyMode = globalThis.document?.documentElement.hasAttribute('data-family-login');

export async function requestAccount(path, body) {
  const response = await fetch('/api/account/' + path, {
    cache: 'no-store',
    ...(body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {}),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error ?? 'Sign-in failed.');
  return data;
}

function refreshAccountPage() {
  document.querySelector('#app').hidden = true;
  try { localStorage.setItem(accountEvent, String(Date.now())); } catch { /* Reload this tab. */ }
  location.reload();
}

export async function setupFamilyAccount() {
  if (!familyMode) return null;
  const root = document.querySelector('#app');
  const nav = document.querySelector('nav');
  nav.hidden = true;
  nav.style.display = 'none';
  root.innerHTML = '<p role="status">Checking your account…</p>';
  let account;
  let error;
  try {
    const session = await requestAccount('session');
    account = session.account && { ...session.account, commercial: session.commercial === true };
  }
  catch (failure) { error = failure.message; }
  window.addEventListener('storage', event => {
    if (event.key === accountEvent) {
      root.hidden = true;
      location.reload();
    }
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      root.hidden = true;
      location.reload();
    }
  });
  if (account) {
    nav.hidden = false;
    nav.style.removeProperty('display');
    const bar = document.createElement('div');
    bar.className = 'shell family-account';
    const signedIn = document.createElement('span');
    signedIn.textContent = account.email;
    const status = document.createElement('span');
    status.id = 'family-sync-status';
    status.setAttribute('role', 'status');
    const logout = document.createElement('button');
    logout.className = 'btn quiet';
    logout.type = 'button';
    logout.textContent = 'Sign out';
    logout.onclick = async () => {
      logout.disabled = true;
      try {
        try { await (await import('./push-settings.mjs')).unsubscribePush(account.uid); }
        catch { /* Sign-out remains available if reminders are already gone. */ }
        await requestAccount('logout', {});
        refreshAccountPage();
      } catch { logout.disabled = false; status.textContent = 'Could not sign out. Try again when online.'; }
    };
    bar.append(signedIn, status);
    if (account.parent) {
      const report = document.createElement('a');
      report.href = '#family';
      report.textContent = 'Parent dashboard';
      bar.append(report);
    }
    bar.append(logout);
    document.querySelector('.site-header').after(bar);
    return account;
  }
  root.innerHTML = `<section class="card login-card">
    <h1>Sign in to SAT Practice Coach</h1>
    <form id="family-login"><label class="field">Email<input name="email" required type="email" autocomplete="username" maxlength="254"></label>
    <label class="field">Password<input name="password" type="password" autocomplete="current-password" maxlength="256"></label>
    <div class="actions"><button class="btn primary" type="submit" value="login">Sign in</button>
      <button class="btn quiet" type="submit" value="reset">Send password reset</button></div>
    <p role="status" id="family-login-status"></p></form></section>`;
  const form = root.querySelector('form');
  const status = root.querySelector('#family-login-status');
  status.textContent = error ?? '';
  form.onsubmit = async event => {
    event.preventDefault();
    const mode = event.submitter?.value === 'reset' ? 'reset' : 'login';
    const fields = new FormData(form);
    const payload = mode === 'login' ? { email: fields.get('email'), password: fields.get('password') } : { email: fields.get('email') };
    form.querySelectorAll('button').forEach(button => { button.disabled = true; });
    status.textContent = mode === 'login' ? 'Signing in…' : 'Requesting a reset link…';
    try {
      const response = await requestAccount(mode, payload);
      if (mode === 'login') {
        form.reset();
        return refreshAccountPage();
      }
      status.textContent = response.message;
    } catch (failure) { status.textContent = failure.message; }
    finally { form.querySelectorAll('button').forEach(button => { button.disabled = false; }); }
  };
  // The sign-in form owns the page until a successful login reloads it.
  return new Promise(() => {});
}

const idLists = ['attempts', 'scores', 'runs', 'questionFeedback', 'officialAssignments', 'vocabReviews'];
const same = (left, right) => JSON.stringify(left) === JSON.stringify(right);

export function reconcileProgress(base, device, cloud) {
  if (!cloud) return device;
  const merged = mergeBackups(device, cloud);
  for (const field of new Set([...Object.keys(base), ...Object.keys(device)])) {
    if (field === 'activity') continue;
    if (idLists.includes(field)) {
      const before = new Map((base[field] ?? []).map(row => [row.id, row]));
      const latest = new Map((cloud[field] ?? []).map(row => [row.id, row]));
      const local = new Map((device[field] ?? []).map(row => [row.id, row]));
      for (const [id, row] of local) if (!same(before.get(id), row)) latest.set(id, row);
      for (const id of before.keys()) if (!local.has(id)) latest.delete(id);
      if (latest.size || Object.hasOwn(device, field) || Object.hasOwn(cloud, field)) merged[field] = [...latest.values()];
    } else if (same(base[field], device[field])) {
      if (Object.hasOwn(cloud, field)) merged[field] = cloud[field];
      else delete merged[field];
    }
  }
  return validateState(merged);
}

export function createFamilySync(account, getState, applyProgress, setStatus) {
  const key = 'sat-family-sync-base:' + encodeURIComponent(account.uid);
  let base;
  const readBase = async () => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) return validateState(await unpackProgress(raw));
    } catch { /* Treat local records as unsynced if the baseline cannot be read. */ }
    return emptyState();
  };
  let running = false;
  let queued = false;
  let timer;
  function schedule(delay = 350) {
    queued = true;
    if (!running) setStatus('Sync pending…');
    clearTimeout(timer);
    timer = setTimeout(flush, delay);
  }

  async function flush() {
    if (running || !queued) return;
    running = true;
    queued = false;
    setStatus('Syncing…');
    try {
      base ??= await readBase();
      for (let retry = 0; retry < 3; retry++) {
        const remote = await syncRequest('GET', undefined, account.uid);
        const snapshot = getState();
        const next = reconcileProgress(base, snapshot, remote.state);
        const capacity = await syncCapacity(next, remote.revision);
        if (capacity === 'full') {
          setStatus('Cloud sync is out of space. Export a backup from Progress. Your practice is on this device.');
          return;
        }
        try {
          if (!same(next, remote.state)) await syncRequest('PUT', { revision: remote.revision, state: next }, account.uid);
        } catch (error) {
          if (error.status === 409) continue;
          throw error;
        }
        const latest = getState();
        const reconciled = latest === snapshot ? next : reconcileProgress(snapshot, latest, next);
        if (!same(reconciled, latest)) applyProgress(reconciled);
        base = next;
        try { localStorage.setItem(key, await packProgress(JSON.stringify(next))); }
        catch { /* The cloud save succeeded even if this device could not cache the merge baseline. */ }
        queued ||= latest !== snapshot;
        setStatus(capacity === 'near' ? 'Synced. ' + syncCapacityWarning : 'Synced', Date.now(), queued);
        return;
      }
      throw new Error('Sync conflict');
    } catch (error) {
      queued = false;
      setStatus(error.status === 401 ? 'Sign in again to sync. Progress is saved on this device.' : 'Sync paused. Progress is saved on this device.');
    } finally {
      running = false;
      if (queued) schedule();
    }
  }
  window.addEventListener('online', () => schedule(0));
  return schedule;
}

export async function familyRequest(endpoint, uid, body) {
  const response = await fetch('/api/' + endpoint, {
    cache: 'no-store',
    headers: { 'x-sat-account': uid, ...(body ? { 'content-type': 'application/json' } : {}) },
    ...(body ? { method: 'POST', body: JSON.stringify(body) } : {}),
  });
  const data = await response.json();
  if (!response.ok) throw Object.assign(new Error(data.error ?? 'That action is unavailable right now.'), { status: response.status });
  return data;
}
