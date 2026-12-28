#!/usr/bin/env python3
"""Pasa los datos de la semana de la página de Claude a la app (index.html).

Uso: python3 -I sincronizar.py pagina.html
Copia solo los datos: tres bloques marcados, la semana, la fecha y las fuentes.
No toca diseño ni código. Si algo no cuadra, avisa y no cambia nada.
"""
import re
import sys
from pathlib import Path

APP = Path(__file__).resolve().parent / "index.html"
BLOQUES = [(f"<!-- {n}:INICIO -->", f"<!-- {n}:FIN -->") for n in ("SEMANA", "PROXIMAS", "CAMBIOS")]
CAMPOS = [('<strong id="week-label">', "</strong>"), ('<span id="upd">', "</span>")]
FUENTES = ("<summary>Fuentes</summary>", "</details>")
PROHIBIDO = re.compile(r"<\s*(script|iframe|object|embed|style|link|meta|form)\b|\son\w+\s*=|javascript:", re.I)


def tramo(html, ini, fin, nombre):
    if html.count(ini) != 1:
        sys.exit(f"ERROR en {nombre}: '{ini}' aparece {html.count(ini)} veces y debe aparecer 1.")
    a = html.index(ini) + len(ini)
    b = html.find(fin, a)
    if b < 0:
        sys.exit(f"ERROR en {nombre}: falta '{fin}'.")
    return a, b


def main():
    if len(sys.argv) != 2:
        sys.exit("Uso: python3 -I sincronizar.py pagina.html")
    origen = Path(sys.argv[1]).read_text(encoding="utf-8")
    app = antes = APP.read_text(encoding="utf-8")
    for ini, fin in BLOQUES + CAMPOS + [FUENTES]:
        a, b = tramo(origen, ini, fin, "la página")
        nuevo = origen[a:b]
        if PROHIBIDO.search(nuevo):
            sys.exit(f"ERROR: hay código no permitido dentro de {ini}")
        for t in ("div", "article", "ul", "li", "table", "tr", "td", "p", "a"):
            if len(re.findall(rf"<{t}[\s>]", nuevo)) != nuevo.count(f"</{t}>"):
                sys.exit(f"ERROR: etiqueta <{t}> sin cerrar dentro de {ini}")
        a, b = tramo(app, ini, fin, "la app")
        app = app[:a] + nuevo + app[b:]
    if app.count('<article class="card"') < 6:
        sys.exit("ERROR: faltan tarjetas de actividades.")
    if app == antes:
        print("Sin cambios: la app ya tiene estos datos.")
        return
    APP.write_text(app, encoding="utf-8")
    print("App actualizada:", re.search(r'id="week-label">([^<]+)', app).group(1))


if __name__ == "__main__":
    main()
