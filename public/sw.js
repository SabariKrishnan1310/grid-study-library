const ROOT=new URL('./',self.location.href).pathname;
const SHELL='grid-shell-v1-'+new URL(self.location.href).pathname;
self.addEventListener('install',e=>{e.waitUntil((async()=>{
 const cache=await caches.open(SHELL);const res=await fetch(ROOT+'precache.json',{cache:'no-store'});if(!res.ok)throw Error('Precache manifest unavailable');
 const urls=await res.json();await cache.addAll(urls);await self.skipWaiting();
})())});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{
 const d=e.data||{};
 if(d.type==='SAVE')e.waitUntil((async()=>{try{const cache=await caches.open('grid-chapter-'+d.id);await cache.addAll(d.urls);e.ports[0]?.postMessage({ok:true})}catch(err){await caches.delete('grid-chapter-'+d.id);e.ports[0]?.postMessage({ok:false,error:String(err)})}})());
 if(d.type==='REMOVE')e.waitUntil(caches.delete('grid-chapter-'+d.id));
});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 e.respondWith((async()=>{
  if(e.request.mode==='navigate'){try{return await fetch(e.request)}catch{const cached=await caches.match(e.request,{ignoreSearch:true});return cached||new Response('This page is not available offline. Open a downloaded chapter.',{status:503,headers:{'Content-Type':'text/plain'}})}}
  return (await caches.match(e.request))||fetch(e.request);
 })());
});
