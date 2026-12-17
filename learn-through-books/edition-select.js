'use strict';
(()=>{
 const all=window.PilotBooks||{};
 const id=new URLSearchParams(location.search).get('book');
 window.ActiveReadingEdition=Object.hasOwn(all,id)?all[id]:null;
 const edition=window.ActiveReadingEdition, cover=document.getElementById('cover');
 if(!edition||!cover)return;
 document.title=edition.title+' | تعلّم عن طريق الكتب';
 document.body.classList.add('ready-edition');
 document.querySelector('.book-study-links').setAttribute('aria-label','شرح كتاب '+edition.ar);
 const headings=cover.querySelector('.cover-copy');
 headings.querySelector('h2').textContent=edition.ar;
 headings.querySelector('.tag').textContent=edition.level+' · '+edition.pages.length.toLocaleString('ar-EG')+' صفحات · نسخة تعليمية قصيرة';
 headings.querySelector('p').textContent=edition.pitch;
 const buttons=cover.querySelector('#openCover');buttons.setAttribute('aria-label','افتح كتاب '+edition.ar);
 for(const board of [buttons,document.querySelector('.opening-tome .front-board')]){
  const img=board.querySelector('img');img.src='book-art/'+edition.id+'.webp';img.width=600;img.height=600;
  const t=board.querySelector('.book-type');t.querySelector('strong').textContent=edition.title;t.querySelector('small:last-child').textContent=edition.author;
 }
 document.querySelectorAll('.book-study-links a').forEach(a=>{const u=new URL(a.href);u.searchParams.set('book',edition.id);a.href=u});
})();
