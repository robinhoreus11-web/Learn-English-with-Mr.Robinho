'use strict';
(()=>{
 const root=document.documentElement;
 const key='rb.books.theme.v1';
 let mode='light';try{mode=localStorage.getItem(key)==='dark'?'dark':'light'}catch{}
 root.dataset.bookTheme=mode;
 document.addEventListener('DOMContentLoaded',()=>{
  const button=document.getElementById('book-theme');
  if(!button)return;
  const labels={ar:['الوضع الداكن','الوضع الفاتح'],bn:['ডার্ক মোড','লাইট মোড'],hi:['डार्क मोड','लाइट मोड']};
  const [dark,light]=labels[root.lang]||labels.ar;
  function render(){button.setAttribute('aria-pressed',String(mode==='dark'));button.setAttribute('aria-label',dark);button.title=mode==='dark'?light:dark}
  render();
  button.addEventListener('click',()=>{mode=mode==='dark'?'light':'dark';root.dataset.bookTheme=mode;try{localStorage.setItem(key,mode)}catch{}render()});
 });
})();
