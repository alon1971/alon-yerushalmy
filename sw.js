// Network first, so visitors always get the latest content; cached copy only when offline.
const C='site-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add('./sheelot.html')).catch(()=>{}));});
// Also clears caches left by the old SITE123 site on this domain.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin||r.url.endsWith('.mp4'))return;
  // Pages are always rechecked with the server, so an update shows on the next load and not up to 10 minutes later.
  e.respondWith((r.mode==='navigate'?fetch(r,{cache:'no-cache'}):fetch(r)).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));}return res;})
    .catch(async()=>{
      // No network, for example right when the icon is tapped: show the saved copy of the same page, with or without ?app=1.
      const m=await caches.match(r)||await caches.match(r,{ignoreSearch:true});
      // The home page stands in only for other pages, never for the parents tool, which has its own icon.
      return m||(new URL(r.url).pathname.endsWith('/sheelot.html')?Response.error():await caches.match('./'))||Response.error();
    }));
});
