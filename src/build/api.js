/* ===== data layer: Supabase in production, an in-memory mock only on localhost?mock=1 (for testing) ===== */
const SB_URL='https://pjwtwuuvilqkybgzzvod.supabase.co';
const SB_KEY='sb_publishable_Z8U9SBJiEk29cdy_eFI6Ww_VLPt8E2R'; // publishable key: safe in the browser, data is protected by row level security
const USE_MOCK=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&/[?&]mock=1/.test(location.search);

function makeSupabaseApi(){
 const sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'implicit'}});
 const chk=({data,error})=>{if(error)throw error;return data};
 const uid=async()=>{const {data}=await sb.auth.getSession();return data.session?.user?.id||null};
 return {
  kind:'supabase',
  onAuth:cb=>sb.auth.onAuthStateChange((ev,s)=>cb(ev,s?.user||null)),
  session:async()=>{const {data}=await sb.auth.getSession();return data.session?.user||null},
  signUp:async(email,password,name)=>{const r=await sb.auth.signUp({email,password,options:{data:{name},emailRedirectTo:location.origin+location.pathname}});if(r.error)throw r.error;if(r.data.user&&Array.isArray(r.data.user.identities)&&r.data.user.identities.length===0)throw new Error('User already registered');return {needConfirm:!r.data.session}},
  signIn:async(email,password)=>chk(await sb.auth.signInWithPassword({email,password})),
  signOut:async()=>{await sb.auth.signOut()},
  resetPassword:async email=>chk(await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname})),
  setPassword:async password=>chk(await sb.auth.updateUser({password})),
  profile:async()=>{const id=await uid();if(!id)return null;return chk(await sb.from('profiles').select('*').eq('id',id).maybeSingle())},
  updateProfile:async patch=>{const id=await uid();return chk(await sb.from('profiles').update(patch).eq('id',id).select().single())},
  progress:async()=>chk(await sb.from('progress').select('lesson_code,score,done_at')),
  saveProgress:async(code,score)=>{const id=await uid();return chk(await sb.from('progress').upsert({user_id:id,lesson_code:code,score,done_at:new Date().toISOString()}))},
  backup:async()=>chk(await sb.rpc('admin_backup')),
  award:async(reason,ref)=>{try{return chk(await sb.rpc('award_points',{p_reason:reason,p_ref:ref||''}))}catch(e){console.warn('award',e);return 0}},
  words:async()=>chk(await sb.from('words').select('*').order('created_at',{ascending:false})),
  saveWord:async(word,data,step,next)=>{const id=await uid();const row={user_id:id,word,data};if(step!=null){row.step=step;row.next_review=next}return chk(await sb.from('words').upsert(row))},
  delWord:async word=>chk(await sb.from('words').delete().eq('word',word)),
  stories:async()=>chk(await sb.from('stories').select('*').order('created_at',{ascending:false}).limit(30)),
  addStory:async(title,body,feedback)=>{const id=await uid();return chk(await sb.from('stories').insert({user_id:id,title,body,feedback}).select().single())},
  delStory:async sid=>chk(await sb.from('stories').delete().eq('id',sid)),
  posts:async()=>chk(await sb.from('posts').select('*').order('pinned',{ascending:false}).order('created_at',{ascending:false}).limit(40)),
  addPost:async body=>{const id=await uid();return chk(await sb.from('posts').insert({user_id:id,body}).select().single())},
  delPost:async pid=>chk(await sb.from('posts').delete().eq('id',pid)),
  pinPost:async(pid,v)=>chk(await sb.from('posts').update({pinned:v}).eq('id',pid)),
  comments:async pids=>pids.length?chk(await sb.from('comments').select('*').in('post_id',pids).order('created_at')):[],
  addComment:async(pid,body)=>{const id=await uid();return chk(await sb.from('comments').insert({post_id:pid,user_id:id,body}).select().single())},
  delComment:async cid=>chk(await sb.from('comments').delete().eq('id',cid)),
  names:async ids=>ids.length?chk(await sb.rpc('member_names',{ids})):[],
  leaderboard:async()=>chk(await sb.rpc('weekly_leaderboard')),
  events:async()=>chk(await sb.from('events').select('*').gte('starts_at',new Date(Date.now()-864e5).toISOString()).order('starts_at')),
  addEvent:async ev=>chk(await sb.from('events').insert(ev).select().single()),
  delEvent:async id=>chk(await sb.from('events').delete().eq('id',id)),
  myRsvps:async()=>chk(await sb.from('event_rsvps').select('event_id')),
  rsvp:async(eid,on)=>{const id=await uid();return on?chk(await sb.from('event_rsvps').upsert({event_id:eid,user_id:id})):chk(await sb.from('event_rsvps').delete().eq('event_id',eid))},
  lessons:async()=>chk(await sb.from('lessons').select('*')),
  saveLesson:async row=>{const id=await uid();return chk(await sb.from('lessons').upsert({...row,updated_at:new Date().toISOString(),updated_by:id}))},
  delLesson:async code=>chk(await sb.from('lessons').delete().eq('code',code)),
  myCerts:async()=>chk(await sb.from('certificates').select('*').order('issued_at')),
  verifyCert:async id=>{const d=chk(await sb.rpc('verify_certificate',{cert:id}));return d&&d[0]||null},
  adminOverview:async()=>chk(await sb.rpc('admin_overview')),
  adminStudents:async()=>chk(await sb.rpc('admin_students')),
  setPlan:async(u,plan,until)=>chk(await sb.rpc('admin_set_plan',{p_user:u,p_plan:plan,p_until:until||null})),
  setRole:async(u,role)=>chk(await sb.rpc('admin_set_role',{p_user:u,p_role:role})),
  issueCert:async(u,level,score)=>chk(await sb.rpc('issue_certificate',{p_user:u,p_level:level,p_score:score})),
  members:async()=>chk(await sb.rpc('members_list')),
  likes:async pids=>pids.length?chk(await sb.from('post_likes').select('post_id,user_id').in('post_id',pids)):[],
  like:async(pid,on)=>{const id=await uid();return on?chk(await sb.from('post_likes').upsert({post_id:pid,user_id:id})):chk(await sb.from('post_likes').delete().eq('post_id',pid).eq('user_id',id))},
  announcements:async()=>chk(await sb.from('announcements').select('*').order('created_at',{ascending:false}).limit(10)),
  addAnn:async body=>{const id=await uid();return chk(await sb.from('announcements').insert({body,created_by:id}))},
  delAnn:async aid=>chk(await sb.from('announcements').delete().eq('id',aid)),
  myRequest:async()=>{const id=await uid();return chk(await sb.from('upgrade_requests').select('*').eq('user_id',id).maybeSingle())},
  requestUpgrade:async note=>{const id=await uid();return chk(await sb.from('upgrade_requests').insert({user_id:id,note}))},
  adminRequests:async()=>chk(await sb.rpc('admin_requests')),
  setRequest:async(u,status)=>chk(await sb.from('upgrade_requests').update({status}).eq('user_id',u)),
  settings:async()=>chk(await sb.from('app_settings').select('*')),
  saveSetting:async(key,value)=>chk(await sb.from('app_settings').upsert({key,value,updated_at:new Date().toISOString()})),
 };
}

