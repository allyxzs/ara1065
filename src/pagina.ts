// pagina.ts — trilingual line-board page (EN default, PT, ES).
// Hero component: a departure-board style panel of lines (punctuality,
// occupancy meter, headway vs target) with an alerts rail beside it.
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.

export const DICIONARIOS = {
  en: {
    title: "Public Transport Monitor",
    subtitle: "A line board for the network you describe: punctuality, crowding, headway against target and open incidents, turned into status and alerts.",
    boardPill: "Line board · local only · not an official feed",
    avgPunctuality: "Avg punctuality",
    avgOccupancy: "Avg occupancy",
    linesInAlert: "Lines in alert",
    openIncidents: "Open incidents",
    lineBoard: "Line board",
    punctuality: "Punctuality",
    occupancy: "Occupancy",
    headway: "Headway",
    target: "target",
    incidents: "Incidents",
    score: "score",
    alerts: "Alerts",
    noAlerts: "No alerts for these lines.",
    summary: "Network summary",
    worstLine: "Worst line",
    bestLine: "Best line",
    recommendations: "Recommended next steps",
    loadDemo: "Reload demo lines",
    analyzeTitle: "Analyze your own line",
    analyzeHint: "Type indicators you observed or received; nothing leaves this machine.",
    fLine: "Line", fName: "Name", fMode: "Mode",
    fPunct: "Punctuality (%)", fOcc: "Occupancy (%)",
    fHeadway: "Headway now (min)", fTarget: "Target headway (min)",
    fIncidents: "Open incidents",
    analyze: "Analyze line",
    result: "Result",
    error: "Could not analyze. Check the values and try again.",
    loading: "Loading demo lines…",
    status_ok: "OK", status_attention: "Attention", status_alert: "Alert", status_critical: "Critical",
    mode_bus: "Bus", mode_metro: "Metro", mode_tram: "Tram", mode_train: "Train", mode_brt: "BRT", mode_ferry: "Ferry",
    alert_crowding: "Crowding", alert_delay: "Delay", alert_headway: "Headway", alert_incidents: "Incidents",
    sev_low: "Low", sev_medium: "Medium", sev_high: "High", sev_critical: "Critical",
    rec_critical: "Handle critical lines first.",
    rec_capacity: "Add capacity on crowded lines.",
    rec_headway: "Restore headway toward the target.",
    rec_delay: "Investigate the causes of delay.",
    rec_incidents: "Clear the open incidents.",
    rec_routine: "Keep routine monitoring.",
    limits: "Honest limits: this board only reasons over indicators you provide. It is not an official real-time feed and does not replace the transport authority's information; the demo lines are fictional.",
    footer: "ARA 1065 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Monitor de Transporte Público",
    subtitle: "Um painel de linhas para a rede que você descreve: pontualidade, lotação, intervalo contra a meta e incidentes abertos, virando status e alertas.",
    boardPill: "Painel de linhas · só local · não é feed oficial",
    avgPunctuality: "Pontualidade média",
    avgOccupancy: "Lotação média",
    linesInAlert: "Linhas em alerta",
    openIncidents: "Incidentes abertos",
    lineBoard: "Painel de linhas",
    punctuality: "Pontualidade",
    occupancy: "Lotação",
    headway: "Intervalo",
    target: "meta",
    incidents: "Incidentes",
    score: "nota",
    alerts: "Alertas",
    noAlerts: "Nenhum alerta para estas linhas.",
    summary: "Resumo da rede",
    worstLine: "Pior linha",
    bestLine: "Melhor linha",
    recommendations: "Próximos passos recomendados",
    loadDemo: "Recarregar linhas da demo",
    analyzeTitle: "Analise sua própria linha",
    analyzeHint: "Digite indicadores que você observou ou recebeu; nada sai desta máquina.",
    fLine: "Linha", fName: "Nome", fMode: "Modal",
    fPunct: "Pontualidade (%)", fOcc: "Lotação (%)",
    fHeadway: "Intervalo atual (min)", fTarget: "Intervalo meta (min)",
    fIncidents: "Incidentes abertos",
    analyze: "Analisar linha",
    result: "Resultado",
    error: "Não foi possível analisar. Confira os valores e tente de novo.",
    loading: "Carregando linhas da demo…",
    status_ok: "OK", status_attention: "Atenção", status_alert: "Alerta", status_critical: "Crítico",
    mode_bus: "Ônibus", mode_metro: "Metrô", mode_tram: "VLT", mode_train: "Trem", mode_brt: "BRT", mode_ferry: "Barca",
    alert_crowding: "Lotação", alert_delay: "Atraso", alert_headway: "Intervalo", alert_incidents: "Incidentes",
    sev_low: "Baixo", sev_medium: "Médio", sev_high: "Alto", sev_critical: "Crítico",
    rec_critical: "Trate primeiro as linhas críticas.",
    rec_capacity: "Reforce a capacidade das linhas lotadas.",
    rec_headway: "Restaure o intervalo rumo à meta.",
    rec_delay: "Investigue as causas dos atrasos.",
    rec_incidents: "Resolva os incidentes abertos.",
    rec_routine: "Mantenha o monitoramento de rotina.",
    limits: "Limites honestos: este painel só raciocina sobre indicadores que você fornece. Não é um feed oficial em tempo real e não substitui as informações do órgão de transporte; as linhas da demo são fictícias.",
    footer: "ARA 1065 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Monitor de Transporte Público",
    subtitle: "Un panel de líneas para la red que describes: puntualidad, ocupación, intervalo contra la meta e incidentes abiertos, convertidos en estado y alertas.",
    boardPill: "Panel de líneas · solo local · no es un feed oficial",
    avgPunctuality: "Puntualidad media",
    avgOccupancy: "Ocupación media",
    linesInAlert: "Líneas en alerta",
    openIncidents: "Incidentes abiertos",
    lineBoard: "Panel de líneas",
    punctuality: "Puntualidad",
    occupancy: "Ocupación",
    headway: "Intervalo",
    target: "meta",
    incidents: "Incidentes",
    score: "nota",
    alerts: "Alertas",
    noAlerts: "Sin alertas para estas líneas.",
    summary: "Resumen de la red",
    worstLine: "Peor línea",
    bestLine: "Mejor línea",
    recommendations: "Próximos pasos recomendados",
    loadDemo: "Recargar líneas de la demo",
    analyzeTitle: "Analiza tu propia línea",
    analyzeHint: "Escribe indicadores que observaste o recibiste; nada sale de esta máquina.",
    fLine: "Línea", fName: "Nombre", fMode: "Modo",
    fPunct: "Puntualidad (%)", fOcc: "Ocupación (%)",
    fHeadway: "Intervalo actual (min)", fTarget: "Intervalo meta (min)",
    fIncidents: "Incidentes abiertos",
    analyze: "Analizar línea",
    result: "Resultado",
    error: "No se pudo analizar. Revisa los valores e inténtalo de nuevo.",
    loading: "Cargando líneas de la demo…",
    status_ok: "OK", status_attention: "Atención", status_alert: "Alerta", status_critical: "Crítico",
    mode_bus: "Autobús", mode_metro: "Metro", mode_tram: "Tranvía", mode_train: "Tren", mode_brt: "BRT", mode_ferry: "Ferry",
    alert_crowding: "Ocupación", alert_delay: "Retraso", alert_headway: "Intervalo", alert_incidents: "Incidentes",
    sev_low: "Bajo", sev_medium: "Medio", sev_high: "Alto", sev_critical: "Crítico",
    rec_critical: "Atiende primero las líneas críticas.",
    rec_capacity: "Añade capacidad en las líneas saturadas.",
    rec_headway: "Restaura el intervalo hacia la meta.",
    rec_delay: "Investiga las causas de los retrasos.",
    rec_incidents: "Resuelve los incidentes abiertos.",
    rec_routine: "Mantén el monitoreo de rutina.",
    limits: "Límites honestos: este panel solo razona sobre indicadores que tú proporcionas. No es un feed oficial en tiempo real y no reemplaza la información del organismo de transporte; las líneas de la demo son ficticias.",
    footer: "ARA 1065 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
} as const;

export type Idioma = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1065 · Public Transport Monitor</title>
<style>
:root{--bg:#0b0d12;--panel:rgba(22,26,38,.78);--panel2:rgba(30,35,52,.62);--line:#2a3049;--yel:#ffd23f;--yel2:#f5a623;--text:#f4f1e4;--muted:#9aa3b8;--orange:#ff7a45;--red:#ff4d5e;--amber:#ffb020}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 500px at 88% -10%,rgba(255,210,63,.16) 0,transparent 60%),radial-gradient(720px 440px at -10% 34%,rgba(64,84,180,.18) 0,transparent 55%),var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:space-between}
.brand{display:flex;gap:16px;align-items:center;min-width:min(100%,340px);flex:1}
.sign{flex:0 0 66px;height:66px;border-radius:16px;background:linear-gradient(150deg,var(--yel),var(--yel2));position:relative;box-shadow:0 0 34px rgba(255,210,63,.45)}
.sign:before{content:"";position:absolute;left:11px;right:11px;top:31px;height:5px;border-radius:99px;background:#151310}
.sign:after{content:"";position:absolute;left:13px;top:25px;width:15px;height:15px;border-radius:50%;background:#151310;box-shadow:27px 0 0 #151310}
h1{margin:0;font-size:clamp(27px,5vw,43px);letter-spacing:-.02em}h1 .n{color:var(--yel)}
.sub{color:var(--muted);max-width:640px;margin:6px 0 0;line-height:1.45}
.pill{display:inline-block;margin-top:10px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;color:var(--yel);font-size:12.5px;background:var(--panel)}
.langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:14px}
.langs button.on{background:var(--yel);color:#1c1705}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:14px;margin:24px 0}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:16px 18px;backdrop-filter:blur(8px)}
.stat .v{font-size:38px;font-weight:850;color:var(--yel);line-height:1}
.stat .k{color:var(--muted);font-size:13px;margin-top:6px}
h2{font-size:20px;margin:8px 0 12px}
.boardwrap{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:18px;align-items:start}
@media(max-width:900px){.boardwrap{grid-template-columns:minmax(0,1fr)}}
.board{background:linear-gradient(165deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:22px;padding:8px 14px;backdrop-filter:blur(8px)}
.row{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;padding:14px 4px;border-bottom:1px dashed #232941}
.row:last-child{border-bottom:0}
.badge-line{flex:0 0 auto;min-width:52px;text-align:center;background:var(--yel);color:#1c1705;font-weight:900;font-size:17px;border-radius:10px;padding:8px 8px}
.badge-line.critical{background:var(--red);color:#fff}.badge-line.alert{background:var(--orange);color:#fff}.badge-line.attention{background:var(--amber);color:#241a02}
.who{flex:1 1 150px;min-width:min(100%,150px)}
.who .name{font-size:17px;font-weight:750;overflow-wrap:anywhere}
.who .mode{color:var(--muted);font-size:13px}
.metric{flex:0 1 150px;min-width:min(100%,118px)}
.metric .big{font-size:30px;font-weight:850;line-height:1}
.metric .k{color:var(--muted);font-size:12px;margin-top:3px}
.meter{height:8px;border-radius:99px;background:#171c2c;margin-top:7px;overflow:hidden}
.meter i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--yel2),var(--yel))}
.meter.hot i{background:linear-gradient(90deg,var(--amber),var(--orange),var(--red))}
.chip{flex:0 0 auto;border:1px solid var(--line);border-radius:999px;padding:6px 13px;font-size:13px;color:var(--muted);background:rgba(11,13,18,.5)}
.chip b{color:var(--text)}
.status{flex:0 0 auto;border-radius:999px;padding:6px 14px;font-weight:800;font-size:13px;border:1px solid var(--line)}
.s-ok{color:var(--yel)}.s-attention{color:var(--amber)}.s-alert{color:var(--orange)}.s-critical{color:#fff;background:var(--red);border-color:var(--red)}
.alerts{display:flex;flex-direction:column;gap:9px}
.alert{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;background:var(--panel);border:1px solid var(--line);border-left:5px solid var(--amber);border-radius:14px;padding:11px 15px}
.alert.high{border-left-color:var(--orange)}.alert.critical{border-left-color:var(--red)}
.alert .sev{font-weight:800}.alert .det{color:var(--muted);font-size:12.5px;overflow-wrap:anywhere}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:18px;margin-top:22px}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,165px),1fr));gap:12px}
label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:5px}
input,select{background:#0e1220;border:1px solid var(--line);border-radius:12px;color:var(--text);padding:10px 12px;font-size:15px;width:100%}
.btn{background:var(--yel);color:#1c1705;border:0;border-radius:999px;padding:11px 22px;font-weight:800;cursor:pointer;font-size:15px}
.btn.ghost{background:transparent;color:var(--yel);border:1px solid #6b5a1d}
#result{margin-top:14px;white-space:pre-wrap;line-height:1.55}
.muted{color:var(--muted)}footer{margin-top:30px;color:var(--muted);font-size:13px;line-height:1.6}
ul.rec{margin:8px 0;padding-left:20px;line-height:1.6}
.rows{color:var(--muted);font-size:15px;line-height:1.7}.rows b{color:var(--text)}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand"><div class="sign" aria-hidden="true"></div>
    <div><h1><span class="n">ARA 1065</span> · <span data-i18n="title"></span></h1>
    <p class="sub" data-i18n="subtitle"></p>
    <span class="pill" data-i18n="boardPill"></span></div>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<section class="stats" id="stats"></section>

<div class="boardwrap">
  <section>
    <h2 data-i18n="lineBoard"></h2>
    <div class="board" id="board"><p class="muted" data-i18n="loading"></p></div>
    <p><button class="btn ghost" id="reload" type="button" data-i18n="loadDemo"></button></p>
  </section>
  <section>
    <h2 data-i18n="alerts"></h2>
    <div class="alerts" id="alerts"></div>
    <h2 style="margin-top:22px" data-i18n="summary"></h2>
    <div class="panel" style="margin-top:0" id="summary"></div>
  </section>
</div>

<div class="panel">
  <h2 data-i18n="analyzeTitle"></h2>
  <p class="muted" data-i18n="analyzeHint"></p>
  <form id="form">
    <label><span data-i18n="fLine"></span><input id="f-line" value="B99"></label>
    <label><span data-i18n="fName"></span><input id="f-name" value="My line"></label>
    <label><span data-i18n="fMode"></span><select id="f-mode">
      <option value="bus" data-i18n="mode_bus"></option>
      <option value="metro" data-i18n="mode_metro"></option>
      <option value="tram" data-i18n="mode_tram"></option>
      <option value="train" data-i18n="mode_train"></option>
      <option value="brt" data-i18n="mode_brt"></option>
      <option value="ferry" data-i18n="mode_ferry"></option>
    </select></label>
    <label><span data-i18n="fPunct"></span><input id="f-punct" type="number" step="any" value="84"></label>
    <label><span data-i18n="fOcc"></span><input id="f-occ" type="number" step="any" value="93"></label>
    <label><span data-i18n="fHeadway"></span><input id="f-headway" type="number" step="any" value="13"></label>
    <label><span data-i18n="fTarget"></span><input id="f-target" type="number" step="any" value="8"></label>
    <label><span data-i18n="fIncidents"></span><input id="f-incidents" type="number" step="1" value="1"></label>
    <label><span>&nbsp;</span><button class="btn" type="submit" data-i18n="analyze"></button></label>
  </form>
  <div id="result" aria-live="polite"></div>
</div>

<footer><p data-i18n="limits"></p><p data-i18n="footer"></p></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1065-lang") || "en";
if (!I18N[lang]) lang = "en";
var demo = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
var REC = {"critical-lines-first":"rec_critical","add-capacity-crowded":"rec_capacity","restore-headway":"rec_headway","investigate-delays":"rec_delay","clear-open-incidents":"rec_incidents","keep-routine-monitoring":"rec_routine"};
function stat(v, k){ return '<div class="stat"><div class="v">' + v + '</div><div class="k">' + k + '</div></div>'; }
function render(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1065 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  if (!demo) return;
  var s = demo.summary;
  document.getElementById("stats").innerHTML =
    stat(s.avgPunctualityPct + "%", t("avgPunctuality")) +
    stat(s.avgOccupancyPct + "%", t("avgOccupancy")) +
    stat(s.linesInAlert + " / " + s.lineCount, t("linesInAlert")) +
    stat(s.totalIncidents, t("openIncidents"));
  document.getElementById("board").innerHTML = demo.lines.map(function(l){
    var occW = Math.min(100, l.occupancy_pct);
    return '<div class="row"><div class="badge-line ' + l.status + '">' + esc(l.line) + '</div>' +
      '<div class="who"><div class="name">' + esc(l.name) + '</div><div class="mode">' + t("mode_" + l.mode) + ' · ' + t("score") + ' ' + l.score + '</div></div>' +
      '<div class="metric"><div class="big">' + l.punctuality_pct + '%</div><div class="k">' + t("punctuality") + '</div>' +
      '<div class="meter"><i style="width:' + l.punctuality_pct + '%"></i></div></div>' +
      '<div class="metric"><div class="big">' + l.occupancy_pct + '%</div><div class="k">' + t("occupancy") + '</div>' +
      '<div class="meter' + (l.occupancy_pct >= 90 ? " hot" : "") + '"><i style="width:' + occW + '%"></i></div></div>' +
      '<span class="chip">' + t("headway") + ' <b>' + l.headway_min + ' min</b> · ' + t("target") + ' ' + l.target_headway_min + ' min</span>' +
      '<span class="status s-' + l.status + '">' + t("status_" + l.status) + '</span></div>';
  }).join("");
  document.getElementById("alerts").innerHTML = demo.alerts.length ? demo.alerts.map(function(a){
    return '<div class="alert ' + a.severity + '"><span class="sev">' + t("sev_" + a.severity) + '</span><b>' + esc(a.line) + ' · ' + t("alert_" + a.type) + '</b><span class="det">' + esc(a.detail) + '</span></div>';
  }).join("") : '<p class="muted">' + t("noAlerts") + '</p>';
  document.getElementById("summary").innerHTML =
    '<div class="rows">' + t("worstLine") + ' <b>' + esc(s.worstLine) + '</b><br>' +
    t("bestLine") + ' <b>' + esc(s.bestLine) + '</b></div>' +
    '<h3>' + t("recommendations") + '</h3><ul class="rec">' +
    s.recommendations.map(function(r){ return '<li>' + t(REC[r] || r) + '</li>'; }).join("") + '</ul>';
}
function loadDemo(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){ demo = d; render(); })
    .catch(function(){ document.getElementById("board").innerHTML = '<p class="muted">' + t("error") + '</p>'; });
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ lang = b.getAttribute("data-lang"); localStorage.setItem("ara1065-lang", lang); render(); });
});
document.getElementById("reload").addEventListener("click", loadDemo);
document.getElementById("form").addEventListener("submit", function(ev){
  ev.preventDefault();
  var num = function(id){ return parseFloat(document.getElementById(id).value); };
  var line = { line: document.getElementById("f-line").value, name: document.getElementById("f-name").value,
    mode: document.getElementById("f-mode").value, punctuality_pct: num("f-punct"),
    occupancy_pct: num("f-occ"), headway_min: num("f-headway"),
    target_headway_min: num("f-target"), incidents: num("f-incidents") };
  fetch("/api/analyze", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lines: [line] }) })
    .then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || "error"); return d; }); })
    .then(function(d){
      var l = d.lines[0];
      var out = [t("result") + ": " + l.line + " " + l.name + " — " + t("status_" + l.status) + " (" + t("score") + " " + l.score + ")",
        t("punctuality") + ": " + l.punctuality_pct + "% · " + t("occupancy") + ": " + l.occupancy_pct + "% · " +
        t("headway") + ": " + l.headway_min + "/" + l.target_headway_min + " min · " + t("incidents") + ": " + l.incidents];
      if (d.alerts.length) d.alerts.forEach(function(a){ out.push(t("sev_" + a.severity) + " · " + t("alert_" + a.type) + " — " + a.detail); });
      else out.push(t("noAlerts"));
      document.getElementById("result").textContent = out.join("\\n");
    })
    .catch(function(){ document.getElementById("result").textContent = t("error"); });
});
render(); loadDemo();
</script>
</body>
</html>
`;
}
