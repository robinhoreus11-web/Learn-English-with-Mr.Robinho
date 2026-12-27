/* Mr. Robinho — the owner's admin page (#admin): password sign-in, then live visitor numbers.
   Sign-in goes to Supabase Auth; the numbers come from admin_site_report, which checks on the server that the
   signed-in account is the admin. Nothing secret is stored in this file. */
(() => {
  'use strict';
  if (window.RBAdmin) return;
  const SB = 'https://pjwtwuuvilqkybgzzvod.supabase.co';
  const KEY = 'sb_publishable_Z8U9SBJiEk29cdy_eFI6Ww_VLPt8E2R';
  const AK = 'rb_admin_auth', EK = 'rb_admin_email';
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
    del: (k) => { try { localStorage.removeItem(k); } catch {} },
  };
  const isAr = () => (document.documentElement.lang || 'ar') === 'ar';
  const T = (a, e) => (isAr() ? a : e);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = (n) => Number(n || 0).toLocaleString('en-US');
  const main = () => document.getElementById('main');
  const here = () => location.hash.startsWith('#admin');
  const S = { days: 30, metric: 'v', who: 'active', timer: 0, data: null, at: null, loading: false };

  /* ---------- style (uses the site's own colours, light and dark) ---------- */
  if (!document.getElementById('rba-css')) {
    const css = document.createElement('style');
    css.id = 'rba-css';
    css.textContent = `
.rba{--rbm:#00897b;--rbm-soft:rgba(0,137,123,.13);--rblive:#0aac23}
:root[data-theme=dark] .rba{--rbm:#3fb0a8;--rbm-soft:rgba(63,176,168,.18)}
.rba h1{font-family:var(--fd,inherit);font-weight:400;font-size:clamp(26px,6vw,34px);line-height:1.15;margin:0}
.rba-login{max-width:430px;margin:12px auto 0;text-align:center;padding:26px 20px}
.rba-login form{display:flex;flex-direction:column;gap:12px;text-align:start;margin-top:16px}
.rba-login label{display:flex;flex-direction:column;gap:6px;font-weight:600}
.rba-lock{width:64px;height:64px;margin:0 auto 10px;border-radius:20px;display:grid;place-items:center;font-size:30px;background:var(--soft);box-shadow:var(--hard,none)}
.rba-pass{position:relative;display:block}.rba-pass .inp{padding-inline-end:52px}
.rba-eye{position:absolute;inset-inline-end:4px;top:50%;transform:translateY(-50%);border:0;background:transparent;min-width:44px;min-height:40px;font-size:18px;cursor:pointer;color:var(--mut)}
.rba-msg{min-height:1.4em;margin:0;font-size:14px;text-align:center}.rba-msg.bad{color:var(--bad)}.rba-msg.ok{color:var(--ok)}
.rba-linkbtn{border:0;background:none;color:var(--pri);font-weight:600;cursor:pointer;padding:6px;min-height:44px;font:inherit}
.rba-head{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end;justify-content:space-between;margin:4px 0 14px}
.rba-head p{margin:6px 0 0}.rba-actions{display:flex;gap:8px;flex-wrap:wrap}
.rba-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(128px,1fr));gap:10px;margin-bottom:14px}
@media (max-width:560px){.rba-kpi.rba-hero{grid-column:1/-1}}
.rba-kpi{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px 14px 12px;min-width:0}
.rba-kpi .k{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--mut);font-weight:600}
.rba-kpi b{display:block;font-size:32px;line-height:1.15;margin-top:4px;font-variant-numeric:tabular-nums;color:var(--ink)}
.rba-kpi small{display:block;font-size:12px;color:var(--mut);margin-top:2px}
.rba-kpi.rba-hero{background:var(--night,#1e3433);border-color:transparent;color:#fff}
.rba-kpi.rba-hero .k,.rba-kpi.rba-hero small{color:#cfe3de}.rba-kpi.rba-hero b{color:#fff;font-size:40px}
.rba-dot{width:10px;height:10px;border-radius:50%;background:var(--rblive);flex:none;animation:rbaPulse 1.8s infinite}
.rba-dot.off{background:#9aa;animation:none}
@keyframes rbaPulse{0%{box-shadow:0 0 0 0 rgba(10,172,35,.55)}70%{box-shadow:0 0 0 9px rgba(10,172,35,0)}100%{box-shadow:0 0 0 0 rgba(10,172,35,0)}}
@media (prefers-reduced-motion:reduce){.rba-dot{animation:none}}
.rba-card{margin-bottom:14px}.rba-card h2{font-size:18px;margin:0;display:flex;gap:8px;align-items:center}
.rba-ch{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:10px}
.rba-period{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:6px 0 12px;font-weight:600}
.rba-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:14px}
.rba-grid .rba-card{margin:0}
.rba-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}
.rba-row{display:grid;grid-template-columns:20px minmax(0,1fr) auto;gap:8px;align-items:center}
.rba-row .n{color:var(--mut);font-size:12px;text-align:center;font-variant-numeric:tabular-nums}
.rba-row .tt{display:flex;gap:6px;align-items:center;min-width:0}
.rba-row .tt a,.rba-row .tt .l{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink);text-decoration:none;font-weight:600;font-size:15px}
.rba-row .tt a:hover{text-decoration:underline}
[dir=rtl] .rba-row .tt a,[dir=rtl] .rba-row .tt .l{text-align:right}
.rba-bar{display:block;height:6px;border-radius:3px;background:var(--track);margin-top:5px;overflow:hidden}
.rba-bar i{display:block;height:100%;border-radius:3px;background:var(--rbm)}
.rba-row .v{font-variant-numeric:tabular-nums;font-weight:700;text-align:end;font-size:15px;white-space:nowrap}
.rba-row .v small{display:block;font-weight:400;color:var(--mut);font-size:12px}
.rba-chip{flex:none;font-size:11px;border-radius:999px;padding:1px 8px;background:var(--soft);color:var(--ink);font-weight:700}
.rba-chart{position:relative;touch-action:pan-y}
.rba-chart{min-height:200px}.rba-chart svg{display:block;width:100%;height:auto}
.rba-chart .ax{fill:var(--mut);font-size:12px;font-family:var(--fe,system-ui)}
.rba-chart .gl{stroke:var(--line);stroke-width:1}
.rba-chart .bar{fill:var(--rbm);pointer-events:none}.rba-chart .hit{fill:transparent;cursor:crosshair}
.rba-chart .bar.on{fill:var(--pri2,#e2743c)}
.rba-tip{position:absolute;z-index:3;pointer-events:none;background:var(--ink);color:var(--card);font-size:13px;line-height:1.35;padding:6px 10px;border-radius:10px;white-space:nowrap;transform:translate(-50%,-100%);opacity:0;transition:opacity .12s;font-weight:600}
.rba-tip.on{opacity:1}
.rba-table{margin-top:8px;font-size:14px}.rba-table summary{cursor:pointer;color:var(--mut);font-weight:600;min-height:32px}
.rba-table table{width:100%;border-collapse:collapse;margin-top:6px}.rba-table td,.rba-table th{padding:4px 6px;border-bottom:1px solid var(--line);text-align:start;font-variant-numeric:tabular-nums}
.rba-note{background:var(--soft);border-radius:14px;padding:12px 14px;margin-bottom:14px;font-size:15px}
.rba-foot{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;justify-content:space-between;color:var(--mut);font-size:14px;margin:16px 0 8px}
.rba-foot label{display:flex;gap:8px;align-items:center;min-height:44px;cursor:pointer}.rba-foot input{width:20px;height:20px}
.rba-foot a{color:var(--pri);font-weight:600}
.rba-err{border-color:var(--bad)!important}
.rba-skel{color:var(--mut);text-align:center;padding:40px 10px}

.rba-funnel{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:9px}
.rba-funnel li{display:grid;grid-template-columns:26px minmax(0,1fr) auto;grid-template-rows:auto auto;column-gap:8px;align-items:center}
.rba-fi{grid-row:1/3;font-size:20px;text-align:center}.rba-fl{font-weight:600;font-size:15px;min-width:0}
.rba-fb{grid-column:2/3;display:block;height:10px;border-radius:5px;background:var(--track);overflow:hidden;margin-top:4px}
.rba-fb i{display:block;height:100%;border-radius:5px;background:var(--rbm)}
.rba-fv{grid-row:1/3;grid-column:3;text-align:end;font-variant-numeric:tabular-nums}.rba-fv b{font-size:20px;display:block;line-height:1.1}.rba-fv small{color:var(--mut);font-size:12px}
.rba-stay{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.rba-stay span{background:var(--soft);border-radius:999px;padding:5px 12px;font-size:14px;font-weight:600}
.rba-items{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
.rba-items li{display:flex;gap:8px;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);padding-bottom:7px}
.rba-items li:last-child{border-bottom:0}.rba-items .tt{display:flex;gap:6px;align-items:center;min-width:0;flex:1}
.rba-items .tt a,.rba-items .tt span.l{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink);text-decoration:none;font-weight:600;font-size:15px}
.rba-3{display:flex;gap:10px;flex:none;font-variant-numeric:tabular-nums;font-weight:700;font-size:14px}.rba-3 span{min-width:38px;text-align:end;white-space:nowrap}.rba-3 .z{opacity:.35}
.rba-items li{flex-wrap:wrap}.rba-items .tt{flex:1 1 230px}.rba-items .tt a,.rba-items .tt span.l{white-space:normal}
.rba-ch .seg{max-width:100%;flex-wrap:wrap}
.rba-who{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}
.rba-who>li{border:1px solid var(--line);border-radius:14px;padding:10px 12px}
.rba-wh{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;font-size:14px;font-weight:600}.rba-wh .mut{font-weight:400}
.rba-marks{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:4px}.rba-mark{border:0;background:none;color:var(--pri);font:inherit;font-size:13px;font-weight:600;cursor:pointer;padding:4px 0;min-height:36px}
.rba-more>summary{cursor:pointer;font-weight:700;min-height:44px;display:flex;align-items:center;gap:8px}
.rba-steps{display:flex;flex-wrap:wrap;gap:5px;margin-top:7px;align-items:center}
.rba-steps span{font-size:12.5px;border-radius:8px;padding:2px 8px;background:var(--soft);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rba-steps span.p{background:var(--rbm-soft)}.rba-steps span.d{background:#e2743c33}.rba-steps i{font-style:normal;color:var(--mut);font-size:12px}
`;
    document.head.appendChild(css);
  }

  /* ---------- Supabase auth (plain fetch, no library) ---------- */
  const session = () => { try { return JSON.parse(store.get(AK) || 'null'); } catch { return null; } };
  const saveSession = (j) => {
    const s = { access_token: j.access_token, refresh_token: j.refresh_token,
      expires_at: Number(j.expires_at) || Math.floor(Date.now() / 1000) + (Number(j.expires_in) || 3600),
      email: (j.user && j.user.email) || (session() || {}).email || '' };
    store.set(AK, JSON.stringify(s));
    return s;
  };
  async function call(path, { method = 'POST', body, token } = {}) {
    const headers = { apikey: KEY, 'Content-Type': 'application/json' };
    if (token) headers.Authorization = 'Bearer ' + token;
    const r = await fetch(SB + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
    let j = null;
    try { j = await r.json(); } catch {}
    if (!r.ok) {
      const e = new Error(String((j && (j.error_code || j.code || j.msg || j.message || j.error_description || j.error)) || 'HTTP ' + r.status));
      e.status = r.status;
      throw e;
    }
    return j;
  }
  async function token() {
    const s = session();
    if (!s || !s.refresh_token) return null;
    if (s.expires_at - 60 > Date.now() / 1000) return s.access_token;
    try {
      return saveSession(await call('/auth/v1/token?grant_type=refresh_token', { body: { refresh_token: s.refresh_token } })).access_token;
    } catch (e) {
      if (e.status) { store.del(AK); return null; }   // the sign-in has ended: ask for the password again
      throw e;                                          // no internet: keep the sign-in
    }
  }
  const markDevice = (on) => {
    if (on) { store.set('rb_admin', '1'); store.set('skipgc', 't'); forgetMe(); }
    else { store.del('rb_admin'); store.del('skipgc'); }
  };
  /* the owner's own visits leave the numbers: once this device is marked as the owner's, the visits it made
     before signing in (for example inside Facebook's browser, which forgets the sign-in) are marked as the owner's (admin_forget_visitor) */
  let forgot = '';
  async function forgetMe() {
    const vid = window.rbStats && typeof window.rbStats.vid === 'function' ? window.rbStats.vid() : '';
    if (!vid || vid === forgot || store.get('rb_admin') !== '1') return;
    forgot = vid;
    await new Promise((ok) => setTimeout(ok, 2500));   // a visit that is still on its way is marked too
    try {
      const t = await token();
      if (!t) { forgot = ''; return; }
      const n = await call('/rest/v1/rpc/admin_forget_visitor', { body: { p_vid: vid }, token: t });
      if (Number(n) > 0 && here()) {
        if (typeof window.toast === 'function') window.toast(T('زياراتك من الجهاز ده خرجت من العدّ ✓', 'Your visits from this device are no longer counted ✓'));
        refresh(true);
      }
    } catch { forgot = ''; }
  }
  const errText = (e) => {
    const m = String((e && e.message) || '');
    if (e instanceof TypeError || /fetch|network|load failed/i.test(m)) return T('مفيش اتصال بالإنترنت، أو السيرفر مش بيرد. جرّب تاني.', 'No connection, or the server is not answering. Try again.');
    if (/invalid_credentials|invalid login|invalid_grant/i.test(m)) return T('الإيميل أو الباسورد غلط.', 'Wrong e-mail or password.');
    if (/email_not_confirmed/i.test(m)) return T('الإيميل ده لسه متأكدش.', 'This e-mail is not confirmed yet.');
    if (/rate|429|too many/i.test(m) || (e && e.status === 429)) return T('محاولات كتير ورا بعض. استنى دقيقة وجرّب تاني.', 'Too many tries. Wait a minute and try again.');
    if (/42501|not allowed/i.test(m) || (e && e.status === 403)) return T('الحساب ده مش حساب الإدارة.', 'This account is not the admin account.');
    if (/weak_password|password should/i.test(m)) return T('الباسورد ضعيف. خليه 8 حروف أو أكتر، وفيه أرقام وحروف.', 'Password too weak. Use 8 or more letters and numbers.');
    if (/same_password/i.test(m)) return T('ده نفس الباسورد القديم. اكتب واحد جديد.', 'That is the old password. Choose a new one.');
    if (/otp_expired|expired/i.test(m)) return T('اللينك ده انتهى. اطلب لينك جديد من «نسيت الباسورد».', 'This link has expired. Ask for a new one.');
    return T('حصلت مشكلة. جرّب تاني.', 'Something went wrong. Try again.') + ' (' + esc(m.slice(0, 60)) + ')';
  };

  /* ---------- names for pages, items and countries ---------- */
  const SECTIONS = { home: ['الرئيسية', 'Home'], path: ['مساري', 'My path'], library: ['المكتبة الحرة', 'Library'], review: ['المراجعة', 'Review'],
    me: ['تقدّمي', 'Progress'], read: ['القصص', 'Stories'], episode: ['الحلقات', 'Episodes'], lesson: ['الدروس', 'Lessons'],
    listen: ['الاستماع والبودكاست', 'Listening'], listen20: ['سماع يومي', 'Daily listening'], videos: ['الفيديوهات', 'Videos'], video: ['الفيديوهات', 'Videos'],
    speak: ['المحادثة', 'Speaking'], write: ['الكتابة', 'Writing'], pairs: ['النطق', 'Pronunciation'], sounds: ['الأصوات', 'Sounds'],
    extra: ['الكورسات الإضافية', 'Extra courses'], topic: ['مواضيع الحياة', 'Life topics'], topics: ['مواضيع الحياة', 'Life topics'],
    tsub: ['مواضيع الحياة', 'Life topics'], tlisten: ['مواضيع الحياة', 'Life topics'], tvid: ['مواضيع الحياة', 'Life topics'],
    treview: ['مواضيع الحياة', 'Life topics'], ttest: ['مواضيع الحياة', 'Life topics'], tspeak: ['مواضيع الحياة', 'Life topics'],
    placement: ['اختبار المستوى', 'Placement test'], words: ['كلماتي', 'My words'], skills: ['مهاراتي', 'Skills'], myday: ['يومي بالإنجليزي', 'My day'],
    diary: ['يومي بالإنجليزي', 'My day'], action: ['تدريب الشغل', 'Work practice'], tone: ['النبرة', 'Tone'], ms: ['قصص قصيرة', 'Mini stories'],
    hour: ['ساعة روبينيو', 'Robinho Hour'], world: ['بودكاست العالم', 'World podcasts'], admin: ['الإدارة', 'Admin'], privacy: ['الخصوصية', 'Privacy'], terms: ['الشروط', 'Terms'], lib: ['المكتبة', 'Library'] };
  const PAGES = { '/novels/': ['الروايات', 'Novels'], '/novels/sources': ['مصادر الروايات', 'Novel sources'], '/story-listening/': ['دروس الحكايات', 'Story lessons'],
    '/rb-shadowing': ['الشادووينج', 'Shadowing'], '/rb-first-visit': ['ابدأ من هنا', 'Start here'], '/robinho-guide': ['شرح المنصة', 'Guide video'],
    '/say/': ['صفحات التعبيرات', 'Expressions'],
    '/learn-through-books/': ['الكتب', 'Books'], '/learn-through-books/study': ['شرح الكتاب', 'Book guide'] };
  const sectionName = (path) => {
    let p = String(path || ''), beta = false;
    if (/^\/beta(#|$)/.test(p)) { beta = true; p = '/' + p.slice(5); }
    const [pg, seg] = p.split('#');
    const n = pg === '/' || pg === '' ? SECTIONS[seg || 'home'] : PAGES[pg];
    return (beta ? T('تجريبي · ', 'Beta · ') : '') + (n ? T(n[0], n[1]) : p);
  };
  const KINDS = { read: ['قصة', 'Story'], episode: ['حلقة', 'Episode'], lesson: ['درس', 'Lesson'], listen: ['استماع', 'Listening'],
    listen20: ['سماع يومي', 'Daily'], novels: ['رواية', 'Novel'], 'story-listening': ['حكاية', 'Story lesson'], 'rb-shadowing': ['شادووينج', 'Shadowing'],
    'rb-first-visit': ['أول تمرين', 'First try'], extra: ['كورس', 'Course'], tlisten: ['مواضيع', 'Topics'], tsub: ['مواضيع', 'Topics'],
    topic: ['مواضيع', 'Topics'], video: ['فيديو', 'Video'], speak: ['محادثة', 'Speaking'], pairs: ['نطق', 'Sounds'], diary: ['يومي', 'My day'],
    myday: ['يومي', 'My day'], home: ['الرئيسية', 'Home'], ms: ['قصة قصيرة', 'Mini story'], write: ['كتابة', 'Writing'], 'learn-through-books': ['كتاب', 'Book'], say: ['تعبير', 'Expression'], world: ['بودكاست', 'Podcast'], hour: ['خطة اليوم', 'Daily plan'] };
  const kindOf = (item) => { const k = KINDS[String(item || '').split('/')[0]]; return k ? T(k[0], k[1]) : ''; };
  const hrefOf = (item) => {
    const s = String(item || '');
    if (!/^[\w.\/-]{1,160}$/.test(s)) return null;
    const k = s.split('/')[0];
    if (k === 'novels') { const book = s.split('/')[1]; return book ? 'novels/?book=' + encodeURIComponent(book) : 'novels/'; }
    if (k === 'learn-through-books') { const b = s.split('/')[1]; return b && b !== 'harbor' ? 'learn-through-books/?book=' + encodeURIComponent(b) : 'learn-through-books/'; }
    if (k === 'say') return 'say/' + (s.split('/')[1] ? s.split('/')[1] + '.html' : '');
    if (k === 'story-listening') return 'story-listening/';
    if (['rb-shadowing', 'rb-first-visit', 'robinho-guide'].includes(k)) return k + '.html';
    return '#' + s;
  };
  const pretty = (item) => {
    const last = String(item || '').split('/').filter(Boolean).pop() || '';
    return last.replace(/^[a-z]-(?=[a-z])/, '').replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  };
  const ZONES = { 'Africa/Cairo': ['مصر', 'Egypt', '🇪🇬'], 'Asia/Riyadh': ['السعودية', 'Saudi Arabia', '🇸🇦'], 'Asia/Dubai': ['الإمارات', 'UAE', '🇦🇪'],
    'Asia/Muscat': ['عُمان', 'Oman', '🇴🇲'], 'Asia/Kuwait': ['الكويت', 'Kuwait', '🇰🇼'], 'Asia/Qatar': ['قطر', 'Qatar', '🇶🇦'], 'Asia/Bahrain': ['البحرين', 'Bahrain', '🇧🇭'],
    'Asia/Amman': ['الأردن', 'Jordan', '🇯🇴'], 'Asia/Baghdad': ['العراق', 'Iraq', '🇮🇶'], 'Asia/Beirut': ['لبنان', 'Lebanon', '🇱🇧'], 'Asia/Damascus': ['سوريا', 'Syria', '🇸🇾'],
    'Asia/Gaza': ['فلسطين', 'Palestine', '🇵🇸'], 'Asia/Hebron': ['فلسطين', 'Palestine', '🇵🇸'], 'Asia/Aden': ['اليمن', 'Yemen', '🇾🇪'],
    'Africa/Khartoum': ['السودان', 'Sudan', '🇸🇩'], 'Africa/Tripoli': ['ليبيا', 'Libya', '🇱🇾'], 'Africa/Tunis': ['تونس', 'Tunisia', '🇹🇳'],
    'Africa/Algiers': ['الجزائر', 'Algeria', '🇩🇿'], 'Africa/Casablanca': ['المغرب', 'Morocco', '🇲🇦'], 'Asia/Kolkata': ['الهند', 'India', '🇮🇳'],
    'Asia/Calcutta': ['الهند', 'India', '🇮🇳'], 'Asia/Dhaka': ['بنجلاديش', 'Bangladesh', '🇧🇩'], 'Asia/Karachi': ['باكستان', 'Pakistan', '🇵🇰'],
    'Asia/Kathmandu': ['نيبال', 'Nepal', '🇳🇵'], 'Asia/Colombo': ['سريلانكا', 'Sri Lanka', '🇱🇰'], 'Asia/Manila': ['الفلبين', 'Philippines', '🇵🇭'],
    'Asia/Jakarta': ['إندونيسيا', 'Indonesia', '🇮🇩'], 'Asia/Kuala_Lumpur': ['ماليزيا', 'Malaysia', '🇲🇾'], 'Asia/Tehran': ['إيران', 'Iran', '🇮🇷'],
    'Europe/Istanbul': ['تركيا', 'Turkey', '🇹🇷'], 'Europe/London': ['بريطانيا', 'UK', '🇬🇧'], 'Europe/Berlin': ['ألمانيا', 'Germany', '🇩🇪'],
    'Europe/Paris': ['فرنسا', 'France', '🇫🇷'], 'Europe/Rome': ['إيطاليا', 'Italy', '🇮🇹'], 'Europe/Madrid': ['إسبانيا', 'Spain', '🇪🇸'],
    'Europe/Amsterdam': ['هولندا', 'Netherlands', '🇳🇱'], 'America/New_York': ['أمريكا', 'USA', '🇺🇸'], 'America/Chicago': ['أمريكا', 'USA', '🇺🇸'],
    'America/Denver': ['أمريكا', 'USA', '🇺🇸'], 'America/Los_Angeles': ['أمريكا', 'USA', '🇺🇸'], 'America/Toronto': ['كندا', 'Canada', '🇨🇦'],
    'Africa/Addis_Ababa': ['إثيوبيا', 'Ethiopia', '🇪🇹'], 'Africa/Nairobi': ['كينيا', 'Kenya', '🇰🇪'], 'Africa/Lagos': ['نيجيريا', 'Nigeria', '🇳🇬'],
    'Australia/Sydney': ['أستراليا', 'Australia', '🇦🇺'] };
  const countries = (rows) => {
    const m = new Map();
    for (const r of rows || []) {
      const z = ZONES[r.tz];
      const name = z ? `${z[2]} ${T(z[0], z[1])}` : r.tz === '?' || /^(UTC|Etc\/)/.test(r.tz) ? T('غير معروف', 'Unknown') : String(r.tz).split('/').pop().replace(/_/g, ' ');
      m.set(name, (m.get(name) || 0) + Number(r.people || 0));
    }
    return [...m].map(([name, people]) => ({ name, people })).sort((a, b) => b.people - a.people);
  };
  const LANGS = { ar: ['العربي', 'Arabic'], en: ['English', 'English'], bn: ['বাংলা (بنغالي)', 'Bengali'], hi: ['हिन्दी (هندي)', 'Hindi'], '?': ['غير معروف', 'Unknown'] };
  const DEVICES = { m: ['📱 موبايل', '📱 Phone'], t: ['📲 تابلت', '📲 Tablet'], d: ['💻 كمبيوتر', '💻 Computer'], '?': ['غير معروف', 'Unknown'] };
  const REFS = { direct: ['دخول مباشر', 'Direct'], facebook: ['فيسبوك', 'Facebook'], instagram: ['إنستجرام', 'Instagram'], google: ['جوجل', 'Google'],
    whatsapp: ['واتساب', 'WhatsApp'], telegram: ['تيليجرام', 'Telegram'], youtube: ['يوتيوب', 'YouTube'], tiktok: ['تيك توك', 'TikTok'], x: ['إكس (تويتر)', 'X'],
    'fb-stories-ad': ['إعلان القصص على فيسبوك', 'Facebook stories ad'] };
  const FROM = { fb: ['فيسبوك', 'Facebook'], ig: ['إنستجرام', 'Instagram'], yt: ['يوتيوب', 'YouTube'], tt: ['تيك توك', 'TikTok'] };
  const refName = (r) => {
    const v = REFS[r];
    if (v) return T(v[0], v[1]);
    const m = /^(fb|ig|yt|tt)-(.+)$/.exec(r);   // our own posts carry ?ref=fb-<post>
    return m ? `${T(FROM[m[1]][0], FROM[m[1]][1])} · ${T('منشور', 'post')} ${m[2]}` : r;
  };
  const DAYS = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
  const DAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dayLabel = (iso, full) => {
    const [y, mo, d] = String(iso).split('-').map(Number);
    const dt = new Date(y, mo - 1, d);
    const short = `${d}/${mo}`;
    return full ? `${T(DAYS[dt.getDay()], DAYS_EN[dt.getDay()])} ${short}` : short;
  };
  const hourLabel = (h) => (isAr() ? `${h % 12 || 12} ${h < 12 ? 'ص' : 'م'}` : `${h % 12 || 12}${h < 12 ? 'am' : 'pm'}`);

  /* ---------- small charts (single series, one colour; hover or tap shows the number) ---------- */
  const niceMax = (m) => { if (m <= 4) return 4; const p = 10 ** Math.floor(Math.log10(m)); const f = m / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p; };
  const charts = {};
  function chartSlot(id, vals, o) {
    charts[id] = { vals, o };
    const rows = vals.map((v, i) => `<tr><td>${esc(o.tip(i))}</td><td>${num(v)} ${esc(o.unit)}</td></tr>`).join('');
    return `<div class="rba-chart" data-chart="${id}"></div>
<details class="rba-table"><summary>${T('اعرض الأرقام كجدول', 'Show as a table')}</summary><table><tbody>${rows}</tbody></table></details>`;
  }
  function svgBars(vals, o, W) {
    const H = 200, top = 14, bottom = 28, axis = 36, edge = 6, n = Math.max(1, vals.length), rtl = isAr();
    const max = niceMax(Math.max(1, ...vals));
    const left = rtl ? edge : axis, right = W - (rtl ? axis : edge), pw = right - left, ph = H - top - bottom;
    const slot = pw / n, gap = Math.max(2, Math.min(8, slot * 0.28)), bw = Math.max(1, slot - gap);
    const xAt = (i) => (rtl ? right - (i + 1) * slot : left + i * slot) + gap / 2;
    const yAt = (v) => top + ph - (v / max) * ph;
    const f = (x) => x.toFixed(1);
    let out = [0, max / 2, max].map((v) => `<line class="gl" x1="${left}" x2="${right}" y1="${f(yAt(v))}" y2="${f(yAt(v))}"/>` +
      `<text class="ax" x="${rtl ? right + 6 : left - 6}" y="${f(yAt(v))}" dy="4" text-anchor="${rtl ? 'start' : 'end'}">${num(v)}</text>`).join('');
    vals.forEach((v, i) => {
      const x = xAt(i), y = yAt(v), h = Math.max(top + ph - y, 2), r = Math.min(4, bw / 2, h), b = top + ph;
      out += `<rect class="hit" data-i="${i}" x="${f(x - gap / 2)}" y="${top}" width="${f(slot)}" height="${ph + bottom}"/>`;
      if (v > 0) out += `<path class="bar" data-b="${i}" d="M${f(x)},${f(b)}V${f(b - h + r)}Q${f(x)},${f(b - h)} ${f(x + r)},${f(b - h)}H${f(x + bw - r)}Q${f(x + bw)},${f(b - h)} ${f(x + bw)},${f(b - h + r)}V${f(b)}Z"/>`;
      if (o.every(i)) {
        const label = String(o.tick(i)), half = label.length * 3.6 + 4;
        out += `<text class="ax" x="${f(Math.min(W - half, Math.max(half, x + bw / 2)))}" y="${H - 8}" text-anchor="middle">${esc(label)}</text>`;
      }
    });
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(o.title || o.unit)}">${out}</svg>`;
  }
  function drawCharts() {
    for (const id of Object.keys(charts)) {
      const box = document.querySelector(`[data-chart="${id}"]`);
      if (!box) continue;
      const { vals, o } = charts[id];
      box.innerHTML = svgBars(vals, o, Math.max(240, Math.round(box.clientWidth || 600))) + '<div class="rba-tip" aria-hidden="true"></div>';
      const tip = box.querySelector('.rba-tip'), svg = box.querySelector('svg');
      const clear = () => { tip.classList.remove('on'); box.querySelectorAll('.bar.on').forEach((b) => b.classList.remove('on')); };
      const show = (e) => {
        const hit = e.target.closest && e.target.closest('.hit');
        clear();
        if (!hit) return;
        const i = Number(hit.dataset.i), bar = box.querySelector(`.bar[data-b="${i}"]`);
        if (bar) bar.classList.add('on');
        tip.textContent = `${o.tip(i)}: ${num(vals[i])} ${o.unit}`;
        const rb = box.getBoundingClientRect(), hb = hit.getBoundingClientRect();
        const barTop = bar ? bar.getBoundingClientRect().top - rb.top : rb.height - 30;
        tip.style.left = Math.max(70, Math.min(rb.width - 70, hb.left - rb.left + hb.width / 2)) + 'px';
        tip.style.top = Math.max(30, barTop - 6) + 'px';
        tip.classList.add('on');
      };
      svg.addEventListener('pointermove', show);
      svg.addEventListener('pointerdown', show);
      svg.addEventListener('pointerleave', clear);
    }
  }
  let resizeTimer = 0;
  addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { if (here() && document.querySelector('.rba-chart')) drawCharts(); }, 200); });

  /* ---------- lists ---------- */
  function list(rows, o) {
    if (!rows || !rows.length) return `<p class="mut sm" style="margin:0">${T('لسه مفيش أرقام هنا.', 'Nothing here yet.')}</p>`;
    const max = Math.max(1, ...rows.map(o.value));
    return `<ol class="rba-list">${rows.map((r, i) => {
      const v = o.value(r), href = o.href ? o.href(r) : null, chip = o.chip ? o.chip(r) : '', name = esc(o.label(r));
      return `<li class="rba-row"><span class="n">${i + 1}</span><span class="t"><span class="tt">${chip ? `<span class="rba-chip">${esc(chip)}</span>` : ''}${href ? `<a href="${esc(href)}" dir="auto">${name}</a>` : `<span class="l" dir="auto">${name}</span>`}</span><span class="rba-bar" aria-hidden="true"><i style="width:${Math.max(4, Math.round((v / max) * 100))}%"></i></span></span><span class="v">${num(v)}${o.sub ? `<small>${esc(o.sub(r))}</small>` : ''}</span></li>`;
    }).join('')}</ol>`;
  }
  const card = (title, body, extra = '') => `<section class="card rba-card"${extra}><div class="rba-ch"><h2>${title}</h2></div>${body}</section>`;
  const seg = (name, items, cur) => `<div class="seg" role="group">${items.map(([k, l]) => `<button type="button" class="${String(cur) === String(k) ? 'on' : ''}" aria-pressed="${String(cur) === String(k)}" data-rba-${name}="${k}">${l}</button>`).join('')}</div>`;


  /* ---------- cards (all from admin_site_report) ---------- */
  const zoneName = (tz) => { const z = ZONES[tz]; return z ? `${z[2]} ${T(z[0], z[1])}` : tz ? String(tz).split('/').pop().replace(/_/g, ' ') : T('غير معروف', 'Unknown'); };
  const clock = (iso) => {
    const d = new Date(iso), today = new Date();
    const t = d.toLocaleTimeString(isAr() ? 'ar-EG' : 'en-GB', { hour: '2-digit', minute: '2-digit' });
    return d.toDateString() === today.toDateString() ? t : `${d.toLocaleDateString(isAr() ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short' })} ${t}`;
  };
  const pct = (n, all) => (all ? Math.round((Number(n || 0) * 100) / all) : 0);
  function journey(P, period) {
    const all = Number(P.people || 0);
    const rows = [['👋', T('فتحوا الموقع', 'Opened the site'), P.people],
      ['👆', T('اتحركوا فيه فعلًا (لمسوا أو قعدوا أو فتحوا صفحة تانية)', 'Really used it (touched, stayed or opened a second page)'), P.active],
      ['📖', T('فتحوا قصة أو درس أو كتاب', 'Opened a story, lesson or book'), P.opened],
      ['▶️', T('شغّلوا صوت أو فيديو', 'Started a sound or a video'), P.started],
      ['🎧', T('سمعوا ٨ ثواني أو أكتر', 'Listened 8 seconds or more'), P.heard],
      ['🏁', T('كمّلوا للآخر', 'Finished'), P.finished],
      ['🔁', T('رجعوا يوم تاني', 'Came back another day'), P.returned]];
    return card(`🧭 ${T('رحلة الزوار', 'The visitor journey')} <small class="mut" style="font-weight:400;font-size:14px">${esc(period)}</small>`,
      `<ol class="rba-funnel">${rows.map(([i, l, v]) => { const n = Number(v || 0), p = pct(n, all);
        return `<li><span class="rba-fi" aria-hidden="true">${i}</span><span class="rba-fl">${l}</span><span class="rba-fv"><b>${num(n)}</b><small>${n && !p ? '&lt;1' : p}%</small></span><span class="rba-fb" aria-hidden="true"><i style="width:${Math.max(n ? 2 : 0, p)}%"></i></span></li>`; }).join('')}</ol>`);
  }
  function itemsCard(rows) {
    const cell = (icon, v, name) => `<span${Number(v || 0) ? '' : ' class="z"'} title="${name}">${icon} ${num(v)}</span>`;
    const N = [T('فتحوها', 'opened'), T('شغّلوها', 'started'), T('سمعوها', 'listened'), T('كمّلوها', 'finished')];
    if (!rows.length) return card(`📚 ${T('فتحوا إيه وشغّلوا إيه', 'What they opened and played')}`, list([], {}));
    return card(`📚 ${T('فتحوا إيه وشغّلوا إيه', 'What they opened and played')}`, `<ol class="rba-items">${rows.map((r) => {
      const href = hrefOf(r.item), chip = kindOf(r.item), name = esc(r.title || pretty(r.item));
      return `<li><span class="tt">${chip ? `<span class="rba-chip">${esc(chip)}</span>` : ''}${href ? `<a href="${esc(href)}" dir="auto">${name}</a>` : `<span class="l" dir="auto">${name}</span>`}</span><span class="rba-3">${cell('👀', r.opened, N[0])}${cell('▶️', r.started, N[1])}${cell('🎧', r.heard, N[2])}${cell('🏁', r.finished, N[3])}</span></li>`;
    }).join('')}</ol><p class="mut xs" style="margin:8px 0 0">👀 ${N[0]} · ▶️ ${N[1]} · 🎧 ${N[2]} · 🏁 ${N[3]} (${T('بعدد الأشخاص', 'number of people')})</p>`);
  }
  function visitorsCard(all) {
    const n = (g) => all.filter((r) => r.grp === g).length;
    const tabs = [['active', `${T('استخدموا الموقع', 'Used the site')} ${num(n('active'))}`], ['opened', `${T('فتحوا بس', 'Only opened')} ${num(n('opened'))}`], ['out', `${T('مش محسوبين', 'Not counted')} ${num(n('out'))}`]];
    const DEV = { m: '📱', t: '📲', d: '💻' }, WHO = { bot: T('🤖 زيارة آلية', '🤖 Automatic'), quiet: T('🤖 غالبًا آلية', '🤖 Probably automatic'), owner: T('👑 انت أو تجاربنا', '👑 You or our tests') };
    const step = (x) => {
      const name = x.i ? x.t || pretty(x.i) : sectionName(x.p), k = { start: ['p', '▶️ '], play: ['p', '🎧 '], done: ['d', '🏁 '] }[x.k];
      return k ? `<span class="${k[0]}" dir="auto">${k[1]}${esc(name)}</span>` : `<span dir="auto">${x.i && kindOf(x.i) ? `${esc(kindOf(x.i))}: ` : ''}${esc(name)}</span>`;
    };
    const btn = (r, who, label) => `<button type="button" class="rba-mark" data-rba-mark="${esc(r.vid)}" data-who="${who}">${label}</button>`;
    const body = all.filter((r) => r.grp === S.who).map((r) => {
      const l = LANGS[r.lang || '?'] || [r.lang, r.lang], steps = []; let prev = '';
      for (const x of r.steps || []) { const k = x.k + '|' + (x.i || x.p); if (k === prev) continue; prev = k; steps.push(step(x)); }
      return `<li><div class="rba-wh"><span>${esc(zoneName(r.tz))}</span><span class="mut">${DEV[r.device] || ''} ${esc(T(l[0], l[1]))}</span><span class="mut">${esc(refName(r.ref || 'direct'))}</span><span class="mut">🕑 ${esc(clock(r.last))}</span>${Number(r.days) > 1 ? `<span>🔁 ${num(r.days)} ${T('أيام', 'days')}</span>` : ''}${r.who ? `<span>${WHO[r.who] || ''}</span>` : ''}</div><div class="rba-steps">${steps.join('<i aria-hidden="true">›</i>')}</div><div class="rba-marks">${r.who ? btn(r, '', T('ده زائر حقيقي، احسبه', 'A real visitor: count it')) : btn(r, 'owner', T('ده أنا، ما تحسبوش', 'This is me: do not count')) + btn(r, 'bot', T('زيارة آلية', 'Automatic'))}</div></li>`;
    }).join('');
    return `<section class="card rba-card"><div class="rba-ch"><h2>🕵️ ${T('آخر الزوار، خطوة بخطوة', 'Latest visitors, step by step')}</h2>${seg('who', tabs, S.who)}</div>${body ? `<ol class="rba-who">${body}</ol>` : list([], {})}<p class="mut xs" style="margin:8px 0 0">${T('من غير أسماء ولا أرقام تليفونات: كل زائر رقم عشوائي على جهازه.', 'No names or numbers: each visitor is a random number on their own device.')}</p></section>`;
  }

  /* ---------- screens ---------- */
  function loginScreen(msg = '', kind = 'bad') {
    clearInterval(S.timer);
    const email = store.get(EK) || '';
    main().innerHTML = `<section class="rba"><div class="card rba-login">
<div class="rba-lock" aria-hidden="true">🔒</div>
<h1>${T('دخول الإدارة', 'Admin sign-in')}</h1>
<p class="mut sm" style="margin:6px 0 0">${T('الصفحة دي لصاحب المنصة بس. بعد ما تدخل، هتلاقي عدد الزوار، والموجودين دلوقتي، وأكتر حاجة الناس بتسمعها.', 'For the owner only: visitors, people online now and what people listen to most.')}</p>
<form id="rba-form" novalidate>
<label>${T('الإيميل', 'E-mail')}<input class="inp" type="email" name="email" autocomplete="username" inputmode="email" dir="ltr" required value="${esc(email)}"></label>
<label>${T('الباسورد', 'Password')}<span class="rba-pass"><input class="inp" type="password" name="password" autocomplete="current-password" dir="ltr" required><button type="button" class="rba-eye" data-rba-eye aria-label="${T('إظهار الباسورد', 'Show password')}">👁</button></span></label>
<button class="btn pri big" type="submit" data-rba-submit>${T('دخول', 'Sign in')}</button>
<p class="rba-msg ${kind}" role="status">${msg}</p>
<button type="button" class="rba-linkbtn" data-rba-forgot>${T('نسيت الباسورد؟', 'Forgot password?')}</button>
</form></div></section>`;
    const f = main().querySelector(email ? '[name=password]' : '[name=email]');
    if (f && matchMedia('(pointer:fine)').matches) f.focus();
  }
  function newPasswordScreen(msg = '') {
    clearInterval(S.timer);
    main().innerHTML = `<section class="rba"><div class="card rba-login">
<div class="rba-lock" aria-hidden="true">🔑</div>
<h1>${T('باسورد جديد', 'New password')}</h1>
<p class="mut sm" style="margin:6px 0 0">${T('اكتب باسورد جديد للوحة الإدارة. خليه 8 حروف أو أكتر.', 'Choose a new admin password, 8 characters or more.')}</p>
<form id="rba-newpass" novalidate>
<label>${T('الباسورد الجديد', 'New password')}<span class="rba-pass"><input class="inp" type="password" name="password" autocomplete="new-password" dir="ltr" minlength="8" required><button type="button" class="rba-eye" data-rba-eye aria-label="${T('إظهار الباسورد', 'Show password')}">👁</button></span></label>
<button class="btn pri big" type="submit">${T('احفظ وادخل', 'Save and sign in')}</button>
<p class="rba-msg bad" role="status">${msg}</p>
</form></div></section>`;
  }
  /* ---------- how much AI the site used today ---------- */
  function aiCard() {
    const a = S.ai || { today: '', rows: [] };
    const rows = a.rows || [], of = (d) => rows.filter((r) => r.d === d), get = (k) => of(a.today).find((r) => r.k === k) || { n: 0 };
    const LIM = [['groq_120b', 'Groq · gpt-oss-120b', 100], ['groq_20b', 'Groq · gpt-oss-20b', 100], ['groq_qwen', 'Groq · Qwen', 100], ['cloudflare', T('كلاود فلير', 'Cloudflare'), 300], ['openrouter', 'OpenRouter', 50]];
    const sum = (d) => of(d).filter((r) => LIM.some((l) => l[0] === r.k)).reduce((n, r) => n + r.n, 0), used = sum(a.today), all = 600;
    const hear = get('stt').n + get('stt_groq').n, quota = get('quota'), phone = get('phone');
    const time = (x) => new Date(x).toLocaleTimeString(isAr() ? 'ar-EG' : 'en-GB', { hour: '2-digit', minute: '2-digit' });
    const reset = new Date(); reset.setUTCHours(24, 0, 0, 0);
    const line = (n, v, m) => `<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;gap:8px"><span>${n}</span><b dir="ltr">${num(v)} / ~${num(m)}</b></div><div style="height:8px;border-radius:9px;background:rgba(128,128,128,.22);overflow:hidden;margin-top:4px"><i style="display:block;height:100%;width:${Math.min(100, v / m * 100)}%;background:${v / m >= .9 ? '#c2410c' : v / m >= .7 ? '#b45309' : '#16805f'}"></i></div></div>`;
    const days = [...new Set(rows.map((r) => r.d))].filter((d) => d !== a.today).slice(-6).reverse();
    const mine = (() => { try { const x = JSON.parse(localStorage.getItem('rb-ai-v1')) || {}; const n = new Date(), d = Math.floor((n - n.getTimezoneOffset() * 6e4) / 864e5); return { n: x.phone && x.phone.d === d ? x.phone.n : 0, u: x.used && x.used.d === d ? x.used.n : 0, got: localStorage.getItem('rb-ai-local') === 'ok' }; } catch { return { n: 0, u: 0, got: false }; } })();
    if (!S.ai) return `<section class="card rba-card" id="rba-ai"><div class="rba-ch"><h2>✨ ${T('استهلاك الذكاء الاصطناعي', 'AI use')}</h2></div>
<p>📱 ${T('من الجهاز ده النهارده', 'From this device today')}: <b>${num(mine.u)}</b> ${T('رد من السيرفر', 'server answers')} · <b>${num(mine.n)}</b> ${T('رد لا محدود من الموبايل', 'unlimited answers from the phone')}</p>
${mine.n ? `<div class="rba-note">♾️ <b>${T('الاستخدام اللامحدود اشتغل النهارده', 'The unlimited brain was used today')}</b></div>` : `<p class="mut sm">♾️ ${mine.got ? T('النسخة اللامحدودة (507 ميجا) جاهزة على الجهاز ده، وما اشتغلتش النهارده.', 'The unlimited brain (507 MB) is ready here and was not used today.') : T('النسخة اللامحدودة (507 ميجا) ما اشتغلتش على الجهاز ده.', 'The unlimited brain (507 MB) has not run on this device.')}</p>`}
<p class="mut xs">${T('أرقام كل الطلاب هتظهر بعد تفعيل عدّاد الذكاء في قاعدة البيانات.', 'Numbers for all learners appear once the AI counter is switched on in the database.')}</p></section>`;
    const note = quota.n ? `<div class="rba-note">🔴 ${T(`الرصيد المجاني خلص النهارده، و${num(quota.n)} طلب ما اتردش عليه من السيرفر. آخر مرة ${time(quota.at)}.`, `The free allowance ran out today; ${num(quota.n)} requests had no server answer. Last at ${time(quota.at)}.`)}</div>` : used >= all * .8 ? `<div class="rba-note">🟠 ${T('الرصيد المجاني قرّب يخلص.', 'The free allowance is nearly used up.')}</div>` : '';
    const inf = phone.n ? `<div class="rba-note">♾️ <b>${T('الاستخدام اللامحدود اشتغل النهارده', 'The unlimited brain was used today')}</b>: ${num(phone.n)} ${T('رد من الموبايلات', 'answers made on phones')}. ${T('آخر مرة', 'Last at')} ${time(phone.at)}.</div>` : `<p class="mut sm">♾️ ${T('الاستخدام اللامحدود (507 ميجا) ما اشتغلش النهارده.', 'The unlimited brain (507 MB) was not used today.')}</p>`;
    return `<section class="card rba-card" id="rba-ai"><div class="rba-ch"><h2>✨ ${T('استهلاك الذكاء الاصطناعي النهارده', 'AI used today')}</h2><b dir="ltr">${num(used)} / ~${num(all)}</b></div>${note}${inf}
${LIM.filter((l) => l[0] !== 'openrouter' || get(l[0]).n).map((l) => line(l[1], get(l[0]).n, l[2])).join('')}
<p>🎙 ${T('تسجيلات اتكتبت', 'Recordings written down')}: <b>${num(hear)}</b></p>
<p class="sm">📱 ${T('الجهاز ده', 'This device')}: ${mine.got ? T(`النسخة اللامحدودة جاهزة ✓ · ${num(mine.n)} رد النهارده`, `unlimited brain ready ✓ · ${num(mine.n)} answers today`) : T('النسخة اللامحدودة مش متجرّبة هنا.', 'the unlimited brain has not run here.')}</p>
${days.length ? `<details><summary>${T('الأيام اللي فاتت', 'Earlier days')}</summary>${days.map((d) => `<p class="sm"><bdi>${d}</bdi>: ${num(sum(d))} ${T('رد', 'answers')}${(of(d).find((r) => r.k === 'phone') || {}).n ? ` · ♾️ ${num(of(d).find((r) => r.k === 'phone').n)}` : ''}${(of(d).find((r) => r.k === 'quota') || {}).n ? ' · 🔴 ' + T('الرصيد خلص', 'ran out') : ''}</p>`).join('')}</details>` : ''}
<p class="mut xs">${T('الحدود تقريبية. العدّ بيبدأ من جديد الساعة', 'Limits are approximate. The count starts again at')} ${time(reset)}. ${T('مفيش أي كلام للطلاب بيتحفظ هنا، أرقام بس.', 'Numbers only: no learner text is kept.')}</p></section>`;
  }
  function dashboard() {
    for (const k of Object.keys(charts)) delete charts[k];
    const d = S.data || {}, P = d.period || {}, today = d.today || {}, all = d.all || {}, out = d.out || {}, daily = d.daily || [];
    const metricName = { v: T('زائر', 'visitors'), a: T('استخدموا الموقع', 'used the site'), l: T('شغّلوا صوت', 'played a sound') }[S.metric];
    const vals = daily.map((x) => Number(x[S.metric] || 0)), online = Number(d.online || 0);
    const kpi = (k, v, sub = '', cls = '', dot = '') => `<div class="rba-kpi ${cls}"><span class="k">${dot}${k}</span><b>${num(v)}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
    const used = (x) => `${num(x.active)} ${T('استخدموه فعلًا', 'really used it')}`;
    const periodName = { 1: T('النهارده', 'today'), 7: T('آخر 7 أيام', 'last 7 days'), 30: T('آخر 30 يوم', 'last 30 days'), 400: T('من البداية', 'since the start') }[S.days];
    const updated = S.at ? S.at.toLocaleTimeString(isAr() ? 'ar-EG' : 'en-GB', { hour: '2-digit', minute: '2-digit' }) : '';
    const since = d.since ? new Date(d.since).toLocaleDateString(isAr() ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short' }) : '';
    const auto = Number(out.bot || 0) + Number(out.quiet || 0), dev = d.devices || [], devAll = dev.reduce((n, r) => n + Number(r.people), 0);
    const quota = S.ai && S.ai.rows.find((r) => r.d === S.ai.today && r.k === 'quota');
    const moreOpen = !!document.querySelector('.rba-more[open]');
    main().innerHTML = `<section class="rba">
<header class="rba-head"><div><h1>👑 ${T('لوحة الإدارة', 'Admin dashboard')}</h1>
<p class="mut sm">${T('الأرقام دي ناس بس: زياراتك والزيارات الآلية مش محسوبة.', 'People only: your own visits and automatic visits are not counted.')}</p></div>
<div class="rba-actions"><button type="button" class="btn sm" data-rba-refresh>↻ ${T('تحديث', 'Refresh')}</button><button type="button" class="btn sm ghost" data-rba-out>${T('خروج', 'Sign out')}</button></div></header>
${quota && quota.n ? `<div class="rba-note">🔴 ${T(`رصيد الذكاء الاصطناعي المجاني خلص النهارده، و${num(quota.n)} طلب ما اتردش عليه.`, `The free AI allowance ran out today; ${num(quota.n)} requests had no answer.`)}</div>` : ''}
<div class="rba-kpis">
${kpi(T('موجودين دلوقتي', 'Online now'), online, online ? (d.online_pages || []).slice(0, 2).map((r) => esc(sectionName(r.path))).join(T('، ', ', ')) : T('آخر دقيقتين', 'last 2 minutes'), 'rba-hero', `<i class="rba-dot ${online ? '' : 'off'}" aria-hidden="true"></i>`)}
${kpi(T('زوار النهارده', 'Visitors today'), today.people, used(today))}
${kpi(`${T('كل الزوار', 'All visitors')}${since ? ` ${T('من', 'since')} ${since}` : ''}`, all.people, used(all))}
</div>
<section class="card rba-card"><div class="rba-ch"><h2>📈 ${T('كل يوم في آخر 30 يوم', 'Every day, last 30 days')}</h2>
${seg('metric', [['v', T('زوار', 'Visitors')], ['a', T('استخدموه', 'Used it')], ['l', T('شغّلوا صوت', 'Played')]], S.metric)}</div>
${chartSlot('daily', vals, { tick: (i) => (i === daily.length - 1 ? T('النهارده', 'Today') : dayLabel(daily[i].d)), tip: (i) => dayLabel(daily[i].d, true), every: (i) => i === daily.length - 1 || (daily.length - 1 - i) % 7 === 0, unit: metricName, title: T('عدد كل يوم في آخر 30 يوم', 'Each day, last 30 days') })}
</section>
<div class="rba-period"><span>${T('اللي تحت عن:', 'Below covers:')}</span>${seg('days', [[1, T('النهارده', 'Today')], [7, T('7 أيام', '7 days')], [30, T('30 يوم', '30 days')], [400, T('الكل', 'All')]], S.days)}</div>
<div class="rba-note">🤖 ${T(`استبعدنا ${num(auto)} زيارة آلية (فيسبوك وجوجل بيفحصوا الروابط) و${num(out.owner)} من أجهزتك وتجاربنا.`, `Left out: ${num(auto)} automatic visits (Facebook and Google checking links) and ${num(out.owner)} from your devices and our tests.`)}</div>
${journey(P, periodName)}
${itemsCard((d.items || []).filter((r) => r.item))}
<div class="rba-grid">
${card(`🔗 ${T('جايين منين، وأنهي منشور جاب ناس', 'Where they came from, post by post')}`, list(d.refs, { label: (r) => refName(r.ref), value: (r) => r.people, sub: (r) => `${num(r.active)} ${T('استخدموه', 'used it')} · ▶️ ${num(r.sound)}` }))}
${card(`🧭 ${T('أكتر الأقسام زيارة', 'Top sections')}`, list(d.sections, { label: (r) => sectionName(r.path), value: (r) => r.people }))}
${card(`🌍 ${T('البلد واللغة', 'Country and language')}`, list(countries(d.zones).slice(0, 10), { label: (r) => r.name, value: (r) => r.people }) + `<div class="rba-stay">${(d.langs || []).map((r) => { const l = LANGS[r.k] || [r.k, r.k]; return `<span>🗣️ ${esc(T(l[0], l[1]))} ${num(r.people)}</span>`; }).join('')}${dev.map((r) => { const l = DEVICES[r.k] || [r.k, r.k]; return `<span>${esc(T(l[0], l[1]))} ${pct(r.people, devAll)}%</span>`; }).join('')}</div><p class="mut xs" style="margin:8px 0 0">${T('البلد تقريبي، من توقيت جهاز الزائر.', 'Approximate, from the visitor’s time zone.')}</p>`)}
</div>
<div style="height:14px"></div>
${visitorsCard(d.recent || [])}
<details class="rba-more"${moreOpen ? ' open' : ''}><summary>✨ ${T('استهلاك الذكاء الاصطناعي', 'AI use')}</summary>${aiCard()}</details>
<footer class="rba-foot">
<label><input type="checkbox" data-rba-skip ${store.get('rb_admin') === '1' ? 'checked' : ''}> ${T('ما تحسبش زياراتي من الجهاز ده', 'Do not count my visits from this device')}</label>
<a href="https://moatazrobinho.goatcounter.com" target="_blank" rel="noopener">📊 ${T('GoatCounter (عداد احتياطي، بيعدّ الآلي كمان)', 'GoatCounter (backup counter)')}</a>
<span>${T('بتتحدث لوحدها كل 30 ثانية', 'Updates every 30 seconds')}${updated ? ` · ${T('آخر تحديث', 'last update')} ${updated}` : ''}</span>
</footer>
</section>`;
    drawCharts();
  }

  /* ---------- data ---------- */
  async function refresh(quiet) {
    if (S.loading) return;
    S.loading = true;
    try {
      const t = await token();
      if (!t) { loginScreen(); return; }
      const tz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch { return 'UTC'; } })();
      const [d, ai] = await Promise.all([
        call('/rest/v1/rpc/admin_site_report', { body: { p_tz: tz, p_days: S.days }, token: t }),
        call('/rest/v1/rpc/admin_ai_usage', { body: {}, token: t }).catch(() => null),
      ]);
      S.data = d; S.ai = ai && ai.rows ? ai : null; S.at = new Date();
      if (here()) dashboard();
      if (store.get('rb_admin') === '1') forgetMe();
    } catch (e) {
      if (/42501|not allowed/i.test(String(e.message)) || e.status === 403) {
        store.del(AK);
        loginScreen(errText(e));
      } else if (!quiet || !S.data) {
        if (S.data) { if (here()) dashboard(); }
        else loginScreen(errText(e));
      }
    } finally {
      S.loading = false;
    }
  }
  function startTimer() {
    clearInterval(S.timer);
    S.timer = setInterval(() => {
      if (!here()) { clearInterval(S.timer); return; }
      if (!document.hidden) refresh(true);
    }, 30000);
  }

  /* ---------- sign-in links from e-mail (forgot password) ---------- */
  function takeLink() {
    let h = '';
    try { h = sessionStorage.getItem('rb_admin_link') || ''; sessionStorage.removeItem('rb_admin_link'); } catch {}
    if (!h) return null;
    const p = new URLSearchParams(h.replace(/^#/, ''));
    return { type: p.get('type'), access_token: p.get('access_token'), refresh_token: p.get('refresh_token'),
      expires_in: p.get('expires_in'), expires_at: p.get('expires_at'), error: p.get('error_code') || p.get('error_description') || p.get('error') };
  }
  let pendingLink = null;

  async function render() {
    const link = takeLink();
    if (link) {
      if (link.error) { loginScreen(errText(new Error(link.error))); return; }
      if (link.access_token && link.refresh_token) {
        pendingLink = link;
        if (link.type === 'recovery') { newPasswordScreen(); return; }
        saveSession(link);
      }
    }
    if (!session()) { loginScreen(); return; }
    main().innerHTML = `<section class="rba"><p class="rba-skel">${T('بنحمّل الأرقام…', 'Loading the numbers…')}</p></section>`;
    await refresh(false);
    if (S.data) startTimer();
  }

  /* ---------- events (one listener for the whole page) ---------- */
  document.addEventListener('click', async (e) => {
    if (!here()) return;
    const t = e.target.closest('[data-rba-eye],[data-rba-forgot],[data-rba-refresh],[data-rba-out],[data-rba-metric],[data-rba-days],[data-rba-who],[data-rba-mark]');
    if (!t) return;
    if (t.matches('[data-rba-eye]')) {
      const inp = t.parentElement.querySelector('input');
      const show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      t.setAttribute('aria-label', show ? T('إخفاء الباسورد', 'Hide password') : T('إظهار الباسورد', 'Show password'));
      t.textContent = show ? '🙈' : '👁';
      return;
    }
    if (t.matches('[data-rba-forgot]')) {
      const form = document.getElementById('rba-form'), msg = form.querySelector('.rba-msg');
      const email = form.email.value.trim();
      if (!/^\S+@\S+\.\S+$/.test(email)) { msg.className = 'rba-msg bad'; msg.textContent = T('اكتب إيميلك الأول، وبعدين دوس «نسيت الباسورد».', 'Type your e-mail first.'); form.email.focus(); return; }
      t.disabled = true;
      try {
        await call('/auth/v1/recover?redirect_to=' + encodeURIComponent(location.origin + location.pathname), { body: { email } });
        msg.className = 'rba-msg ok';
        msg.textContent = T('بعتنالك لينك على الإيميل. افتحه من نفس الموبايل عشان تعمل باسورد جديد.', 'We sent you a link. Open it on this phone to choose a new password.');
      } catch (err) { msg.className = 'rba-msg bad'; msg.textContent = errText(err); }
      finally { t.disabled = false; }
      return;
    }
    if (t.matches('[data-rba-refresh]')) { t.disabled = true; await refresh(false); return; }
    if (t.matches('[data-rba-out]')) {
      const s = session();
      clearInterval(S.timer);
      if (s) { try { await call('/auth/v1/logout', { token: s.access_token }); } catch {} }
      store.del(AK); S.data = null;
      loginScreen(T('خرجت من لوحة الإدارة.', 'Signed out.'), 'ok');
      return;
    }
    if (t.dataset.rbaWho) { S.who = t.dataset.rbaWho; dashboard(); return; }
    if (t.dataset.rbaMark) {
      t.disabled = true;
      try { await call('/rest/v1/rpc/admin_mark_visitor', { body: { p_vid: t.dataset.rbaMark, p_who: t.dataset.who || null }, token: await token() }); }
      catch (err) { if (typeof window.toast === 'function') window.toast(errText(err)); }
      await refresh(true); return;
    }
    if (t.dataset.rbaMetric) { S.metric = t.dataset.rbaMetric; dashboard(); return; }
    if (t.dataset.rbaDays) { S.days = Number(t.dataset.rbaDays) || 30; await refresh(false); }
  });
  document.addEventListener('change', (e) => {
    if (!here() || !e.target.matches('[data-rba-skip]')) return;
    markDevice(e.target.checked);
  });
  document.addEventListener('submit', async (e) => {
    if (!here()) return;
    if (e.target.id === 'rba-form') {
      e.preventDefault();
      const f = e.target, msg = f.querySelector('.rba-msg'), btn = f.querySelector('[data-rba-submit]');
      const email = f.email.value.trim(), password = f.password.value;
      if (!email || !password) { msg.className = 'rba-msg bad'; msg.textContent = T('اكتب الإيميل والباسورد.', 'Enter your e-mail and password.'); return; }
      btn.disabled = true; msg.className = 'rba-msg'; msg.textContent = T('لحظة…', 'One moment…');
      try {
        saveSession(await call('/auth/v1/token?grant_type=password', { body: { email, password } }));
        store.set(EK, email);
        S.data = null;
        await refresh(false);
        if (S.data) { markDevice(true); dashboard(); startTimer(); }
      } catch (err) {
        msg.className = 'rba-msg bad'; msg.textContent = errText(err);
      } finally { if (btn.isConnected) btn.disabled = false; }
      return;
    }
    if (e.target.id === 'rba-newpass') {
      e.preventDefault();
      const f = e.target, msg = f.querySelector('.rba-msg'), pass = f.password.value;
      if (pass.length < 8) { msg.textContent = T('الباسورد لازم يكون 8 حروف أو أكتر.', 'Use 8 characters or more.'); return; }
      const link = pendingLink;
      if (!link) { loginScreen(); return; }
      try {
        await call('/auth/v1/user', { method: 'PUT', body: { password: pass }, token: link.access_token });
        saveSession(link); pendingLink = null;
        await refresh(false);
        if (S.data) { markDevice(true); dashboard(); startTimer(); }
      } catch (err) { msg.textContent = errText(err); }
    }
  });
  addEventListener('hashchange', () => { if (!here()) clearInterval(S.timer); });

  window.RBAdmin = { render, signedIn: () => !!session() };
})();
