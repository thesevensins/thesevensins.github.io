# Bitácora

Lo más nuevo va arriba. Cada entrada lleva fecha, quién (Cowork o Code), qué cambió y qué falta. Dos o tres líneas bastan. Las actualizaciones normales de cada martes no se anotan, solo si algo falla.

## Pendientes

- [x] Tarea de los martes a la 1:47 pm creada, conectada a este repositorio y probada (Code).
- [ ] Revisar la primera actualización automática, el 29 de diciembre de 2026 (Cowork).
- [ ] Ver que llegue el aviso del reinicio, el 29 de diciembre (Cowork). Los de Distorsión ya se probaron. Sustituye al botón "Recordarme".
- [ ] Resumen automático en Discord cada martes (Cowork).

## Registro

### 28 dic 2026, Cowork (revisión general)
- La tarjeta de instalar ya no sale si la app está instalada en ese celular (Android). En iPhone no se puede saber desde Safari, así que se muestra una vez y vuelve a los 30 días.
- La página había crecido y ya no se leía completa en una sola lectura, así que la tarea de los martes habría fallado. Se compactó de 99 a 91 mil caracteres, con el mismo diseño. La versión legible está en `fuente/pagina.html`.
- Revisión completa: menú, casillas, resumen, armaduras, destinos, sin internet, anchos de 320 a 1280, y un martes simulado con `sincronizar.py`. Sin fallas.

### 28 dic 2026, Cowork (tarjeta para instalar)
- Al entrar desde el navegador del celular sale una tarjeta para instalar la app. Si Chrome no ofrece la instalación, o en iPhone, muestra los pasos. Si la cierran, vuelve a salir a los 3 días (`avisos.js`).

### 28 dic 2026, Cowork (fluidez en celulares)
- La entrada ahora espera a que la página esté cargada y el fondo se mueva fluido (mínimo unos 3 segundos, máximo unos 7). Mientras, el fondo no se anima.
- El fondo ya no se vuelve a dibujar completo en cada cuadro, y los personajes de las secciones que no se ven quedan en pausa.
- Avisos: se quitó el botón de prueba. Al activarlos llega solo un aviso de bienvenida. Probado en un celular Android real: llegaron la bienvenida y el aviso de Distorsión de las 2:00 pm, diez minutos antes.
- Botón "Instalar app" en el encabezado, solo si no está instalada (`avisos.js`).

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
