/* ===== Phase C1: privacy & terms page, admin backup, small polish ===== */

/* ---------- privacy & terms (public page: #privacy) ---------- */
const LEGAL_DATE='2026-12-05';
const LEGAL={
 ar:{title:'الخصوصية وشروط الاستخدام',updated:'آخر تحديث',sections:[
  ['من نحن','منصة «LEARN ENGLISH WITH Mr. ROBINHO» لتعليم الإنجليزية، يديرها معتز فتحي القاضي. للتواصل أو لأي طلب بخصوص بياناتك: robinhoreus11@gmail.com'],
  ['ما البيانات التي نحفظها','عند إنشاء حساب نحفظ: اسمك، وبريدك الإلكتروني، ومستواك وهدفك، وتقدّمك في الدروس، ونقاطك، والكلمات والقصص التي تحفظها، ومنشوراتك وتعليقاتك في المجتمع، والنبذة والصورة الرمزية إن أضفتها. كلمة المرور مشفّرة ولا يراها أحد، ولا حتى الإدارة.'],
  ['أين تُحفظ','تُحفظ البيانات في قاعدة بيانات Supabase في أوروبا (فرانكفورت)، وكل جدول محمي بحيث لا يرى أي طالب إلا بياناته. يحفظ المتصفح أيضًا نسخة مؤقتة على جهازك لتسريع الفتح.'],
  ['الذكاء الاصطناعي والصوت','عندما تستخدم المعلّم الذكي أو ورشة القصة أو تصحيح الكتابة، يُرسل نصّك إلى خدمة Google Gemini ليرد عليك. وعندما تسجّل صوتك للتصحيح أو للمحادثة، يُرسل التسجيل إلى Google Gemini لتحويله إلى نص. وعند تشغيل الصوت الطبيعي يُرسل النص الإنجليزي إلى Cloudflare لتحويله إلى صوت. لا نحفظ تسجيلات صوتك على خوادمنا. لا تكتب أو تقل معلومات شخصية حساسة في هذه الأدوات.'],
  ['ما لا نفعله','لا نبيع بياناتك، ولا نعرض إعلانات، ولا نشارك بريدك مع أي طرف للتسويق. يظهر للأعضاء الآخرين اسمك وصورتك الرمزية ونقاطك ومنشوراتك فقط، ولا يظهر بريدك.'],
  ['حقوقك','يمكنك تعديل اسمك ومستواك ونبذتك من صفحة «حسابي». ولحذف حسابك وكل بياناته نهائيًا، أو لطلب نسخة منها، راسلنا على البريد أعلاه وسننفّذ الطلب خلال 14 يومًا.'],
  ['النسخ الاحتياطية','تأخذ الإدارة نسخًا احتياطية دورية من قاعدة البيانات لحمايتها من الضياع، وتُحفظ بشكل خاص ولا تُشارك.'],
  ['شروط الاستخدام','المنصة للتعلّم الشخصي. يُمنع نشر محتوى مسيء أو إعلانات أو بيانات شخصية لغيرك في المجتمع، وللإدارة حذف أي محتوى مخالف وإيقاف الحساب المخالف. ردود الذكاء الاصطناعي مساعدة وقد تخطئ أحيانًا، فراجع المعلومات المهمة. الشهادات تثبت إتمامك لمستوى داخل المنصة، وليست شهادة رسمية من جهة حكومية أو دولية.'],
  ['الاشتراكات','المكتبة الحرة والمسار الأساسي مجانيان. أي اشتراك مميز يُفعّل بطلب منك وبعد اتفاق مباشر مع الإدارة، ولا تُسحب أي مبالغ تلقائيًا من المنصة.'],
  ['المحتوى والمصادر','الدروس والنصوص من تأليف المنصة، أو مبسّطة من مصادر ملكية عامة أو برخص مفتوحة مع ذكر المصدر تحت كل درس.'],
  ['التعديلات','قد نحدّث هذه الصفحة عند إضافة خدمات جديدة، ويظهر تاريخ آخر تحديث أعلاها.']]},
 en:{title:'Privacy & Terms of Use',updated:'Last updated',sections:[
  ['Who we are','"LEARN ENGLISH WITH Mr. ROBINHO" is an English-learning platform run by Moataz Fathy El-Kady. Contact, or any request about your data: robinhoreus11@gmail.com'],
  ['What we keep','When you create an account we keep your name, email, level and goal, lesson progress, points, the words and stories you save, your community posts and comments, and your bio and avatar if you add them. Your password is encrypted; nobody can see it, not even the admins.'],
  ['Where it is kept','Data is stored in a Supabase database in Europe (Frankfurt), with rules so that each student can only read their own data. Your browser also keeps a temporary copy on your device so pages open faster.'],
  ['AI and voice','When you use the AI tutor, the story studio or writing feedback, your text is sent to Google Gemini for the answer. When you record your voice for feedback or conversation, the recording is sent to Google Gemini to turn it into text. When natural voice plays, the English text is sent to Cloudflare to turn it into audio. We do not keep your voice recordings on our servers. Do not type or say sensitive personal information in these tools.'],
  ['What we do not do','We do not sell your data, show ads, or share your email for marketing. Other members see only your name, avatar, points and posts, never your email.'],
  ['Your rights','You can change your name, level and bio on the "Me" page. To delete your account and all its data, or to get a copy, email us at the address above and we will do it within 14 days.'],
  ['Backups','The admins take regular private backups of the database so data is not lost. Backups are not shared.'],
  ['Terms of use','The platform is for personal learning. Do not post offensive content, ads or other people\'s personal data in the community; admins may remove such content and suspend the account. AI answers are a help and can sometimes be wrong, so check important information. Certificates show that you completed a level on this platform; they are not an official government or international certificate.'],
  ['Subscriptions','The free library and the core path are free. Any premium plan is activated at your request after direct agreement with the admins; the platform never charges you automatically.'],
  ['Content and sources','Lessons and texts are written by the platform, or simplified from public-domain or openly licensed sources, with the source named under each lesson.'],
  ['Changes','We may update this page when new services are added; the date at the top shows the last update.']]}};
