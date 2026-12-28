/* Primero busca la version nueva en internet; sin conexion usa la ultima guardada */
const C='seven-sins', API='https://avisos.thesevensins.workers.dev';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icono-v3-192.png','avisos.js'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.startsWith(API))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))))});

/* Avisos: llegan vacios y aqui se decide el texto, segun la hora y lo que eligio la persona */
const HR=36e5,ANCLA=Date.UTC(2026,10,5,5),D=[['europa','Europa'],['nessus','Nessus'],['cosmo','Cosmódromo'],['zme','Zona Muerta Europea'],['sonada','Ciudad Soñada'],['trono','Mundo Trono de Savathûn'],['luna','Luna']];
const destino=t=>D[(((4+Math.floor((t-ANCLA)/HR))%7)+7)%7];
async function texto(){let e={};const c=await caches.open('ss-avisos');try{const r=await c.match('./_avisos');if(r)e=await r.json()}catch(x){}
  const now=Date.now(),min=new Date(now).getUTCMinutes();
  if(e.prueba>now-15e4){delete e.prueba;await c.put('./_avisos',new Response(JSON.stringify(e)));return{t:'Avisos activados',b:'Vharok te avisará cuando toque tu destino.',g:'prueba',u:'./#distorsiones'}}
  const t=Math.floor(now/HR)*HR+(min>=45?HR:0),d=destino(t);
  if((min>=45||min<10)&&e.d&&d[0]in e.d){const f=Math.max(1,Math.round((t-now)/6e4));
    return{t:`Distorsión en ${d[1]}`,b:t>now?`Empieza en ${f===1?'1 minuto':f+' minutos'} y dura una hora. Reúne a tu escuadra.`:'Ya empezó. Termina al cambiar la hora.',g:'distorsion',u:'./#distorsiones'}}
  return{t:'Ya está el reinicio semanal',b:'Entra a ver las actividades y recompensas de esta semana.',g:'reinicio',u:'./#semana'}}
self.addEventListener('push',e=>e.waitUntil(texto().then(m=>self.registration.showNotification(m.t,{body:m.b,tag:m.g,icon:'icono-v3-192.png',badge:'insignia-96.png',data:m.u,lang:'es-MX'}))));
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL(e.notification.data||'./',self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async w=>{const c=w.find(x=>x.url.startsWith(self.registration.scope));if(c){await c.focus();if('navigate'in c)return c.navigate(u).catch(()=>{});return}return self.clients.openWindow(u)}))});
