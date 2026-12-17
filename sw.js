const tag='bayt:'+new URL(self.registration.scope).pathname+':';
const version=tag+'4';
const kept=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png?v=4','./icon-512.png?v=4'];
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(kept)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(all=>Promise.all(all.filter(k=>k.startsWith(tag)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 if(req.mode==='navigate'){e.respondWith(fetch(req).then(async response=>{
 if(response.ok){const cache=await caches.open(version);await cache.put('./',response.clone())}return response
 }).catch(()=>caches.match('./')));return}
 e.respondWith(caches.match(req).then(hit=>hit||fetch(req)))
});
