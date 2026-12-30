self.addEventListener('install',()=>self.skipWaiting())
const cacheName='miweb21-'+self.registration.scope
const files=['./','./index.html','./icon.png','./manifest.webmanifest'].map(p=>new URL(p,self.registration.scope).href)
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)))
self.onfetch=e=>{
 if(files.includes(e.request.url)&&e.request.method==='GET')e.respondWith(fetch(e.request).catch(()=>caches.open(cacheName).then(c=>c.match(e.request))))
}
