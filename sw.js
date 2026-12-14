/* Service worker: keeps the recorded voice bundles (v01.mp3 …) and the fonts on the device, so lessons speak at once
   and still speak offline. Pages and data are never cached here, so updates still appear at once.
   Change VOICE when the bundle contents change (v2 = louder remaster of December 2026). */
const VOICE = 'rb-voice-v2', FONTS = 'rb-fonts-v1', SHELL = 'rb-shell-v1';
const INFLIGHT = new Map();
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  // Do not delete unrelated caches: Cache Storage is shared across this whole origin.
  await self.clients.claim();
})()));
const isVoice = u => /\/v\d+\.mp3$/.test(u.pathname) && u.origin === self.location.origin;
const isFont = u => u.hostname === 'fonts.gstatic.com' || u.hostname === 'fonts.googleapis.com';
async function voice(req, keepAlive) {
  const u = new URL(req.url); const key = u.origin + u.pathname;
  const c = await caches.open(VOICE); let hit = await c.match(key);
  if (!hit) {
    // not on the device yet: answer straight from the network (Range kept, so the first sentence starts at once)
    // and keep the whole file in the background for next time
    if (!INFLIGHT.has(key)) INFLIGHT.set(key, fetch(key).then(r => r.status === 200 && !r.headers.get('content-range') && /^audio\/(?:mpeg|mp3)(?:;|$)/i.test(r.headers.get('content-type') || '') ? c.put(key, r) : null).catch(() => null).finally(() => INFLIGHT.delete(key)));
    keepAlive(INFLIGHT.get(key));
    return fetch(req);
  }
  const range = req.headers.get('range');
  if (!range) return hit;
  const m = /^bytes=(\d*)-(\d*)$/i.exec(range.trim());
  if (!m || (!m[1] && !m[2])) return fetch(req); // let the origin handle other range forms
  const first = m[1] ? Number(m[1]) : null, last = m[2] ? Number(m[2]) : null;
  if ((first !== null && !Number.isSafeInteger(first)) || (last !== null && !Number.isSafeInteger(last))) return fetch(req);
  const buf = await hit.arrayBuffer();
  const size = buf.byteLength; let a = first === null ? 0 : first, b = last === null ? size - 1 : last;
  if (first === null && last !== null) { a = Math.max(0, size - last); b = size - 1; }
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
  if (isVoice(u)) e.respondWith(voice(e.request, p => e.waitUntil(p)).catch(() => fetch(e.request)));
  else if (isFont(u)) e.respondWith(font(e.request).catch(() => fetch(e.request)));
  else if (isShell(u, e.request)) e.respondWith(shell(e.request));
});
// The app itself (page, data and icons): always from the network first, so updates appear at once;
// the last copy is kept only for when there is no internet.
const isShell = (u, req) => u.origin === self.location.origin && (req.mode === 'navigate' || /\.(js|json|png|svg|ico)$/.test(u.pathname)) && !/\/v\d+\.mp3$/.test(u.pathname) && !/version\.json$/.test(u.pathname);
async function shell(req) {
  const c = await caches.open(SHELL);
  try {
    const r = await fetch(req);
    if (r.ok) c.put(req.mode === 'navigate' ? new URL(req.url).pathname : req, r.clone());
    return r;
  } catch (e) {
    const hit = await c.match(req.mode === 'navigate' ? new URL(req.url).pathname : req, { ignoreSearch: true });
    if (hit) return hit;
    if (req.mode === 'navigate') return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:sans-serif;text-align:center;padding:40px;background:#f8f1e4"><h1>📶</h1><h2>مفيش إنترنت دلوقتي</h2><p>No internet connection. Please try again.</p><button onclick="location.reload()" style="font-size:18px;padding:10px 20px">↻</button></body>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    throw e;
  }
}
