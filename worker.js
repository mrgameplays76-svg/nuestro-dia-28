const version='dia28-valle40-02', root=self.registration.scope;
const files=['./','mundo/index.html','mundo/index.html?v=401','mundo/game.js?v=401','index.html','unlock.js','shell.js','hogar.js','estudio.js','hogar.css','universo.css','universo.js','loft.js','salon.js','casa.webp','remake.css','sur.webp','iso.js','town.css','town.js','plaza.js','world.js','live.js','games.js','app.webmanifest','icon192.png','icon512.png','cover.svg','recuerdos.bin'].map(x=>new URL(x,root).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(version);
 await c.addAll(files.filter(x=>!x.endsWith('.bin')).map(u=>new Request(u,{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const current=await caches.open(version);
 for(const key of await caches.keys())if(key.startsWith('dia28-')&&key!==version){
 const old=await caches.open(key),url=new URL('recuerdos.bin',root).href;
 const file=await old.match(url);if(file&&!await current.match(url))await current.put(url,file);
 await caches.delete(key)
 }
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET'||!files.includes(req.url))return;
 e.respondWith((async()=>{
 const c=await caches.open(version);
 if(req.url.endsWith('/recuerdos.bin')&&req.cache!=='reload'){
 const cached=await c.match(req)
 if(cached)return cached
 }
 try{const response=await fetch(req);if(response.ok){try{await c.put(req,response.clone())}catch{}return response}
 return await c.match(req)||response
 }catch{return await c.match(req)||Response.error()}
 })())
})
