"""v19 growth: static pages for Google, built from our own life-topic expressions.
Writes to the repository root (the live site):
  say/index.html            all topics
  say/t-<topic>.html        one page per life topic
  say/<slug>.html           one page per expression: "How do you say ... in English?"
  say/daily.json            the "expression of the day" order (used by the admin tool and the Telegram post)
  sitemap.xml, robots.txt
Everything here is our own writing (topics_*.py). Run by build.sh after assemble.py."""
import json, re, sys, os, html, random, pathlib, datetime

B = pathlib.Path(__file__).parent
ROOT = B.parent.parent
SITE = 'https://robinhoreus11-web.github.io/Learn-English-with-Mr.Robinho/'
sys.path.insert(0, str(B))
import topics_data
TPD, _ = topics_data.build()
IDX = json.load(open(ROOT / 'index.json'))
VOICE_V = re.search(r"index\.json\?v=(\d+)", (B / 'app.js').read_text()).group(1)
esc = lambda s: html.escape(str(s), quote=True)


def vkey(s):
    s = re.sub(r'\s+', ' ', str(s).strip()).replace('‘', "'").replace('’', "'").replace('“', '"').replace('”', '"').lower()
    h = 0x811c9dc5
    for b in s.encode():
        h ^= b; h = (h * 0x01000193) & 0xffffffff
    return format(h, '08x')


def slugify(s):
    s = s.lower().replace("'", '').replace('’', '')
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    return s[:70].rstrip('-') or 'phrase'


# ---------- collect ----------
items, seen, slugs = [], set(), set()
for t in TPD['topics']:
    for s in t['subs']:
        for e in s['ex']:
            k = e['en'].strip().lower()
            if k in seen:
                continue
            seen.add(k)
            sl = slugify(e['en']); base, n = sl, 2
            while sl in slugs:
                sl = f'{base}-{n}'; n += 1
            slugs.add(sl)
            items.append(dict(t=t, s=s, e=e, slug=sl, voice=vkey(e['en']) in IDX['m'], vex=vkey(e['ex']) in IDX['m']))

OUT = ROOT / 'say'
OUT.mkdir(exist_ok=True)
for f in OUT.glob('*.html'):
    f.unlink()

CSS = '''*{box-sizing:border-box}body{margin:0;background:#f8f1e4;color:#1e3433;font:17px/1.65 "IBM Plex Sans Arabic",system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif}
a{color:#0f6e6a}.w{max-width:720px;margin:0 auto;padding:16px 18px 40px}header{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:6px 0 14px;border-bottom:1px solid #e6dcc9}
.brand{font-weight:800;text-decoration:none;color:#1e3433;direction:ltr;font-size:.82rem;line-height:1.25}.brand b{color:#e2763a}.cta{background:#0f6e6a;color:#fff;border-radius:999px;padding:9px 16px;text-decoration:none;font-weight:700;display:inline-block;white-space:nowrap}.big2{white-space:normal}
h1{font-size:1.45rem;line-height:1.4;margin:18px 0 6px}.crumb{font-size:.85rem;opacity:.75}.card{background:#fffaf1;border:1px solid #e6dcc9;border-radius:18px;padding:16px 18px;margin:14px 0}
.en{direction:ltr;text-align:left;font-family:Inter,system-ui,sans-serif}.big{font-size:1.6rem;font-weight:800;margin:4px 0}.ar{font-size:1.15rem}
.row{display:flex;align-items:center;gap:10px}.play{border:1px solid #cbbfa8;background:#fff;border-radius:999px;width:44px;height:44px;font-size:20px;cursor:pointer;flex:none}
.play.on{background:#0f6e6a;color:#fff}ul.rel{list-style:none;padding:0;margin:0}ul.rel li{padding:9px 0;border-bottom:1px solid #eee3cf}ul.rel a{text-decoration:none;color:inherit}
.box2{display:grid;gap:10px}.big2{display:block;text-align:center;font-size:1.05rem;padding:14px}.sec{background:#fff;color:#0f6e6a;border:2px solid #0f6e6a}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px}.grid a{display:block;background:#fffaf1;border:1px solid #e6dcc9;border-radius:16px;padding:14px;text-decoration:none;color:inherit}
footer{margin-top:28px;font-size:.85rem;opacity:.75;text-align:center}'''

