/* offline cache; the version changes on every build so phones pick up updates */
var V='shifra-8299aee794';
var FILES=["./", "index.html", "manifest.webmanifest", "poppins.css", "bank.js", "content.js", "content2.js", "content3.js", "fonts.css", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "fonts/poppins-400-latin-ext.woff2", "fonts/poppins-400-latin.woff2", "fonts/poppins-600-latin-ext.woff2", "fonts/poppins-600-latin.woff2", "fonts/poppins-700-latin-ext.woff2", "fonts/poppins-700-latin.woff2"];
self.addEventListener('install',function(e){ e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()})); });
self.addEventListener('activate',function(e){ e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()})); });
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET' || new URL(e.request.url).origin!==location.origin) return;
  if(e.request.mode==='navigate'){ e.respondWith(fetch(e.request).then(function(r){ var cp=r.clone(); caches.open(V).then(function(c){c.put('index.html',cp)}); return r; }).catch(function(){return caches.match('index.html')})); return; }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||fetch(e.request)}));
});
