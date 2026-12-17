# ARA 1065 · Monitor de Transporte Público

[English](README.md) · **Português** · [Español](README.es.md)

![Demo do ARA 1065](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1065" width="96">

> **Todas as linhas num painel só — pontualidade, lotação e intervalo num relance.**

O ARA 1065 é um painel de linhas local e privado para transporte público.
Você descreve as linhas que importam — pontualidade, lotação, intervalo
observado contra a meta (o tempo entre veículos) e incidentes abertos — e
ele deriva um status por linha (**ok / atenção / alerta / crítico**), uma
nota de serviço de 0 a 100, alertas de lotação, atraso, intervalo e
incidentes, além de um resumo da rede com a pior e a melhor linha e os
próximos passos recomendados.

Roda inteiramente na sua máquina: sem conta, sem telemetria, sem rede
externa, zero dependências. A interface é trilíngue — **inglês (padrão),
português e espanhol** — com seletor visível e preferência salva.

## Limites honestos primeiro

Isto **não é um feed oficial em tempo real**. Não tem GTFS, nem GPS, nem API
de órgão algum: só raciocina sobre indicadores **que você fornece** e não
substitui as informações do órgão de transporte. As linhas da demo são
fictícias. Trate o status como ajuda de leitura para números que você já
tem, não como verdade operacional ao vivo.

## Demo

Offline, determinística, 8 linhas fictícias (2026-12-17). O relatório da CLI
fala os três idiomas com `--lang`:

```console
$ ./bin/ara1065 demo --lang pt
ARA 1065 Monitor de Transporte Público — demo (linhas fictícias) (2026-12-17)
Linhas: 8 · Pontualidade média: 85.9% · Lotação média: 81.1%
Linhas em alerta: 3 · Incidentes abertos: 7 · ok 3 · atenção 2 · alerta 1 · crítico 2

Painel de linhas (nota / status / pontualidade / lotação / intervalo):
  M1   Central Loop     metro  score  97.2  ok        punct 96%  occ 72%  headway 4/4 min  incidents 0
  M2   Harbor Line      metro  score  38.1  crítico   punct 76%  occ 108%  headway 7/4 min  incidents 2
  T3   Old Town Tram    tram   score  96.5  ok        punct 93%  occ 64%  headway 6/6 min  incidents 0
  B12  University Bus   bus    score  70.5  alerta    punct 88%  occ 91%  headway 9/7 min  incidents 1
  B7   Hillcrest Bus    bus    score  77.8  atenção   punct 82%  occ 78%  headway 14/10 min  incidents 0
  B21  Airport Bus      bus    score  17.6  crítico   punct 64%  occ 96%  headway 18/8 min  incidents 3
  R1   North Rail       train  score  76.5  atenção   punct 91%  occ 85%  headway 12/10 min  incidents 1
  F1   Bay Ferry       ferry  score  98.5  ok        punct 97%  occ 55%  headway 20/20 min  incidents 0

Alertas: 16 (crítico 4, alto 5, médio 7)
  ...
Pior linha: B21 · Melhor linha: F1
Recomendações: tratar primeiro as linhas críticas; reforçar a capacidade das linhas lotadas; restaurar o intervalo rumo à meta; investigar as causas dos atrasos; resolver os incidentes abertos
```

`--json` imprime a análise completa em JSON; `--lang en` (padrão) e
`--lang es` trocam o idioma do relatório.

## Como funcionam status e alertas

Cada indicador recebe um nível; o status da linha é o pior nível dela:

| Indicador | atenção | alerta | crítico |
| --- | --- | --- | --- |
| Pontualidade | < 90% | < 80% | < 70% |
| Lotação | ≥ 80% | ≥ 90% | ≥ 100% (superlotação) |
| Intervalo vs meta | > 1,2× | > 1,5× | > 2× |
| Incidentes abertos | ≥ 1 | ≥ 2 | ≥ 3 |

Todo indicador além do nível de atenção também gera um alerta (lotação /
atraso / intervalo / incidentes) com severidade média, alta ou crítica. A
nota de serviço começa em 100 e desconta déficit de pontualidade, lotação
acima de 70%, desvio de intervalo e incidentes.

## Analise suas próprias linhas

```console
$ ./bin/ara1065 analyze exemplo/linhas.json
$ ./bin/ara1065 analyze minhas-linhas.json --json --lang pt
```

A entrada é um array JSON de linhas, ou `{"lines":[...]}`. Cada linha:

```json
{"line": "B12", "name": "University Bus", "mode": "bus",
 "punctuality_pct": 88, "occupancy_pct": 91,
 "headway_min": 9, "target_headway_min": 7, "incidents": 1}
```

`mode` é um de `bus`, `metro`, `tram`, `train`, `brt`, `ferry`; `name` é
opcional; aliases camelCase dos campos são aceitos.

## Painel web e API

```console
$ ./bin/ara1065 serve
ARA 1065 Public Transport Monitor 1.0.0 at http://127.0.0.1:10650/ (local only)
```

Abra <http://127.0.0.1:10650/> para o painel escuro de linhas (acento
amarelo `#ffd23f`): faixa de estatísticas, linhas do painel com
pontualidade, medidores de lotação e intervalos, coluna de alertas, resumo
da rede e formulário para analisar sua própria linha. Seletor EN/PT/ES,
inglês por padrão, preferência salva em `localStorage`.

