/* offline cache; the version changes on every build so phones pick up updates */
var V='shifra-506c6661fd';
var FILES=["./", "index.html", "classic.html", "manifest.webmanifest", "poppins.css", "bank.js", "bank2.js", "content.js", "content2.js", "content3.js", "content5.js", "content6.js", "content7.js", "content8.js", "why1.js", "why2.js", "why3.js", "why4.js", "content9.js", "content10.js", "tools6.js", "content11.js", "content12.js", "content13.js", "avatars.js", "content14.js", "content15.js", "content16.js", "gender.js", "kids.js", "content17.js", "install.js", "fonts.css", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "fonts/poppins-400-latin-ext.woff2", "fonts/poppins-400-latin.woff2", "fonts/poppins-600-latin-ext.woff2", "fonts/poppins-600-latin.woff2", "fonts/poppins-700-latin-ext.woff2", "fonts/poppins-700-latin.woff2"];
/* hosts with pretty URLs (Cloudflare Pages) redirect index.html to ./ ; a redirected response cannot be served to a navigation, so store a plain copy */
function plain(r){ return r.redirected ? r.blob().then(function(b){ return new Response(b,{status:r.status,statusText:r.statusText,headers:r.headers}); }) : Promise.resolve(r); }
self.addEventListener('install',function(e){ e.waitUntil(caches.open(V).then(function(c){return Promise.all(FILES.map(function(f){ return fetch(new Request(f,{cache:'reload'})).then(function(r){ if(!r.ok) throw new Error(f); return plain(r).then(function(p){ return c.put(f,p); }); }); }))}).then(function(){return self.skipWaiting()})); });
self.addEventListener('activate',function(e){ e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()})); });
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET' || new URL(e.request.url).origin!==location.origin) return;
  /* network first so a new version arrives whole on the first open; the cache is the offline fallback */
  var nav=e.request.mode==='navigate';
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(function(r){ if(r&&r.ok){ var cp=r.clone(); plain(cp).then(function(p){ return caches.open(V).then(function(c){ return c.put(e.request,p); }); }); } return r; })
    .catch(function(){ return caches.match(e.request,{ignoreSearch:true}).then(function(m){ return m || (nav?caches.match('./').then(function(i){ return i || caches.match('index.html'); }):undefined); }); }));
});
