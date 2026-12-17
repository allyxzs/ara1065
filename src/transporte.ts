// transporte.ts — core of ARA 1065 Public Transport Monitor
// (Monitor de Transporte Público).
//
// It reasons only over indicators the user supplies per line —
// punctuality, occupancy, observed vs target headway and open
// incidents. It is NOT an official real-time feed: no GTFS, no GPS,
// no agency API. From those numbers it derives a per-line status
// (ok / attention / alert / critical), a 0–100 service score,
// derived alerts and a network summary.

export class ErroTransporte extends Error {}

export type Modo = "bus" | "metro" | "tram" | "train" | "brt" | "ferry";
export type Status = "ok" | "attention" | "alert" | "critical";
export type Severidade = "low" | "medium" | "high" | "critical";
export type TipoAlerta = "crowding" | "delay" | "headway" | "incidents";

export const MODOS: Modo[] = ["bus", "metro", "tram", "train", "brt", "ferry"];

export interface LinhaEntrada {
  line: string;
  name?: string;
  mode: Modo;
  punctuality_pct: number;
  occupancy_pct: number;
  headway_min: number;
  target_headway_min: number;
  incidents: number;
}

export interface LinhaAnalisada extends LinhaEntrada {
  name: string;
  headwayRatio: number; // observed / target, 1 = on target
  score: number; // 0–100 service score
  status: Status;
}

export interface Alerta {
  line: string;
  type: TipoAlerta;
  severity: Severidade;
  detail: string;
}

export interface Resumo {
  referenceDate: string;
  lineCount: number;
  avgPunctualityPct: number; // simple mean across lines
  avgOccupancyPct: number;
  totalIncidents: number;
  linesInAlert: number; // status alert or critical
  statusCounts: Record<Status, number>;
  alertCounts: Record<Severidade, number>;
  worstLine: string;
  bestLine: string;
  recommendations: string[];
}

export interface Analise {
  lines: LinhaAnalisada[];
  alerts: Alerta[];
  summary: Resumo;
}

const r1 = (v: number) => Math.round(v * 10) / 10;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

// Severity ladder shared by every indicator: 0 ok, 1 attention,
// 2 alert, 3 critical. A line's status is its worst indicator.
const NIVEL_STATUS: Status[] = ["ok", "attention", "alert", "critical"];
const NIVEL_SEVERIDADE: Severidade[] = ["low", "medium", "high", "critical"];

function nivelPontualidade(p: number): number {
  if (p < 70) return 3;
  if (p < 80) return 2;
  if (p < 90) return 1;
  return 0;
}
function nivelLotacao(o: number): number {
  if (o >= 100) return 3;
  if (o >= 90) return 2;
  if (o >= 80) return 1;
  return 0;
}
function nivelIntervalo(ratio: number): number {
  if (ratio > 2) return 3;
  if (ratio > 1.5) return 2;
  if (ratio > 1.2) return 1;
  return 0;
}
function nivelIncidentes(n: number): number {
  if (n >= 3) return 3;
  if (n >= 2) return 2;
  if (n >= 1) return 1;
  return 0;
}

export function pontuar(l: LinhaEntrada): number {
  const ratio = l.headway_min / l.target_headway_min;
  let score = 100;
  score -= (100 - l.punctuality_pct) * 0.5;
  score -= clamp((l.occupancy_pct - 70) * 0.4, 0, 16);
  score -= clamp((ratio - 1) * 25, 0, 30);
  score -= clamp(l.incidents * 8, 0, 24);
  return r1(clamp(score, 0, 100));
}

export function statusDaLinha(l: LinhaEntrada): Status {
  const nivel = Math.max(
    nivelPontualidade(l.punctuality_pct),
    nivelLotacao(l.occupancy_pct),
    nivelIntervalo(l.headway_min / l.target_headway_min),
    nivelIncidentes(l.incidents),
  );
  return NIVEL_STATUS[nivel];
}

function alertasDaLinha(l: LinhaEntrada): Alerta[] {
  const out: Alerta[] = [];
  const ratio = l.headway_min / l.target_headway_min;
  const push = (type: TipoAlerta, nivel: number, detail: string) => {
    if (nivel > 0) out.push({ line: l.line, type, severity: NIVEL_SEVERIDADE[nivel], detail });
  };
  push("crowding", nivelLotacao(l.occupancy_pct),
    `occupancy ${l.occupancy_pct}% of capacity`);
  push("delay", nivelPontualidade(l.punctuality_pct),
    `punctuality ${l.punctuality_pct}% (target 90%+)`);
  push("headway", nivelIntervalo(ratio),
    `headway ${l.headway_min} min vs target ${l.target_headway_min} min (${r1(ratio)}x)`);
  push("incidents", nivelIncidentes(l.incidents),
    `${l.incidents} open incident(s)`);
  return out;
}

function numero(obj: Record<string, unknown>, campo: string, ...aliases: string[]): number {
  for (const k of [campo, ...aliases]) {
    if (obj[k] !== undefined) {
      const v = obj[k];
      if (typeof v !== "number" || !Number.isFinite(v))
        throw new ErroTransporte(`field "${campo}" must be a finite number`);
      return v;
    }
  }
  throw new ErroTransporte(`missing field "${campo}"`);
}

