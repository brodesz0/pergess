// Gyenge térerőnél is induljon: az oldal hálózatról jön, ha van, különben a mentett példányból.
const C='pergess-15';
/* a térképadat előre lejön, így térerő nélkül is megvan */
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(['./','data/viz.json','icon.png',...["datae1","fdate1","vdate1","mdate1","datae2","fdate2","vdate2","mdate2","datae3","fdate3","vdate3","mdate3","diste","arnye"].map(n=>'m7/'+n+'.z')].map(n=>c.add(n).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('pergess-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const save=r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(u.pathname,k))}return r},old=()=>caches.match(u.pathname);
  if(/\.(jpg|png)$|\/m\d+\//.test(u.pathname)){e.respondWith(old().then(h=>h||fetch(e.request).then(save)));return}
  const t=new Promise((_,j)=>setTimeout(j,6000));e.respondWith(Promise.race([fetch(e.request).then(save),t]).catch(()=>old().then(h=>h||fetch(e.request))))});
