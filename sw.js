// Lädt nur die Programmdateien des Notentools. Deine Daten bleiben auf dem Gerät.
const C='notentool-v1';
const DATEIEN=['./','index.html','manifest.json','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(DATEIEN)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const kopie=r.clone();caches.open(C).then(c=>c.put(e.request,kopie));return r})
    .catch(()=>caches.match(e.request).then(m=>m||caches.match('index.html'))));
});
