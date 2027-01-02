// la page vient d'internet si possible, sinon de la copie gardée ; les images (nom = contenu) ne sont téléchargées qu'une fois
const C='royaume-papier',F=['./','manifest.webmanifest','icone-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.origin!=location.origin)return;if(u.pathname.startsWith('/folded/m/'))return;const page=q.mode=='navigate',fixe=u.pathname.includes('/folded/r/');
 e.respondWith((async()=>{const c=await caches.open(C),k=page?'./':q,vieux=await c.match(k);if(fixe&&vieux)return vieux;const net=fetch(page?new Request(q.url,{cache:'no-cache'}):q).then(r=>{if(r.ok)c.put(k,r.clone());return r});if(!vieux)return net;e.waitUntil(net.catch(()=>{}));return Promise.race([net.catch(()=>vieux),new Promise(r=>setTimeout(()=>r(vieux),page?4000:1500))])})())});
