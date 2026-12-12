(()=>{let M=null,A=null,stopAt=0,btn=null;const load=()=>M||(M=fetch('../index.json?v=9').then(r=>r.json()).catch(()=>null));
function key(s){s=String(s).trim().replace(/\s+/g,' ').replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').toLowerCase();let h=0x811c9dc5;for(const b of new TextEncoder().encode(s)){h^=b;h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,'0')}
function off(){if(btn)btn.classList.remove('on');btn=null}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-say]');if(!b)return;const j=await load();const t=b.dataset.say;const m=j&&j.m[key(t)];
 if(A){A.pause();off()}
 if(!m){if('speechSynthesis' in window){const u=new SpeechSynthesisUtterance(t);u.lang='en-US';speechSynthesis.cancel();speechSynthesis.speak(u)}return}
 if(!A){A=new Audio();A.preload='auto';A.addEventListener('timeupdate',()=>{if(stopAt&&A.currentTime>=stopAt){A.pause();off()}})}
 const src='../'+j.f[m[0]];if(!A.src.endsWith(src.slice(2)))A.src=src;btn=b;b.classList.add('on');stopAt=m[2]/1000;
 const go=()=>{A.currentTime=m[1]/1000;A.play().catch(off)};if(A.readyState>=1)go();else A.addEventListener('loadedmetadata',go,{once:true})});
})();