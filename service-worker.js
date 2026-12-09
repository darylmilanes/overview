const CACHE_NAME="overview-cache-v2.1";
const ASSETS=["./","./index.html","./style.css","./collection.css","./navigation.js","./app.js","./content.json","./icon-192.png","./icon-512.png","./manifest.webmanifest"].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("overview-cache-")&&k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(caches.open(CACHE_NAME).then(async c=>{if(e.request.mode==="navigate"){try{return await fetch(e.request)}catch{return await c.match(ASSETS[1])||Response.error()}}return await c.match(e.request)||fetch(e.request)}));});
