const CACHE='rk-store-v4';

self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    await self.skipWaiting();
    const cache=await caches.open(CACHE);
    await cache.addAll(['/manifest.webmanifest','/icon.svg']);
  })());
});

self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch',event=>{
  const request=event.request;
  const url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin)return;

  // Always fetch the latest app shell for page navigations; never serve stale HTML.
  if(request.mode==='navigate'){
    event.respondWith(fetch(request,{cache:'no-store'}).catch(()=>new Response(
      '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline</title><body style="font-family:Arial;padding:24px"><h2>You are offline</h2><p>Please connect to the internet and reopen RK Online Store.</p></body></html>',
      {headers:{'Content-Type':'text/html; charset=utf-8'}}
    )));
    return;
  }

  // Network-first for assets, with a cached fallback when offline.
  event.respondWith((async()=>{
    try{
      const response=await fetch(request,{cache:'no-store'});
      if(response.ok){
        const cache=await caches.open(CACHE);
        await cache.put(request,response.clone());
      }
      return response;
    }catch(error){
      const cached=await caches.match(request);
      if(cached)return cached;
      throw error;
    }
  })());
});