![Painel de linhas do ARA 1065](assets/print.png)

| Rota | O que devolve |
| --- | --- |
| `GET /` | a página trilíngue do painel de linhas |
| `GET /api/health` | `{"ok":true,"agente":"ara1065","porta":10650}` |
| `GET /api/demo` | análise completa da demo em JSON |
| `POST /api/analyze` | análise das linhas enviadas (`{"lines":[...]}`) |

O servidor escuta **só em 127.0.0.1:10650**.

## Gráfico

`./bin/ara1065 grafico` imprime um SVG determinístico (barras de
pontualidade tingidas pelo status, anéis de lotação, linha de meta de 90%)
— os mesmos bytes de [assets/grafico.svg](assets/grafico.svg), conferidos
pelo `make check`.

![Pontualidade por linha da demo](assets/grafico.svg)

## Como rodar

Requer Node.js 22+ (type stripping nativo de TypeScript). Zero
dependências, nada para instalar.

```console
./bin/ara1065 demo          # demo offline
./bin/ara1065 serve         # painel em http://127.0.0.1:10650/
make test                   # node --test tests/*.test.ts
make check                  # testes + diff do gráfico + demo + exemplo
```

## Testes

18 testes com `node --test`: escada de status e regra do pior indicador,
alertas derivados, monotonicidade da nota, resumo da rede (pontualidade
média simples, linhas em alerta, pior linha), validação de entrada, demo e
gráfico determinísticos, dicionários trilíngues com chaves idênticas, os
três READMEs se linkando e a API HTTP (contrato de health, demo, analyze,
400s, 404).

## Privacidade

Local e privado por desenho: o servidor escuta só em 127.0.0.1, sem chamada
de rede externa, sem CDN, sem telemetria e sem conta. Os indicadores das
suas linhas nunca saem da máquina.

## Estrutura do projeto

```
src/transporte.ts   núcleo: validação, status, nota, alertas, resumo
src/demo.ts         linhas fictícias da demo + relatório EN/PT/ES da CLI
src/pagina.ts       página trilíngue do painel (EN padrão, PT, ES)
src/servidor.ts     servidor HTTP local + API JSON
src/grafico.ts      gráfico SVG determinístico
src/main.ts         CLI: demo, analyze, grafico, serve, --version
exemplo/linhas.json entrada de exemplo
tools/make_assets.py regenera print.png e demo.gif (PIL)
```

## Licença

MIT © 2026 allyxzs. Parte da família ARA (10xx · Mundo Físico & Ambiente).
