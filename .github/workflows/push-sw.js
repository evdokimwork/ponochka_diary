self.addEventListener('push', event => {
  let data = {};
  try {
    data = event.data.json();
  } catch {}
  event.waitUntil(
    self.registration.showNotification(
      data.title || 'Дневник Поночки',
      {
        body: data.body || 'Проверь расписание Поночки',
        icon: './apple-touch-icon.png'
      }
    )
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    clients.openWindow(
      new URL('./', self.registration.scope).href
    )
  );
});
