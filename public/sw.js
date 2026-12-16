// Minimal service worker: makes the site installable. It does not cache pages (always fresh from the network).
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return
  e.respondWith(fetch(e.request).catch(() => e.request.mode === 'navigate'
    ? new Response('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:system-ui;text-align:center;padding:60px 20px;background:#fff;color:#0F766E"><h2>DoMyPooja</h2><p>You are offline. Please check your internet connection and try again.</p>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
    : Response.error()))
})
