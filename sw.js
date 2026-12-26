const C='op-v1',F='index login home maps presensi form kamera profil'.split(' ').map(n=>n+'.html').concat('css/app.css','js/app.js','data/user.json','data/aset.json');
oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)));
onfetch=e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})));