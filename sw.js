/* دفتر المصروف — offline shell. الداتا مش هنا، الداتا في localStorage و IndexedDB. */
const CACHE='daftar-v10';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(
    ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))
  )).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  e.respondWith(
    caches.match(r).then(hit=>hit||fetch(r).then(res=>{
      if(res&&res.status===200&&new URL(r.url).origin===location.origin){
        const copy=res.clone(); caches.open(CACHE).then(c=>c.put(r,copy));
      }
      return res;
    }).catch(()=>caches.match('./index.html')))
  );
});
