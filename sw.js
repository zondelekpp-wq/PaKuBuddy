/* MaZuZoBuddy service worker – always the newest version when online, full app offline */
const VERSION='2027.01.02-31';
const CACHE='pakubuddy-'+VERSION;
const FILES=['./','index.html','paint.js','art.js','family.js','install.js','manifest.webmanifest','icon.svg','start-p.webp','start-l.webp','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png','qr.svg'];
/* the orchestra lives in its own box, so updates of the app do not download it again */
const MUSIC='badi-music-1',SONGS=['twinkle','lullaby','ode','jacques','mary','row','macdonald','bday','kotek','london','spider','jingle','elise','fan_start','fan_win'].map(k=>'m-'+k+'.mp3');
const getMusic=()=>caches.open(MUSIC).then(async c=>{for(const f of SONGS)try{if(!await c.match(f))await c.add(f);}catch(e){}});
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('pakubuddy-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));getMusic();});
const fresh=req=>fetch(req,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(req,cp));}return res;});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.host==='fonts.googleapis.com'||url.host==='fonts.gstatic.com'){
    e.respondWith(caches.open(CACHE).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{c.put(e.request,res.clone());return res;}).catch(()=>new Response('',{status:200,headers:{'Content-Type':'text/css'}})))));return;}
  if(url.origin!==location.origin)return;
  if(url.pathname.endsWith('.mp3')){e.respondWith(caches.open(MUSIC).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.status===200)c.put(e.request,res.clone());return res;}))));return;}
  /* the app page and its scripts: network first (newest version), cache when offline */
  if(e.request.mode==='navigate')e.waitUntil(getMusic());
  if(e.request.mode==='navigate'||/\.(html|js|json|webmanifest)$/.test(url.pathname)||url.pathname.endsWith('/')){
    e.respondWith(fresh(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));return;}
  /* images: cache first, refresh in the background */
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>{const n=fresh(e.request).catch(()=>r);return r||n;}));
});
