/* Shows the daily reminder, even when ROBI is closed. It keeps no pages, so the app is always the newest one. */
addEventListener('install', () => skipWaiting());
addEventListener('activate', (e) => e.waitUntil(clients.claim()));
addEventListener('push', (e) => {
  let m = {};
  try { m = e.data.json(); } catch { /* The browser expects a notification in any case. */ }
  e.waitUntil(registration.showNotification(m.title || 'ROBI', { body: m.body || '', icon: '/icon-192.png', tag: 'robi-day', renotify: true }));
});
addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window' }).then((open) => (open[0] ? open[0].focus() : clients.openWindow('/'))));
});
