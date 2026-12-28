/* Avisos de la app. Solo existe en GitHub: la página de Claude no puede mandar notificaciones.
   El servicio que los envía está en servicio/avisos-worker.js (Cloudflare). */
(() => {
const API = 'https://avisos.thesevensins.workers.dev', HR = 36e5, ANCLA = Date.UTC(2026, 10, 5, 5);
const D = [['europa', 'Europa', '--envidia'], ['nessus', 'Nessus', '--pereza'], ['cosmo', 'Cosmódromo', '--soberbia'], ['zme', 'Zona Muerta Europea', '--gula'], ['sonada', 'Ciudad Soñada', '--lujuria'], ['trono', 'Mundo Trono', '--ira'], ['luna', 'Luna', '--avaricia']];
const CAJA = 'ss-avisos', KEY = './_avisos';
const zona = document.querySelector('#band-dis .dist'); if (!zona) return;
const nota = document.querySelector('.hours h3 + p'); if (nota) nota.textContent = 'Hora del centro de México. Toca un destino para ver cuánto le falta.';
const st = document.createElement('style'); st.textContent = `
#av{margin:22px 0 0;padding:24px;border-radius:20px;background:var(--panel);border:1px solid var(--line)}
#av h3{margin:0 0 6px;font:700 20px/1.3 var(--body);color:#fff}#av p{margin:0 0 16px;color:var(--muted);font-size:15.5px;max-width:62ch}
#av h4{margin:20px 0 10px;font:700 16px/1.3 var(--body)}
#av .ch{display:flex;flex-wrap:wrap;gap:8px}#av .ch button{min-height:44px;padding:8px 16px;border-radius:999px;border:1px solid var(--line);background:none;font-weight:600;font-size:15px;color:var(--fg)}
#av .ch button[aria-pressed=true]{background:var(--c,var(--moon));border-color:var(--c,var(--moon));color:#1c1428}
#av label{display:flex;gap:12px;align-items:center;min-height:44px;font-size:16px}#av input{width:22px;height:22px;flex:none;accent-color:var(--moon)}
#av .fin{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}#av .es2{margin:14px 0 0;color:var(--fg)}#av button:disabled{opacity:.6}`;
document.head.append(st);
const el = document.createElement('div'); el.id = 'av'; zona.after(el);

const slot = t => (((4 + Math.floor((t - ANCLA) / HR)) % 7) + 7) % 7;
const hora = t => new Intl.DateTimeFormat('es-MX', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'America/Mexico_City' }).format(t).replace(/\s?([ap])\.\s?m\./, ' $1m');
const noche = t => { const h = new Date(t - 6 * HR).getUTCHours(); return h >= 23 || h < 8; };
// próxima vez que empieza un destino y todavía alcanza a avisar
function proxima(k, n) { let t = Math.floor(Date.now() / HR) * HR + HR; for (let i = 0; i < 60; i++, t += HR) if (D[slot(t)][0] === k && t - Date.now() > 11 * 6e4 && !(n && noche(t))) return t; return 0; }
const lee = async () => { try { const r = await (await caches.open(CAJA)).match(KEY); return r ? await r.json() : null; } catch (e) { return null; } };
const graba = async o => { try { const c = await caches.open(CAJA); o ? await c.put(KEY, new Response(JSON.stringify(o))) : await c.delete(KEY); } catch (e) {} };
const pide = async (ruta, cuerpo) => { const r = await fetch(API + ruta, cuerpo ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo) } : {}); const j = await r.json(); if (!r.ok) throw new Error(j.error); return j; };
const bin = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));

let e = { d: {}, r: 1, n: 1, siempre: 0 }, sub = null, msg = '', lleno = false;
const puede = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window && 'caches' in window;
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

