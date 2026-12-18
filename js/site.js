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
const IK='a2hs-installed';
if(/[?&]app=1\b/.test(location.search))localStorage.setItem(IK,'1');
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(!root||(standalone&&localStorage.getItem(IK)))return;
const ua=navigator.userAgent,inapp=standalone||/FBAN|FBAV|Instagram|GSA\/|; wv\)/i.test(ua),ios=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),android=/android/i.test(ua),mobile=ios||android||matchMedia('(max-width:820px)').matches;
let ev=null;
const steps=()=>ios?(/crios|fxios/i.test(ua)?'<li>לוחצים על כפתור השיתוף <b>⬆︎</b> בשורת הכתובת</li><li>בוחרים <b>״הוספה למסך הבית״</b></li><li>לוחצים <b>״הוסף״</b></li>':'<li>לוחצים למטה על כפתור השיתוף <b>⬆︎</b> (ריבוע עם חץ)</li><li>גוללים ובוחרים <b>״הוספה למסך הבית״</b></li><li>לוחצים <b>״הוסף״</b> בפינה</li>'):android?(inapp?'<li>לוחצים על שלוש הנקודות <b>⋮</b> למעלה ובוחרים <b>״פתיחה ב־Chrome״</b></li><li>ב־Chrome לוחצים שוב על <b>⋮</b> ובוחרים <b>״הוספה למסך הבית״</b></li><li>מאשרים</li>':'<li>לוחצים על שלוש הנקודות <b>⋮</b> בפינה העליונה</li><li>בוחרים <b>״הוספה למסך הבית״</b> או <b>״התקנת אפליקציה״</b></li><li>מאשרים</li>'):'<li>בשורת הכתובת של Chrome או Edge לוחצים על סמל ההתקנה <b>⊕</b></li><li>או בתפריט הדפדפן בוחרים <b>״התקנת האתר״</b></li>';
let sheet=null;
const showSheet=()=>{
  if(!sheet){sheet=document.createElement('div');sheet.className='a2hs-sheet';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-label','הוספה למסך הבית');
    sheet.innerHTML='<div class="a2hs-card"><button type="button" class="a2hs-x" aria-label="סגירה">×</button><img src="'+root+'icons/icon-192.png" alt="" width="56" height="56"><h3>האתר כאפליקציה בטלפון</h3><p>כך תוכלו לפתוח אותו בלחיצה אחת, כמו כל אפליקציה:</p><ol>'+steps()+'</ol></div>';
    sheet.addEventListener('click',e=>{if(e.target===sheet||e.target.closest('.a2hs-x'))sheet.hidden=true;});document.body.appendChild(sheet);}
  sheet.hidden=false;
};
const go=async()=>{if(ev&&!inapp){ev.prompt();await ev.userChoice.catch(()=>{});ev=null;return;}showSheet();};
if(box){box.hidden=false;btn&&btn.addEventListener('click',go);if(help)help.hidden=true;}
let fab=null;const KEY='a2hs-hide-until';
const showFab=()=>{
  if(fab||Number(localStorage.getItem(KEY)||0)>Date.now())return;
  fab=document.createElement('div');fab.className='a2hs-fab';
  fab.innerHTML='<button type="button" class="a2hs-go">📲 להוסיף את האתר למסך הבית</button><button type="button" class="a2hs-close" aria-label="לא עכשיו">×</button>';
  fab.querySelector('.a2hs-go').addEventListener('click',go);
  fab.querySelector('.a2hs-close').addEventListener('click',()=>{localStorage.setItem(KEY,String(Date.now()+14*864e5));fab.remove();});
  document.body.appendChild(fab);
};
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;showFab();});
setTimeout(showFab,1500);
window.addEventListener('appinstalled',()=>{localStorage.setItem(IK,'1');fab&&fab.remove();box&&(box.hidden=true);});
})();
(()=>{
/* Count newsletter sign-ups in Google Analytics: when a MailerLite form shows its success message, send a sign_up event once */
let sent=false;
document.addEventListener('submit',e=>{
  const box=e.target.closest&&e.target.closest('.ml-form-embedContainer');
  if(!box||sent)return;
  let n=0;const t=setInterval(()=>{
    const ok=box.querySelector('.ml-form-successBody');
    if(ok&&getComputedStyle(ok).display!=='none'){
      clearInterval(t);if(sent)return;sent=true;
      window.gtag&&gtag('event','sign_up',{method:'newsletter'});
    }else if(++n>60)clearInterval(t);
  },500);
},true);
})();
