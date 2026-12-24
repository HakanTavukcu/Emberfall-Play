const C="emberfall-66",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("emberfall-")&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// the game page: newest first, saved copy when offline. Saves live in the browser's storage, not in this cache
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET"||new URL(q.url).origin!==location.origin)return;
if(q.mode==="navigate"||q.url.endsWith(".html")){e.respondWith(fetch(q).then(n=>{if(n.ok){const k=n.clone();caches.open(C).then(c=>c.put("index.html",k))}return n}).catch(()=>caches.match("index.html")));return}
e.respondWith(caches.match(q).then(r=>r||fetch(q)))});
