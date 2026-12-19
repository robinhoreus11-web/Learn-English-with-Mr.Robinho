"""Adds the optional on-device natural voice (rb-natural-voice.js) to a built page: python3 tools/natural_voice_patch.py beta.html"""
import sys
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
if 'rb-natural-voice.js' in s: sys.exit('already there')
def r(a, b):
    global s
    assert s.count(a) == 1, (a[:80], s.count(a)); s = s.replace(a, b)
r('<script src="diary-config.js', '<script defer src="rb-natural-voice.js?v=1"></script><script src="diary-config.js')
r(" if(tok===SP.tok){const p=window.rbStorySound?.native();if(p)await p;if(tok===SP.tok){if(VC.rec&&",
  " if(tok===SP.tok&&VC.nat&&window.RBVoice&&/[a-z]/i.test(text)&&!/[\\u0600-\\u06ff]/.test(text)){try{const url=await RBVoice.clip(text,VC.accent);if(tok!==SP.tok)return false;if(await playUrl(url,tok,text.split(/\\s+/).length*.4/rateNow()))return true}catch(e){alog('natural voice '+(e&&e.message))}}\n"
  " if(tok===SP.tok){const p=window.rbStorySound?.native();if(p)await p;if(tok===SP.tok){if(VC.rec&&")
r(" <label class=\"f\">${pick('اللكنة','Accent')}",
  " <label class=\"row\" style=\"font-weight:600\"><input type=\"checkbox\" id=\"vcNat\" ${VC.nat?'checked':''}> ${pick('صوت طبيعي لباقي الجمل','Natural voice for all other sentences','বাকি সব বাক্যের জন্য স্বাভাবিক কণ্ঠ','बाकी सभी वाक्यों के लिए प्राकृतिक आवाज़')}</label><p class=\"xs mut\" id=\"vcNatS\" role=\"status\" style=\"margin:2px 0 10px\">${pick('بينزل مرة واحدة (حوالي 70 ميجا، الأحسن واي فاي) وبعدها بيشتغل على جهازك.','Downloads once (about 70 MB, Wi-Fi is best), then runs on your device.','একবার ডাউনলোড হয় (প্রায় 70 MB, Wi-Fi ভালো), তারপর আপনার ডিভাইসেই চলে।','एक बार डाउनलोड होता है (लगभग 70 MB, Wi-Fi बेहतर), फिर आपके डिवाइस पर चलता है।')}</p>\n"
  " <label class=\"f\">${pick('اللكنة','Accent')}")
r("m.addEventListener('change',e=>{if(e.target.id==='vcRec')",
  "m.addEventListener('change',e=>{if(e.target.id==='vcNat'){const c=e.target,n=$('#vcNatS',m);if(!c.checked){VC.nat=false;saveVC();return}c.disabled=true;n.textContent=pick('بيحضّر الصوت…','Preparing…','প্রস্তুত হচ্ছে…','तैयार हो रहा है…');"
  "(window.RBVoice?RBVoice.load(x=>{n.textContent=pick('بينزّل الصوت…','Downloading…','ডাউনলোড হচ্ছে…','डाउनलोड हो रहा है…')+' '+x+'%'}):Promise.reject()).then(()=>{VC.nat=true;n.textContent=pick('جاهز. دوس «جرّب الصوت».','Ready. Press “Test voice”.','প্রস্তুত।','तैयार है।')},()=>{VC.nat=false;c.checked=false;n.textContent=pick('ما اشتغلش على الجهاز ده. هنكمّل بصوت الجهاز.','It did not work on this device. The device voice stays on.','এই ডিভাইসে চলেনি।','इस डिवाइस पर नहीं चला।')}).finally(()=>{c.disabled=false;saveVC()});return}if(e.target.id==='vcRec')")
r("ttsSay('Hello! Welcome to Learn English with Mister Robinho. Let\\'s practise together.',tok).then(",
  "const hi='Hello! Welcome to Learn English with Mister Robinho. Let\\'s practise together.';(VC.nat&&window.RBVoice?RBVoice.clip(hi,VC.accent).then(u=>tok===SP.tok&&playUrl(u,tok,5)).then(ok=>ok||ttsSay(hi,tok),()=>ttsSay(hi,tok)):ttsSay(hi,tok)).then(")
# the old server option is switched off on this site (AI_PROXY is empty), but .row kept it visible
r("<label ${AI_PROXY?'':'hidden'} class=\"row\" style=\"font-weight:600\">", "<label ${AI_PROXY?'':'hidden'} class=\"row\" style=\"font-weight:600${AI_PROXY?'':';display:none'}\">")
open(p, 'w', encoding='utf-8').write(s)
