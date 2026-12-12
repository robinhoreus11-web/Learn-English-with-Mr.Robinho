import pathlib,time,json
BUILD=time.strftime('%Y%m%d%H%M%S')
import hashlib as _hl,json as _jj
# one version per story cover, from the picture itself, so a new cover shows at once and an unchanged one stays cached
CVV=_jj.dumps({p.stem:_hl.md5(p.read_bytes()).hexdigest()[:8] for p in sorted((pathlib.Path(__file__).resolve().parent.parent.parent/'covers').glob('*.webp'))},separators=(',',':'))
b=pathlib.Path(__file__).parent
import importlib as _il,sys as _sys;_sys.path.insert(0,str(b));_vd=_il.import_module('videos_data')
_ms=_il.import_module('ministories')
_tp=_il.import_module('topics_data');_TPD,_TPS=_tp.build()
VIDJS='window.RB_TOPICS='+__import__('json').dumps(_TPD,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+';\n'+'window.RB_MS='+__import__('json').dumps(_ms.STORIES+_TPS,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+';\n'+'window.RB_VIDEOS='+__import__('json').dumps({'videos':_vd.VIDEOS,'cats':_vd.CATS,'lists':_vd.PLAYLISTS},ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+';\n'
css=(b/'style.css').read_text()+'\n'+(b/'theme.css').read_text();api=(b/'api.js').read_text();import json as _j,importlib.util as _iu;_sp=_iu.spec_from_file_location('ui_bn',b/'ui_bn.py');_u=_iu.module_from_spec(_sp);_sp.loader.exec_module(_u)
_UI=dict(_u.UI);_UI['__soon_body']='এই পাঠের বাংলা ব্যাখ্যা শীঘ্রই আসছে। এখন ইংরেজি অংশগুলো দিয়ে অনুশীলন করুন।'
import importlib as _il;_hv=_il.import_module('ui_hi_vals');_HI=dict(zip(list(_u.UI),_hv.UI_VALS));[_HI.update(_il.import_module(n).X) for n in ('ui_hi_extra1','ui_hi_extra2','ui_hi_extra3')];_HI['__soon_body']='इस पाठ की हिंदी व्याख्या जल्द आ रही है। अभी अंग्रेज़ी हिस्सों से अभ्यास करें।'
bnjs=(b/'i18n_bn.js').read_text().replace('__HI_UI__',_j.dumps(_HI,ensure_ascii=False)).replace('__HI_TX__',_j.dumps(_hv.TX,ensure_ascii=False)).replace('__BN_UI__',_j.dumps(_UI,ensure_ascii=False)).replace('__BN_TX__',_j.dumps(_u.TX,ensure_ascii=False))
app=VIDJS+bnjs+'\n'+(b/'app.js').read_text()+'\n'+(b/'voice.js').read_text()+'\n'+(b/'extras.js').read_text()+'\n'+(b/'voice2.js').read_text()+'\n'+(b/'videos.js').read_text()+'\n'+(b/'coach.js').read_text()+'\n'+(b/'topics.js').read_text()+'\n'+(b/'libviews.js').read_text()+'\n'+(b/'tools.js').read_text()+'\n'+(b/'phaseb.js').read_text()+'\n'+(b/'legal.js').read_text()+'\n'+(b/'organize.js').read_text()+'\n'+(b/'qrcode.min.js').read_text()+'\n'+(b/'wow.js').read_text()+'\n'+(b/'week1.js').read_text()+'\n'+(b/'growth.js').read_text()+'\n'+(b/'teams.js').read_text();pl=(b/'placement.js').read_text()
html=f'''<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>LEARN ENGLISH WITH Mr. ROBINHO — by Moataz Fathy El-Kady</title>
<meta name="description" content="Learn English step by step from A1 to C2 with Mr. Robinho (Moataz Fathy El-Kady).">
<meta name="theme-color" content="#f8f1e4"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600&family=Inter:wght@400;600&family=Lalezar&family=Hind+Siliguri:wght@400;600&display=swap"><meta property="og:title" content="LEARN ENGLISH WITH Mr. ROBINHO"><meta property="og:description" content="Speak English with confidence, A1 to C2 · اتعلّم إنجليزي خطوة بخطوة · ধাপে ধাপে ইংরেজি শিখুন — free lessons, natural voices, speaking practice."><meta property="og:type" content="website"><meta property="og:url" content="https://robinhoreus11-web.github.io/Learn-English-with-Mr.Robinho/"><meta property="og:image" content="https://robinhoreus11-web.github.io/Learn-English-with-Mr.Robinho/og.jpg?v=2"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="https://robinhoreus11-web.github.io/Learn-English-with-Mr.Robinho/og.jpg?v=2"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Learn English with Mr. Robinho — English, Arabic and Bengali"><link rel="manifest" href="manifest.json"><link rel="apple-touch-icon" href="apple-touch-icon.png"><link rel="icon" href="favicon.svg" type="image/svg+xml"><link rel="icon" href="favicon.ico" sizes="32x32"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Mr. Robinho"><meta name="robots" content="noindex">
<script>try{{var th=JSON.parse(localStorage.getItem("rb_theme")||"null")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=th}}catch(e){{}}</script>
<style>{css}</style></head><body>
<header class="top"><div class="in"><div class="brand" role="link" tabindex="0"><svg class="bmark" aria-hidden="true" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
<path d="M26 98V30h28c14 0 23 8 23 20s-9 20-23 20H26M52 70l24 28" fill="none" stroke="#1e3433" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
<g fill="none" stroke="#e2743c" stroke-width="6" stroke-linecap="round"><path d="M86 38a14 14 0 0 1 0 22"/><path d="M96 28a28 28 0 0 1 0 42"/></g></svg><span class="bt"><span class="l1">LEARN ENGLISH WITH</span><span class="l2">Mr. <b>ROBINHO</b></span><span class="l3">by Moataz Fathy El-Kady</span></span></div>
<span class="pill" style="background:#c8a24a;color:#1b1b1b">BETA</span><span class="sp"></span><nav class="tabs" id="tabs"></nav><div class="row" id="topR"></div></div></header>
<main class="wrap" id="main"><div class="empty">…</div></main><nav class="bnav" id="bnav"></nav>
<script src="supabase.js"></script><script src="data.js?v={BUILD}"></script>
<script>const BUILD='{BUILD}';const CVV={CVV};{pl}</script>
<script>{api}
{app}</script><script data-goatcounter="https://moatazrobinho.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script></body></html>'''
(b.parent/'index.html').write_text(html.replace('<meta charset="utf-8">','<meta charset="utf-8"><meta name="robots" content="noindex">',1))
(b.parent/'version.json').write_text(json.dumps({'v':BUILD}))
root=html.replace('<meta name="robots" content="noindex">','').replace('<span class="pill" style="background:#c8a24a;color:#1b1b1b">BETA</span>','')
assert 'noindex' not in root and '>BETA<' not in root
rd=b.parent/'root';rd.mkdir(exist_ok=True);(rd/'index.html').write_text(root)
print(len(html))
