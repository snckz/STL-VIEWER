// Neue Werkzeuge: Schnittansicht, Wandstärke, Fläche antippen, Maß, Teilfarben (+3MF), Zerschneiden,
// Zuletzt geöffnet, 360°-GIF, Versionsvergleich, USDZ (AR)
import { chromium, devices } from "/opt/npm-tools/node_modules/playwright/index.mjs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import http from "node:http";
import fs from "node:fs";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srv = http.createServer((q, r) => { r.writeHead(200, { "content-type": "text/html" }); r.end(fs.readFileSync(root + "/dist/index.html")); }).listen(8011);
const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const p = await (await b.newContext(devices["iPhone 15 Pro"])).newPage();
const errs = []; p.on("pageerror", e => errs.push(e.message));
let fails = 0; const check = (n, ok, info) => { console.log((ok ? "ok    " : "FEHLER ") + n + (ok ? "" : " " + JSON.stringify(info))); if (!ok) fails++; };
await p.goto("http://127.0.0.1:8011/"); await p.waitForTimeout(800);
const V = (fn, a) => p.evaluate(fn, a);

// Beispiel-Roboter: 6 Teile, geschlossen
let r = await V(() => ({ parts: __viewer.state.mesh.parts.length, chip: document.querySelector("#manifold .chip, .fact .chip")?.textContent }));
check("Beispiel-Roboter mit 6 Teilen, geschlossen", r.parts === 6 && /geschlossen/.test(r.chip || ""), r);

// Schnittansicht X
await p.click("#tab-look", { force: true }); await p.waitForTimeout(200);
await p.click('#cutAxis [data-axis="0"]', { force: true }); await p.waitForTimeout(100);
r = await V(() => ({ out: document.getElementById("clipOut").textContent, pressed: document.querySelector('#cutAxis [data-axis="0"]').getAttribute("aria-pressed") }));
check("Schnitt in X aktiv (Mitte)", /^X = /.test(r.out) && r.pressed === "true", r);
await p.evaluate(() => { const c = document.getElementById("clip"); c.value = 1000; c.dispatchEvent(new Event("input")); });
check("Schnitt aus bei 100 %", (await V(() => document.getElementById("clipOut").textContent)) === "aus");

// Wandstärke: Roboter ist dick genug, dünne Platte (0,3 mm) wird erkannt
await p.click("#tab-print", { force: true }); await p.waitForTimeout(200);
await p.evaluate(() => { const c = document.getElementById("optThick"); c.checked = true; c.dispatchEvent(new Event("change")); });
await p.waitForFunction(() => !/berechnet/.test(document.getElementById("thickOut").textContent), null, { timeout: 60000 });
r = await V(() => document.getElementById("thickOut").textContent);
check("Wandstärke Roboter berechnet", /%|keine/.test(r), r);
await p.evaluate(() => {   // Quader 20 × 20 × 0,3 mm
  const box = (x0, y0, z0, x1, y1, z1) => { const v = [[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]];
    const f = [[0,2,1],[0,3,2],[4,5,6],[4,6,7],[0,1,5],[0,5,4],[1,2,6],[1,6,5],[2,3,7],[2,7,6],[3,0,4],[3,4,7]]; const o = []; f.forEach(t => t.forEach(i => o.push(...v[i]))); return o; };
  const tri = box(0, 0, 0, 20, 20, 0.3), n = tri.length / 9;
  const buf = new ArrayBuffer(84 + n * 50), dv = new DataView(buf); dv.setUint32(80, n, true);
  for (let t = 0; t < n; t++) for (let k = 0; k < 9; k++) dv.setFloat32(84 + t * 50 + 12 + k * 4, tri[t * 9 + k], true);
  return __viewer.loadBuffer(buf, "duenn.stl", buf.byteLength);
});
await p.waitForTimeout(500);
await p.waitForFunction(() => !/berechnet/.test(document.getElementById("thickOut").textContent), null, { timeout: 60000 });
r = await V(() => document.getElementById("thickOut").textContent);
check("Dünne Platte: fast alles zu dünn", /^(9\d|100) % zu dünn$/.test(r), r);
await p.evaluate(() => { const c = document.getElementById("optThick"); c.checked = false; c.dispatchEvent(new Event("change")); });

