# ARA 1065 · Monitor de Transporte Público

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demo de ARA 1065](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1065" width="96">

> **Todas las líneas en un solo panel: puntualidad, ocupación e intervalo de un vistazo.**

ARA 1065 es un panel de líneas local y privado para el transporte público.
Describes las líneas que te importan — puntualidad, ocupación, intervalo
observado contra la meta (el tiempo entre vehículos) e incidentes abiertos
— y deriva un estado por línea (**ok / atención / alerta / crítico**), una
nota de servicio de 0 a 100, alertas de ocupación, retraso, intervalo e
incidentes, además de un resumen de la red con la peor y la mejor línea y
los próximos pasos recomendados.

Funciona por completo en tu máquina: sin cuenta, sin telemetría, sin red
externa, cero dependencias. La interfaz es trilingüe — **inglés (por
defecto), portugués y español** — con selector visible y preferencia
guardada.

## Límites honestos primero

Esto **no es un feed oficial en tiempo real**. No tiene GTFS, ni GPS, ni
API de ningún organismo: solo razona sobre indicadores **que tú
proporcionas** y no reemplaza la información del organismo de transporte.
Las líneas de la demo son ficticias. Trata el estado como una ayuda de
lectura para números que ya tienes, no como verdad operativa en vivo.

## Demo

Sin conexión, determinista, 8 líneas ficticias (2026-12-17). El informe de
la CLI habla los tres idiomas con `--lang`:

```console
$ ./bin/ara1065 demo --lang es
ARA 1065 Monitor de Transporte Público — demo (líneas ficticias) (2026-12-17)
Líneas: 8 · Puntualidad media: 85.9% · Ocupación media: 81.1%
Líneas en alerta: 3 · Incidentes abiertos: 7 · ok 3 · atención 2 · alerta 1 · crítico 2

Panel de líneas (nota / estado / puntualidad / ocupación / intervalo):
  M1   Central Loop     metro  score  97.2  ok        punct 96%  occ 72%  headway 4/4 min  incidents 0
  M2   Harbor Line      metro  score  38.1  crítico   punct 76%  occ 108%  headway 7/4 min  incidents 2
  T3   Old Town Tram    tram   score  96.5  ok        punct 93%  occ 64%  headway 6/6 min  incidents 0
  B12  University Bus   bus    score  70.5  alerta    punct 88%  occ 91%  headway 9/7 min  incidents 1
  B7   Hillcrest Bus    bus    score  77.8  atención  punct 82%  occ 78%  headway 14/10 min  incidents 0
  B21  Airport Bus      bus    score  17.6  crítico   punct 64%  occ 96%  headway 18/8 min  incidents 3
  R1   North Rail       train  score  76.5  atención  punct 91%  occ 85%  headway 12/10 min  incidents 1
  F1   Bay Ferry       ferry  score  98.5  ok        punct 97%  occ 55%  headway 20/20 min  incidents 0

Alertas: 16 (crítico 4, alto 5, medio 7)
  ...
Peor línea: B21 · Mejor línea: F1
Recomendaciones: atender primero las líneas críticas; añadir capacidad en las líneas saturadas; restaurar el intervalo hacia la meta; investigar las causas de los retrasos; resolver los incidentes abiertos
```

`--json` imprime el análisis completo en JSON; `--lang en` (por defecto) y
`--lang pt` cambian el idioma del informe.

## Cómo funcionan el estado y las alertas

Cada indicador recibe un nivel; el estado de la línea es su peor nivel:

| Indicador | atención | alerta | crítico |
| --- | --- | --- | --- |
| Puntualidad | < 90% | < 80% | < 70% |
| Ocupación | ≥ 80% | ≥ 90% | ≥ 100% (saturación) |
| Intervalo vs meta | > 1,2× | > 1,5× | > 2× |
| Incidentes abiertos | ≥ 1 | ≥ 2 | ≥ 3 |

Todo indicador más allá del nivel de atención también genera una alerta
(ocupación / retraso / intervalo / incidentes) con severidad media, alta o
crítica. La nota de servicio empieza en 100 y descuenta déficit de
puntualidad, ocupación por encima del 70%, desvío de intervalo e
incidentes.

## Analiza tus propias líneas

```console
$ ./bin/ara1065 analyze exemplo/linhas.json
$ ./bin/ara1065 analyze mis-lineas.json --json --lang es
```

La entrada es un array JSON de líneas, o `{"lines":[...]}`. Cada línea:

```json
{"line": "B12", "name": "University Bus", "mode": "bus",
 "punctuality_pct": 88, "occupancy_pct": 91,
 "headway_min": 9, "target_headway_min": 7, "incidents": 1}
```

`mode` es uno de `bus`, `metro`, `tram`, `train`, `brt`, `ferry`; `name`
es opcional; se aceptan alias camelCase de los campos.

## Panel web y API

```console
$ ./bin/ara1065 serve
ARA 1065 Public Transport Monitor 1.0.0 at http://127.0.0.1:10650/ (local only)
```

Abre <http://127.0.0.1:10650/> para el panel oscuro de líneas (acento
amarillo `#ffd23f`): franja de estadísticas, filas del panel con
puntualidad, medidores de ocupación e intervalos, columna de alertas,
resumen de la red y formulario para analizar tu propia línea. Selector
EN/PT/ES, inglés por defecto, preferencia guardada en `localStorage`.

