/* ===== v19 growth: invite a friend, challenge a friend, a trial call without signing up, expression-of-the-day posts ===== */
const SITE_URL='https://robinhoreus11-web.github.io/Learn-English-with-Mr.Robinho/';
const myCode=()=>S.user&&S.user.id?String(S.user.id).replace(/-/g,'').slice(0,8):'';
const siteLink=(hash)=>SITE_URL+(myCode()?'?ref='+myCode():'')+(hash?'#'+hash:'');
async function shareText(text,url){try{if(navigator.share){await navigator.share({text,url});return true}}catch(e){if(e&&e.name==='AbortError')return false}
 try{await navigator.clipboard.writeText(text+'\n'+url);toast(pick('اتنسخ ✓ ابعته لصاحبك','Copied ✓ send it to your friend','কপি হয়েছে ✓'));return true}catch(e){prompt(pick('انسخ الرابط','Copy the link','লিংক কপি করুন'),url);return true}}

/* ---------- invite links: remember who invited this visitor (the reward is counted on the server, migration-08) ---------- */
try{const q=new URLSearchParams(location.search).get('ref');if(q&&/^[0-9a-z]{8}$/.test(q)&&!ls.get('rb_ref',null))ls.set('rb_ref',{c:q,d:today()})}catch(e){}
let _refBusy=false;
async function refTry(){if(_refBusy||!S.user)return;const R=ls.get('rb_ref',null);if(!R||R.c===myCode())return;_refBusy=true;
 try{if(R.set==null&&(R.tries||0)<5){R.tries=(R.tries||0)+1;ls.set('rb_ref',R);const ok=await API.setReferrer(R.c);R.set=!!ok;ls.set('rb_ref',R)}
  if(R.set&&!R.paid&&S.done&&S.done.size){const p=await API.claimReferral();if(p>0){R.paid=1;ls.set('rb_ref',R);bump(p);toast('🎁 '+pick('انت وصاحبك اللي دعاك خدتوا 50 نقطة!','You and the friend who invited you both got 50 points!','আপনি ও বন্ধু দুজনেই ৫০ পয়েন্ট পেলেন!'))}}}catch(e){}
 _refBusy=false}
addEventListener('hashchange',()=>setTimeout(refTry,600));setTimeout(refTry,2500);
/* other shares (certificate, weekly summary) carry the invite link too */
{const _sb=shareBlob;shareBlob=(blob,name,text)=>_sb(blob,name,(text||'')+(String(text||'').includes('http')?'':'\n'+siteLink('')))}

function inviteCard(){if(!S.user)return '';const url=siteLink('');
 return `<div class="card invcard"><h3>🎁 ${pick('هات صاحبك','Bring a friend','বন্ধুকে আনুন')}</h3>
 <p class="sm">${pick('ابعت رابطك لصاحبك. لما يسجّل منه ويخلّص أول درس، انتو الاتنين تاخدوا 50 نقطة.','Send your link to a friend. When they sign up from it and finish a first lesson, you both get 50 points.','বন্ধু আপনার লিংক দিয়ে যোগ দিয়ে প্রথম পাঠ শেষ করলে দুজনেই ৫০ পয়েন্ট।')}</p>
 <div class="row" style="flex-wrap:nowrap;gap:8px"><input class="inp en" readonly value="${esc(url)}" style="flex:1;min-width:0" onclick="this.select()"><button class="btn pri" data-invite>${pick('ابعت','Share','শেয়ার')}</button></div>
 <p class="xs mut mt" id="invstat"></p></div>`}
document.addEventListener('click',e=>{if(!e.target.closest('[data-invite]'))return;
 shareText(pick('بتعلّم إنجليزي ببلاش مع Mr. Robinho: دروس بالصوت ومكالمات تدريب وتصحيح نطق. ادخل من رابطي وهناخد إحنا الاتنين 50 نقطة 🎁','I\'m learning English for free with Mr. Robinho: voice lessons, practice calls and pronunciation feedback. Join with my link and we both get 50 points 🎁','Mr. Robinho-তে ফ্রি ইংরেজি শিখছি। আমার লিংকে যোগ দিন, দুজনেই ৫০ পয়েন্ট 🎁'),siteLink(''))});
{const _me3=V.me;V.me=async(...a)=>{await _me3(...a);if(!S.user||(a[0]&&a[0]!=='home'))return;const c=$('#main .col .card')||$('#main .card');if(!c)return;c.insertAdjacentHTML('afterend',inviteCard());
 try{const r=await API.myReferrals();const el=$('#invstat');if(el&&r&&r.joined)el.textContent=pick(`انضم من رابطك ${r.joined}، واتحسبت المكافأة لـ ${r.rewarded}`,`${r.joined} joined from your link, ${r.rewarded} rewarded`,`${r.joined} জন যোগ দিয়েছে`)}catch(e){}}}