function limpia() { for (const k in e.d) if (e.d[k] && e.d[k] < Date.now()) delete e.d[k]; }
function pinta() {
  const cab = '<h3>Avisos en tu celular</h3>';
  if (!puede) { el.innerHTML = cab + `<p style="margin:0">${ios ? 'En iPhone, primero agrega la app a tu pantalla de inicio: ábrela en Safari, toca Compartir y luego "Agregar a inicio". Necesitas iOS 16.4 o más nuevo.' : 'Este navegador no permite avisos. Prueba con Chrome.'}</p>`; return; }
  if (Notification.permission === 'denied') { el.innerHTML = cab + '<p style="margin:0">Los avisos están bloqueados. Para activarlos, abre los ajustes de la app o del sitio en tu celular, permite las notificaciones y vuelve a entrar.</p>'; return; }
  if (!sub) {
    el.innerHTML = cab + `<p>Te avisa unos 10 minutos antes de que tu destino se distorsione y cuando la app ya tenga el reinicio de la semana. No pide cuenta ni correo.</p><button class="btn main" type="button" data-a="on">Activar avisos</button><p class="es2" role="status">${msg}</p>`; return;
  }
  limpia();
  const hay = D.filter(x => x[0] in e.d).map(x => [x[1], e.d[x[0]] || proxima(x[0], e.n)]).filter(x => x[1]).sort((a, b) => a[1] - b[1])[0];
  el.innerHTML = cab + `<p>Elige los destinos que te interesan. Te avisa unos 10 minutos antes de que empiecen.</p>
  <div class="ch" role="group" aria-label="Destinos">${D.map(x => `<button type="button" data-d="${x[0]}" style="--c:var(${x[2]})" aria-pressed="${x[0] in e.d}">${x[1]}</button>`).join('')}</div>
  <h4>¿Cuántas veces?</h4><div class="ch" role="group" aria-label="Cuántas veces"><button type="button" data-s="0" aria-pressed="${!e.siempre}">Solo la próxima vez</button><button type="button" data-s="1" aria-pressed="${!!e.siempre}">Cada vez que toque</button></div>
  <div style="margin-top:14px"><label><input type="checkbox" data-c="n" ${e.n ? 'checked' : ''}>No avisar Distorsiones de 11 pm a 8 am (hora del centro de México)</label>
  <label><input type="checkbox" data-c="r" ${e.r ? 'checked' : ''}>Avisarme cuando esté listo el reinicio semanal</label></div>
  <p class="es2" role="status">${msg || (hay ? `Próximo destino: ${hay[0]}, empieza a las ${hora(hay[1])}.` : e.r ? 'Por ahora solo te avisará del reinicio semanal.' : 'No elegiste ningún aviso.')}</p>
  <div class="fin"><button class="btn" type="button" data-a="off">Quitar avisos</button></div>`;
}
async function guarda() {
  limpia(); await graba(e);
  await pide('/guardar', { u: sub.endpoint, d: e.d, r: e.r, n: e.n }); e.ok = Date.now(); await graba(e);
}
let cola = 0;
function pronto() { clearTimeout(cola); msg = 'Guardando...'; pinta(); cola = setTimeout(async () => { try { await guarda(); msg = ''; } catch (x) { msg = 'No se pudo guardar. Revisa tu conexión y vuelve a tocar una opción.'; } pinta(); }, 700); }
const rehace = () => { for (const k in e.d) e.d[k] = e.siempre ? 0 : proxima(k, e.n); };

el.onclick = async ev => {
  const b = ev.target.closest('button'); if (!b) return;
  if (b.dataset.d) { const k = b.dataset.d; if (k in e.d) delete e.d[k]; else e.d[k] = e.siempre ? 0 : proxima(k, e.n); return pronto(); }
  if (b.dataset.s) { e.siempre = +b.dataset.s; rehace(); return pronto(); }
  const a = b.dataset.a; b.disabled = true;
  if (a === 'on') {
    try {
      const pr = await Notification.requestPermission();
      if (pr !== 'granted') { msg = pr === 'denied' ? '' : 'Sin tu permiso no podemos avisarte. Puedes intentarlo de nuevo cuando quieras.'; return pinta(); }
      msg = 'Activando...'; pinta();
      const { clave } = await pide('/clave'), reg = await navigator.serviceWorker.ready;
      sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bin(clave) });
      await guarda(); msg = 'Listo, avisos activados. Ahora elige tus destinos.';
      // aviso de bienvenida: confirma que sí llegan
      e.prueba = Date.now(); await graba(e); pide('/probar', { u: sub.endpoint }).catch(() => {});
    } catch (x) { if (sub) { await sub.unsubscribe().catch(() => {}); sub = null; } msg = 'No se pudieron activar. Revisa tu conexión e inténtalo otra vez.'; }
  } else if (a === 'off') {
    try { await pide('/borrar', { u: sub.endpoint }); } catch (x) {}
    await sub.unsubscribe().catch(() => {}); sub = null; e = { d: {}, r: 1, n: 1, siempre: 0 }; await graba(null); msg = 'Avisos quitados.';
  }
  pinta();
};
el.onchange = ev => { const c = ev.target.dataset.c; if (!c) return; e[c] = ev.target.checked ? 1 : 0; if (c === 'n') rehace(); pronto(); };

(async () => {
  if (puede) {
    const g = await lee(); if (g) e = { ...e, ...g };
    try { const reg = await navigator.serviceWorker.ready; sub = await reg.pushManager.getSubscription(); } catch (x) {}
    // renueva el registro cada semana, o si falló la última vez
    if (sub && g && !(g.ok > Date.now() - 7 * 864e5)) guarda().catch(() => {});
  }
  pinta();
})();
/* Botón para instalar: en Android abre la instalación; si no se puede, explica los pasos */
const actos = document.querySelector('header .acts'), dentro = matchMedia('(display-mode: standalone)').matches || navigator.standalone, android = /Android/.test(navigator.userAgent);
let oferta = null;
if (actos && !dentro) {
  const b = document.createElement('button'), t = document.createElement('p'); b.className = 'btn'; b.type = 'button'; b.textContent = 'Instalar app'; b.hidden = !(ios || android);
  t.className = 'small'; t.hidden = true; t.setAttribute('role', 'status'); actos.append(b); actos.after(t);
  addEventListener('beforeinstallprompt', ev => { ev.preventDefault(); oferta = ev; b.hidden = false; });
  addEventListener('appinstalled', () => { b.hidden = true; t.hidden = false; t.textContent = 'Lista. Ábrela desde el ícono de Vharok en tu pantalla de inicio.'; });
  b.onclick = async () => {
    if (oferta) { const o = oferta; oferta = null; o.prompt(); await o.userChoice.catch(() => {}); return; }
    t.hidden = false; t.textContent = ios ? 'En iPhone: abre esta página en Safari, toca Compartir y luego "Agregar a inicio".' : 'Abre esta página en Chrome, toca el menú de tres puntos y elige "Instalar app" o "Agregar a pantalla principal".';
  };
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) { msg = ''; pinta(); } });
})();
