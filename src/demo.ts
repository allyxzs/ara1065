// demo.ts — deterministic offline demo: 8 fictional lines, fixed date,
// plus the CLI report in EN (default), PT and ES (--lang).
import { analisar } from "./transporte.ts";
import type { Analise, LinhaEntrada } from "./transporte.ts";

export const DATA_REFERENCIA = "2026-12-17";
export type Idioma = "en" | "pt" | "es";

export const LINHAS_DEMO: LinhaEntrada[] = [
  { line: "M1", name: "Central Loop", mode: "metro", punctuality_pct: 96, occupancy_pct: 72, headway_min: 4, target_headway_min: 4, incidents: 0 },
  { line: "M2", name: "Harbor Line", mode: "metro", punctuality_pct: 76, occupancy_pct: 108, headway_min: 7, target_headway_min: 4, incidents: 2 },
  { line: "T3", name: "Old Town Tram", mode: "tram", punctuality_pct: 93, occupancy_pct: 64, headway_min: 6, target_headway_min: 6, incidents: 0 },
  { line: "B12", name: "University Bus", mode: "bus", punctuality_pct: 88, occupancy_pct: 91, headway_min: 9, target_headway_min: 7, incidents: 1 },
  { line: "B7", name: "Hillcrest Bus", mode: "bus", punctuality_pct: 82, occupancy_pct: 78, headway_min: 14, target_headway_min: 10, incidents: 0 },
  { line: "B21", name: "Airport Bus", mode: "bus", punctuality_pct: 64, occupancy_pct: 96, headway_min: 18, target_headway_min: 8, incidents: 3 },
  { line: "R1", name: "North Rail", mode: "train", punctuality_pct: 91, occupancy_pct: 85, headway_min: 12, target_headway_min: 10, incidents: 1 },
  { line: "F1", name: "Bay Ferry", mode: "ferry", punctuality_pct: 97, occupancy_pct: 55, headway_min: 20, target_headway_min: 20, incidents: 0 },
];

export function executarDemo(): Analise {
  return analisar(LINHAS_DEMO, DATA_REFERENCIA);
}