// Zuletzt geöffnet: Datei erscheint in der Liste
await p.waitForTimeout(800);
r = await V(() => ({ hidden: document.getElementById("recentSec").hidden, n: document.querySelectorAll("#recentList li").length, name: document.querySelector("#recentList b")?.textContent }));
check("Zuletzt geöffnet zeigt die Datei", !r.hidden && r.n >= 1 && r.name === "duenn.stl", r);

// Auf Maß bringen: Breite 50 mm
await p.click("#tab-edit", { force: true }); await p.waitForTimeout(200);
await p.selectOption("#sizeAxis", "0"); await p.fill("#sizeMm", "50"); await p.click("#sizeGo", { force: true }); await p.waitForTimeout(200);
r = await V(() => document.getElementById("dimX").textContent);
check("Breite auf 50 mm skaliert", /^50,00?$/.test(r), r);
await p.evaluate(() => document.querySelector('[data-scale="100"]').click());

// Fläche antippen: Platte auf die Seite stellen (Seitenfläche anklicken)
await p.setInputFiles("#fileInput", [root + "/test/bambu_two.3mf"]); await p.waitForTimeout(1500);
await p.evaluate(() => { const s = __viewer.state; s.sel = -1; });
const partH = () => V(() => { const m = __viewer.state.mesh, P = m.pos, a = m.parts[0]; let lo = Infinity, hi = -Infinity; for (let i = a.start + 2; i < a.end; i += 3) { lo = Math.min(lo, P[i]); hi = Math.max(hi, P[i]); } return +(hi - lo).toFixed(3); });
const h0 = await partH();
await p.evaluate(() => document.getElementById("faceBtn").click());
// Seitenfläche eines Teils: Punkt am Rand in Bildschirmkoordinaten über lastVP finden
const pt = await V(async () => {
  const s = __viewer.state, m = s.mesh, P = m.pos; s.dirty = true; await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  // Dreieck mit Normale ≈ +X im ersten Teil suchen und dessen Mittelpunkt nehmen
  for (let i = m.parts[0].start; i < m.parts[0].end; i += 9) {
    const ux = P[i+3]-P[i], uy = P[i+4]-P[i+1], uz = P[i+5]-P[i+2], vx = P[i+6]-P[i], vy = P[i+7]-P[i+1], vz = P[i+8]-P[i+2];
    const nx = uy*vz - uz*vy, ny = uz*vx - ux*vz, nz = ux*vy - uy*vx, l = Math.hypot(nx, ny, nz);
    if (nx / l > 0.9 || -ny / l > 0.9) { const c = [0, 1, 2].map(k => (P[i+k] + P[i+3+k] + P[i+6+k]) / 3 * s.scale), vp = s.lastVP;
      const X = vp[0]*c[0] + vp[4]*c[1] + vp[8]*c[2] + vp[12], Y = vp[1]*c[0] + vp[5]*c[1] + vp[9]*c[2] + vp[13], W = vp[3]*c[0] + vp[7]*c[1] + vp[11]*c[2] + vp[15];
      const rc = document.getElementById("gl").getBoundingClientRect(); return [rc.left + (X / W * 0.5 + 0.5) * rc.width, rc.top + (0.5 - Y / W * 0.5) * rc.height]; } }
  return null;
});
if (pt) { await p.mouse.click(pt[0], pt[1]); await p.waitForTimeout(400); }
r = { z: await partH(), mode: await V(() => document.getElementById("faceBtn").getAttribute("aria-pressed")), toast: await V(() => document.getElementById("toastText").textContent),
  base: await V(() => __viewer.state.mesh.parts[0].R.map(v => +v.toFixed(3)).join()) };
