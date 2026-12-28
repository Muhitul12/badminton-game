// Network first, cached copy when offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open('bdm-v1').then(async cache => {
    try { const res = await fetch(e.request); cache.put(e.request, res.clone()); return res; }
    catch { return cache.match(e.request); }
  }));
});
