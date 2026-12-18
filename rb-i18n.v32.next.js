/* rb-i18n.v32.js
   Shows the site in English, Bengali or Hindi. The pages keep their Arabic text; this script swaps it
   on the visitor's phone, using rb-i18n-dict.v32.js (Arabic text -> [English, Bengali, Hindi]).
   Language: ?lang=xx, else the visitor's saved choice (rb_lang, shared with the app),
   else a guess from the phone's language and time zone. Arabic visitors get nothing extra.
   Options (set before this file loads):  window.RB_I18N_OPTS = { switcher: true|false,
     extra: [more dictionary files], extraLangs: { bn: [files only Bengali visitors need], hi: [...] } }
   RBI18N.ready turns true once the dictionary can be used; the page then gets an 'rb-i18n-ready' event. */
(function () {
  'use strict';
  if (window.RBI18N) return;
  var SUP = ['ar', 'en', 'bn', 'hi'];
  var COL = { en: 0, bn: 1, hi: 2 };
  var opts = window.RB_I18N_OPTS || {};
  var script = document.currentScript;
  var base = script && script.src ? script.src.replace(/[^\/]*$/, '') : '';

  function lsGet(k) {
    try { var v = localStorage.getItem(k); if (v == null) return null; try { return JSON.parse(v); } catch (e) { return v; } } catch (e) { return null; }
  }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  function guess() {
    var nav = ((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    if (/^ar/.test(nav)) return 'ar';
    if (/^bn/.test(nav) || tz === 'Asia/Dhaka') return 'bn';
    if (/^hi/.test(nav) || /^Asia\/(Kolkata|Calcutta)$/.test(tz)) return 'hi';
    return 'ar';
  }

  var q = null;
  try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
  var lang = SUP.indexOf(q) >= 0 ? q : null;
  if (lang) lsSet('rb_lang', lang);
  if (!lang) { var saved = lsGet('rb_lang'); if (SUP.indexOf(saved) >= 0) lang = saved; }
  var guessed = !lang;
  if (!lang) lang = guess();

  var api = window.RBI18N = {
    lang: lang, guessed: guessed, missing: new Set(), ready: false,
    t: function (s) { return s; },
    set: function (l) {
      if (SUP.indexOf(l) < 0) return;
      lsSet('rb_lang', l);
      try {
        var u = new URL(location.href);
        if (u.searchParams.has('lang')) { u.searchParams.set('lang', l); location.replace(u.href); return; }
      } catch (e) {}
      location.reload();
    }
  };

  var EDGE_CH = ' \t\n\r\u00a0\u200f\u200e·•:：،,.!?؟«»"\'()[]{}–—-|/…';
  var AR = /[\u0600-\u06FF]/;
  var LETTERS = /[\u0620-\u064A\u066E-\u06D3\u06FA-\u06FF]/;
  var ADIG = /[\u0660-\u0669\u06F0-\u06F9]/g;
  function digits(s) { return s.replace(ADIG, function (d) { var c = d.charCodeAt(0); return String(c >= 0x06F0 ? c - 0x06F0 : c - 0x0660); }); }
  function isEdge(ch) { return EDGE_CH.indexOf(ch) >= 0; }
  function split(t) {
    var a = 0, b = t.length;
    while (a < b && isEdge(t[a])) a++;
    while (b > a && isEdge(t[b - 1])) b--;
    return [t.slice(0, a), t.slice(a, b), t.slice(b)];
  }
  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }

  if (lang === 'ar') { api.ready = true; markReady(); switcher(); return; }

  // keep the Arabic from flashing while the dictionary loads
  var root = document.documentElement;
  root.lang = lang; root.dir = 'ltr';
  if (opts.wait !== false) root.classList.add('rb-i18n-wait');
  var st = document.createElement('style');
  st.textContent = 'html.rb-i18n-wait body{visibility:hidden}' + (opts.fonts === false ? '' :
    'html[lang=bn] body{font-family:"Hind Siliguri","Noto Sans Bengali","Kohinoor Bangla","Bangla Sangam MN","Nirmala UI",system-ui,sans-serif}' +
    'html[lang=hi] body{font-family:"Noto Sans Devanagari","Kohinoor Devanagari","Nirmala UI",system-ui,sans-serif}');
  (document.head || root).appendChild(st);
  var unhide = setTimeout(markReady, 2500);

  function edgeOut(s, end) {
    var r = s.replace(/؟/g, '?').replace(/،/g, ',').replace(/؛/g, ';').replace(/«/g, '“').replace(/»/g, '”');
    if (end && (lang === 'bn' || lang === 'hi')) r = r.replace(/\.(\s*)$/, '।$1');
    return r;
  }

  var DICT = null, PATS = [], EN = null;
  function look(core) {
    var row = DICT[core];
    if (row) return row[COL[lang]] || row[0] || null;
    return null;
  }
  function viaPattern(full) {
    for (var i = 0; i < PATS.length; i++) {
      var p = PATS[i], m = full.match(p[0]);
      if (!m) continue;
      var tpl = p[1][COL[lang]] || p[1][0];
      return tpl.replace(/\{(\d)\}/g, function (_, n) { return inline(m[+n] || ''); });
    }
    return null;
  }
  // translate a piece of text; returns null when there is nothing to change
  function inline(text) {
    if (!AR.test(text)) return digits(text);
    var parts = split(text), core = norm(parts[1]);
    var hit = look(core);
    if (hit == null && !LETTERS.test(text)) return edgeOut(digits(text), true);
    if (hit == null) hit = viaPattern(core);
    if (hit == null) { var whole = norm(text); hit = look(whole) || viaPattern(whole); if (hit != null) return hit; }
    if (hit == null) { api.missing.add(core); return text; }
    return edgeOut(parts[0], false) + hit + edgeOut(parts[2], true);
  }
  api.t = function (s) { return DICT ? inline(String(s)) : s; };

  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CODE: 1 };
  var ATTRS = ['aria-label', 'title', 'alt', 'placeholder', 'label'];
  function fixParent(el) {
    if (!el || el.nodeType !== 1) return;
    if (el.getAttribute('dir') === 'rtl') el.setAttribute('dir', 'auto');
    if (el.getAttribute('lang') === 'ar') el.setAttribute('lang', lang);
  }
  // the app's own English words (shown to Bengali / Hindi visitors when a translation was missing)
  function english(v, el) {
    if (!EN || !/[A-Za-z]/.test(v) || (el.closest && el.closest('[lang="en"]'))) return v;
    var parts = split(v), row = EN[norm(parts[1])];
    if (!row) return v;
    return parts[0] + row[lang === 'bn' ? 0 : 1] + edgeOut(parts[2], true);
  }
  function doText(n) {
    var v = n.nodeValue;
    if (!v) return;
    var p = n.parentNode;
    if (!p || SKIP[p.nodeName] || (p.closest && p.closest('[data-no-i18n]'))) return;
    var out = AR.test(v) ? inline(v) : english(v, p);
    if (out !== v) { n.nodeValue = out; fixParent(p); }
  }
  function doAttrs(el) {
    if (el.closest && el.closest('[data-no-i18n]')) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var v = el.getAttribute(ATTRS[i]);
      if (!v) continue;
      var out = AR.test(v) ? inline(v) : english(v, el);
      if (out !== v) el.setAttribute(ATTRS[i], out);
    }
  }
  function walk(rootNode) {
    if (!rootNode) return;
    if (rootNode.nodeType === 3) { doText(rootNode); return; }
    if (rootNode.nodeType !== 1 || SKIP[rootNode.nodeName]) return;
    doAttrs(rootNode);
    var w = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) doText(n);
      else if (SKIP[n.nodeName]) continue;
      else doAttrs(n);
    }
  }
  function start() {
    if (document.title && AR.test(document.title)) document.title = inline(document.title);
    walk(document.body);
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        if (m.type === 'characterData') doText(m.target);
        else if (m.type === 'attributes') { if (m.target.nodeType === 1) doAttrs(m.target); }
        else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
      }
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    switcher();
    markReady();
    try { document.dispatchEvent(new CustomEvent('rb-i18n-ready')); } catch (e) {}
    if (/[?&]i18ndebug=1/.test(location.search)) setTimeout(function () { console.log('RBI18N missing', Array.from(api.missing)); }, 3000);
  }
  function markReady() {
    clearTimeout(unhide);
    document.documentElement.classList.remove('rb-i18n-wait');
  }

  function whenBody(fn) {
    if (document.body) fn(); else document.addEventListener('DOMContentLoaded', fn, { once: true });
  }
  function ready() {
    DICT = window.RB_I18N_DICT || {};
    PATS = (window.RB_I18N_PATTERNS || []).map(function (p) { return [new RegExp(p[0]), p[1]]; });
    if ((lang === 'bn' || lang === 'hi') && window.RB_I18N_EN) EN = window.RB_I18N_EN;
    api.ready = true;
    whenBody(start);
  }
  // RB_I18N_OPTS.extra: more dictionary files for one section (they add to RB_I18N_DICT / RB_I18N_PATTERNS)
  function load() {
    var extra = [].concat(opts.extra || [], (opts.extraLangs && opts.extraLangs[lang]) || []);
    function next() {
      if (!extra.length) { ready(); return; }
      var x = document.createElement('script');
      x.src = extra.shift();
      x.onload = next; x.onerror = next;
      (document.head || document.documentElement).appendChild(x);
    }
    if (window.RB_I18N_DICT) { next(); return; }
    var s = document.createElement('script');
    s.src = base + 'rb-i18n-dict.v32.js?v=4';
    s.onload = next;
    s.onerror = function () { whenBody(markReady); };
    (document.head || document.documentElement).appendChild(s);
  }
  load();

  // a small language switch for the standalone pages (the app has its own menu)
  function switcher() {
    if (opts.switcher === false) return;
    whenBody(function () {
      if (document.querySelector('.rb-lang-switch')) return;
      var css = document.createElement('style');
      css.textContent = '.rb-lang-switch{display:flex;gap:4px;align-items:center;flex-wrap:nowrap;direction:ltr}' +
        '.rb-lang-switch button{font:inherit;font-size:13px;line-height:1;min-height:32px;min-width:38px;padding:6px 8px;border-radius:999px;border:1px solid currentColor;background:transparent;color:inherit;opacity:.78;cursor:pointer}' +
        '.rb-lang-switch button[aria-pressed=true]{opacity:1;font-weight:700;background:rgba(127,127,127,.22)}' +
        '.rb-lang-bar{display:flex;justify-content:flex-end;padding:6px 14px;max-width:72rem;margin:0 auto}';
      document.head.appendChild(css);
      var box = document.createElement('div');
      box.className = 'rb-lang-switch';
      box.setAttribute('role', 'group');
      box.setAttribute('aria-label', 'Language');
      box.setAttribute('data-no-i18n', '');
      [['ar', 'ع', 'العربية'], ['en', 'EN', 'English'], ['bn', 'বাং', 'বাংলা'], ['hi', 'हि', 'हिन्दी']].forEach(function (l) {
        var b = document.createElement('button');
        b.type = 'button'; b.textContent = l[1]; b.title = l[2]; b.lang = l[0];
        b.setAttribute('aria-label', l[2]);
        b.setAttribute('aria-pressed', String(l[0] === lang));
        b.addEventListener('click', function () { if (l[0] !== lang) api.set(l[0]); });
        box.appendChild(b);
      });
      // its own slim row under the page header, so the header never gets squeezed on a phone
      var bar = document.createElement('div');
      bar.className = 'rb-lang-bar';
      bar.appendChild(box);
      var h = document.querySelector('body > header, header');
      if (h && h.parentNode) h.insertAdjacentElement('afterend', bar);
      else document.body.insertBefore(bar, document.body.firstChild);
    });
  }
})();
