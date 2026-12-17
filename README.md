# ARA 1065 · Public Transport Monitor

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1065 demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1065 logo" width="96">

> **Every line on one board — punctuality, crowding and headway at a glance.**

ARA 1065 is a local, private line board for public transport. You describe
the lines you care about — punctuality, occupancy, observed vs target
headway (the interval between vehicles) and open incidents — and it derives
a per-line status (**ok / attention / alert / critical**), a 0–100 service
score, alerts for crowding, delay, headway drift and incidents, plus a
network summary with the worst and best lines and recommended next steps.

It runs entirely on your machine: no account, no telemetry, no external
network, zero dependencies. The interface is trilingual — **English
(default), Portuguese and Spanish** — with a visible selector and a saved
preference.

## Honest limits first

This is **not an official real-time feed**. It has no GTFS, no GPS and no
agency API: it only reasons over indicators **you** supply, and it does not
replace the transport authority's own information. The demo lines are
fictional. Treat the status as a reading aid for numbers you already have,
not as live operational truth.

## Demo

Offline, deterministic, 8 fictional lines (2026-12-17):

```console
$ ./bin/ara1065 demo
ARA 1065 Public Transport Monitor — demo (fictional lines) (2026-12-17)
Lines: 8 · Avg punctuality: 85.9% · Avg occupancy: 81.1%
Lines in alert: 3 · Open incidents: 7 · ok 3 · attention 2 · alert 1 · critical 2

Line board (score / status / punctuality / occupancy / headway):
  M1   Central Loop     metro  score  97.2  ok        punct 96%  occ 72%  headway 4/4 min  incidents 0
  M2   Harbor Line      metro  score  38.1  critical  punct 76%  occ 108%  headway 7/4 min  incidents 2
  T3   Old Town Tram    tram   score  96.5  ok        punct 93%  occ 64%  headway 6/6 min  incidents 0
  B12  University Bus   bus    score  70.5  alert     punct 88%  occ 91%  headway 9/7 min  incidents 1
  B7   Hillcrest Bus    bus    score  77.8  attention punct 82%  occ 78%  headway 14/10 min  incidents 0
  B21  Airport Bus      bus    score  17.6  critical  punct 64%  occ 96%  headway 18/8 min  incidents 3
  R1   North Rail       train  score  76.5  attention punct 91%  occ 85%  headway 12/10 min  incidents 1
  F1   Bay Ferry       ferry  score  98.5  ok        punct 97%  occ 55%  headway 20/20 min  incidents 0

Alerts: 16 (critical 4, high 5, medium 7)
  [critical] B21 delay — punctuality 64% (target 90%+)
  [critical] B21 headway — headway 18 min vs target 8 min (2.3x)
  [critical] B21 incidents — 3 open incident(s)
  [critical] M2 crowding — occupancy 108% of capacity
  ...

Worst line: B21 · Best line: F1
Recommendations: handle critical lines first; add capacity on crowded lines; restore headway toward target; investigate the causes of delay; clear open incidents
```

The report also speaks Portuguese and Spanish: `./bin/ara1065 demo --lang pt`
(or `--lang es`), and `--json` prints the full analysis as JSON.

## How status and alerts work

Each indicator gets a level; a line's status is its worst level:

| Indicator | attention | alert | critical |
| --- | --- | --- | --- |
| Punctuality | < 90% | < 80% | < 70% |
| Occupancy | ≥ 80% | ≥ 90% | ≥ 100% (crush load) |
| Headway vs target | > 1.2× | > 1.5× | > 2× |
| Open incidents | ≥ 1 | ≥ 2 | ≥ 3 |

Every indicator past the attention line also raises an alert
(crowding / delay / headway / incidents) with severity medium, high or
critical. The service score starts at 100 and subtracts for punctuality
deficit, occupancy above 70%, headway drift and incidents.

## Analyze your own lines

```console
$ ./bin/ara1065 analyze exemplo/linhas.json
$ ./bin/ara1065 analyze my-lines.json --json --lang es
```

Input is a JSON array of lines, or `{"lines":[...]}`. Each line:

```json
{"line": "B12", "name": "University Bus", "mode": "bus",
 "punctuality_pct": 88, "occupancy_pct": 91,
 "headway_min": 9, "target_headway_min": 7, "incidents": 1}
```

`mode` is one of `bus`, `metro`, `tram`, `train`, `brt`, `ferry`;
`name` is optional; camelCase field aliases are accepted.

## Web board and API

```console
$ ./bin/ara1065 serve
ARA 1065 Public Transport Monitor 1.0.0 at http://127.0.0.1:10650/ (local only)
```

Open <http://127.0.0.1:10650/> for the dark line board (yellow `#ffd23f`
accent): stats strip, board rows with punctuality, occupancy meters and
headway chips, an alerts rail, network summary and a form to analyze your
own line. Language selector EN/PT/ES, English by default, preference saved
in `localStorage`.

![ARA 1065 line board](assets/print.png)

| Route | What it returns |
| --- | --- |
| `GET /` | the trilingual line-board page |
| `GET /api/health` | `{"ok":true,"agente":"ara1065","porta":10650}` |
| `GET /api/demo` | full demo analysis as JSON |
| `POST /api/analyze` | analysis of the lines you POST (`{"lines":[...]}`) |

The server binds **127.0.0.1:10650 only**.

## Chart

`./bin/ara1065 grafico` prints a deterministic SVG (punctuality bars tinted
by status, occupancy rings, 90% target line) — the same bytes as
[assets/grafico.svg](assets/grafico.svg), checked by `make check`.

![Punctuality per demo line](assets/grafico.svg)

## Run it

Requires Node.js 22+ (native TypeScript type stripping). Zero dependencies,
nothing to install.

```console
./bin/ara1065 demo          # offline demo
./bin/ara1065 serve         # board at http://127.0.0.1:10650/
make test                   # node --test tests/*.test.ts
make check                  # tests + deterministic chart diff + demo + example
```

## Tests

18 tests with `node --test`: status ladder and worst-indicator rule, derived
alerts, score monotonicity, network summary (simple-mean punctuality, lines
in alert, worst line), input validation, deterministic demo and chart,
trilingual dictionaries with identical key sets, the three READMEs linking
each other, and the HTTP API (health contract, demo, analyze, 400s, 404).

## Privacy

Local and private by design: the server listens only on 127.0.0.1, there is
no external network call, no CDN, no telemetry and no account. Your line
indicators never leave the machine.

## Project layout

```
src/transporte.ts   core: validation, status, score, alerts, summary
src/demo.ts         fictional demo lines + EN/PT/ES CLI report
src/pagina.ts       trilingual line-board page (EN default, PT, ES)
src/servidor.ts     local HTTP server + JSON API
src/grafico.ts      deterministic SVG chart
src/main.ts         CLI: demo, analyze, grafico, serve, --version
exemplo/linhas.json example input
tools/make_assets.py regenerates print.png and demo.gif (PIL)
```

## License

MIT © 2026 allyxzs. Part of the ARA family (10xx · Physical World &
Environment).
