const VERSION='1.8.0'; // keep in step with index.html
const C='lift-gym-'+VERSION, ART='lift-art';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','inter.woff2','orbitron.woff2'];
// A new version installs and then waits until the page tells it to take over (the "Update now" button).
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lift-gym-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.endsWith('/exercises.json')||u.pathname.endsWith('/templates.json'))return; // these lists always come fresh from the network; the app keeps its own copy
  if(u.pathname.includes('/art/')){ // exercise drawings: kept in their own store across app versions; the ?v= on the address says which edition
    e.respondWith(caches.open(ART).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{
      if(r.ok){c.put(e.request,r.clone());c.keys().then(k=>k.forEach(q=>{const x=new URL(q.url);if(x.pathname===u.pathname&&x.search!==u.search)c.delete(q)}))}
      return r}))));
    return;
  }
  e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(hit=>hit||fetch(e.request)));
});