/* ---------- challenge a friend: "I got ★★★★ in this call, can you beat me?" ---------- */
const starsOf=n=>'★'.repeat(n)+'☆'.repeat(5-n);
V.ch=async(id,st,name)=>{const c=callFor(decodeURIComponent(id||''));if(!c)return go('library');const n=Math.max(1,Math.min(5,+st||3));const who=decodeURIComponent(name||'').slice(0,30)||pick('صاحبك','Your friend','আপনার বন্ধু');
 ls.set('rb_ch',{id:c.id,st:n,who});
 set(`<div class="callpg pre chpg"><div class="cavatar">⚔️</div><h1>${pick('تحدّي!','Challenge!','চ্যালেঞ্জ!')}</h1>
 <p class="chq"><b>${esc(who)}</b> ${pick('جاب','got','পেয়েছে')} <span class="cstars">${starsOf(n)}</span> ${pick('في مكالمة إنجليزي بالصوت مع','in a voice English call with','ভয়েস কলে')} <b>${c.icon} ${esc(c.name)}</b>.<br>${pick('تقدر تغلبه؟','Can you beat that?','আপনি কি পারবেন?')}</p>
 <div class="card cgoal"><div class="xs">${esc(c.you)}</div><b>🎯 ${esc(c.goal)}</b></div>
 <p class="sm">${pick('مكالمة قصيرة بالمايك، من غير تسجيل. في الآخر هتاخد نجوم وتقرير بأخطائك.','A short call with your mic, no sign-up. At the end you get stars and a report on your mistakes.','সাইন আপ ছাড়াই ছোট কল।')}</p>
 <div class="crow"><a class="cbtn green" href="#call/${encodeURIComponent(c.id)}" aria-label="call">📞</a></div></div>`)};
{const _cr=callReport;callReport=async(C)=>{await _cr(C);const box=$('.creport');if(!box||!$('.cstars',box))return;const c=C.c;const st=($('.cstars',box).textContent.match(/★/g)||[]).length;
 const ch=ls.get('rb_ch',null);let h='';
 if(ch&&ch.id===c.id){h+=`<div class="card chres">${st>ch.st?'🏆 '+pick(`غلبت ${esc(ch.who)}!`,`You beat ${esc(ch.who)}!`,'আপনি জিতেছেন!'):st===ch.st?'🤝 '+pick(`تعادل مع ${esc(ch.who)}`,`A draw with ${esc(ch.who)}`,'সমান!'):'💪 '+pick(`${esc(ch.who)} لسه متقدم. جرّب تاني!`,`${esc(ch.who)} is still ahead. Try again!`,'আবার চেষ্টা করুন!')}</div>`;ls.set('rb_ch',null)}
 h+=`<button class="btn big chbtn" data-chal="${esc(c.id)}" data-st="${st}">⚔️ ${pick('تحدّى صاحبك في المكالمة دي','Challenge a friend to this call','বন্ধুকে চ্যালেঞ্জ করুন')}</button>`;
 if(!S.user)h+=`<div class="card mt"><b>💾 ${pick('سجّل ببلاش عشان نحفظ نتيجتك','Sign up for free to keep your result','ফলাফল রাখতে ফ্রি সাইন আপ করুন')}</b><p class="sm">${pick('الجمل اللي اتعلمتها هتفضل في مراجعتك، وهتاخد نقاط وسلسلة أيام ومكالمات تانية كتير.','Your new sentences stay in your review, and you get points, a streak and many more calls.','নতুন বাক্য রিভিউতে থাকবে।')}</p><a class="btn pri" href="#auth/up">${pick('سجّل في ثانية','Sign up in seconds','সাইন আপ')}</a></div>`;
 box.insertAdjacentHTML('beforeend',h)}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-chal]');if(!b)return;const c=callFor(b.dataset.chal);if(!c)return;const st=+b.dataset.st||3;const nm=(S.me&&S.me.name)||'';
 shareText(pick(`جبت ${starsOf(st)} في مكالمة إنجليزي بالصوت مع ${c.name} على Mr. Robinho. تقدر تغلبني؟ ⚔️`,`I got ${starsOf(st)} in an English voice call with ${c.name} on Mr. Robinho. Can you beat me? ⚔️`,`আমি ${starsOf(st)} পেয়েছি। আমাকে হারাতে পারবেন? ⚔️`),
  siteLink(`ch/${encodeURIComponent(c.id)}/${st}/${encodeURIComponent(nm.split(' ')[0]||'')}`))});

