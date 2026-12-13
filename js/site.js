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
