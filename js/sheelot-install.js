// כפתור "הוספה למסך הבית". באנדרואיד נפתח חלון ההתקנה של הדפדפן, ובשאר המקרים מוצגים צעדים קצרים
(()=>{
const $=i=>document.getElementById(i),btn=$('inst'),how=$('how'),ua=navigator.userAgent,KEY='sheelot-installed';
const get=()=>{try{return localStorage.getItem(KEY)}catch{}},set=()=>{try{localStorage.setItem(KEY,'1')}catch{}};
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{});
if(/[?&]app=1\b/.test(location.search))set();
const alone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
// נפתח מהסמל של הכלי עצמו: אין צורך בכפתור
if(alone&&get()){btn.hidden=true;return}
const ios=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),android=/android/i.test(ua);
// דפדפן שנפתח בתוך פייסבוק או אינסטגרם לא יכול להוסיף סמל
const inapp=alone||/FBAN|FBAV|FB_IAB|Instagram|GSA\/|; wv\)/i.test(ua);
const steps=ios?[
  ...(inapp?['לוחצים על שלוש הנקודות ובוחרים לפתוח את הדף בדפדפן (Safari).']:[]),
  'לוחצים על כפתור השיתוף: ריבוע עם חץ למעלה. אם הוא לא מופיע, לוחצים קודם על שלוש הנקודות.',
  'גוללים ובוחרים "הוספה למסך הבית".','לוחצים "הוספה".']
 :android?[
  ...(inapp?['לוחצים על שלוש הנקודות ובוחרים לפתוח את הדף ב-Chrome.']:[]),
  'לוחצים על תפריט הדפדפן: שלוש נקודות או שלושה קווים.','בוחרים "הוספה למסך הבית" או "התקנת האפליקציה".','מאשרים.']
 :['פותחים את הדף בטלפון ולוחצים שם על אותו כפתור.','במחשב, ב-Chrome או ב-Edge: לוחצים על סמל ההתקנה בקצה שורת הכתובת.'];
let ev=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e});
addEventListener('appinstalled',()=>{set();btn.hidden=true});
btn.onclick=async()=>{
 if(ev&&!inapp){const e=ev;ev=null;e.prompt();return}
 $('howl').replaceChildren(...steps.map(t=>{const li=document.createElement('li');li.textContent=t;return li}));how.showModal()};
$('howx').onclick=()=>how.close();
how.onclick=e=>{if(e.target===how)how.close()};
})();
