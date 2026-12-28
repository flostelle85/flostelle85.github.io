// l'ancienne adresse n'a plus de copie hors connexion : on nettoie et on s'efface
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open('royaume-papier');for(const k of await c.keys())if(new URL(k.url).pathname.startsWith('/royaume'))await c.delete(k);await self.registration.unregister()})()));
