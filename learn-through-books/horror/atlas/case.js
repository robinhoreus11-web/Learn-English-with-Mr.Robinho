'use strict';
(() => {
  const by = id => document.getElementById(id);
  const book = window.ATLAS || {};
  const scenes = [
    { p:1, q:'Which detail can help the friends recognise this exact place later?', opts:['The mountain looks close.','The stream crosses a flat white stone.','Ilyas holds the map upside down.'], ok:1,
      ev:'At the fork, a thin stream crossed a flat white stone.', why:'The stone and water mark this fork. The shape of the mountain alone does not tell them which turn they took.',
      hint:'دور على علامة ثابتة في المكان، مش حاجة حد من الأصحاب كان بيعملها.',
      task:'Your friend is cycling to a café. Give them a landmark and explain what to do if they lose their way.',
      model:'If you lose your way, go back to the bridge. The café is the first place on your left after the bridge.' },
    { p:3, q:'What happens as the canvas falls behind the friends?', opts:['Everyone starts to laugh.','The old man drinks his tea.','The mountain wind stops at once.'], ok:2,
      ev:'The mountain wind stopped instantly.', why:'The sudden loss of sound is something they can observe. It feels strange, but it does not by itself explain who the woman is.',
      hint:'المشهد فيه كلام وأصوات. ركّز على إيه اللي اتغيّر لما مدخل الخيمة اتقفل.',
      task:'The bus is full and someone is carrying a large bag. Politely ask people to make room for them.',
      model:'Could we make room for this passenger and their bag, please? We can move a little closer together.' },
    { p:5, q:'Which observation is Hiba actually able to make?', opts:['A man appears on the phone screen while the chair looks empty without it.','The phone shows exactly what will happen next.','Ilyas knows the man in the pale coat.'], ok:0,
      ev:'When Hiba lowered the phone, the chair was empty again.', why:'Hiba can compare what the screen shows with what she sees directly. She cannot yet say why they are different.',
      hint:'فرّق بين حاجة هبة شافتها وحاجة لسه محدّش يقدر يثبتها.',
      task:'A friend wants to buy a ticket, but you think the date is wrong. Ask them to look twice before they pay.',
      model:'Look twice before you pay: I think the ticket says Thursday, not Friday.' },
    { p:8, q:'Which detail supports Ryan’s claim that the door keeps returning them to the same room?', opts:['The night air feels cold.','Ilyas lifts one flap and comes back through another beside Ryan.','Hiba is holding Salma’s hand.'], ok:1,
      ev:'Ilyas came out of it, running toward the table.', why:'Ryan watches which way Ilyas goes and where he comes out. The return to the table matters more than the cold air.',
      hint:'آخِر محاولة لإلياس فيها رايان شايف الناحيتين. فين انتهت؟',
      task:'You and a friend have checked the same three shops twice. Use “going round in circles” and propose something different.',
      model:'We’re going round in circles. Let’s call the shop before we walk to the next branch.' },
    { p:10, q:'Why does Ryan ask Hiba to keep the hostess talking?', opts:['He wants to learn how to make the tea.','He is trying to distract Hiba from the glass.','He needs extra time to use the phone without being noticed.'], ok:2,
      ev:'Under the table, Ryan dragged his thumb across the phone screen.', why:'The question about tea keeps attention above the table while Ryan acts below it.',
      hint:'دور على الحاجتين اللي حصلوا في نفس اللحظة، فوق الترابيزة وتحتها.',
      task:'Your group is waiting for a colleague to join a call. Explain how you’ll stall for time without misleading anyone.',
      model:'I’ll stall for time by asking the group to share their first ideas while we wait for Mina.' },
    { p:11, q:'What gives the real stream away?', opts:['There are two quick splashes, then a slow one.','The third splash comes sooner than the first two.','It sounds louder than every other sound.'], ok:0,
      ev:'Its third splash came too soon.', why:'The copy has a third splash, but its timing is wrong. The real recording leaves a longer pause before the third.',
      hint:'المهم هنا مش عدد الخبطات بس. استنى واسمع المسافة بين التانية والتالتة.',
      task:'You cannot tell whether a caller said “fifteen” or “fifty”. Use “play it back” and say what you’ll listen for.',
      model:'Can you play it back? I want to listen for the last sound before I write down the number.' },
    { p:13, q:'Which detail shows that Ryan calls Bashir from outside rather than from the tent?', opts:['Bashir says his name.','Cold rain reaches Ryan before he calls.','A silver object falls into the stream afterwards.'], ok:1,
      ev:'A cold rain caught his face.', why:'The rain arrives after Ryan crosses and before he calls. The object falls later, so it cannot tell Bashir when to follow the voice.',
      hint:'رتّب الأحداث: عبور، علامة إنه برّه، وبعدها النداء.',
      task:'A few people need to carry boxes through a narrow doorway. Use “hold the way open” to ask a teammate to help.',
      model:'Could you hold the way open for us? We’ll bring the boxes through one at a time.' },
    { p:15, q:'Which detail is new when Ryan replays the recording at the end?', opts:['The recorder catches the friends near the fork.','Ryan hears water in the background.','He hears Bashir in a gap he remembers as silent.'], ok:2,
      ev:"This time, those seconds weren't silent.", why:'The old road sounds are still there. Bashir’s voice in the gap is new; the passage does not explain exactly how it got there.',
      hint:'قارن بين التسجيل زي ما رايان فاكره والتسجيل زي ما سمعه في آخر صفحة.',
      task:'A coworker hears you talking through a meeting-room door. Use “from the other side” to clarify which room you are in.',
      model:'You’re hearing me from the other side of the door. I’m in the small meeting room, not the hall.' }
  ];
  if (!Array.isArray(book.pages) || book.pages.length !== 15 || scenes.some(s => !book.pages[s.p-1]?.paragraphs?.some(a => a.text.includes(s.ev)))) {
    by('missing').hidden = false; return;
  }
  const key = 'mr-robinho-atlas-case-v1';
  let state = {}, saving = true, active, choice = null;
  try { state = JSON.parse(localStorage.getItem(key)||'{}') || {}; } catch { saving = false; }
  if (typeof state !== 'object' || Array.isArray(state)) state = {};
  const txt=(id,v)=>{by(id).textContent=v;};
  const el=(tag,value)=>{const n=document.createElement(tag); if(value!==undefined)n.textContent=value; return n;};
  const ar=n=>n.toLocaleString('ar-EG');
  const entry=s=>state[s.p] && typeof state[s.p]==='object' ? state[s.p] : {};
  const write=(s,update)=>{
    state[s.p]={...entry(s),...update};
    try { localStorage.setItem(key,JSON.stringify(state)); saving=true; } catch { saving=false; }
  };
  const player=by('replay');
  const stop=()=>{
    player.pause();
    if(player.getAttribute('src')){player.removeAttribute('src');player.load();}
  };
  function progress(){
    const n=scenes.filter(s=>entry(s).correct===true).length;
    txt('progress',`دلوقتي عندك ${ar(n)} من ${ar(scenes.length)} أدلّة.`);
  }
  function renderNav(){
    for(const button of by('checkpoints').children) {
      const s=scenes[Number(button.dataset.i)];
      const mark=entry(s).correct===true?' · ✓':s.p!==1 && entry(s).unlocked!==true?' · مقفول':'';
      button.textContent=`ص ${ar(s.p)}${mark}`;
      if(s===active) button.setAttribute('aria-current','true'); else button.removeAttribute('aria-current');
    }
  }
  function practice(){
    const scene=active, p=book.pages[scene.p-1], prev=entry(scene);
    by('practice').hidden=false;
    txt('task',scene.task);
    by('response').value=typeof prev.response==='string'?prev.response.slice(0,900):'';
    txt('save-note',prev.response?(saving?'الرد محفوظ هنا على جهازك.':'الرد موجود مؤقتًا في الصفحة بس.'):'');
    by('example').hidden=true;
    by('example-btn').setAttribute('aria-expanded','false');
    txt('example',scene.model);
    by('coach').open=false;
    txt('copy-status','');
    by('prompt').value=[
      'I am reading The Fifth Guest (B1–B2). Coach me in simple English. Use only the passage below. Do not invent clues or refer to later scenes.',
      `Target phrase: "${p.phrase}". Ask me for a short everyday reply. Wait for my answer, then suggest one natural improvement and ask me to try again.`,
      `Reviewed passage, page ${scene.p}:\n`+p.paragraphs.map(a=>a.text).join('\n')
    ].join('\n\n');
  }
  function evaluate(i) {
    const s=active, next=i===s.ok;
    if(!next){
      by('feedback').hidden=false;
      txt('feedback','Try again. Pick the detail you can support from this page.');
      return;
    }
    write(s,{correct:true});
    by('feedback').replaceChildren(el('strong','Evidence from this page'),el('blockquote',s.ev),el('p',s.why));
    by('feedback').hidden=false;
    practice();progress();renderNav();
  }
  function show(s){
    active=s;choice=null;stop();renderNav();
    const unlocked=s.p===1||entry(s).unlocked===true;
    by('locked').hidden=unlocked;by('scene').hidden=!unlocked;
    if(!unlocked){
      txt('locked-detail',`المشهد فيه تفاصيل من صفحة ${ar(s.p)}. افتحه بس لو وصلت لها.`);return;
    }
    const p=book.pages[s.p-1];
    txt('page-label',`دليل من صفحة ${ar(s.p)}`);
    txt('scene-title',p.title);
    by('passage').replaceChildren(...p.paragraphs.map(a=>el('p',a.text)));
    by('passage').parentElement.open=false;
    by('help').open=false;
    txt('hint',s.hint);
    txt('question',s.q);
    by('choices').replaceChildren(...s.opts.map((option,i)=>{
      const lab=el('label'),radio=el('input');
      lab.className='choice';radio.type='radio';radio.name='evidence';radio.value=i;
      radio.required=true;
      radio.addEventListener('change',()=>{choice=i;});
      lab.append(radio,el('span',option));return lab;
    }));
    by('feedback').hidden=true;
    by('practice').hidden=true;
    if(entry(s).correct===true){
      by('feedback').replaceChildren(el('strong','Saved evidence'),el('blockquote',s.ev),el('p',s.why));
      by('feedback').hidden=false;practice();
    }
    const path=book.audioPages?.[s.p]?.mixed;
    const available=typeof path==='string' && /^audio\/[A-Za-z0-9_-]+\.mp3$/.test(path);
    by('audio-wrap').hidden=!available;
    txt('audio-status','');
    if(available)player.src=path;
  }
  by('checkpoints').replaceChildren(...scenes.map((s,i)=>{
    const b=el('button');b.type='button';b.dataset.i=i;
    b.addEventListener('click',()=>show(s));return b;
  }));
  by('checkpoints').hidden=false;
  by('unlock').addEventListener('click',()=>{write(active,{unlocked:true});show(active);by('scene-title').tabIndex=-1;by('scene-title').focus();});
  by('evidence-form').addEventListener('submit',e=>{e.preventDefault();if(choice!==null)evaluate(choice);});
  player.addEventListener('error',()=>{if(!by('audio-wrap').hidden && player.getAttribute('src'))txt('audio-status','الصوت ما اشتغلش. افتح نص الصفحة عشان تكمّل.');});
  addEventListener('pagehide',()=>player.pause());
  document.addEventListener('visibilitychange',()=>{if(document.hidden)player.pause();});
  by('response').addEventListener('input',e=>{
    write(active,{response:e.target.value.slice(0,900)});
    txt('save-note',saving?'الرد محفوظ هنا على جهازك.':'الرد موجود مؤقتًا في الصفحة بس.');
  });
  by('example-btn').addEventListener('click',()=>{
    by('example').hidden=false;
    by('example-btn').setAttribute('aria-expanded','true');
  });
  by('copy').addEventListener('click',async ()=>{
    const b=by('prompt'),s=active;
    try {await navigator.clipboard.writeText(b.value);if(s===active)txt('copy-status','اتنسخ.');}
    catch {if(s===active){b.focus();b.select();txt('copy-status','حدّد ونسّخ النص من الخانة.');}}
  });
  progress();show(scenes[0]);
})();
