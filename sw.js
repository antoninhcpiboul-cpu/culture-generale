const CACHE='revise-v9-local-4',root=self.registration.scope;
const index=new URL('index.html',root).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.add(new Request(index,{cache:'reload'}));
 await Promise.allSettled(['manifest.webmanifest','icon-192.png','icon-512.png'].map(x=>c.add(new URL(x,root).href)));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(/^revise-v[1-8]$/.test(key)||key.startsWith('revise-v9-local-')&&key!==CACHE)await caches.delete(key)
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(root))return;
 const key=u.href.split(/[?#]/)[0];
 if(![root,index,...['manifest.webmanifest','icon-192.png','icon-512.png'].map(x=>new URL(x,root).href)].includes(key))return;
 e.respondWith(caches.open(CACHE).then(async c=>await c.match(key===root?index:key)||fetch(e.request)))
})
