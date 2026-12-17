import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, pontuar, statusDaLinha, ErroTransporte } from "../src/transporte.ts";
import type { LinhaEntrada } from "../src/transporte.ts";
import { executarDemo, relatorio, LINHAS_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const linha = (p: Partial<LinhaEntrada>): LinhaEntrada => ({
  line: "X1", mode: "bus", punctuality_pct: 95, occupancy_pct: 60,
  headway_min: 6, target_headway_min: 6, incidents: 0, ...p,
});

test("a healthy line is ok, scores high and raises no alerts", () => {
  const a = analisar([linha({})]);
  assert.equal(a.lines[0].status, "ok");
  assert.ok(a.lines[0].score >= 95);
  assert.equal(a.alerts.length, 0);
  assert.deepEqual(a.summary.recommendations, ["keep-routine-monitoring"]);
});

test("status ladder: worst indicator wins (attention/alert/critical)", () => {
  assert.equal(statusDaLinha(linha({ punctuality_pct: 88 })), "attention");
  assert.equal(statusDaLinha(linha({ occupancy_pct: 92 })), "alert");
  assert.equal(statusDaLinha(linha({ headway_min: 13 })), "critical"); // >2x target
  assert.equal(statusDaLinha(linha({ incidents: 2 })), "alert");
  assert.equal(statusDaLinha(linha({ punctuality_pct: 65, occupancy_pct: 50 })), "critical");
});

test("derived alerts cover crowding, delay, headway and incidents", () => {
  const a = analisar([linha({
    punctuality_pct: 75, occupancy_pct: 105, headway_min: 10, incidents: 3,
  })]);
  const types = a.alerts.map((x) => x.type).sort();
  assert.deepEqual(types, ["crowding", "delay", "headway", "incidents"]);
  assert.equal(a.alerts[0].severity, "critical"); // sorted worst first
  assert.ok(a.summary.recommendations.includes("critical-lines-first"));
  assert.ok(a.summary.recommendations.includes("add-capacity-crowded"));
  assert.ok(a.summary.recommendations.includes("restore-headway"));
});

test("score penalizes every bad indicator monotonically", () => {
  const base = pontuar(linha({}));
  assert.ok(pontuar(linha({ punctuality_pct: 80 })) < base);
  assert.ok(pontuar(linha({ occupancy_pct: 110 })) < base);
  assert.ok(pontuar(linha({ headway_min: 12 })) < base);
  assert.ok(pontuar(linha({ incidents: 2 })) < base);
  assert.ok(pontuar(linha({ punctuality_pct: 0, occupancy_pct: 150, headway_min: 60, incidents: 9 })) >= 0);
});

test("network summary: simple mean punctuality, lines in alert, worst line", () => {
  const a = analisar([
    linha({ line: "A", punctuality_pct: 100 }),
    linha({ line: "B", punctuality_pct: 60, occupancy_pct: 120, incidents: 4 }),
    linha({ line: "C", punctuality_pct: 80 }),
  ]);
  assert.equal(a.summary.avgPunctualityPct, 80);
  assert.equal(a.summary.linesInAlert, 1);
  assert.equal(a.summary.worstLine, "B");
  assert.equal(a.summary.bestLine, "A");
  assert.equal(a.summary.totalIncidents, 4);
  assert.equal(a.summary.statusCounts.critical, 1);
});

test("accepts {lines:[...]}, bare arrays and camelCase aliases", () => {
  const camel = [{ line: "C1", mode: "metro", punctualityPct: 93, occupancyPct: 70, headwayMin: 5, targetHeadwayMin: 5, incidents: 0 }];
  assert.equal(analisar(camel).lines[0].status, "ok");
  assert.equal(analisar({ lines: [linha({})] }).summary.lineCount, 1);
});

test("validation rejects bad input with ErroTransporte", () => {
  const bad: unknown[] = [
    [], {}, { lines: [] },
    [linha({ mode: "rocket" as never })],
    [linha({ punctuality_pct: 101 })],
    [linha({ occupancy_pct: 200 })],
    [linha({ headway_min: 0 })],
    [linha({ target_headway_min: -1 })],
    [linha({ incidents: 1.5 })],
    [linha({ line: "  " })],
    [linha({}), linha({})], // duplicate line
    [{ line: "Z", mode: "bus" }], // missing numbers
  ];
  for (const b of bad) assert.throws(() => analisar(b), ErroTransporte, JSON.stringify(b));
});

test("demo is deterministic: 8 fictional lines, known summary", () => {
  const a = executarDemo();
  assert.equal(a.summary.lineCount, 8);
  assert.equal(a.summary.referenceDate, "2026-12-17");
  assert.equal(a.summary.worstLine, "B21");
  assert.equal(a.summary.linesInAlert, 3); // M2, B12, B21
  assert.deepEqual(executarDemo(), a);
  assert.equal(LINHAS_DEMO.length, 8);
});

test("CLI report renders in en, pt and es", () => {
  assert.ok(relatorio(executarDemo(), undefined, "en").includes("Public Transport Monitor"));
  assert.ok(relatorio(executarDemo(), undefined, "pt").includes("Monitor de Transporte Público"));
  assert.ok(relatorio(executarDemo(), undefined, "pt").includes("Painel de linhas"));
  assert.ok(relatorio(executarDemo(), undefined, "es").includes("Panel de líneas"));
  assert.ok(relatorio().includes("not an official"));
});

test("grafico is deterministic SVG with the yellow accent", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.ok(svg.startsWith("<svg"));
  assert.ok(svg.includes("#ffd23f"));
  assert.ok(svg.includes("B21"));
});
