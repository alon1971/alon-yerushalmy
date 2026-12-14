(()=>{
const hdr=document.querySelector('header.top'),nav=document.getElementById('nav'),btn=document.getElementById('menu');
const onScroll=()=>hdr&&hdr.classList.toggle('scrolled',window.scrollY>8);
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
if(btn&&nav){
  btn.addEventListener('click',()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',String(o));});
  nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}});
}
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{rootMargin:'0px 0px -8% 0px'}):null;
window.revealAll=()=>document.querySelectorAll('.reveal:not(.in)').forEach(el=>io?io.observe(el):el.classList.add('in'));
revealAll();
})();
(()=>{
const box=document.getElementById('install'),btn=document.getElementById('installBtn'),help=document.getElementById('installHelp');
const root=document.querySelector('link[rel=manifest]')?.href.replace(/manifest\.webmanifest$/,'');
if('serviceWorker' in navigator&&root)navigator.serviceWorker.register(root+'sw.js',{scope:root}).catch(()=>{});
if(!box||matchMedia('(display-mode: standalone)').matches||navigator.standalone)return;
let ev=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;box.hidden=false;});
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
if(ios){box.hidden=false;}
btn&&btn.addEventListener('click',async()=>{
  if(ev){ev.prompt();await ev.userChoice.catch(()=>{});ev=null;box.hidden=true;return;}
  help.hidden=false;
  help.textContent=ios?'באייפון: לוחצים על כפתור השיתוף (ריבוע עם חץ) ואז על ״הוספה למסך הבית״.':'בדפדפן Chrome או Edge: פותחים את תפריט הדפדפן ובוחרים ״התקנת האתר״ או ״הוספה למסך הבית״.';
});
window.addEventListener('appinstalled',()=>{box.hidden=true;});
})();
