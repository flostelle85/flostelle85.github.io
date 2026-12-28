// version 15.2 : la page vient d'internet si possible (toujours la dernière version), sinon de la copie gardée
const C='estelle-flo',F=['./','manifest.webmanifest','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET')return;const u=new URL(q.url),page=q.mode=='navigate',poli=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!=location.origin&&!poli||u.origin==location.origin&&(u.pathname.startsWith('/chevalier')||u.pathname.startsWith('/royaume')||u.pathname.startsWith('/folded')))return;
 e.respondWith((async()=>{const c=await caches.open(C),k=page?'./':q,vieux=await c.match(k),net=fetch(page?new Request(q.url,{cache:'no-cache'}):q).then(r=>{if(r.ok||r.type=='opaque')c.put(k,r.clone());return r});
  if(!page&&vieux){net.catch(()=>{});return vieux}
  if(!vieux)return net;
  // réseau trop lent : on joue avec la copie, la nouvelle version sera là la fois suivante
  e.waitUntil(net.catch(()=>{}));return Promise.race([net.catch(()=>vieux),new Promise(r=>setTimeout(()=>r(vieux),4000))])})())});
