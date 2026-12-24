self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
e.respondWith(caches.open('piano').then(c=>fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(q,r.clone());return r}).catch(()=>c.match(q,{ignoreSearch:true}))))});
