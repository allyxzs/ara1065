// main.ts — CLI of ARA 1065 Public Transport Monitor
// (Monitor de Transporte Público).
//
//   bin/ara1065 demo [--json] [--lang en|pt|es]
//   bin/ara1065 analyze exemplo/linhas.json [--json] [--lang en|pt|es]
//   bin/ara1065 grafico [file.svg]
//   bin/ara1065 serve [--porta 10650]
//   bin/ara1065 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analisar, ErroTransporte } from "./transporte.ts";
import { executarDemo, relatorio } from "./demo.ts";
import type { Idioma } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1065 · Public Transport Monitor ${VERSAO}
A line board for public transport — local and private.

Tracks indicators and alerts for lines you describe: punctuality,
occupancy, observed vs target headway and open incidents become a
per-line status (ok / attention / alert / critical), a service score,
derived alerts (crowding, delay, headway, incidents) and a network
summary. It observes nothing by itself: this is NOT an official
real-time feed — it reasons over the numbers you give it.

Usage:
  ./bin/ara1065 demo                            offline demo (fictional lines)
  ./bin/ara1065 demo --lang pt                  demo report in Portuguese (en|pt|es)
  ./bin/ara1065 demo --json                     the same demo as JSON
  ./bin/ara1065 analyze exemplo/linhas.json     analyze lines from a JSON file
  ./bin/ara1065 analyze file.json --json        full analysis as JSON
  ./bin/ara1065 grafico                         print assets/grafico.svg
  ./bin/ara1065 grafico out.svg                 write the chart to out.svg
  ./bin/ara1065 serve                           line board at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1065 --version                       version
  ./bin/ara1065 help                            this help

Input JSON: an array of lines, or {"lines":[...]}. Each line:
  line, mode (bus|metro|tram|train|brt|ferry), punctuality_pct (0–100),
  occupancy_pct (0–150), headway_min, target_headway_min, incidents,
  and optionally name.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

function idioma(args: string[]): Idioma {
  const v = opcao(args, "--lang") ?? "en";
  if (v !== "en" && v !== "pt" && v !== "es")
    throw new ErroTransporte("--lang must be en, pt or es");
  return v;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1065 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json")
        ? JSON.stringify(demo, null, 2)
        : relatorio(demo, undefined, idioma(rest)).trimEnd());
    } else if (cmd === "analyze" || cmd === "analisar") {
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroTransporte("usage: ara1065 analyze <lines.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroTransporte(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const analise = analisar(parsed);
      const titulo = idioma(rest) === "pt" ? `análise de ${file}`
        : idioma(rest) === "es" ? `análisis de ${file}` : `analysis of ${file}`;
      console.log(rest.includes("--json")
        ? JSON.stringify(analise, null, 2)
        : relatorio(analise, titulo, idioma(rest)).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroTransporte("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
