// Gyenge térerőnél is induljon: az oldal hálózatról jön, ha van, különben a mentett példányból.
const C='pergess-3';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('pergess-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const save=r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(u.pathname,k))}return r},old=()=>caches.match(u.pathname);
  if(/\.(jpg|png)$|\/map\//.test(u.pathname)){e.respondWith(old().then(h=>h||fetch(e.request).then(save)));return}
  const t=new Promise((_,j)=>setTimeout(j,6000));e.respondWith(Promise.race([fetch(e.request).then(save),t]).catch(()=>old().then(h=>h||fetch(e.request))))});
