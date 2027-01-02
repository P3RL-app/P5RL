/* works without internet: always the newest file when online, the saved one when not */
const C = 'p5rl-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('p5rl-') && n != C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => l[0] ? l[0].focus() : self.clients.openWindow('./'))) });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method != 'GET' || u.origin != location.origin || u.searchParams.has('u')) return; const page = e.request.mode == 'navigate';
  e.respondWith(fetch(e.request).then(r => { if (r.status == 200) { const c = r.clone(); caches.open(C).then(s => s.put(page ? './' : e.request, c)) } return r }).catch(() => caches.match(page ? './' : e.request).then(r => r || Response.error())));
});
