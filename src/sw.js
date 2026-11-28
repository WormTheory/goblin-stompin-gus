// The service worker that lets the game be installed as an app and played offline. tools/build.py copies it to game/sw.js
// with this build's id filled in, so every new build is a new worker: the browser notices on the next visit, the new
// worker caches the new game and throws away the old copy.
// Each copy on the website (main at the root, test under /test/, hotfix under /hotfix/) registers its own worker over
// its own folder, so they install as separate apps with separate caches. The root's worker covers those folders' addresses
// too, so it answers only for its own few files and leaves everything else (other folders, old versions, version.json,
// the World Generator) to the network.
const SW_BUILD='{{GSG_BUILD}}';
const SW_SCOPE=self.registration.scope;
const SW_PRE='gsg|'+SW_SCOPE+'|';   // (caches are shared by the whole site, so each folder's are named by its scope)
const SW_CACHE=SW_PRE+SW_BUILD;
const SW_PAGE=SW_SCOPE;              // (the game itself, kept under its folder's address)
const SW_THREE='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
const SW_FILES=['manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'].map(f=>new URL(f,SW_SCOPE).href);
const SW_FONTS=['fonts.googleapis.com','fonts.gstatic.com'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(SW_CACHE).then(c=>Promise.all([
    c.addAll([SW_PAGE].concat(SW_FILES)),
    // (three.js is loaded with crossorigin, so a CORS copy is what the page asks for)
    fetch(SW_THREE,{mode:'cors',credentials:'omit'}).then(r=>r.ok&&c.put(SW_THREE,r)),
  ])).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(SW_PRE)&&k!==SW_CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});

// (from the cache if it's there, else from the network, kept for next time)
function swCached(e,req){
  return caches.open(SW_CACHE).then(c=>c.match(req).then(hit=>hit||fetch(req).then(r=>{
    if(r.ok||r.type==='opaque')e.waitUntil(c.put(req,r.clone()));
    return r;})));
}

self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const u=new URL(req.url),here=u.origin+u.pathname;
  // The game: from the network whenever it can be had (so a new release is played as soon as it's out, and the Update
  // button's reload gets it), the cached copy when offline.
  if(req.mode==='navigate'&&(here===SW_PAGE||here===SW_PAGE+'index.html')){
    e.respondWith(fetch(req.url,{cache:'no-cache',credentials:'same-origin'}).then(r=>{
      if(r.ok)e.waitUntil(caches.open(SW_CACHE).then(c=>c.put(SW_PAGE,r.clone())));
      return r;
    }).catch(()=>caches.match(SW_PAGE,{cacheName:SW_CACHE}).then(r=>r||Response.error())));
    return;
  }
  if(req.url===SW_THREE||SW_FILES.includes(here)||SW_FONTS.includes(u.hostname))e.respondWith(swCached(e,req));
});
