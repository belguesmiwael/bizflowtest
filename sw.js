/* HiveApp Service Worker v1 */
const CACHE = 'hiveapp-v1';
const ASSETS = ['./client.html','./index.html','./marketplace.html','./estimateur.html'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request).catch(() => cached))
  );
});

/* Push notifications */
self.addEventListener('push', e => {
  const data = e.data ? e.data.json() : {title:'HiveApp',body:'Nouveau message'};
  e.waitUntil(
    self.registration.showNotification(data.title || 'HiveApp', {
      body: data.body || '',
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      tag: data.tag || 'hiveapp',
      data: data.url || '/',
      vibrate: [200, 100, 200]
    })
  );
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.openWindow(e.notification.data || '/'));
});
