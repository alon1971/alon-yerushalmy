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
// דפדפן שנפתח בתוך פייסבוק או אינסטגרם, או האפליקציה של האתר עצמו (היא פותחת גם את הדף הזה), לא יכולים להוסיף סמל
const inapp=alone||/FBAN|FBAV|FB_IAB|Instagram|GSA\/|; wv\)/i.test(ua),here=location.host+location.pathname;
const add='בוחרים "הוספה למסך הבית" ומאשרים.';
const steps=ios?[...(inapp?['פותחים את הדף ב-Safari.']:[]),'לוחצים על כפתור השיתוף: ריבוע עם חץ למעלה. אם הוא לא מופיע, לוחצים קודם על שלוש הנקודות.',add]
 :android?(inapp?[]:[/SamsungBrowser/i.test(ua)?'לוחצים על שלושת הקווים בתחתית המסך.':'לוחצים על שלוש הנקודות בראש המסך.',/[?&]install=1\b/.test(location.search)?'בוחרים "הוספה למסך הבית". אם מוצעת בחירה, בוחרים "יצירת קיצור דרך", ומאשרים.':add])
 :['פותחים את הדף בטלפון ולוחצים שם על אותו כפתור.','במחשב, ב-Chrome או ב-Edge: לוחצים על סמל ההתקנה בקצה שורת הכתובת.'];
let ev=null,got=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;got?.()});
const list=a=>$('howl').replaceChildren(...a.map(t=>{const li=document.createElement('li');li.textContent=t;return li}));
// בחלק מהטלפונים (למשל סמסונג) הסמל נכנס רק לרשימת האפליקציות, ולכן אומרים איפה למצוא אותו
addEventListener('appinstalled',()=>{set();btn.hidden=true;if(!android){if(how.open)how.close();return}
 $('howt').textContent='הכלי בדרך לטלפון';
 $('howp').textContent='ההתקנה יכולה לקחת עד דקה. אם הסמל לא מופיע במסך הבית, הוא נמצא ברשימת האפליקציות:';
 list(['במסך הבית מחליקים למעלה ומחפשים "שאלו וקבלו".','לוחצים לחיצה ארוכה על הסמל ובוחרים "הוספה למסך הבית", או גוררים אותו לשם.']);
 $('howl').hidden=false;$('howo').hidden=true;$('howx').textContent='הבנתי';if(!how.open)how.showModal()});
const show=()=>{
 const open=$('howo');open.hidden=!(android&&inapp);
 if(!open.hidden)open.href='intent://'+here+'?install=1#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url='+encodeURIComponent('https://'+here)+';end';
 $('howp').textContent=open.hidden?'כך הכלי ייפתח בלחיצה אחת, כמו אפליקציה.':'את הסמל מוסיפים דרך Chrome. לחצו על הכפתור, והדף ייפתח שם.';
 $('howl').hidden=!steps.length;
 list(steps);
 if(!how.open)how.showModal()};
btn.onclick=async()=>{
 // לפעמים לוחצים רגע לפני שהדפדפן מוכן להתקנה
 if(!ev&&android&&!inapp){btn.disabled=true;await new Promise(r=>{got=r;setTimeout(r,1200)});btn.disabled=false}
 if(ev&&!inapp){const e=ev;ev=null;e.prompt();return}
 show()};
$('howx').onclick=()=>how.close();
how.onclick=e=>{if(e.target===how)how.close()};
// הגיעו לכאן מהכפתור "לפתיחה ב-Chrome"
if(/[?&]install=1\b/.test(location.search)&&!inapp)setTimeout(()=>{if(!ev)show()},1500);
})();