export function validarLinha(raw: unknown, indice: number): LinhaEntrada {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw))
    throw new ErroTransporte(`line #${indice + 1} must be an object`);
  const o = raw as Record<string, unknown>;
  const line = o.line ?? o.id;
  if (typeof line !== "string" || line.trim() === "")
    throw new ErroTransporte(`line #${indice + 1}: "line" must be a non-empty string`);
  const mode = typeof o.mode === "string" ? o.mode.toLowerCase() : "";
  if (!MODOS.includes(mode as Modo))
    throw new ErroTransporte(`line ${line}: "mode" must be one of ${MODOS.join(", ")}`);
  const l: LinhaEntrada = {
    line: line.trim(),
    name: typeof o.name === "string" && o.name.trim() !== "" ? o.name.trim() : undefined,
    mode: mode as Modo,
    punctuality_pct: numero(o, "punctuality_pct", "punctualityPct"),
    occupancy_pct: numero(o, "occupancy_pct", "occupancyPct"),
    headway_min: numero(o, "headway_min", "headwayMin"),
    target_headway_min: numero(o, "target_headway_min", "targetHeadwayMin"),
    incidents: numero(o, "incidents"),
  };
  if (l.punctuality_pct < 0 || l.punctuality_pct > 100)
    throw new ErroTransporte(`line ${l.line}: punctuality_pct must be 0..100`);
  if (l.occupancy_pct < 0 || l.occupancy_pct > 150)
    throw new ErroTransporte(`line ${l.line}: occupancy_pct must be 0..150 (>100 = crush load)`);
  if (l.headway_min <= 0 || l.headway_min > 240)
    throw new ErroTransporte(`line ${l.line}: headway_min must be >0 and <=240`);
  if (l.target_headway_min <= 0 || l.target_headway_min > 240)
    throw new ErroTransporte(`line ${l.line}: target_headway_min must be >0 and <=240`);
  if (!Number.isInteger(l.incidents) || l.incidents < 0)
    throw new ErroTransporte(`line ${l.line}: incidents must be an integer >= 0`);
  return l;
}

export function extrairLinhas(input: unknown): LinhaEntrada[] {
  const arr = Array.isArray(input)
    ? input
    : (input as { lines?: unknown; linhas?: unknown } | null)?.lines ??
      (input as { linhas?: unknown } | null)?.linhas;
  if (!Array.isArray(arr))
    throw new ErroTransporte('input must be an array of lines or {"lines":[...]}');
  if (arr.length === 0) throw new ErroTransporte("at least one line is required");
  if (arr.length > 500) throw new ErroTransporte("at most 500 lines per analysis");
  const linhas = arr.map(validarLinha);
  const seen = new Set<string>();
  for (const l of linhas) {
    if (seen.has(l.line)) throw new ErroTransporte(`duplicate line "${l.line}"`);
    seen.add(l.line);
  }
  return linhas;
}

const ORDEM_SEVERIDADE: Record<Severidade, number> = { critical: 0, high: 1, medium: 2, low: 3 };

export function analisar(input: unknown, referenceDate = "2026-12-17"): Analise {
  const entradas = extrairLinhas(input);
  const lines: LinhaAnalisada[] = entradas.map((l) => ({
    ...l,
    name: l.name ?? l.line,
    headwayRatio: r1(l.headway_min / l.target_headway_min * 100) / 100,
    score: pontuar(l),
    status: statusDaLinha(l),
  }));
  const alerts = entradas.flatMap(alertasDaLinha)
    .sort((a, b) => ORDEM_SEVERIDADE[a.severity] - ORDEM_SEVERIDADE[b.severity]
      || a.line.localeCompare(b.line) || a.type.localeCompare(b.type));

  const statusCounts: Record<Status, number> = { ok: 0, attention: 0, alert: 0, critical: 0 };
  for (const l of lines) statusCounts[l.status]++;
  const alertCounts: Record<Severidade, number> = { low: 0, medium: 0, high: 0, critical: 0 };
  for (const a of alerts) alertCounts[a.severity]++;

  const pior = [...lines].sort((a, b) => a.score - b.score || a.line.localeCompare(b.line))[0];
  const melhor = [...lines].sort((a, b) => b.score - a.score || a.line.localeCompare(b.line))[0];

  const recommendations: string[] = [];
  if (statusCounts.critical > 0) recommendations.push("critical-lines-first");
  if (alerts.some((a) => a.type === "crowding" && (a.severity === "high" || a.severity === "critical"))) recommendations.push("add-capacity-crowded");
  if (alerts.some((a) => a.type === "headway" && (a.severity === "high" || a.severity === "critical"))) recommendations.push("restore-headway");
  if (alerts.some((a) => a.type === "delay" && (a.severity === "high" || a.severity === "critical"))) recommendations.push("investigate-delays");
  if (alerts.some((a) => a.type === "incidents")) recommendations.push("clear-open-incidents");
  if (recommendations.length === 0) recommendations.push("keep-routine-monitoring");

  return {
    lines,
    alerts,
    summary: {
      referenceDate,
      lineCount: lines.length,
      avgPunctualityPct: r1(lines.reduce((s, l) => s + l.punctuality_pct, 0) / lines.length),
      avgOccupancyPct: r1(lines.reduce((s, l) => s + l.occupancy_pct, 0) / lines.length),
      totalIncidents: lines.reduce((s, l) => s + l.incidents, 0),
      linesInAlert: statusCounts.alert + statusCounts.critical,
      statusCounts,
      alertCounts,
      worstLine: pior.line,
      bestLine: melhor.line,
      recommendations,
    },
  };
}
