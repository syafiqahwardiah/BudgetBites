const CACHE = "budgetbites-pwa-v3";
const ASSETS = [
  "./app-dialog.js",
  "./auth.js",
  "./dashboard.css",
  "./dashboard.html",
  "./dashboard.js",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./images/americano-cafe-and-co.jpg",
  "./images/americano.jpg",
  "./images/belgian-chocolate.jpg",
  "./images/bihun-goreng.jpg",
  "./images/black-pepper-chicken-with-rice.jpg",
  "./images/black-tea.jpg",
  "./images/buttermilk-chicken-with-rice.jpg",
  "./images/caffe-latte.jpg",
  "./images/cappuccino-milkshake.jpg",
  "./images/cappuccino.jpg",
  "./images/caramel-macchiato.jpg",
  "./images/chicken-chop.jpg",
  "./images/chicken-porridge.jpg",
  "./images/chocolate-milkshake.jpg",
  "./images/danish.jpg",
  "./images/dessert-croissants.jpg",
  "./images/espresso.webp",
  "./images/fizzy-mojito-series.jpg",
  "./images/fruit-milkshake.jpg",
  "./images/fruit-smoothie.jpg",
  "./images/fruit-yogurt.jpg",
  "./images/latte.jpg",
  "./images/lemon-tea.jpg",
  "./images/locations/budak-flat.png",
  "./images/locations/cafe-fkom.png",
  "./images/locations/cafe-ftkee.png",
  "./images/locations/cafe-ftkpm.png",
  "./images/locations/he-and-she.png",
  "./images/locations/images.jpg",
  "./images/locations/pap-lot-1.png",
  "./images/locations/pap-lot-2.png",
  "./images/maggi-goreng.jpg",
  "./images/matcha-green-tea-milkshake.jpg",
  "./images/matcha-green-tea.jpg",
  "./images/mee-goreng.jpg",
  "./images/mint-tea.jpg",
  "./images/mocha-milkshake.jpg",
  "./images/mocha.jpg",
  "./images/muffins.jpg",
  "./images/mushroom-soup.jpg",
  "./images/nasi-ayam.jpg",
  "./images/nasi-berlauk.jpg",
  "./images/nasi-bujang.jpg",
  "./images/nasi-goreng.jpg",
  "./images/nasi-kukus.jpg",
  "./images/nasi-lemak-pandan-ayam.jpg",
  "./images/nasi-lemak.jpg",
  "./images/placeholder.svg",
  "./images/purple-sweet-potato-milkshake.jpg",
  "./images/purple-sweet-potato.jpg",
  "./images/roti-canai.jpg",
  "./images/shawarma.jpg",
  "./images/spaghetti-aglio-olio.jpg",
  "./images/spaghetti-bolognese.jpg",
  "./images/spaghetti-carbonara.jpg",
  "./images/spaghetti.jpg",
  "./images/sparkling-soda.jpg",
  "./images/tea.jpg",
  "./images/vanilla-milkshake.jpg",
  "./images/vanilla.jpg",
  "./images/white-mocha-milkshake.jpg",
  "./images/white-mocha.jpg",
  "./index.html",
  "./manifest.json",
  "./meals.js",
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
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('budgetbites-pwa-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith(fetch(request).then(response => {
    if (response.ok) {
      const copy = response.clone();
      event.waitUntil(caches.open(CACHE).then(cache => cache.put(request, copy)).catch(() => {}));
    }
    return response;
  }).catch(async () => {
    const cache = await caches.open(CACHE);
    return await cache.match(request, {ignoreSearch: true}) || (request.mode === 'navigate' && new URL(request.url).pathname === new URL(self.registration.scope).pathname ? await cache.match('./index.html') : undefined) || new Response('Offline resource unavailable', {status: 503});
  }));
});
