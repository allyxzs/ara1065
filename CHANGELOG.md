# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1065 Public Transport Monitor (Monitor de
  Transporte Público), family 10xx Mundo Físico & Ambiente.
- Per-line status (ok/attention/alert/critical) from punctuality,
  occupancy, headway vs target and open incidents; 0–100 service
  score; derived crowding/delay/headway/incident alerts; network
  summary (simple-mean punctuality, lines in alert, worst/best line)
  and recommendations.
- CLI: `demo`, `analyze <lines.json>`, `grafico`, `serve`,
  `--version`, with `--lang en|pt|es` reports and `--json`.
- Local API on 127.0.0.1:10650 (`/api/health`, `/api/demo`,
  `POST /api/analyze`) and a trilingual line-board page (EN default,
  PT, ES) with a saved language preference.
- Deterministic demo (8 fictional lines, 2026-12-17) and chart.
  Honest limit: user-supplied indicators, not an official real-time
  feed.
