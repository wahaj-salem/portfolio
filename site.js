/* instant language switch between the Arabic and English versions of a page */
(function(){
  try{localStorage.setItem('lang',document.documentElement.lang==='en'?'en':'ar')}catch(e){}
  var p=document.querySelector('a.langpill');if(!p)return;
  var href=p.getAttribute('href');
  try{var pf=document.createElement('link');pf.rel='prefetch';pf.href=href;document.head.appendChild(pf)}catch(e){}
  try{var y=sessionStorage.getItem('scrollY');if(y!==null){sessionStorage.removeItem('scrollY');history.scrollRestoration='manual';addEventListener('load',function(){scrollTo(0,+y)});scrollTo(0,+y)}}catch(e){}
  p.addEventListener('click',function(e){
    if(e.metaKey||e.ctrlKey||e.shiftKey)return;
    e.preventDefault();
    try{sessionStorage.setItem('scrollY',String(scrollY));localStorage.setItem('lang',/-en\.html/.test(href)?'en':'ar')}catch(x){}
    location.replace(href);
  });
})();
