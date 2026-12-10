/* Havørredkort service worker: the app works offline, saved photo areas come from the "tiles-v1" cache,
   and a missing photo tile is drawn from an enlarged piece of a coarser saved one. */
const SHELL="shell-v17",TILES="tiles-v1",RUNTIME="runtime-v1";
const FILES=["./","manifest.webmanifest","vendor/leaflet.js","vendor/leaflet.css","coast.json","photoplan.json","wind.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"no-cache"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("shell-")&&k!==SHELL).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const req=e.request;if(req.method!=="GET")return;const u=new URL(req.url);
  if(u.hostname==="wmts.datafordeler.dk")return e.respondWith(tile(req,u));
  if(u.hostname==="tiles.maps.eox.at")return e.respondWith(lowres(req,u));
  if(u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com")return e.respondWith(swr(req));
  if(u.hostname==="services-eu1.arcgis.com")return e.respondWith(swr(req)); // protection zones: last copy works offline
  if(u.origin===self.location.origin)return e.respondWith(shell(req))});
async function shell(req){const c=await caches.open(SHELL);
  if(req.mode==="navigate"){try{const r=await fetch(req,{cache:"no-cache"});if(r.ok)c.put("./",r.clone());return r}catch(e){return(await c.match("./"))||Response.error()}}
  const hit=await c.match(req,{ignoreSearch:true});if(hit)return hit;
  return fetch(req).catch(()=>Response.error())}
async function swr(req){const c=await caches.open(RUNTIME),hit=await c.match(req);
  const net=fetch(req).then(r=>{if(r.ok||r.type==="opaque")c.put(req,r.clone());return r}).catch(()=>null);
  return hit||(await net)||Response.error()}
async function tile(req,u){const c=await caches.open(TILES),hit=await c.match(u.origin+u.pathname);if(hit)return hit;
  try{return await fetch(req)}catch(e){}
  return(await ancestor(c,u))||new Response("",{status:504})}
async function ancestor(c,u){const m=/\/(\d+)\/(\d+)\/(\d+)\.jpg$/.exec(u.pathname);if(!m)return null;
  const z=+m[1],y=+m[2],x=+m[3],root=u.origin+u.pathname.slice(0,-m[0].length)+"/";
  for(let d=1;d<=6&&z-d>=0;d++){const r=await c.match(`${root}${z-d}/${y>>d}/${x>>d}.jpg`);if(!r)continue;
    try{const bm=await createImageBitmap(await r.blob()),s=256>>d,ox=(x&((1<<d)-1))*s,oy=(y&((1<<d)-1))*s;
      const cv=new OffscreenCanvas(256,256),g=cv.getContext("2d");g.imageSmoothingQuality="high";g.drawImage(bm,ox,oy,s,s,0,0,256,256);
      return new Response(await cv.convertToBlob({type:"image/jpeg",quality:.85}),{headers:{"content-type":"image/jpeg"}})}catch(e){return null}}
  return null}
/* low-res Sentinel-2 background: saved areas first, then tiles seen before, then the network */
async function lowres(req,u){const t=await caches.open(TILES),hit=await t.match(u.href);if(hit&&!(hit.type==="opaque"&&req.mode==="cors"))return hit;
  const c=await caches.open(RUNTIME),seen=await c.match(u.href);if(seen&&!(seen.type==="opaque"&&req.mode==="cors"))return seen;
  try{const r=await fetch(req);if(r.ok){await c.put(u.href,r.clone());trim(c)}return r}catch(e){return new Response("",{status:504})}}
let trimming=false;async function trim(c){if(trimming)return;trimming=true;
  try{const ks=(await c.keys()).filter(k=>k.url.includes("tiles.maps.eox.at"));for(const k of ks.slice(0,Math.max(0,ks.length-3000)))await c.delete(k)}finally{trimming=false}}
