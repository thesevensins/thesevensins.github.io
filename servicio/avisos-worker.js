// Servicio de avisos de The Seven Sins (Cloudflare Workers, plan gratuito).
// Guarda por celular: direccion anonima de envio, destinos elegidos y si quiere el aviso del reinicio.
// Los avisos van vacios: el celular decide el texto (sw.js). Usa un espacio KV llamado DB y un reloj de cada minuto.
const APP = 'https://thesevensins.github.io';
const HR = 36e5, ANCLA = Date.UTC(2026, 10, 5, 5);
const ORDEN = ['europa', 'nessus', 'cosmo', 'zme', 'sonada', 'trono', 'luna'];
const LOTE = 40, MAX = 280;
const destino = t => ORDEN[(((4 + Math.floor((t - ANCLA) / HR)) % 7) + 7) % 7];
const noche = t => { const h = new Date(t - 6 * HR).getUTCHours(); return h >= 23 || h < 8; };
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const txt = s => new TextEncoder().encode(s);
const ALG = { name: 'ECDSA', namedCurve: 'P-256' };

function valido(u) {
  try {
    const x = new URL(u), h = x.hostname;
    return x.protocol === 'https:' && !x.port && !x.username && u.length < 700 &&
      (h === 'fcm.googleapis.com' || h === 'updates.push.services.mozilla.com' || h.endsWith('.push.apple.com') || h.endsWith('.notify.windows.com'));
  } catch (e) { return false; }
}
async function id(u) { return 's:' + b64(await crypto.subtle.digest('SHA-256', txt(u))); }

async function firmador(env) {
  const c = await env.DB.get('clave', 'json');
  if (!c) throw new Error('falta iniciar');
  const k = await crypto.subtle.importKey('jwk', c.privada, ALG, false, ['sign']), hechos = {};
  return async u => {
    const aud = new URL(u).origin;
    if (!hechos[aud]) {
      const p = b64(txt('{"typ":"JWT","alg":"ES256"}')) + '.' + b64(txt(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 36e3, sub: APP })));
      hechos[aud] = `vapid t=${p}.${b64(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, k, txt(p)))}, k=${c.publica}`;
    }
    return hechos[aud];
  };
}
async function enviar(u, firma, ttl) {
  try {
    const r = await fetch(u, { method: 'POST', headers: { Authorization: await firma(u), TTL: String(ttl), Urgency: 'high', 'Content-Length': '0' } });
    return r.status;
  } catch (e) { return 0; }
}
async function repartir(env, lote, quiere, ttl) {
  const { keys } = await env.DB.list({ prefix: 's:', limit: MAX });
  const van = keys.slice(lote * LOTE, (lote + 1) * LOTE).filter(k => k.metadata && quiere(k.metadata));
  if (!van.length) return 0;
  const firma = await firmador(env);
  const r = await Promise.all(van.map(async k => [k.name, await enviar(k.metadata.u, firma, ttl)]));
  const fuera = r.filter(x => x[1] === 404 || x[1] === 410).slice(0, 5);
  await Promise.all(fuera.map(x => env.DB.delete(x[0])));
  const mal = r.filter(x => x[1] < 200 || x[1] > 299).map(x => x[1]);
  console.log('avisos', van.length, 'fallas', mal.join(',') || 'ninguna');
  return van.length;
}
export async function reloj(env, ahora) {
  const min = new Date(ahora).getUTCMinutes(), minuto = Math.floor(ahora / 6e4);
  // Del minuto 50 al 56: Distorsion que empieza en la siguiente hora
  if (min >= 50 && min <= 56) {
    const t = Math.floor(ahora / HR) * HR + HR, d = destino(t), n = noche(t);
    return repartir(env, min - 50, m => m.d && d in m.d && (m.d[d] === 0 || Math.abs(m.d[d] - t) < 6e4) && !(m.n && n), (60 - min) * 60);
  }
  if (min < 10 || min > 40) return;
  // Reinicio: avisa cuando la app ya muestra otra semana. Se reparte por lotes desde 3 minutos despues.
  const { value: antes, metadata } = await env.DB.getWithMetadata('semana');
  const lote = metadata && metadata.m ? minuto - metadata.m - 3 : 99;
  if (lote < 0) return;
  if (lote < MAX / LOTE) return repartir(env, lote, m => m.r, 43200);
  if (min > 30 || min % 5) return;
  const r = await fetch(APP + '/?r=' + minuto);
  const s = r.ok && ((await r.text()).match(/id="week-label">([^<]{5,60})</) || [])[1];
  if (s && s !== antes) await env.DB.put('semana', s, antes ? { metadata: { m: minuto } } : {});
}

export default {
  async scheduled(e, env) { await reloj(env, e.scheduledTime); },
  async fetch(req, env) {
    const ruta = new URL(req.url).pathname, origen = req.headers.get('Origin');
    const H = { 'Access-Control-Allow-Origin': APP, 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'GET,POST', 'Access-Control-Max-Age': '86400', Vary: 'Origin' };
    const di = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...H, 'Content-Type': 'application/json' } });
    if (req.method === 'OPTIONS') return new Response(null, { headers: H });
    if (req.method === 'GET' && ruta === '/iniciar') {
      if (!await env.DB.get('clave')) {
        const k = await crypto.subtle.generateKey(ALG, true, ['sign', 'verify']);
        await env.DB.put('clave', JSON.stringify({ publica: b64(await crypto.subtle.exportKey('raw', k.publicKey)), privada: await crypto.subtle.exportKey('jwk', k.privateKey) }));
      }
      return di({ ok: true });
    }
    if (req.method === 'GET' && ruta === '/clave') { const c = await env.DB.get('clave', 'json'); return c ? di({ clave: c.publica }) : di({ error: 'sin iniciar' }, 503); }
    if (req.method !== 'POST' || origen !== APP) return di({ error: 'no permitido' }, 403);
    const cuerpo = await req.text();
    if (cuerpo.length > 2000) return di({ error: 'muy largo' }, 413);
    let p; try { p = JSON.parse(cuerpo); } catch (e) { return di({ error: 'datos' }, 400); }
    if (!p || !valido(p.u)) return di({ error: 'direccion' }, 400);
    if (ruta === '/guardar') {
      const d = {};
      for (const k of ORDEN) if (p.d && Number.isFinite(p.d[k]) && p.d[k] >= 0) d[k] = Math.floor(p.d[k]);
      const metadata = { u: p.u, d, r: p.r ? 1 : 0, n: p.n ? 1 : 0 };
      if (JSON.stringify(metadata).length > 1000) return di({ error: 'muy largo' }, 413);
      await env.DB.put(await id(p.u), '', { metadata, expirationTtl: 180 * 86400 });
      return di({ ok: true });
    }
    if (ruta === '/borrar') { await env.DB.delete(await id(p.u)); return di({ ok: true }); }
    if (ruta === '/probar') { const s = await enviar(p.u, await firmador(env), 120); return di({ ok: s >= 200 && s < 300, estado: s }); }
    return di({ error: 'ruta' }, 404);
  }
};
