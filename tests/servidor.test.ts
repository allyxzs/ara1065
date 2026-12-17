import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1065", porta: 10650 });
});

test("GET /api/demo returns the fictional line board", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.lineCount, 8);
  assert.ok(d.alerts.length > 0);
  assert.equal(d.summary.worstLine, "B21");
});

test("POST /api/analyze analyzes user lines", async () => {
  const r = await fetch(`${baseUrl}/api/analyze`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ lines: [{ line: "Z9", mode: "bus", punctuality_pct: 70, occupancy_pct: 104, headway_min: 15, target_headway_min: 8, incidents: 2 }] }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.lines[0].line, "Z9");
  assert.equal(d.lines[0].status, "critical");
  assert.ok(d.alerts.some((a: { type: string }) => a.type === "crowding"));
});

test("POST /api/analyze rejects invalid JSON and invalid lines", async () => {
  const bad = await fetch(`${baseUrl}/api/analyze`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/analyze`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ lines: [{ line: "Z", mode: "bus", punctuality_pct: 140 }] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1065"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
