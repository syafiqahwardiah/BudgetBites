const CACHE = "budgetbites-v4-button-spacing-7";
const ASSETS = [
  "./favicon.ico",
  "./admin-auth.js",
  "./admin-dashboard.html",
  "./admin-dashboard.js",
  "./admin.css",
  "./admin.html",
  "./app-dialog.js",
  "./auth.js",
  "./cloud-cart.js",
  "./cloud-menu.js",
  "./cloud-orders.js",
  "./dashboard.css",
  "./dashboard.html",
  "./dashboard.js",
  "./firebase-config.js",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./index.html",
  "./manifest.json",
  "./meals.js",
  "./mobile.css",
  "./password-toggle.js",
  "./pwa.js",
  "./script.js",
  "./style.css",
  "./vendor-apply.html",
  "./vendor-apply.js",
  "./vendor-auth.js",
  "./vendor.css",
  "./vendor.html",
  "./vendor.js"
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS.map(url => new Request(url,{cache:'reload'})))));
});
self.addEventListener('message', event => { if(event.data?.type==='SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('budgetbites-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request=event.request, url=new URL(request.url);
  if(request.method!=='GET' || url.origin!==self.location.origin || !request.url.startsWith(self.registration.scope)) return;
  const relative='./'+request.url.slice(self.registration.scope.length).split('?')[0];
  const shell=ASSETS.includes(relative) || relative==='./';
  const image=relative.startsWith('./images/') && request.destination==='image';
  if(!shell && !image) return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const key=relative==='./'?'./index.html':relative;
    const cached=await cache.match(key);
    if(cached) return cached;
    try { const response=await fetch(request); if(response.ok) await cache.put(key,response.clone()).catch(()=>{}); return response; }
    catch { return new Response('Offline resource unavailable. Reconnect to the internet.',{status:503,headers:{'Content-Type':'text/plain'}}); }
  })());
});
