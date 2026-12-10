import pathlib,time,json
BUILD=time.strftime('%Y%m%d%H%M%S')
b=pathlib.Path(__file__).parent
css=(b/'style.css').read_text()+'\n'+(b/'theme.css').read_text();api=(b/'api.js').read_text();import json as _j,importlib.util as _iu;_sp=_iu.spec_from_file_location('ui_bn',b/'ui_bn.py');_u=_iu.module_from_spec(_sp);_sp.loader.exec_module(_u)
_UI=dict(_u.UI);_UI['__soon_body']='এই পাঠের বাংলা ব্যাখ্যা শীঘ্রই আসছে। এখন ইংরেজি অংশগুলো দিয়ে অনুশীলন করুন।'
bnjs=(b/'i18n_bn.js').read_text().replace('__BN_UI__',_j.dumps(_UI,ensure_ascii=False)).replace('__BN_TX__',_j.dumps(_u.TX,ensure_ascii=False))
app=bnjs+'\n'+(b/'app.js').read_text()+'\n'+(b/'voice.js').read_text()+'\n'+(b/'extras.js').read_text()+'\n'+(b/'voice2.js').read_text()+'\n'+(b/'libviews.js').read_text()+'\n'+(b/'tools.js').read_text()+'\n'+(b/'phaseb.js').read_text()+'\n'+(b/'legal.js').read_text();pl=(b/'placement.js').read_text()
html=f'''<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>LEARN ENGLISH WITH Mr. ROBINHO — by Moataz Fathy El-Kady</title>
<meta name="description" content="Learn English step by step from A1 to C2 with Mr. Robinho (Moataz Fathy El-Kady).">
<meta name="theme-color" content="#f8f1e4"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600&family=Inter:wght@400;600&family=Lalezar&family=Hind+Siliguri:wght@400;600&display=swap"><meta property="og:title" content="LEARN ENGLISH WITH Mr. ROBINHO"><meta property="og:description" content="تعلّم الإنجليزية خطوة بخطوة من A1 إلى C2 — أصوات طبيعية، ومعلّم ذكي، ومكتبة مجانية."><meta property="og:type" content="website"><meta property="og:url" content="https://robinhoreus11-web.github.io/Learn-English-with-Mr.Robinho/"><meta property="og:image" content="https://robinhoreus11-web.github.io/Learn-English-with-Mr.Robinho/og.jpg"><meta name="twitter:card" content="summary_large_image"><link rel="manifest" href="manifest.json"><link rel="apple-touch-icon" href="icon-192.png"><link rel="icon" href="icon-192.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Mr. Robinho"><meta name="robots" content="noindex">
<script>try{{var th=JSON.parse(localStorage.getItem("rb_theme")||"null")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=th}}catch(e){{}}</script>
<style>{css}</style></head><body>
<header class="top"><div class="in"><div class="brand" role="link" tabindex="0"><span class="l1">LEARN ENGLISH WITH</span><span class="l2">Mr. <b>ROBINHO</b></span><span class="l3">by Moataz Fathy El-Kady</span></div>
<span class="pill" style="background:#c8a24a;color:#1b1b1b">BETA</span><span class="sp"></span><nav class="tabs" id="tabs"></nav><div class="row" id="topR"></div></div></header>
<main class="wrap" id="main"><div class="empty">…</div></main><nav class="bnav" id="bnav"></nav>
<script src="supabase.js"></script><script src="data.js?v={BUILD}"></script>
<script>const BUILD='{BUILD}';{pl}</script>
<script>{api}
{app}</script></body></html>'''
(b.parent/'index.html').write_text(html)
(b.parent/'version.json').write_text(json.dumps({'v':BUILD}))
root=html.replace('<meta name="robots" content="noindex">','').replace('<span class="pill" style="background:#c8a24a;color:#1b1b1b">BETA</span>','')
assert 'noindex' not in root and '>BETA<' not in root
rd=b.parent/'root';rd.mkdir(exist_ok=True);(rd/'index.html').write_text(root)
print(len(html))