/* mock: mirrors the server rules closely enough to test the interface; never used on the real site */
function makeMockApi(){
 const K='rb_beta_mock';let D;try{D=JSON.parse(localStorage.getItem(K))}catch(e){}
 D=D||{users:[],session:null,profiles:{},progress:[],words:[],posts:[],comments:[],events:[],rsvps:[],lessons:[],log:[],certs:[]};
 const save=()=>localStorage.setItem(K,JSON.stringify(D));const id=()=>Math.random().toString(36).slice(2)+Date.now().toString(36);
 const me=()=>D.session;const prof=()=>D.profiles[me()];const staff=()=>['teacher','admin'].includes(prof()?.role);const admin=()=>prof()?.role==='admin';
 const need=()=>{if(!me())throw new Error('not signed in')};const cbs=[];const fire=ev=>cbs.forEach(f=>f(ev,me()?{id:me(),email:D.users.find(u=>u.id===me())?.email}:null));
 const PTS={lesson:10,reading:8,listening:5,story:5,speaking:8,exercises:5,word:1,unit_test:15,level_test:20,placement:10,post:5,comment:2};
 const today=()=>new Date().toISOString().slice(0,10);const P=x=>Promise.resolve(JSON.parse(JSON.stringify(x)));
 return {kind:'mock',
  onAuth:cb=>{cbs.push(cb)},
  session:async()=>me()?{id:me(),email:D.users.find(u=>u.id===me()).email}:null,
  signUp:async(email,password,name)=>{if(D.users.find(u=>u.email===email.toLowerCase()))throw new Error('User already registered');if(password.length<6)throw new Error('Password should be at least 6 characters');const u={id:id(),email:email.toLowerCase(),password};D.users.push(u);
   D.profiles[u.id]={id:u.id,name,role:u.email==='robinhoreus11@gmail.com'?'admin':'student',level:'A2',goal:null,daily_minutes:20,plan:'free',points:0,streak:0,last_active:null,bio:'',avatar:'',created_at:new Date().toISOString()};D.session=u.id;save();fire('SIGNED_IN');return {needConfirm:false}},
  signIn:async(email,password)=>{const u=D.users.find(u=>u.email===email.toLowerCase()&&u.password===password);if(!u)throw new Error('Invalid login credentials');D.session=u.id;save();fire('SIGNED_IN')},
  signOut:async()=>{D.session=null;save();fire('SIGNED_OUT')},
  resetPassword:async()=>{},setPassword:async()=>{},
  profile:async()=>me()?P(prof()):null,
  updateProfile:async patch=>{need();for(const k of ['role','plan','pro_until','points','streak','last_active'])if(k in patch&&!admin()&&patch[k]!==prof()[k])throw new Error('not allowed');Object.assign(prof(),patch);save();return P(prof())},
  progress:async()=>P(D.progress.filter(p=>p.user_id===me())),
  saveProgress:async(code,score)=>{need();D.progress=D.progress.filter(p=>!(p.user_id===me()&&p.lesson_code===code));D.progress.push({user_id:me(),lesson_code:code,score,done_at:new Date().toISOString()});save()},
  backup:async()=>{need();return {backup_at:new Date().toISOString(),tables:JSON.parse(JSON.stringify(D))}},
  award:async(reason,ref)=>{need();const v=PTS[reason]||0;if(!v||D.log.find(l=>l.user_id===me()&&l.reason===reason&&l.ref===(ref||'')))return 0;D.log.push({user_id:me(),pts:v,reason,ref:ref||'',created_at:new Date().toISOString()});const p=prof();p.points+=v;
   const y=new Date(Date.now()-864e5).toISOString().slice(0,10);p.streak=p.last_active===today()?p.streak:p.last_active===y?p.streak+1:1;p.last_active=today();save();return v},
  words:async()=>P(D.words.filter(w=>w.user_id===me())),
  saveWord:async(word,data,step,next)=>{need();let w=D.words.find(x=>x.user_id===me()&&x.word===word);if(!w){w={user_id:me(),word,data,step:0,next_review:new Date(Date.now()+864e5).toISOString().slice(0,10),created_at:new Date().toISOString()};D.words.unshift(w)}w.data=data;if(step!=null){w.step=step;w.next_review=next}save()},
  delWord:async word=>{D.words=D.words.filter(w=>!(w.user_id===me()&&w.word===word));save()},
  stories:async()=>P((D.stories||[]).filter(x=>x.user_id===me())),
  addStory:async(title,body,feedback)=>{need();D.stories=D.stories||[];const x={id:id(),user_id:me(),title,body,feedback,created_at:new Date().toISOString()};D.stories.unshift(x);save();return P(x)},
  delStory:async sid=>{D.stories=(D.stories||[]).filter(x=>x.id!==sid);save()},
  posts:async()=>{need();return P([...D.posts].sort((a,b)=>(b.pinned-a.pinned)||b.created_at.localeCompare(a.created_at)))},
  addPost:async body=>{need();const p={id:id(),user_id:me(),body,pinned:false,created_at:new Date().toISOString()};D.posts.push(p);save();return P(p)},
  delPost:async pid=>{const p=D.posts.find(p=>p.id===pid);if(p&&(p.user_id===me()||staff()))D.posts=D.posts.filter(x=>x!==p);save()},
  pinPost:async(pid,v)=>{if(!staff())throw new Error('not allowed');D.posts.find(p=>p.id===pid).pinned=v;save()},
  comments:async pids=>P(D.comments.filter(c=>pids.includes(c.post_id))),
  addComment:async(pid,body)=>{need();const c={id:id(),post_id:pid,user_id:me(),body,created_at:new Date().toISOString()};D.comments.push(c);save();return P(c)},
  delComment:async cid=>{D.comments=D.comments.filter(c=>!(c.id===cid&&(c.user_id===me()||staff())));save()},
  names:async ids=>P(ids.map(i=>D.profiles[i]).filter(Boolean).map(p=>({id:p.id,name:p.name,avatar_url:null,role:p.role,avatar:p.avatar||''}))),
  leaderboard:async()=>{const m={};D.log.forEach(l=>{m[l.user_id]=(m[l.user_id]||0)+l.pts});return P(Object.entries(m).map(([u,pts])=>({name:D.profiles[u]?.name,avatar_url:null,pts})).sort((a,b)=>b.pts-a.pts))},
  events:async()=>P([...D.events].sort((a,b)=>a.starts_at.localeCompare(b.starts_at))),
  addEvent:async ev=>{if(!staff())throw new Error('not allowed');const e={id:id(),...ev,created_at:new Date().toISOString()};D.events.push(e);save();return P(e)},
  delEvent:async eid=>{if(!staff())throw new Error('not allowed');D.events=D.events.filter(e=>e.id!==eid);save()},
  myRsvps:async()=>P(D.rsvps.filter(r=>r.user_id===me()).map(r=>({event_id:r.event_id}))),
  rsvp:async(eid,on)=>{need();D.rsvps=D.rsvps.filter(r=>!(r.user_id===me()&&r.event_id===eid));if(on)D.rsvps.push({event_id:eid,user_id:me()});save()},
  lessons:async()=>P(D.lessons.filter(l=>l.published||staff())),
  saveLesson:async row=>{if(!staff())throw new Error('not allowed');D.lessons=D.lessons.filter(l=>l.code!==row.code);D.lessons.push(row);save()},
  delLesson:async code=>{if(!staff())throw new Error('not allowed');D.lessons=D.lessons.filter(l=>l.code!==code);save()},
  myCerts:async()=>P(D.certs.filter(c=>c.user_id===me())),
  verifyCert:async cid=>{const c=D.certs.find(c=>c.id===cid);return c?{name:D.profiles[c.user_id].name,level:c.level,issued_at:c.issued_at}:null},
  adminOverview:async()=>{if(!staff())throw new Error('not allowed');const ps=Object.values(D.profiles);const by={};ps.forEach(p=>by[p.level]=(by[p.level]||0)+1);return {students:ps.length,active_today:ps.filter(p=>p.last_active===today()).length,active_week:new Set(D.log.map(l=>l.user_id)).size,pro:ps.filter(p=>p.plan==='pro').length,lessons_done:D.progress.length,by_level:by}},
  adminStudents:async()=>{if(!staff())throw new Error('not allowed');return P(Object.values(D.profiles).map(p=>({...p,email:D.users.find(u=>u.id===p.id)?.email,lessons:D.progress.filter(g=>g.user_id===p.id).length})))},
  setPlan:async(u,plan,until)=>{if(!admin())throw new Error('not allowed');D.profiles[u].plan=plan;D.profiles[u].pro_until=until;save()},
  setRole:async(u,role)=>{if(!admin())throw new Error('not allowed');if(u===me())throw new Error('cannot change your own role');D.profiles[u].role=role;save()},
  issueCert:async(u,level,score)=>{if(!staff())throw new Error('not allowed');let c=D.certs.find(c=>c.user_id===u&&c.level===level);if(!c){c={id:id(),user_id:u,level,score,issued_at:new Date().toISOString()};D.certs.push(c)}else c.score=Math.max(c.score||0,score||0);save();return c.id},
  members:async()=>{need();return P(Object.values(D.profiles).map(p=>({id:p.id,name:p.name,avatar:p.avatar||'',role:p.role,level:p.level,points:p.points,streak:p.streak,bio:p.bio||'',created_at:p.created_at})).sort((a,b)=>b.points-a.points))},
  likes:async pids=>P((D.likes||[]).filter(l=>pids.includes(l.post_id))),
  like:async(pid,on)=>{need();D.likes=(D.likes||[]).filter(l=>!(l.post_id===pid&&l.user_id===me()));if(on)D.likes.push({post_id:pid,user_id:me()});save()},
  announcements:async()=>P([...(D.ann||[])].sort((a,b)=>b.created_at.localeCompare(a.created_at))),
  addAnn:async body=>{if(!staff())throw new Error('not allowed');D.ann=D.ann||[];D.ann.push({id:id(),body,created_at:new Date().toISOString()});save()},
  delAnn:async aid=>{if(!staff())throw new Error('not allowed');D.ann=(D.ann||[]).filter(a=>a.id!==aid);save()},
  myRequest:async()=>P((D.req||[]).find(r=>r.user_id===me())||null),
  requestUpgrade:async note=>{need();D.req=D.req||[];if(D.req.find(r=>r.user_id===me()))throw new Error('duplicate key');D.req.push({user_id:me(),note,status:'pending',created_at:new Date().toISOString()});save()},
  adminRequests:async()=>{if(!staff())throw new Error('not allowed');return P((D.req||[]).map(r=>({...r,name:D.profiles[r.user_id]?.name,email:D.users.find(u=>u.id===r.user_id)?.email})))},
  setRequest:async(u,status)=>{if(!admin())throw new Error('not allowed');const r=(D.req||[]).find(r=>r.user_id===u);if(r)r.status=status;save()},
  settings:async()=>P(Object.entries(D.settings||{}).map(([key,value])=>({key,value}))),
  saveSetting:async(key,value)=>{if(!admin())throw new Error('not allowed');D.settings=D.settings||{};D.settings[key]=value;save()},
 };
}
const API=USE_MOCK?makeMockApi():makeSupabaseApi();
