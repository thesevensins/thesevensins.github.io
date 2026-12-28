# Bitácora

Lo más nuevo va arriba. Cada entrada lleva fecha, quién (Cowork o Code), qué cambió y qué falta. Dos o tres líneas bastan. Las actualizaciones normales de cada martes no se anotan, solo si algo falla.

## Pendientes

- [x] Tarea de los martes a la 1:47 pm creada, conectada a este repositorio y probada (Code).
- [ ] Revisar la primera actualización automática, el 29 de diciembre de 2026 (Cowork).
- [ ] Probar los avisos en un celular real: prueba, Distorsión y reinicio (Cowork). Sustituye al botón "Recordarme".
- [ ] Resumen automático en Discord cada martes (Cowork).

## Registro

### 28 dic 2026, Cowork (avisos en el celular)
- La app ya tiene el panel "Avisos en tu celular", debajo de Distorsiones (`avisos.js`). Avisa unos 10 minutos antes de los destinos elegidos y cuando la app ya muestra la semana nueva.
- Los manda un programa gratuito en Cloudflare llamado `avisos` (copia del código en `servicio/avisos-worker.js`), con un reloj de cada minuto. Guarda la dirección anónima de envío del celular y sus preferencias, sin nombres ni correos.
- El artefacto no lleva avisos, porque ahí no se pueden mandar notificaciones.
- Falta: prueba real en el celular del dueño y ver el aviso del reinicio del 29 de diciembre.

### 28 dic 2026, Cowork (entrada animada e ícono)
- Entrada animada en la página y en la app: se encienden siete llamas y despierta Vharok. Dura unos 3 segundos, sale una vez por sesión y se salta con un toque. No aparece con "Pausar animación" ni con movimiento reducido.
- Ícono con la cara centrada y nombre nuevo (`icono-v3-*`). Chrome solo actualiza el ícono de una app instalada si cambia el nombre del archivo.
- El botón "Copiar resumen" ahora manda el enlace de la app.

### 28 dic 2026, Code (tarea conectada)
- La tarea de los martes ahora corre en la sesión de Code que ya tiene este repositorio. La tarea anterior, sin repositorio, quedó desactivada.
- Prueba completa: leyó la página, guardó la copia exacta, `sincronizar.py` respondió "Sin cambios" y hay permiso de subir a `main`.
- Si esa sesión de Code se archiva o se borra, la tarea deja de funcionar. Falta ver la primera actualización con datos nuevos, el 29 de diciembre.

### 28 dic 2026, Code (tarea de los martes)
- Tarea creada: "Copiar el reinicio semanal a la app de GitHub", los martes a la 1:47 pm (hora del centro de México).
- Ejecución de prueba: leyó la página y guardó la copia exacta, pero falló porque el repositorio no está conectado a la tarea. La app no cambió.
- Segunda prueba: mismo resultado, la tarea sigue sin el repositorio.

### 28 dic 2026, Cowork
- App publicada en GitHub Pages, con la misma versión que la página: armaduras, frases de los personajes, Distorsiones y jerarquía del clan.
- Ícono centrado para Android.
- Se agregó `sincronizar.py` para pasar los datos de la semana de la página a la app.

### 28 dic 2026, Code
- Prueba sin cambios: leyó la página, `sincronizar.py` respondió "Sin cambios" y la sesión tiene permiso de subir.
- Primera subida real a `main`: README.md.