![Panel de líneas de ARA 1065](assets/print.png)

| Ruta | Qué devuelve |
| --- | --- |
| `GET /` | la página trilingüe del panel de líneas |
| `GET /api/health` | `{"ok":true,"agente":"ara1065","porta":10650}` |
| `GET /api/demo` | análisis completo de la demo en JSON |
| `POST /api/analyze` | análisis de las líneas enviadas (`{"lines":[...]}`) |

El servidor escucha **solo en 127.0.0.1:10650**.

## Gráfico

`./bin/ara1065 grafico` imprime un SVG determinista (barras de puntualidad
teñidas por estado, anillos de ocupación, línea de meta del 90%) — los
mismos bytes de [assets/grafico.svg](assets/grafico.svg), verificados por
`make check`.

![Puntualidad por línea de la demo](assets/grafico.svg)

## Cómo ejecutarlo

Requiere Node.js 22+ (type stripping nativo de TypeScript). Cero
dependencias, nada que instalar.

```console
./bin/ara1065 demo          # demo sin conexión
./bin/ara1065 serve         # panel en http://127.0.0.1:10650/
make test                   # node --test tests/*.test.ts
make check                  # tests + diff del gráfico + demo + ejemplo
```

## Tests

18 tests con `node --test`: escalera de estados y regla del peor
indicador, alertas derivadas, monotonía de la nota, resumen de la red
(puntualidad media simple, líneas en alerta, peor línea), validación de
entrada, demo y gráfico deterministas, diccionarios trilingües con claves
idénticas, los tres README enlazándose entre sí y la API HTTP (contrato de
health, demo, analyze, 400, 404).

## Privacidad

Local y privado por diseño: el servidor escucha solo en 127.0.0.1, sin
llamadas de red externa, sin CDN, sin telemetría y sin cuenta. Los
indicadores de tus líneas nunca salen de la máquina.

## Estructura del proyecto

```
src/transporte.ts   núcleo: validación, estado, nota, alertas, resumen
src/demo.ts         líneas ficticias de la demo + informe EN/PT/ES de la CLI
src/pagina.ts       página trilingüe del panel (EN por defecto, PT, ES)
src/servidor.ts     servidor HTTP local + API JSON
src/grafico.ts      gráfico SVG determinista
src/main.ts         CLI: demo, analyze, grafico, serve, --version
exemplo/linhas.json entrada de ejemplo
tools/make_assets.py regenera print.png y demo.gif (PIL)
```

## Licencia

MIT © 2026 allyxzs. Parte de la familia ARA (10xx · Mundo Físico y
Ambiente).
