const P='charh-thalatha-ibn-ibrahim-',C=P+'ad03546bee6b';
const FILES=["./", "assets/app.js", "assets/pwa.js", "assets/style.css", "biographie-cheikh.html", "biographie-pere.html", "egorgement-voeu.html", "epitre-1.html", "epitre-2.html", "epitre-3.html", "excellence.html", "fin.html", "foi.html", "fondement-1a.html", "fondement-1b.html", "fondement-2.html", "fondement-3.html", "fonts/amiri-arabic-400-normal.woff2", "fonts/amiri-arabic-700-normal.woff2", "fonts/eb-garamond-latin-400-italic.woff2", "fonts/eb-garamond-latin-400-normal.woff2", "fonts/eb-garamond-latin-700-normal.woff2", "fonts/eb-garamond-latin-ext-400-italic.woff2", "fonts/eb-garamond-latin-ext-400-normal.woff2", "fonts/eb-garamond-latin-ext-700-normal.woff2", "hadith-jibril.html", "hijra.html", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-192.png", "icons/maskable-512.png", "importance.html", "index.html", "introduction.html", "invocation.html", "istiadha.html", "istiana.html", "istighatha.html", "khachya-inaba.html", "lien-grand-pere.html", "manifest.webmanifest", "medine.html", "messager.html", "messagers.html", "methode.html", "mission.html", "particularites.html", "peur-espoir.html", "piliers.html", "raghba.html", "resurrection.html", "taghout.html", "tawakkul.html", "tawhid.html", "trois-fondements.html"];
async function clean(r){if(!r.redirected)return r;return new Response(await r.blob(),{status:200,headers:r.headers})}
async function tell(m){(await self.clients.matchAll({includeUncontrolled:true,type:'window'})).forEach(c=>c.postMessage(m))}
let job=null;
function fill(){return job||(job=doFill().finally(()=>{job=null}))}
async function doFill(){const c=await caches.open(C);let done=0;const missing=[],queue=FILES.slice();
async function worker(){while(queue.length){const f=queue.shift();let ok=!!(await c.match(f,{ignoreVary:true}));
for(let i=0;!ok&&i<3;i++){try{const r=await fetch(new Request(f,{cache:'reload'}));if(r.ok){await c.put(f,await clean(r));ok=true}else if(r.status===404)break}catch(e){}}
if(ok)done++;else missing.push(f);await tell({type:'offline',done,total:FILES.length,missing,end:false})}}
await Promise.all([worker(),worker(),worker(),worker()]);
if(!missing.length)for(const n of await caches.keys())if(n.startsWith(P)&&n!==C)await caches.delete(n);
await tell({type:'offline',done,total:FILES.length,missing,end:true})}
self.addEventListener('install',e=>{e.waitUntil(fill().then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('message',e=>{if(e.data==='sync')e.waitUntil(fill())});
async function answer(req){const o={ignoreSearch:true,ignoreVary:true},c=await caches.open(C);
let r=await c.match(req,o);if(r)return r;
try{r=await fetch(req);if(r.ok&&r.status===200){const k=await clean(r.clone());await c.put(req.url.split(/[?#]/)[0],k)}return req.mode==='navigate'?clean(r):r}
catch(e){r=await caches.match(req,o);if(r)return r;
if(req.mode==='navigate'){const u=new URL(req.url);if(!/\.\w+$|\/$/.test(u.pathname)){r=await caches.match(u.pathname+'.html',o);if(r)return r}r=await caches.match(new URL('index.html',self.registration.scope).href,o);if(r)return r}
return Response.error()}}
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(answer(e.request))});
