self.addEventListener('push', event => {
  let data = {};
  try { data = event.data.json() || {}; } catch {}
  event.waitUntil(self.registration.showNotification(data.title || 'Дневник Поночки', {
    body: data.body || 'Проверь расписание Поночки',
    icon: new URL('apple-touch-icon.png', self.registration.scope).href
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow(self.registration.scope));
});
