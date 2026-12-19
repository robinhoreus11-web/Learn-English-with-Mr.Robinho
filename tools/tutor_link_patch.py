"""Puts Mr. Robinho AI (ai/) in the student site: python3 tools/tutor_link_patch.py index.html   (Arabic interface only: the tutor explains in Arabic)"""
import sys
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
if 'rb-tutor' in s: sys.exit('already there')
def r(a, b):
    global s
    assert s.count(a) == 1, (a[:80], s.count(a)); s = s.replace(a, b)
r("const oldSpeak=V.speak;",
  "const rbTutor=small=>LANG==='ar'?`<a class=\"btn big rb-tutor\" href=\"ai/\">🎙️ اتكلم مع Mr. Robinho AI<small>${small}</small></a>`:'';\nconst oldSpeak=V.speak;")
r('<div class="rb-home-start"><a class="rb-home-door"', '${rbTutor(\'مدرس يسمعك ويرد عليك ويصلّح غلطك\')}\n<div class="rb-home-start"><a class="rb-home-door"')
r("This is self-guided, not a live AI conversation.'));return}",
  "This is self-guided, not a live AI conversation.'));$('#main h1')?.nextElementSibling?.insertAdjacentHTML('afterend',rbTutor('عايز حد يرد عليك بجد؟ ابدأ محادثة بصوتك'));return}")
r("V.privacy=()=>set(`<section class=\"card\"><h1>${pick('الخصوصية','Privacy')}</h1>",
  "V.privacy=()=>set(`<section class=\"card\"><h1>${pick('الخصوصية','Privacy')}</h1><p>${pick('في Mr. Robinho AI: تسجيل صوتك وكلامك بيتبعتوا عن طريق Cloudflare لخدمات ذكاء اصطناعي (Cloudflare وGroq) عشان تسمعك وترد عليك، والمحادثة بتتحفظ على جهازك بس. ما تقولش فيها كلمات سر ولا بيانات شخصية ليك أو لحد غيرك.','In Mr. Robinho AI, your recording and your words are sent through Cloudflare to AI services (Cloudflare and Groq) so that it can hear you and answer. The conversation is kept on your device only. Do not share passwords or personal details, yours or anyone else\\'s.')}</p>")
r("</head><body>", "<style>.rb-tutor{display:flex;flex-direction:column;width:100%;margin:12px 0;background:#153a3a;color:#fff;border-color:#153a3a;text-align:center}.rb-tutor small{display:block;font-weight:400;opacity:.9}</style></head><body>")
open(p, 'w', encoding='utf-8').write(s)
