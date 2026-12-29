// Network first, so visitors always get the latest content; cached copy only when offline.
const C='site-v1';
self.addEventListener('install',e=>self.skipWaiting());
// Also clears caches left by the old SITE123 site on this domain.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin||r.url.endsWith('.mp4'))return;
  // Pages are always rechecked with the server, so an update shows on the next load and not up to 10 minutes later.
  e.respondWith((r.mode==='navigate'?fetch(r,{cache:'no-cache'}):fetch(r)).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));}return res;})
    .catch(()=>caches.match(r).then(m=>m||caches.match('./'))));
});