PLAYER = '''<script>
(()=>{let M=null,A=null,stopAt=0,btn=null;const load=()=>M||(M=fetch('../index.json?v=%s').then(r=>r.json()).catch(()=>null));
function key(s){s=String(s).trim().replace(/\\s+/g,' ').replace(/[\\u2018\\u2019]/g,"'").replace(/[\\u201c\\u201d]/g,'"').toLowerCase();let h=0x811c9dc5;for(const b of new TextEncoder().encode(s)){h^=b;h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,'0')}
function off(){if(btn)btn.classList.remove('on');btn=null}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-say]');if(!b)return;const j=await load();const t=b.dataset.say;const m=j&&j.m[key(t)];
 if(A){A.pause();off()}
 if(!m){if('speechSynthesis' in window){const u=new SpeechSynthesisUtterance(t);u.lang='en-US';speechSynthesis.cancel();speechSynthesis.speak(u)}return}
 if(!A){A=new Audio();A.preload='auto';A.addEventListener('timeupdate',()=>{if(stopAt&&A.currentTime>=stopAt){A.pause();off()}})}
 const src='../'+j.f[m[0]];if(!A.src.endsWith(src.slice(2)))A.src=src;btn=b;b.classList.add('on');stopAt=m[2]/1000;
 const go=()=>{A.currentTime=m[1]/1000;A.play().catch(off)};if(A.readyState>=1)go();else A.addEventListener('loadedmetadata',go,{once:true})});
})();
</script>''' % VOICE_V


def page(title, desc, path, body, ld=None, lang='ar'):
    canon = SITE + path
    ldj = ''.join(f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>' for x in (ld or []))
    return f'''<!DOCTYPE html>
<html lang="{lang}" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)}</title><meta name="description" content="{esc(desc)}"><link rel="canonical" href="{canon}">
<meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}"><meta property="og:type" content="article">
<meta property="og:url" content="{canon}"><meta property="og:image" content="{SITE}og.jpg?v=2"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f8f1e4"><link rel="icon" href="../favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="say.css?v={VOICE_V}">{ldj}</head>
<body><div class="w"><header><a class="brand" href="../">LEARN ENGLISH WITH <b>Mr. ROBINHO</b></a><a class="cta" href="../#auth/up">ابدأ ببلاش</a></header>
{body}
<footer>© {datetime.date.today().year} Mr. Robinho · <a href="./">كل التعبيرات</a> · <a href="../#privacy">الخصوصية</a></footer></div><script src="say.js?v={VOICE_V}" defer></script><script data-goatcounter="https://moatazrobinho.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script><script defer src="../rb-stats.js?v=3"></script></body></html>'''


def callkey(s):
    return 'call/' + ('s%3A' + s['id'])


def cta(s):
    return f'''<div class="box2"><a class="cta big2" href="../#tsub/{esc(s['id'])}">🎧 اتدرّب على موقف «{esc(s['ar'])}» ببلاش</a>
<a class="cta big2 sec" href="../#{callkey(s)}">📞 جرّب مكالمة تدريب بصوتك (من غير تسجيل)</a></div>'''


by_sub = {}
for it in items:
    by_sub.setdefault(it['s']['id'], []).append(it)

(OUT / 'say.css').write_text(CSS)
(OUT / 'say.js').write_text(PLAYER.replace('<script>', '').replace('</script>', '').strip())

# ---------- one page per expression ----------
for it in items:
    t, s, e = it['t'], it['s'], it['e']
    title = f'إزاي تقول «{e["ar"]}» بالإنجليزي؟ {e["en"]}'
    desc = f'«{e["en"]}» يعني {e["ar"]}. اسمع النطق بصوت طبيعي، ومثال من الحياة في موقف {s["ar"]}، واتدرّب ببلاش مع Mr. Robinho.'
    rel = [x for x in by_sub[s['id']] if x is not it][:10]
    body = f'''<div class="crumb"><a href="./">تعبيرات إنجليزي</a> › <a href="t-{t['id']}.html">{t['icon']} {esc(t['ar'])}</a> › {esc(s['ar'])}</div>
<h1>إزاي تقول «{esc(e['ar'])}» بالإنجليزي؟</h1>
<div class="card"><div class="row en"><button class="play" data-say="{esc(e['en'])}" aria-label="listen">🔊</button><div class="big">{esc(e['en'])}</div></div>
<div class="ar">المعنى: {esc(e['ar'])}</div></div>
<div class="card"><b>مثال من الحياة</b><div class="row en" style="margin-top:6px"><button class="play" data-say="{esc(e['ex'])}" aria-label="listen">🔊</button><span>{esc(e['ex'])}</span></div>
<p style="margin:10px 0 0">بتستخدمها في موقف: <b>{esc(s['ar'])}</b> (<bdi>{esc(s['en'])}</bdi>) ضمن موضوع {esc(t['ar'])}.</p></div>
{cta(s)}
{f'<div class="card"><b>تعبيرات تانية في نفس الموقف</b><ul class="rel">' + ''.join(f'<li><a href="{x["slug"]}.html"><span class="en" style="display:block">{esc(x["e"]["en"])}</span><span style="opacity:.75">{esc(x["e"]["ar"])}</span></a></li>' for x in rel) + '</ul></div>' if rel else ''}
<p style="opacity:.8;font-size:.92rem">Mr. Robinho منصة مجانية لتعلّم الإنجليزي بالصوت: دروس من A1 لـ C2، ومكالمات تدريب، وتصحيح نطق فوري.</p>'''
    ld = [{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": f'إزاي تقول «{e["ar"]}» بالإنجليزي؟',
           "acceptedAnswer": {"@type": "Answer", "text": f'تقول: "{e["en"]}". مثال: {e["ex"]}'}}]},
          {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
              {"@type": "ListItem", "position": 1, "name": "تعبيرات إنجليزي", "item": SITE + 'say/'},
              {"@type": "ListItem", "position": 2, "name": t['ar'], "item": SITE + f"say/t-{t['id']}.html"},
              {"@type": "ListItem", "position": 3, "name": e['en'], "item": SITE + f"say/{it['slug']}.html"}]}]
    (OUT / f"{it['slug']}.html").write_text(page(title, desc, f"say/{it['slug']}.html", body, ld))

