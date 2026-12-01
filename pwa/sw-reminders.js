self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('push', event => {
  let message;
  try { message = event.data?.json(); }
  catch { message = null; }
  const route = message?.page === 'debrief' ? 'debrief' : 'today';
  const bodies = [
    'You have a fresh retest and a Bluebook debrief to review.',
    'A fresh retest is ready.',
    'Your Bluebook debrief is ready to review.',
    'SAT Practice Coach reminders are on.',
  ];
  event.waitUntil(self.registration.showNotification('SAT Practice Coach', {
    body: bodies.includes(message?.body) ? message.body : 'Open the app to review your study plan.',
    icon: '/sat-icon.png',
    tag: 'sat-coach-reminder',
    data: route,
  }));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const route = event.notification.data === 'debrief' ? 'debrief' : 'today';
  const url = new URL('/#' + route, self.location.origin).href;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const app = windows.find(client => new URL(client.url).origin === self.location.origin);
    if (app) {
      const navigated = await app.navigate(url);
      if (navigated) return navigated.focus();
    }
    return self.clients.openWindow(url);
  })());
});