const TEXTOS = {
  en: {
    title: "ARA 1065 Public Transport Monitor",
    demo: "demo (fictional lines)",
    lines: "Lines", avgPunct: "Avg punctuality", avgOcc: "Avg occupancy",
    inAlert: "Lines in alert", incidents: "Open incidents",
    board: "Line board (score / status / punctuality / occupancy / headway):",
    alerts: "Alerts",
    worst: "Worst line", best: "Best line",
    recommendations: "Recommendations",
    note: ["Note: indicators supplied by you (fictional in the demo) — this",
      "is not an official real-time feed and does not replace the",
      "transport authority's own information."],
    status: { ok: "ok", attention: "attention", alert: "alert", critical: "critical" },
    alertType: { crowding: "crowding", delay: "delay", headway: "headway", incidents: "incidents" },
    severity: { low: "low", medium: "medium", high: "high", critical: "critical" },
    rec: {
      "critical-lines-first": "handle critical lines first",
      "add-capacity-crowded": "add capacity on crowded lines",
      "restore-headway": "restore headway toward target",
      "investigate-delays": "investigate the causes of delay",
      "clear-open-incidents": "clear open incidents",
      "keep-routine-monitoring": "keep routine monitoring",
    } as Record<string, string>,
  },
  pt: {
    title: "ARA 1065 Monitor de Transporte Público",
    demo: "demo (linhas fictícias)",
    lines: "Linhas", avgPunct: "Pontualidade média", avgOcc: "Lotação média",
    inAlert: "Linhas em alerta", incidents: "Incidentes abertos",
    board: "Painel de linhas (nota / status / pontualidade / lotação / intervalo):",
    alerts: "Alertas",
    worst: "Pior linha", best: "Melhor linha",
    recommendations: "Recomendações",
    note: ["Nota: indicadores informados por você (fictícios na demo) — isto",
      "não é um feed oficial em tempo real e não substitui as",
      "informações do órgão de transporte."],
    status: { ok: "ok", attention: "atenção", alert: "alerta", critical: "crítico" },
    alertType: { crowding: "lotação", delay: "atraso", headway: "intervalo", incidents: "incidentes" },
    severity: { low: "baixo", medium: "médio", high: "alto", critical: "crítico" },
    rec: {
      "critical-lines-first": "tratar primeiro as linhas críticas",
      "add-capacity-crowded": "reforçar a capacidade das linhas lotadas",
      "restore-headway": "restaurar o intervalo rumo à meta",
      "investigate-delays": "investigar as causas dos atrasos",
      "clear-open-incidents": "resolver os incidentes abertos",
      "keep-routine-monitoring": "manter o monitoramento de rotina",
    } as Record<string, string>,
  },
  es: {
    title: "ARA 1065 Monitor de Transporte Público",
    demo: "demo (líneas ficticias)",
    lines: "Líneas", avgPunct: "Puntualidad media", avgOcc: "Ocupación media",
    inAlert: "Líneas en alerta", incidents: "Incidentes abiertos",
    board: "Panel de líneas (nota / estado / puntualidad / ocupación / intervalo):",
    alerts: "Alertas",
    worst: "Peor línea", best: "Mejor línea",
    recommendations: "Recomendaciones",
    note: ["Nota: indicadores aportados por ti (ficticios en la demo) — esto",
      "no es un feed oficial en tiempo real y no reemplaza la",
      "información del organismo de transporte."],
    status: { ok: "ok", attention: "atención", alert: "alerta", critical: "crítico" },
    alertType: { crowding: "ocupación", delay: "retraso", headway: "intervalo", incidents: "incidentes" },
    severity: { low: "bajo", medium: "medio", high: "alto", critical: "crítico" },
    rec: {
      "critical-lines-first": "atender primero las líneas críticas",
      "add-capacity-crowded": "añadir capacidad en las líneas saturadas",
      "restore-headway": "restaurar el intervalo hacia la meta",
      "investigate-delays": "investigar las causas de los retrasos",
      "clear-open-incidents": "resolver los incidentes abiertos",
      "keep-routine-monitoring": "mantener el monitoreo de rutina",
    } as Record<string, string>,
  },
} as const;

export function relatorio(a: Analise = executarDemo(), titulo?: string, lang: Idioma = "en"): string {
  const t = TEXTOS[lang];
  const s = a.summary;
  const lines = [
    `${t.title} — ${titulo ?? t.demo} (${s.referenceDate})`,
    `${t.lines}: ${s.lineCount} · ${t.avgPunct}: ${s.avgPunctualityPct}% · ${t.avgOcc}: ${s.avgOccupancyPct}%`,
    `${t.inAlert}: ${s.linesInAlert} · ${t.incidents}: ${s.totalIncidents} · ok ${s.statusCounts.ok} · ${t.status.attention} ${s.statusCounts.attention} · ${t.status.alert} ${s.statusCounts.alert} · ${t.status.critical} ${s.statusCounts.critical}`,
    "",
    t.board,
    ...a.lines.map((l) =>
      `  ${l.line.padEnd(4)} ${l.name.padEnd(16)} ${l.mode.padEnd(6)} score ${String(l.score).padStart(5)}  ${t.status[l.status].padEnd(9)} punct ${l.punctuality_pct}%  occ ${l.occupancy_pct}%  headway ${l.headway_min}/${l.target_headway_min} min  incidents ${l.incidents}`),
    "",
    `${t.alerts}: ${a.alerts.length} (${t.severity.critical} ${s.alertCounts.critical}, ${t.severity.high} ${s.alertCounts.high}, ${t.severity.medium} ${s.alertCounts.medium})`,
    ...a.alerts.map((al) => `  [${t.severity[al.severity]}] ${al.line} ${t.alertType[al.type]} — ${al.detail}`),
    "",
    `${t.worst}: ${s.worstLine} · ${t.best}: ${s.bestLine}`,
    `${t.recommendations}: ${s.recommendations.map((r) => t.rec[r] ?? r).join("; ")}`,
    ...t.note,
  ];
  return lines.join("\n") + "\n";
}