# ---------- topic pages ----------
for t in TPD['topics']:
    subs = [s for s in t['subs'] if s['id'] in by_sub]
    body = f'''<div class="crumb"><a href="./">تعبيرات إنجليزي</a> › {t['icon']} {esc(t['ar'])}</div>
<h1>{t['icon']} تعبيرات إنجليزي عن {esc(t['ar'])}</h1><p>{esc(t.get('why') or '')}</p>''' + ''.join(
        f'''<div class="card"><h2 style="margin:0 0 6px;font-size:1.15rem">{esc(s['ar'])} <span class="en" style="opacity:.7;font-weight:400">· {esc(s['en'])}</span></h2>
<ul class="rel">{''.join(f'<li class="row"><button class="play" data-say="{esc(x["e"]["en"])}" aria-label="listen">🔊</button><a href="{x["slug"]}.html"><span class="en" style="display:block">{esc(x["e"]["en"])}</span><span style="opacity:.75">{esc(x["e"]["ar"])}</span></a></li>' for x in by_sub[s['id']])}</ul>
<div style="margin-top:10px"><a class="cta" href="../#tsub/{esc(s['id'])}">اتدرّب على الموقف ده ببلاش</a></div></div>''' for s in subs)
    n = sum(len(by_sub[s['id']]) for s in subs)
    (OUT / f"t-{t['id']}.html").write_text(page(f'{n} تعبير إنجليزي عن {t["ar"]} بالنطق والأمثلة | Mr. Robinho',
        f'أهم تعبيرات الإنجليزي في موضوع {t["ar"]}: بالمعنى بالعربي، والنطق بصوت طبيعي، وأمثلة من الحياة. مجاني.', f"say/t-{t['id']}.html", body))

# ---------- index ----------
body = f'''<h1>تعبيرات إنجليزي للحياة والشغل، بالنطق</h1><p>{len(items)} تعبير في {len(TPD['topics'])} موضوع، كل واحد بمعناه بالعربي، وصوت إنجليزي طبيعي، ومثال من الحياة.</p>
<div class="grid">''' + ''.join(f'<a href="t-{t["id"]}.html"><div style="font-size:1.6rem">{t["icon"]}</div><b>{esc(t["ar"])}</b><div class="en" style="opacity:.7">{esc(t["en"])}</div></a>' for t in TPD['topics']) + '</div>'
(OUT / 'index.html').write_text(page('تعبيرات إنجليزي بالنطق والأمثلة | Mr. Robinho', f'{len(items)} تعبير إنجليزي للحياة والشغل بالمعنى بالعربي والنطق. مجاني.', 'say/', body))

# ---------- expression of the day order ----------
pool = [it for it in items if it['voice'] and 2 <= len(it['e']['en'].split()) <= 9]
random.Random(19).shuffle(pool)
json.dump([dict(en=x['e']['en'], ar=x['e']['ar'], ex=x['e']['ex'], t=x['t']['ar'], s=x['s']['ar'], sid=x['s']['id'], slug=x['slug']) for x in pool],
          open(OUT / 'daily.json', 'w'), ensure_ascii=False, separators=(',', ':'))

# ---------- sitemap + robots ----------
today = datetime.date.today().isoformat()
urls = [SITE, SITE + 'say/'] + [SITE + f"say/t-{t['id']}.html" for t in TPD['topics']] + [SITE + f"say/{it['slug']}.html" for it in items]
(ROOT / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    ''.join(f'<url><loc>{u}</loc><lastmod>{today}</lastmod></url>\n' for u in urls) + '</urlset>\n')
(ROOT / 'robots.txt').write_text(f'User-agent: *\nAllow: /\nDisallow: /beta/\nSitemap: {SITE}sitemap.xml\n')
print(f'seo: {len(items)} expression pages, {len(TPD["topics"])} topic pages, daily {len(pool)}, sitemap {len(urls)} urls')
