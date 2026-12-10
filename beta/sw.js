/* Service worker: keeps the recorded voice bundles (v01.mp3 …) and the fonts on the device, so lessons speak at once
   and still speak offline. Pages and data are never cached here, so updates still appear at once.
   Change VOICE when the bundle contents change (v2 = louder remaster of December 2026). */
const VOICE = 'rb-voice-v2', FONTS = 'rb-fonts-v1';
const INFLIGHT = new Map();
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (![VOICE, FONTS].includes(k)) await caches.delete(k);
  await self.clients.claim();
})()));
const isVoice = u => /\/v\d+\.mp3$/.test(u.pathname) && u.origin === self.location.origin;
const isFont = u => u.hostname === 'fonts.gstatic.com' || u.hostname === 'fonts.googleapis.com';
async function voice(req) {
  const u = new URL(req.url); const key = u.origin + u.pathname;
  const c = await caches.open(VOICE); let hit = await c.match(key);
  if (!hit) {
    // not on the device yet: answer straight from the network (Range kept, so the first sentence starts at once)
    // and keep the whole file in the background for next time
    if (!INFLIGHT.has(key)) INFLIGHT.set(key, fetch(key).then(r => r.ok ? c.put(key, r) : null).catch(() => null).finally(() => INFLIGHT.delete(key)));
    return fetch(req);
  }
  const range = req.headers.get('range');
  if (!range) return hit;
  const buf = await hit.arrayBuffer(); const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  const size = buf.byteLength; let a = m[1] ? +m[1] : 0, b = m[2] ? +m[2] : size - 1;
  if (!m[1] && m[2]) { a = Math.max(0, size - +m[2]); b = size - 1; }
  b = Math.min(b, size - 1);
  if (a > b || a >= size) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  return new Response(buf.slice(a, b + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Content-Range': `bytes ${a}-${b}/${size}`, 'Content-Length': String(b - a + 1), 'Accept-Ranges': 'bytes' } });
}
async function font(req) {
  const c = await caches.open(FONTS); const hit = await c.match(req);
  if (hit) return hit;
  const r = await fetch(req); if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r;
}
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (isVoice(u)) e.respondWith(voice(e.request).catch(() => fetch(e.request)));
  else if (isFont(u)) e.respondWith(font(e.request).catch(() => fetch(e.request)));
});