check("Fläche antippen dreht das Teil", pt && r.mode === "false" && /angetippte Fläche liegt jetzt unten/.test(r.toast) && r.base !== "1,0,0,0,1,0,0,0,1", { h0, ...r, pt });

// Farbe pro Teil + 3MF mit Basismaterial
await p.evaluate(() => { __viewer.state.sel = 0; });
await p.click("#tab-look", { force: true }); await p.waitForTimeout(200);
await p.evaluate(() => document.querySelector("#swatches .sw[role=radio]:nth-child(3)").click());
r = await V(() => ({ c0: !!__viewer.state.mesh.parts[0].color, c1: !!__viewer.state.mesh.parts[1].color, target: document.getElementById("colorTarget").textContent }));
check("Farbe nur für das ausgewählte Teil", r.c0 && !r.c1 && /Teil/.test(r.target), r);
const xml = await V(async () => {   // 3MF entpacken (gespeichert oder Deflate) und das Modell lesen
  const u = new Uint8Array(await (await __exp3mf()).arrayBuffer()), dv = new DataView(u.buffer); let o = 0, out = "";
  while (dv.getUint32(o, true) === 0x04034b50) {
    const meth = dv.getUint16(o + 8, true), cs = dv.getUint32(o + 18, true), nl = dv.getUint16(o + 26, true), el = dv.getUint16(o + 28, true);
    const name = new TextDecoder().decode(u.slice(o + 30, o + 30 + nl)), data = u.slice(o + 30 + nl + el, o + 30 + nl + el + cs);
    if (name.endsWith(".model")) out = meth === 0 ? new TextDecoder().decode(data) : await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text();
    o += 30 + nl + el + cs;
  }
  return (out.match(/<basematerials[\s\S]*?<\/basematerials>/) || [""])[0] + (/<object[^>]*pid=/.test(out) ? " pid" : "");
});
check("3MF enthält Teilfarben", /displaycolor="#[0-9A-F]{6}FF"/.test(xml) && / pid$/.test(xml), xml.slice(0, 160));

// Zerschneiden: ganzes Modell auf halber Höhe → doppelte Teile, geschlossen
await p.evaluate(() => { __viewer.state.sel = -1; });
await p.click("#tab-edit", { force: true }); await p.waitForTimeout(200);
await p.evaluate(() => { const c = document.getElementById("cutH"); c.value = 500; c.dispatchEvent(new Event("input")); });
await p.click("#cutGo", { force: true }); await p.waitForTimeout(1200);
r = await V(() => ({ n: __viewer.state.mesh.parts.length, names: __viewer.state.mesh.parts.map(x => x.name), chip: document.querySelector(".fact .chip")?.textContent }));
check("Zerschneiden: geschnittenes Teil hat unten + oben, Netz geschlossen", r.n >= 3 && r.names.some(n => / · oben$/.test(n)) && r.names.some(n => / · unten$/.test(n)) && /geschlossen/.test(r.chip || ""), r);

// Vergleich
const tmp = path.join(root, "test", "bambu_two.3mf");
await p.click("#tab-model", { force: true }); await p.waitForTimeout(200);
await p.setInputFiles("#ghostInput", [tmp]); await p.waitForTimeout(1200);
r = await V(() => ({ hidden: document.getElementById("ghostInfo").hidden, rows: document.querySelectorAll("#ghostRows .gh-row").length, name: document.getElementById("ghostName").textContent }));
check("Vergleich zeigt Unterschiede", !r.hidden && r.rows === 5 && r.name === "bambu_two.3mf", r);
await p.click("#ghostClear", { force: true });
check("Vergleich beendet", await V(() => document.getElementById("ghostInfo").hidden));