V.privacy=()=>{const L=LEGAL[LANG==='ar'?'ar':'en'];
 set(`<div class="card" style="max-width:760px;margin:0 auto"><h1>🔒 ${L.title}</h1><p class="xs mut">${L.updated}: ${LEGAL_DATE}</p>
 ${L.sections.map(([h,p])=>`<h3 class="mt">${esc(h)}</h3><p>${esc(p)}</p>`).join('')}</div>`)};

function legalFooter(){let f=$('#foot');if(!f){f=document.createElement('footer');f.id='foot';f.className='foot';$('#main').after(f)}
 f.innerHTML=`<a href="#privacy">${pick('الخصوصية والشروط','Privacy & Terms')}</a> · <span class="en">© ${new Date().getFullYear()} Mr. Robinho</span>`}
legalFooter();

/* ---------- admin: full backup ---------- */
const BK_KEY='rb_last_backup';
const _adminC=V.admin;V.admin=async(tab)=>{
 if(tab!=='backup'){await _adminC(tab);
  if((tab||'home')==='home'&&isAdmin()){const last=ls.get(BK_KEY,null);const days=last?Math.floor((Date.now()-new Date(last))/864e5):null;
   if(days===null||days>=7){const h=$('#main h1');h&&h.insertAdjacentHTML('afterend',`<div class="card mb" style="border-color:#f59e0b"><b>💾 ${pick('حان وقت النسخة الاحتياطية','Time for a backup')}</b><p class="sm">${days===null?pick('لم تأخذ نسخة احتياطية من هذا الجهاز بعد.','No backup taken from this device yet.'):pick(`آخر نسخة كانت منذ ${days} يومًا.`,`Last backup was ${days} days ago.`)} ${pick('اضغط الزر واحفظ الملف في Google Drive أو على جهازك.','Tap the button and keep the file in Google Drive or on your device.')}</p><a class="btn pri sm" href="#admin/backup">💾 ${pick('خذ نسخة الآن','Back up now')}</a></div>`)}}
  return}
 if(!isStaff())return go('path');
 await _adminC('home');const seg=$('#main .seg');$('#main').innerHTML='';
 const head=`<h1>🛠️ ${pick('لوحة الإدارة','Admin dashboard')}</h1>`;
 if(!isAdmin())return set(head+(seg?seg.outerHTML:'')+`<div class="card empty">${pick('للمدير فقط.','Admins only.')}</div>`);
 const last=ls.get(BK_KEY,null);
 set(head+(seg?seg.outerHTML:'')+`<div class="card" style="max-width:640px"><h2>💾 ${pick('نسخة احتياطية كاملة','Full backup')}</h2>
 <p>${pick('ينزّل ملفًا واحدًا فيه كل بيانات المنصة: الطلاب، والتقدم، والنقاط، والكلمات، والقصص، والمجتمع، والفعاليات، والشهادات، والإعدادات.','Downloads one file with all platform data: students, progress, points, words, stories, community, events, certificates and settings.')}</p>
 <ol class="sm"><li>${pick('اضغط الزر وانتظر حتى ينزل الملف.','Tap the button and wait for the file.')}</li><li>${pick('احفظ الملف في Google Drive أو على جهازك. الملف خاص، لا تشاركه مع أحد.','Keep the file in Google Drive or on your device. It is private; do not share it.')}</li><li>${pick('كرّرها مرة كل أسبوع، وستظهر لك رسالة تذكير.','Repeat weekly; a reminder will show.')}</li></ol>
 <button class="btn pri big" id="bkgo">⬇️ ${pick('نزّل النسخة الاحتياطية','Download backup')}</button>
 <p class="xs mut mt">${last?pick('آخر نسخة من هذا الجهاز: ','Last backup from this device: ')+new Date(last).toLocaleString():pick('لم تأخذ نسخة من هذا الجهاز بعد.','No backup from this device yet.')}</p></div>`);
 $('#bkgo').onclick=async e=>{const b=e.currentTarget;b.disabled=true;b.textContent='⏳ …';
  try{const data=await API.backup();const n=Object.values(data.tables||{}).reduce((a,x)=>a+(x?.length||0),0);
   const blob=new Blob([JSON.stringify(data,null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);
   a.download=`robinho-backup-${new Date().toISOString().slice(0,10)}.json`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
   ls.set(BK_KEY,new Date().toISOString());toast(pick(`تم ✓ — ${n} سجلًا`,`Done ✓ — ${n} records`));V.admin('backup')}
  catch(err){b.disabled=false;b.textContent='⬇️ '+pick('حاول مرة أخرى','Try again');toast(/admin_backup|function/i.test(String(err?.message))?pick('تحديث قاعدة البيانات 04 لم يُطبَّق بعد.','Database update 04 is missing.'):errMsg(err))}}};
