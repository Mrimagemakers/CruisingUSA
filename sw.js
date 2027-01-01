/* Overdrive America service worker: only shows a friendly offline screen when the game can't be reached.
   It doesn't cache the game, so every launch loads the newest version. */
const OFFLINE = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Overdrive America · Offline</title>
<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 70% 0%,#1d2a55,#0b1020 60%);color:#f4f5ff;font:18px/1.5 system-ui,"Segoe UI",sans-serif;text-align:center;padding:24px}
h1{color:#ffb22e;font-size:34px;margin:0 0 10px}button{margin-top:18px;padding:12px 22px;border-radius:10px;border:0;background:#ffb22e;color:#0b1020;font-weight:800;font-size:17px;cursor:pointer}</style>
<main><h1>You're offline</h1><p>Overdrive America needs an internet connection to load the highway.<br>Check your connection, then try again.</p><button onclick="location.reload()">Try again</button></main></html>`;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(OFFLINE, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
