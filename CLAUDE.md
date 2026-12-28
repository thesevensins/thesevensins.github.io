# App The Seven Sins: guía para Claude

App instalable del clan The Seven Sins con el reinicio semanal de Destiny 2. Página de fans, sin relación con Bungie.

**Antes de trabajar, lee `BITACORA.md`. Al terminar, agrega ahí lo que hiciste.** La usan dos espacios que no ven la conversación del otro: Cowork (diseño, contenido y Discord) y Code (este repositorio y su automatización).

## Dónde vive cada cosa

| Qué | Dónde |
|---|---|
| Página original | https://claude.ai/artifact/RoCVXjWs2WChharXCwUKwH |
| App publicada | https://thesevensins.github.io (GitHub Pages, rama `main`) |

La página manda. Los datos de la semana se cambian primero ahí y luego se copian a la app.

## Cada martes (hora del centro de México)

1. 11:00 am: reinicio del juego.
2. 1:17 pm: una tarea de Claude actualiza la página.
3. 1:47 pm: otra tarea copia los datos a la app con `python3 -I sincronizar.py /tmp/pagina.html`.

## Archivos

- `index.html`: toda la app (diseño, código y datos).
- `sincronizar.py`: copia solo los datos de la semana. Se detiene si algo no cuadra.
- `avisos.js`: panel de avisos, solo existe en la app. `sw.js` decide el texto de cada aviso.
- `servicio/avisos-worker.js`: copia del programa `avisos` de Cloudflare que los envía. Cambiar este archivo no cambia el programa: hay que publicarlo también en Cloudflare. Lee `#week-label` para saber cuándo avisar del reinicio.
- `manifest.webmanifest`, `sw.js`, `icono-*.png`: hacen que se instale y abra sin internet.

## Reglas

- No borres los comentarios `SEMANA`, `PROXIMAS` y `CAMBIOS` (`INICIO` y `FIN`), ni `#week-label`, `#upd` o la lista de Fuentes: `sincronizar.py` los necesita.
- Los datos de la semana no se editan a mano en `index.html`.
- La página original debe quedarse en menos de 95 mil caracteres. Si crece más, `read_artifact` la entrega en partes y la tarea de los martes no puede copiarla. Tampoco debe tener renglones de más de 4 mil caracteres, porque la herramienta los cuenta como varios.
- El código de `index.html` está compactado. Los cambios de diseño se hacen sobre `fuente/pagina.html` (sus datos de la semana no se actualizan) y luego se compactan.
- `sincronizar.py` no copia diseño. Un cambio de diseño se hace en la página y en la app, y se anota en la bitácora.
- Conserva en `index.html` lo que solo lleva la app: el enlace al manifiesto, los íconos, el registro de `sw.js` y la línea de `avisos.js`.
- Todo en español de México, con palabras sencillas. Las horas siempre dicen "hora del centro de México", sin nombrar ciudades.
- Ningún dato sin fuente. Lo que no se pueda confirmar se marca como "no confirmado".
- Vharok y las siete mascotas son diseños propios del clan. No se agregan personajes, logos ni arte de Bungie ni de otras marcas.
- Autor de los cambios: `thesevensins <374832502+thesevensins@users.noreply.github.com>`. Nunca un correo personal.
- El dueño autorizó subir directo a `main`. Nunca con push forzado.

## Este repositorio es público

No escribas aquí contraseñas, claves, correos personales, enlaces de WhatsApp o de invitación, webhooks de Discord ni conversaciones o datos de miembros.
