const root = document.querySelector('#app');
const nav = document.querySelector('nav');
const token = /^#join=([a-f0-9]{64})$/.exec(location.hash)?.[1];
let account;

async function request(path, body) {
  const headers = {};
  if (account) headers['x-sat-account'] = account.uid;
  if (body) headers['content-type'] = 'application/json';
  const response = await fetch('/api/' + path, {
    cache: 'no-store', headers, ...(body ? { method: 'POST', body: JSON.stringify(body) } : {}),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

const reload = () => location.reload();
const signOut = async () => { await request('account/logout', {}); reload(); };
const testDateLabel = date => new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })
  .format(new Date(date + 'T12:00:00Z'));

function card(target, title, content) {
  target.innerHTML = '<section class="card login-card commercial-card"><h1></h1>' + content +
    '<p role="status" data-status></p></section>';
  const section = target.firstElementChild;
  section.querySelector('h1').textContent = title;
  return section;
}

function action(section, selector, event, perform) {
  const control = section.querySelector(selector);
  if (!control) return;
  control.addEventListener(event, async e => {
    e.preventDefault();
    const buttons = [...section.querySelectorAll('button')];
    const status = section.querySelector('[data-status]');
    buttons.forEach(button => { button.disabled = true; });
    status.textContent = 'Working…';
    try { status.textContent = await perform(e) ?? ''; }
    catch (error) { status.textContent = error.message || 'Try again in a moment.'; }
    finally { buttons.forEach(button => { button.disabled = false; }); }
  });
}

function addBusinessLinks(section, site) {
  const footer = document.createElement('footer');
  footer.className = 'actions muted small';
  for (const [label, href] of [['Privacy', site.privacy], ['Terms and refunds', site.terms], ['Support', site.support && 'mailto:' + site.support]]) {
    if (!href) continue;
    const link = document.createElement('a');
    link.textContent = label;
    link.href = href;
    if (href.startsWith('https:')) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    footer.append(link);
  }
  section.append(footer);
}

function login(site, creating = false) {
  const title = token ? 'Join your family’s SAT practice' : 'SAT Practice Coach';
  const description = token
    ? 'Use the email address your parent invited. Your linked parent can see practice progress and where you left off.'
    : 'Get a focused study plan, short practice sessions, and full-length rehearsals. Each family pass is for one student.';
  const section = card(root, title, `<p>${description}</p>
    <form><label class="field">Email <input name="email" required type="email" autocomplete="username" maxlength="254"></label>
    <label class="field">Password <input name="password" type="password" autocomplete="${creating ? 'new-password' : 'current-password'}" maxlength="256"></label>
    ${creating ? '<label class="field"><span><input name="age" type="checkbox" required> ' +
      (token ? 'I am 15–17 and my parent invited me.' : 'I am 18 or older and the parent or guardian.') + '</span></label>' : ''}
    <div class="actions"><button class="btn primary" type="submit" value="${creating ? 'signup' : 'login'}">${creating ? 'Create account' : 'Sign in'}</button>
    ${creating ? '' : '<button class="btn quiet" type="submit" value="reset">Send password reset</button>'}</div></form>
    <button class="btn quiet" type="button" data-switch>${creating ? 'Back to sign in' : token ? 'Create student account' : 'Create parent account'}</button>`);
  action(section, 'form', 'submit', async e => {
    const fields = new FormData(e.currentTarget);
    const email = fields.get('email');
    const password = fields.get('password');
    const mode = e.submitter?.value ?? (creating ? 'signup' : 'login');
    const result = await request('account/' + mode, mode === 'reset' ? { email } : { email, password, ageConfirmed: fields.get('age') === 'on' });
    if (mode === 'login') reload();
    return result.message;
  });
  section.querySelector('[data-switch]').onclick = () => login(site, !creating);
  addBusinessLinks(section, site);
}

function exportProgress(section) {
  action(section, '[data-export]', 'click', async () => {
    const { state } = await request('sat-sync');
    if (!state) return 'There is no synced progress to download yet.';
    const url = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sat-practice-backup.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return 'Progress downloaded.';
  });
}

function familyPanel(target, site) {
  const section = card(target, 'Your family pass', `
    <p data-pass></p>
    ${account.paid ? '' : '<button class="btn primary" type="button" data-buy>Buy a practice pass</button>'}
    ${site.studentLinked ? '<p>Your student is linked. Open the parent dashboard to see their practice progress.</p>' :
      '<form><label class="field">Student email <input name="email" type="email" required maxlength="254"></label>' +
      '<button class="btn quiet" type="submit">Create student invitation</button></form>' +
      '<div data-invite hidden><p>Send this private link to your student. It expires in seven days.</p>' +
      '<label class="field">Invitation link <input readonly></label><button class="btn quiet" type="button" data-copy>Copy link</button></div>'}
    <div class="actions">
    <button class="btn quiet" type="button" data-export>Download my progress</button>
    <button class="btn quiet" type="button" data-logout>Sign out</button></div>`);
  const processing = new URLSearchParams(location.search).get('payment') === 'processing';
  section.querySelector('[data-pass]').textContent = account.paid
    ? 'Your student can practice through ' + testDateLabel(new Date(account.endsAt - 86400000).toISOString().slice(0, 10)) + '.'
    : site.testDate ? '$49 one time for one student through ' + testDateLabel(site.testDate) + '.'
      : 'Checkout is currently unavailable.';
  if (processing && !account.paid) {
    const refresh = document.createElement('button');
    refresh.className = 'btn primary';
    refresh.textContent = 'Refresh payment status';
    refresh.onclick = reload;
    section.querySelector('[data-buy]').replaceWith(refresh);
    const message = section.querySelector('[data-status]');
    message.textContent = 'Waiting for payment confirmation. This usually takes a few seconds.';
    let checks = 0;
    const timer = setInterval(async () => {
      if (++checks === 8) clearInterval(timer);
      try { if ((await request('commercial/status')).paid) { clearInterval(timer); reload(); } }
      catch { /* The refresh button stays available. */ }
    }, 4000);
  }
  action(section, '[data-buy]', 'click', async () => {
    if (!site.checkoutReady) return 'Checkout is currently unavailable.';
    location.assign((await request('commercial/checkout', {})).url);
  });
  action(section, 'form', 'submit', async e => {
    const { url } = await request('commercial/invite', { email: new FormData(e.currentTarget).get('email') });
    const invite = section.querySelector('[data-invite]');
    invite.hidden = false;
    invite.querySelector('input').value = url;
    invite.querySelector('input').focus();
    invite.querySelector('input').select();
  });
  action(section, '[data-copy]', 'click', async () => {
    const input = section.querySelector('[data-invite] input');
    try { await navigator.clipboard.writeText(input.value); return 'Invitation copied.'; }
    catch { input.select(); return 'Select and copy the invitation link.'; }
  });
  action(section, '[data-logout]', 'click', signOut);
  exportProgress(section);
  addBusinessLinks(section, site);
}

async function start() {
  const { account: current, site = {} } = await request('account/session');
  account = current;
  if (!account) return login(site);
  if (!account.member) {
    const section = card(root, token ? 'Connect to your family' : 'Start a family account', token
      ? '<p>Your parent will be able to see your study progress and where you stopped. Use the email address they invited.</p>' +
        '<form><label class="field">Name your parent will see <input name="label" maxlength="32" autocomplete="nickname"></label>' +
        '<label class="field"><span><input type="checkbox" required> I am 15–17 and my parent invited me.</span></label>' +
        '<button class="btn primary" type="submit">Join my family</button></form>'
      : '<form><label class="field"><span><input type="checkbox" required> I am 18 or older and the parent or guardian.</span></label>' +
        '<button class="btn primary" type="submit">Create my family</button></form>');
    const logout = document.createElement('button');
    logout.className = 'btn quiet';
    logout.type = 'button';
    logout.textContent = 'Sign out';
    logout.dataset.logout = '';
    section.append(logout);
    action(section, 'form', 'submit', async e => {
      if (token) {
        await request('commercial/join', { token, studentAgeConfirmed: true, label: new FormData(e.currentTarget).get('label') });
        history.replaceState(null, '', '/');
      } else await request('commercial/create', { adult: true });
      reload();
    });
    action(section, '[data-logout]', 'click', signOut);
    addBusinessLinks(section, site);
    return;
  }
  if (token || new URLSearchParams(location.search).has('demo')) history.replaceState(null, '', '/');
  const status = await request('commercial/status');
  if (!account.paid && account.parent) return familyPanel(root, { ...site, ...status });
  if (!account.paid) {
    const section = card(root, 'Your family is linked', '<p>Ask your parent to activate a pass. Once it’s active, you can start studying.</p>' +
      '<div class="actions"><button class="btn primary" data-refresh>Check again</button><button class="btn quiet" data-export>Download my progress</button>' +
      '<button class="btn quiet" data-logout>Sign out</button></div>');
    section.querySelector('[data-refresh]').onclick = reload;
    action(section, '[data-logout]', 'click', signOut);
    exportProgress(section);
    addBusinessLinks(section, site);
    return;
  }
  if (new URLSearchParams(location.search).has('payment')) history.replaceState(null, '', '/#family');
  if (account.parent && !location.hash) history.replaceState(null, '', '/#family');
  await import('./app.mjs');
  const bar = document.querySelector('.family-account');
  const dialog = document.createElement('dialog');
  dialog.className = 'card commercial-dialog';
  dialog.setAttribute('aria-label', account.parent ? 'Family settings' : 'Account and privacy');
  const settings = document.createElement('button');
  settings.className = 'btn quiet';
  settings.textContent = account.parent ? 'Family settings' : 'Account and privacy';
  settings.onclick = () => dialog.showModal();
  const close = document.createElement('button');
  close.className = 'btn quiet';
  close.textContent = 'Close';
  close.onclick = () => dialog.close();
  if (account.parent) familyPanel(dialog, { ...site, ...status });
  else {
    const section = card(dialog, 'Your account and privacy', '<p>Your linked parent can see practice progress and where you left off.</p>' +
      '<button class="btn quiet" data-export>Download my progress</button>');
    exportProgress(section);
    addBusinessLinks(section, site);
  }
  dialog.append(close);
  document.body.append(dialog);
  bar?.append(settings);
  if (status.support) {
    const contact = document.createElement('a');
    contact.href = 'mailto:' + status.support + '?subject=SAT%20Practice%20Coach%20account%20deletion';
    contact.textContent = 'Request account deletion';
    dialog.append(contact);
  }
}

nav.hidden = true;
nav.style.display = 'none';
root.innerHTML = '<p role="status">Checking your account…</p>';
try { await start(); }
catch {
  const section = card(root, 'We couldn’t open SAT Practice Coach', '<button class="btn primary" type="button">Try again</button>');
  section.querySelector('button').onclick = reload;
}
