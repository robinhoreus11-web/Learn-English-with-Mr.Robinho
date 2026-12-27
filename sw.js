/* Service worker: keeps on the device what the learner has already downloaded.
   - The recorded voice bundles (v01.mp3 …) and the fonts: lessons speak at once and still speak offline.
   - Pictures, and scripts and data whose address carries a version (rb-hour.js?v=12): opened from the device, then compared with the
     site quietly. Without this, every publish makes every phone download all of them again, because the web host gives every
     file a new date each time.
   - Pages: always from the network first, so updates appear at once.
   After changing a script or a data file, raise its ?v= number in the pages: then everybody gets it on the next visit.
   (A forgotten number is noticed too, but only one visit later.)
   Change VOICE when the bundle contents change (v2 = louder remaster of December 2026). */
const VOICE = 'rb-voice-v2', FONTS = 'rb-fonts-v1', SHELL = 'rb-shell-v1', KEEP = 'rb-keep-v1', SEEN = 'rb-keep-times-v1';
const INFLIGHT = new Map();
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  // Do not delete unrelated caches: Cache Storage is shared across this whole origin.
  await self.clients.claim();
  // files that KEEP looks after now do not need a second copy among the offline pages
  try { const c = await caches.open(SHELL); for (const k of await c.keys()) if (isKept(new URL(k.url))) await c.delete(k); } catch (err) {}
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
  else if (e.request.mode !== 'navigate' && isKept(u) && !e.request.headers.has('range') && !/^(no-store|reload|no-cache)$/.test(e.request.cache)) e.respondWith(keep(e.request, p => e.waitUntil(p)));
  else if (isShell(u, e.request)) e.respondWith(shell(e.request));
});

/* ---------- pictures and numbered files: from the device first ---------- */
const PICTURE = /\.(webp|jpe?g|png|gif|svg|ico)$/i, CODE = /\.(js|mjs|css|json)$/i;
const isKept = u => u.origin === self.location.origin && !/\/version\.json$/.test(u.pathname) && (PICTURE.test(u.pathname) || (CODE.test(u.pathname) && !!u.searchParams.get('v')));
const HOUR = 36e5, DAY = 864e5;
async function keep(req, keepAlive) {
  const key = req.url.split('#')[0]; let c = null, hit = null;
  try { c = await caches.open(KEEP); hit = await c.match(key, { ignoreVary: true }); } catch (err) {}
  if (hit) { keepAlive(compare(c, key).catch(() => {})); return hit; }
  let r;
  try { r = await fetch(req); }
  catch (err) { // no internet: an older copy is better than nothing
    const old = (c && await c.match(key, { ignoreSearch: true, ignoreVary: true })) || await caches.match(key, { ignoreSearch: true, ignoreVary: true });
    if (old) return old; throw err;
  }
  if (c && r.status === 200 && r.type === 'basic') { const copy = r.clone(); keepAlive(store(c, key, copy).catch(() => {})); }
  return r;
}
async function store(c, key, r) {
  await c.put(key, r);
  await stamp(key);
  // tidy up: the newest two versions of a script stay (the test page may use another one than the site), and the newest 700 files in all
  const path = new URL(key).pathname, code = CODE.test(path); if (!code && Math.random() > .05) return;
  const all = await c.keys();
  if (code) for (const k of all.filter(k => new URL(k.url).pathname === path).slice(0, -2)) await c.delete(k);
  for (const k of all.slice(0, Math.max(0, all.length - 700))) await c.delete(k);
}
const stamp = async key => (await caches.open(SEEN)).put(key, new Response(String(Date.now())));
const etag = r => /([0-9a-f]+)-([0-9a-f]+)"?$/i.exec(r.headers.get('etag') || ''); // the web host's tag: time of the publish - size of the file
/* Is the copy on the device still the one on the site? Asked a little after it was used, at most every half hour (pictures: every two hours),
   with a question of a few bytes: the size of the file. An old copy whose size did not change is downloaded again after 3 days (pictures: 30). */
async function compare(c, key) {
  const code = CODE.test(new URL(key).pathname), t = await (await caches.open(SEEN)).match(key), at = t ? +await t.text() : 0;
  if (Date.now() - at < (code ? HOUR / 2 : 2 * HOUR)) return;
  await stamp(key);
  await new Promise(r => setTimeout(r, 4000));
  const head = await fetch(key, { method: 'HEAD', cache: 'no-store' }); if (!head.ok) return;
  const mine = await c.match(key, { ignoreVary: true }); if (!mine) return;
  const a = etag(mine), b = etag(head), got = Date.parse(mine.headers.get('date') || '') || 0;
  if (a && b && a[2] === b[2] && (a[1] === b[1] || Date.now() - got < (code ? 3 : 30) * DAY)) return;
  const r = await fetch(key, { cache: 'reload' }); if (r.status === 200 && r.type === 'basic') await store(c, key, r);
}
/* the page sends the list of what it downloaded before this helper was at work, so the second visit is already fast */
self.addEventListener('message', e => {
  const list = e.data && e.data.rbKeep; if (!Array.isArray(list)) return;
  e.waitUntil((async () => {
    const c = await caches.open(KEEP);
    for (const x of list.slice(0, 80)) try {
      const u = new URL(x, self.location.href); u.hash = ''; if (!isKept(u) || await c.match(u.href, { ignoreVary: true })) continue;
      const r = await fetch(u.href, { cache: 'force-cache' }); if (r.status === 200 && r.type === 'basic') await store(c, u.href, r);
    } catch (err) {}
  })());
});

// The app itself (the pages, and scripts and data without a number): always from the network first, so updates appear at once;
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
