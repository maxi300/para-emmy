const V='emmy-v2';
const CORE=['./','index.html','style.css','app.js','garden.js','manifest.webmanifest','icons/icon-192.png','icons/apple-180.png','img/p/lock.json','img/p/nos.bin','img/t00.jpg','img/t01.jpg','img/t02.jpg','img/t03.jpg','img/t04.jpg','img/t05.jpg','img/t06.jpg','img/t07.jpg','img/t08.jpg','img/t09.jpg','img/t10.jpg','img/t11.jpg','img/t12.jpg','img/t13.jpg','img/t14.jpg','img/t15.jpg','img/t16.jpg','img/t17.jpg','img/th/t00.jpg','img/th/t01.jpg','img/th/t02.jpg','img/th/t03.jpg','img/th/t04.jpg','img/th/t05.jpg','img/th/t06.jpg','img/th/t07.jpg','img/th/t08.jpg','img/th/t09.jpg','img/th/t10.jpg','img/th/t11.jpg','img/th/t12.jpg','img/th/t13.jpg','img/th/t14.jpg','img/th/t15.jpg','img/th/t16.jpg','img/th/t17.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  // HTML/JS/CSS: red primero (para recibir mejoras), caché si no hay internet
  if(u.origin===location.origin&&/\.(html|js|css|webmanifest)$|\/$/.test(u.pathname)){
    e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));return}
  // fotos y fuentes: caché primero
  e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r})));
});
