const CACHE='pitch-rise-v53',ASSETS=['./','./index.html','./lang-extra.js','./music.js','./landing.js','./competitions.js','./tutorial.js','./cup_tables.js','./official_names.js','./manifest.json','./icon-192.png','./icon-512.png','./theme_modern.js','./juice.js','./achievements.js','./captain_perks.js','./trophy_cabinet.js','./club_legend.js','./crowd_shots.js','./relations_retire.js','./nationality_i18n.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
const net=fetch(e.request).then(r=>{if(r&&r.status===200&&(r.type==='basic'||r.type==='opaque')){const c=r.clone();caches.open(CACHE).then(s=>s.put(e.request,c))}return r}).catch(()=>hit||((e.request.mode==='navigate')?caches.match('./index.html'):undefined));
return hit||net}))});
