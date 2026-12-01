import { familyRequest } from './family-client.mjs';

const ask = (uid, body) => familyRequest('reminders', uid, body);

function subscriptionKey(key) {
  return Uint8Array.from(atob(key.replaceAll('-', '+').replaceAll('_', '/')), character => character.charCodeAt(0));
}

export async function unsubscribePush(uid) {
  const registration = await navigator.serviceWorker?.getRegistration('/');
  const subscription = await registration?.pushManager?.getSubscription();
  if (!subscription) return;
  try { await ask(uid, { action: 'disable', endpoint: subscription.endpoint }); }
  finally { await subscription.unsubscribe(); }
}

export async function mountPushSettings(panel, uid) {
  if (!panel) return;
  const status = panel.querySelector('[role=status]');
  const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (iOS && !standalone) return;
  if (!navigator.serviceWorker || !window.PushManager || !window.Notification) {
    panel.querySelector('[data-install]').hidden = true;
    status.textContent = 'This browser does not support study reminders.';
    return;
  }
  const form = panel.querySelector('form');
  const { time, retests, debriefs } = form.elements;
  const save = form.querySelector('[type=submit]');
  const test = form.querySelector('[data-test]');
  const disable = form.querySelector('[data-disable]');
  const setup = panel.querySelector('[data-install]');
  setup.hidden = true;
  status.textContent = 'Checking reminders on this device…';
  try {
    const config = await ask(uid);
    if (!config.available) throw new Error('Reminders are unavailable right now.');
    await navigator.serviceWorker.register('/sw-reminders.js');
    const registration = await navigator.serviceWorker.ready;
    let subscription = await registration.pushManager.getSubscription();
    let settings = subscription ? await ask(uid, { action: 'status', endpoint: subscription.endpoint }) : null;
    if (!panel.isConnected) return;
    const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const update = (message) => {
      const enabled = settings?.enabled === true;
      save.textContent = enabled ? 'Save reminder settings' : 'Turn on reminders';
      test.hidden = disable.hidden = !enabled;
      status.textContent = message ?? (enabled ? 'Reminders are on for this device.' : 'Reminders are off for this device.');
    };
    if (settings?.enabled) {
      time.value = settings.time;
      retests.checked = settings.retests;
      debriefs.checked = settings.debriefs;
    }
    panel.querySelector('[data-zone]').textContent = localZone.replaceAll('_', ' ');
    form.hidden = false;
    update();
    function busy(active) {
      time.disabled = retests.disabled = debriefs.disabled = save.disabled = test.disabled = disable.disabled = active;
    }
    form.onsubmit = async event => {
      event.preventDefault();
      const options = { time: time.value, zone: localZone, retests: retests.checked, debriefs: debriefs.checked };
      if (!options.retests && !options.debriefs) {
        status.textContent = 'Pick at least one reminder, or turn reminders off.';
        return;
      }
      busy(true);
      try {
        const permission = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission();
        if (permission !== 'granted') {
          update('Allow notifications for this app in your device or browser settings to turn on reminders.');
          return;
        }
        subscription ??= await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: subscriptionKey(config.publicKey) });
        settings = await ask(uid, { action: 'enable', ...options, subscription: subscription.toJSON() });
        update();
      } catch (error) { update(error.message); }
      finally { busy(false); }
    };
    test.onclick = async () => {
      busy(true);
      try {
        const result = await ask(uid, { action: 'test', endpoint: subscription.endpoint });
        update(result.sent ? 'Test sent. Check Notification Center if you missed the alert.' : 'Turn reminders on again to send a test.');
      } catch (error) {
        if (error.status === 410) {
          await subscription.unsubscribe().catch(() => {});
          subscription = null;
          settings = null;
        }
        update(error.message);
      } finally { busy(false); }
    };
    disable.onclick = async () => {
      busy(true);
      try {
        await ask(uid, { action: 'disable', endpoint: subscription.endpoint });
        await subscription.unsubscribe().catch(() => {});
        subscription = null;
        settings = null;
        update();
      } catch (error) { update(error.message); }
      finally { busy(false); }
    };
  } catch (error) { status.textContent = error.message || 'Reminders are unavailable right now.'; }
}