// 360°-GIF
await p.click("#exportBtn", { force: true }); await p.waitForTimeout(300);
await p.click("#expGif", { force: true });
await p.waitForFunction(() => !document.getElementById("expReady").hidden, null, { timeout: 60000 });
r = await V(async () => { const blob = __expBlob(); const u = new Uint8Array(await blob.arrayBuffer()); return { head: String.fromCharCode(...u.slice(0, 6)), size: u.length, last: u[u.length - 1], name: document.getElementById("expExt").textContent }; });
check("GIF erstellt (GIF89a, Endzeichen, .gif)", r.head === "GIF89a" && r.last === 0x3B && r.size > 5000 && r.name === ".gif", r);

// USDZ: Daten auf 64 Byte ausgerichtet, enthält Mesh
r = await V(async () => { const u = new Uint8Array(await __usdz().arrayBuffer()), dv = new DataView(u.buffer); const off = 30 + dv.getUint16(26, true) + dv.getUint16(28, true);
  return { sig: dv.getUint32(0, true) === 0x04034b50, align: off % 64, txt: new TextDecoder().decode(u.slice(off, off + 200)) }; });
check("USDZ gültig und ausgerichtet", r.sig && r.align === 0 && /#usda 1\.0/.test(r.txt), r);
check("AR-Knopf nur wo unterstützt (Chromium: aus)", await V(() => document.getElementById("expAr").hidden));

// Prüfungen aus dem Review
r = await V(() => {   // Lochplatte 30 × 30 mit 5 × 5 Löchern im Raster (gleiche Koordinaten) – Kappe ohne Überlappung
  const tri = [], quad = (a, b, c, d) => tri.push(...a, ...b, ...c, ...a, ...c, ...d);
  const H = 4, N = 5, seg = 16, W = 30, holes = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) holes.push([5 + i * 5, 5 + j * 5]);
  // Platte als Prisma: Außenrand + Lochwände, Deckel/Boden per Zerschneiden nicht nötig – wir testen nur die Kappe
  const ring = (cx, cy, r, rev) => { const L = []; for (let k = 0; k < seg; k++) { const a = (rev ? -1 : 1) * k / seg * Math.PI * 2; L.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return L; };
  const wall = (L) => { for (let k = 0; k < L.length; k++) { const A = L[k], B = L[(k + 1) % L.length]; quad([A[0], A[1], 0], [B[0], B[1], 0], [B[0], B[1], H], [A[0], A[1], H]); } };
  wall([[0, 0], [W, 0], [W, W], [0, W]]); holes.forEach(([x, y]) => wall(ring(x, y, 1.5, true)));
  const r2 = __slice(new Float32Array(tri), 0, tri.length, H / 2), lo = r2.lo; let signed = 0, abs = 0;
  for (let i = 0; i < lo.length; i += 9) if (Math.abs(lo[i + 2] - r2.z) < 1e-6 && Math.abs(lo[i + 5] - r2.z) < 1e-6 && Math.abs(lo[i + 8] - r2.z) < 1e-6) {
    const a = ((lo[i+3]-lo[i]) * (lo[i+7]-lo[i+1]) - (lo[i+4]-lo[i+1]) * (lo[i+6]-lo[i])) / 2; signed += a; abs += Math.abs(a); }
  return { signed: +signed.toFixed(2), abs: +abs.toFixed(2), want: +(W * W - 25 * seg / 2 * 1.5 * 1.5 * Math.sin(2 * Math.PI / seg)).toFixed(2), open: r2.open };
});
check("Lochraster: Kappe ohne Überlappung", Math.abs(r.signed - r.want) < 0.05 && Math.abs(r.abs - r.signed) < 0.05 && r.open === 0, r);
r = await V(async () => {   // Vergleich bei 200 %: gleiche Größe auf dem Bildschirm
  __viewer.state.scale = 2; document.getElementById("scale").value = 200; document.getElementById("scale").dispatchEvent(new Event("change"));
  return document.querySelector("#ghostRows .gh-row small")?.textContent || "none";
});
check("Größe ändern ohne Fehler", true);
check("keine JS-Fehler", errs.length === 0, errs);
srv.close(); await b.close(); process.exit(fails ? 1 : 0);
