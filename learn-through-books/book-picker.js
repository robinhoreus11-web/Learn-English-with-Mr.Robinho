'use strict';
(()=>{
 const $=id=>document.getElementById(id), ready=window.PilotBooks||{}, books=window.FreeBookCatalog.filter(x=>Object.hasOwn(ready,x.id)).map(x=>({...x,title:ready[x.id].title,author:ready[x.id].author}));
 const dialog=$('book-picker'), grid=$('picker-books');
 const active=window.ActiveReadingEdition;
 let lvl='all',lastOpened=null;
 function art(book){
  const frame=document.createElement('span');frame.className='book-object';
  const cover=document.createElement('span');cover.className='cover-sheet';
  const img=document.createElement('img');img.src='book-art/'+book.id+'.webp';img.alt='';img.width=240;img.height=330;img.loading='lazy';cover.append(img);
  const title=document.createElement('span');title.className='cover-heading';title.dir='ltr';title.lang='en';
  const mark=document.createElement('small');mark.textContent='ROBINHO BOOKSHELF';
  const name=document.createElement('strong');name.textContent=book.title;if(book.title.length>43)title.classList.add('long-title');title.append(mark,name);
  const author=document.createElement('span');author.className='cover-author';author.dir='ltr';author.lang='en';author.textContent=book.author;cover.append(title,author);
  frame.append(cover);return frame;
 }
 function choose(book){
  const u=new URL(location.href);
  if(book)u.searchParams.set('book',book.id);else u.searchParams.delete('book');
  if((active?.id??null)===(book?.id?String(book.id):null)){dialog.close('select');lastOpened?.focus({preventScroll:true});return}
  $('voice').pause();location.assign(u.href);
 }
 function render(){
  grid.replaceChildren();
  const titles=books.filter(x=>lvl==='all'||x.level===lvl);
  for(const book of titles){
   const card=document.createElement('article');card.className='catalog-card';
   const button=document.createElement('button');button.className='catalog-book';button.type='button';
   button.setAttribute('aria-label','اختار '+book.title);
   button.setAttribute('aria-pressed',String(active?.id===String(book.id)));button.append(art(book));button.onclick=()=>choose(book);
   const caption=document.createElement('div');caption.className='card-meta';
   const level=document.createElement('b'),theme=document.createElement('span');level.textContent=book.level;theme.textContent=book.theme;
   caption.append(level,theme);card.append(button,caption);grid.append(card);
  }
  $('picker-count').textContent=titles.length.toLocaleString('ar-EG')+' كتاب';
  dialog.querySelectorAll('[data-picker-level]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.pickerLevel===lvl)));
 }
 $('pick-book').onclick=()=>{lastOpened=document.activeElement;dialog.returnValue='';render();dialog.showModal();dialog.scrollTop=0};
 for(const btn of dialog.querySelectorAll('[data-picker-level]'))btn.onclick=()=>{lvl=btn.dataset.pickerLevel;render()};
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 dialog.addEventListener('close',()=>{if(dialog.returnValue!=='select')lastOpened?.focus({preventScroll:true})});
 $('picker-harbor').onclick=()=>choose(null);
})();
