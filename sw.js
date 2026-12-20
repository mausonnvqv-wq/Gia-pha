// Ưu tiên bản mới trên mạng, mất mạng thì dùng bản đã lưu.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(x=>{if(x.ok){const b=x.clone();caches.open('gp1').then(c=>c.put(r,b))}return x}).catch(()=>caches.match(r)))});
