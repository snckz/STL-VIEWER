// Eigenes Startmodell: festlegen, nach Neustart laden, zurücksetzen
import { chromium, devices } from "/opt/npm-tools/node_modules/playwright/index.mjs";
import { fileURLToPath } from "node:url";
import path from "node:path";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const ctx = await b.newContext(devices["iPhone 15 Pro"]); const p = await ctx.newPage();
const errs = []; p.on("pageerror", e => errs.push(e.message));
let fails = 0; const check = (n, ok, info) => { console.log((ok ? "ok    " : "FEHLER ") + n + (ok ? "" : " " + JSON.stringify(info))); if (!ok) fails++; };
const url = "http://127.0.0.1:" + 8000 + "/index.html";
// IndexedDB braucht eine echte Herkunft – kleinen Server starten
const http = await import("node:http"), fs = await import("node:fs");
const srv = http.createServer((q, r) => { r.writeHead(200, { "content-type": "text/html" }); r.end(fs.readFileSync(root + "/dist/index.html")); }).listen(8000);
await p.goto(url); await p.waitForTimeout(700);
const ui = () => p.evaluate(() => ({ name: document.getElementById("fileName").textContent, set: !document.getElementById("startSet").hidden, reset: !document.getElementById("startReset").hidden, demo: !!__viewer.state.mesh.demo, parts: __viewer.state.mesh.parts.length }));
let r = await ui(); check("Start: Beispiel, kein Festlegen-Knopf, kein Zurücksetzen", r.demo && !r.set && !r.reset, r);
await p.setInputFiles("#fileInput", [root + "/test/bambu_two.3mf"]); await p.waitForTimeout(1500);
r = await ui(); check("Nach Öffnen: Festlegen sichtbar", !r.demo && r.set && !r.reset, r);
await p.click("#tab-model", { force: true }); await p.evaluate(() => document.getElementById("startSet").click()); await p.waitForTimeout(800);
r = await ui(); check("Festgelegt: Zurücksetzen sichtbar", r.reset, r);
await p.reload(); await p.waitForTimeout(2000);
r = await ui(); check("Neustart lädt das Startmodell mit beiden Teilen", !r.demo && /bambu_two/.test(r.name) && r.parts === 2 && r.reset, r);
await p.evaluate(() => document.getElementById("startReset").click()); await p.waitForTimeout(500);
await p.reload(); await p.waitForTimeout(1500);
r = await ui(); check("Nach Zurücksetzen wieder Beispiel", r.demo && !r.reset, r);
check("keine JS-Fehler", errs.length === 0, errs);
srv.close(); await b.close(); process.exit(fails ? 1 : 0);