/* ---------- admin: expression of the day for Instagram, TikTok, Facebook and WhatsApp ---------- */
const DAY_IDX=(d=0)=>Math.floor((Date.now()+4*3600e3)/864e5)+d;
let XDAILY=null;const dailyLoad=()=>XDAILY||(XDAILY=fetch((IN_BETA?'../':'')+'say/daily.json').then(r=>r.ok?r.json():[]).catch(()=>[]));
const dailyFor=(L,d)=>L.length?L[((DAY_IDX(d)%L.length)+L.length)%L.length]:null;
const dailyCaption=x=>`🗣️ تعبير اليوم: ${x.en}\nيعني: ${x.ar}\n\nمثال: ${x.ex}\n\nاسمع النطق واتدرّب ببلاش 👇\n${SITE_URL}say/${x.slug}.html\n\n#تعلم_الانجليزي #انجليزي #English #تعلم_اللغة_الانجليزية #MrRobinho`;
function wrapLines(g,text,maxW){const words=String(text).split(' ');const L=[];let cur='';for(const w of words){const t=cur?cur+' '+w:w;if(g.measureText(t).width>maxW&&cur){L.push(cur);cur=w}else cur=t}if(cur)L.push(cur);return L}
async function dailyImage(x,story){await (document.fonts&&document.fonts.ready);const W=1080,H=story?1920:1080;const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
 g.fillStyle='#f8f1e4';g.fillRect(0,0,W,H);g.fillStyle='#0f6e6a';g.fillRect(0,0,W,story?230:150);
 const AR='"IBM Plex Sans Arabic",Tahoma,sans-serif',EN='Inter,system-ui,sans-serif';g.textAlign='center';
 g.fillStyle='#fff';g.font=`600 ${story?34:28}px ${EN}`;g.fillText('LEARN ENGLISH WITH',W/2,story?100:62);g.font=`800 ${story?72:56}px ${EN}`;g.fillStyle='#ffd7b8';g.fillText('Mr. ROBINHO',W/2,story?180:122);
 let y=story?420:250;g.direction='rtl';g.fillStyle='#e2763a';g.font=`700 ${story?60:48}px ${AR}`;g.fillText('🗣️ تعبير اليوم',W/2,y);g.direction='ltr';
 y+=story?140:95;g.fillStyle='#1e3433';const fs=x.en.length>34?(story?76:62):(story?96:76);g.font=`800 ${fs}px ${EN}`;for(const l of wrapLines(g,x.en,W-140)){g.fillText(l,W/2,y);y+=fs*1.2}
 y+=story?40:16;g.direction='rtl';g.fillStyle='#0f6e6a';const fa=story?58:46;g.font=`700 ${fa}px ${AR}`;for(const l of wrapLines(g,'يعني: '+x.ar,W-160)){g.fillText(l,W/2,y);y+=fa*1.35}g.direction='ltr';
 if(story||y<H-330){y+=story?70:30;const fe=story?42:34;g.font=`500 ${fe}px ${EN}`;const L=wrapLines(g,'"'+x.ex+'"',W-220);const bh=L.length*fe*1.35+60;
  g.fillStyle='#fffaf1';g.strokeStyle='#e6dcc9';g.lineWidth=3;g.beginPath();g.roundRect?g.roundRect(80,y-fe-10,W-160,bh,36):g.rect(80,y-fe-10,W-160,bh);g.fill();g.stroke();g.fillStyle='#425a59';y+=20;for(const l of L){g.fillText(l,W/2,y);y+=fe*1.35}}
 const by=H-(story?260:150);g.fillStyle='#0f6e6a';g.beginPath();g.roundRect?g.roundRect(140,by,W-280,story?120:96,60):g.rect(140,by,W-280,story?120:96);g.fill();
 g.direction='rtl';g.fillStyle='#fff';let cf=story?50:40;const ct='اتعلّم إنجليزي ببلاش 👇 اللينك في البايو';do{g.font=`700 ${cf}px ${AR}`;cf-=2}while(g.measureText(ct).width>W-340&&cf>24);g.fillText('اتعلّم إنجليزي ببلاش 👇 اللينك في البايو',W/2,by+(story?78:62));g.direction='ltr';
 g.fillStyle='#7a8a88';g.font=`500 ${story?30:24}px ${EN}`;g.fillText('robinhoreus11-web.github.io/Learn-English-with-Mr.Robinho',W/2,H-(story?90:30));
 return await new Promise(r=>cv.toBlob(r,'image/png'))}
