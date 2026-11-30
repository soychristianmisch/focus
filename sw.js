/* Focus: solo notificaciones. No guarda nada en caché, para no servir versiones viejas. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{
    const c=L.find(x=>'focus' in x);if(c)return c.focus();
    return self.clients.openWindow('./');
  }));
});
