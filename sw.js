const CACHE='inventory-tz-v21-base-date';
const ASSETS=['./','./index.html','./style.css','./app.js','./manifest.webmanifest','./manifest.webmanifest?v=20','./icon-192.png','./icon-192.png?v=20','./icon-512.png','./icon-512.png?v=20','./apple-touch-icon.png','./apple-touch-icon.png?v=20','./nav-tractor.png','./nav-seeder.png','./style.css?v=20','./app.js?v=20','./nav-tractor.png?v=12','./nav-seeder.png?v=12'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys()){if(key.startsWith('inventory-tz-')&&key!==CACHE)await caches.delete(key)}await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{const fresh=await fetch(req);if(fresh.ok){await cache.put(req,fresh.clone());return fresh}}catch(e){}
  const cached=await cache.match(req,{ignoreSearch:true});
  if(cached)return cached;
  if(req.mode==='navigate')return await cache.match('./index.html');
  return Response.error();
 })());
});