function dlBlob(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
async function dailyAdminCard(){const L=await dailyLoad();const x=dailyFor(L,0);if(!x)return '';
 const rows=[...Array(30)].map((_,d)=>{const y=dailyFor(L,d);const dt=new Date((DAY_IDX(d))*864e5).toISOString().slice(5,10);return `<div class="drow"><span class="xs mut">${dt}</span><span class="en sm" style="flex:1">${esc(y.en)}</span><button class="ib" data-dcap="${d}" title="caption">📋</button><button class="ib" data-dimg="${d}" data-story="1" title="story">📱</button></div>`}).join('');
 return `<div class="card mt" id="dailyc"><h3>📣 ${pick('تعبير اليوم للسوشيال ميديا','Expression of the day for social media')}</h3>
 <p class="sm">${pick('صورة جاهزة للستوري والبوست، وكلام البوست بالهاشتاجات والرابط. نزّلها على إنستجرام وتيك توك وفيسبوك وحالة واتساب في دقيقة.','A ready story and post image plus a caption with hashtags and the link. Post it in a minute.')}</p>
 <div class="dnow"><b class="en">${esc(x.en)}</b><div class="sm">${esc(x.ar)}</div></div>
 <div class="row mt"><button class="btn pri" data-dimg="0" data-story="1">📱 ${pick('صورة ستوري','Story image')}</button><button class="btn" data-dimg="0">🟦 ${pick('صورة بوست','Post image')}</button><button class="btn" data-dcap="0">📋 ${pick('انسخ الكلام','Copy caption')}</button><button class="ib" data-say="${esc(x.en)}">🔊</button></div>
 <details class="mt"><summary class="sm">🗓️ ${pick('جدول الـ 30 يوم الجايين','The next 30 days')}</summary>${rows}</details></div>`}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-dimg],[data-dcap]');if(!b)return;const L=await dailyLoad();const x=dailyFor(L,+(b.dataset.dimg||b.dataset.dcap||0));if(!x)return;
 if(b.dataset.dcap!=null){try{await navigator.clipboard.writeText(dailyCaption(x));toast(pick('اتنسخ الكلام ✓','Caption copied ✓'))}catch(err){prompt('',dailyCaption(x))}return}
 b.disabled=true;try{dlBlob(await dailyImage(x,!!b.dataset.story),`robinho-${x.slug}-${b.dataset.story?'story':'post'}.png`)}finally{b.disabled=false}});
{const _ad2=V.admin;V.admin=async(tab)=>{await _ad2(tab);if((tab||'home')!=='home'||!isStaff())return;const h=await dailyAdminCard();const g=$('#gcf');(g?g.closest('.card'):$('#main')).insertAdjacentHTML(g?'beforebegin':'beforeend',h)}}

/* ---------- a gentle invite reminder on the path, every third day during the first month ---------- */
{const _pe3=pathExtras;pathExtras=function(){let h=_pe3();if(S.user&&firstDays()>=3&&firstDays()<=30&&DAY_IDX()%3===0)h+=`<a class="card slim mb tip" href="#me"><span>🎁</span><span>${pick('هات صاحبك وخدوا 50 نقطة انتو الاتنين','Bring a friend and you both get 50 points','বন্ধু আনুন, দুজনেই ৫০ পয়েন্ট')}</span><span class="sp"></span><span>›</span></a>`;return h}}
