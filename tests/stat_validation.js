// Statistical validation of the synchronous step analysis (paired plateaus), separate from the browser test suite.
// Runs the app's own measStepSync() in Chromium on simulated null-signal series (true step = 0) for several noise
// models and reports the false-positive rate with a 95 % Wilson interval and the ratio of the empirical spread of the
// estimated step to the mean reported standard error. Also a positive control (true step = 1 raw step).
// Run: node tests/stat_validation.js [runsPerModel]   (default 10000; seeded, reproducible)
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), PORT = 8771, N = +(process.argv[2] || 10000);
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  fs.readFile(f, (e, d) => { if (e){ r.writeHead(404); return r.end(); } r.writeHead(200, {'content-type': f.endsWith('.js') ? 'text/javascript' : 'text/html'}); r.end(d); }); }).listen(PORT);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto(`http://localhost:${PORT}/`);
  const res = await p.evaluate(async (N) => {
    let a = 42; const rnd = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const gauss = () => Math.sqrt(-2 * Math.log(rnd() || 1e-12)) * Math.cos(2 * Math.PI * rnd());
    const fs_ = 64, iv = 3, cyc = 20, plat = 15, n = Math.round((2*plat + 2*cyc*iv) * fs_);
    const t = Float64Array.from({ length:n }, (_, i) => i * 1000 / fs_);
    // schedule as in the app: fixed or randomly varied (0.8–1.2 × interval), regenerated for every run
    let marks, pp;
    const schedule = (jitter) => { marks = []; let tt = plat; for (let k = 0; k < 2*cyc; k++){ marks.push({ t_ms:tt*1000, kind:'planned', action:k % 2 ? 'open' : 'close' }); tt += iv * (jitter ? 0.8 + 0.4 * rnd() : 1); }
      pp = { stepNominal:100, expectedSteps:2*cyc, intervalS:iv, guided:true, jitter, marks }; };
    const series = (model, step) => { const s = new Array(n); let e = 0;
      for (let i = 0; i < n; i++){
        let lvl = 18432; for (const m of marks) if (t[i] >= m.t_ms + 400) lvl += m.action === 'close' ? -step : step;
        let v;
        switch (model){
          case 'normal': v = lvl + gauss(); break;
          case 'quantisiert': v = Math.round(lvl + (rnd() - 0.5) * 2 * 1.7); break;
          case 'korreliert_AR0.9': e = 0.9 * e + Math.sqrt(1 - 0.81) * gauss(); v = lvl + e; break;
          case 'drift_4_pro_min': v = lvl + gauss() + 4 * t[i] / 60000; break;
          case 'periodisch_0.5Hz': v = lvl + gauss() + 1.5 * Math.sin(2 * Math.PI * 0.5 * t[i] / 1000 + 1.3); break;
          case 'ausreisser_1%': v = lvl + gauss() + (rnd() < 0.01 ? 60 : 0); break;
        }
        s[i] = [i, t[i], '', 'P', v, 0x28, 8, 9]; }
      return s; };
    const wilson = (k, m) => { const z = 1.96, ph = k / m, den = 1 + z*z/m, c = (ph + z*z/(2*m)) / den, h = z * Math.sqrt(ph*(1-ph)/m + z*z/(4*m*m)) / den; return [Math.max(0, c - h), Math.min(1, c + h)]; };
    const out = [];
    const cases = [['normal',true],['quantisiert',true],['korreliert_AR0.9',true],['drift_4_pro_min',true],['periodisch_0.5Hz',true],['ausreisser_1%',true],['periodisch_0.5Hz',false],['quantisiert',false]];
    for (const [model, jitter] of cases){
      let fp = 0, valid = 0, unsure = 0; const mags = [], ses = []; let method = null;
      for (let r = 0; r < N; r++){ schedule(jitter); const y = measStepSync(series(model, 0), pp); method = y.method;
        if (y.pValue == null) continue; valid++; mags.push(y.stepMagnitude); ses.push(y.stepMagnitudeSE);
        if (y.verdict === 'statistisch auffällige Änderung') fp++; if (y.verdict === 'unsicher (Drift)') unsure++; }
      const m = mags.reduce((x, y) => x + y, 0) / mags.length, sd = Math.sqrt(mags.reduce((x, y) => x + (y - m) ** 2, 0) / (mags.length - 1)), mse = ses.reduce((x, y) => x + y, 0) / ses.length;
      out.push({ model, schedule: jitter ? 'variiert ±20 %' : 'fester Takt', method, runs:N, valid, falsePositives:fp, rate:fp / valid, ci95:wilson(fp, valid), unsureDrift:unsure, meanEstimate:m, empiricalSD:sd, meanSE:mse, ratioSDtoSE:sd / mse });
      await new Promise(r => setTimeout(r));
    }
    let hit = 0; const M = Math.min(N, 2000); for (let r = 0; r < M; r++){ schedule(true); const y = measStepSync(series('quantisiert', 1), pp); if (y.verdict === 'statistisch auffällige Änderung') hit++; }
    out.push({ model:'Positivkontrolle: Sprung 1 Stufe (quantisiert)', runs:M, detected:hit, power:hit / M, ci95:wilson(hit, M) });
    return out;
  }, N);
  for (const r of res) console.log(JSON.stringify(r));
  const bad = res.filter(r => r.rate !== undefined && r.model !== 'drift_4_pro_min' && r.schedule !== 'fester Takt' && r.ci95[0] > 0.02);
  console.log(bad.length ? 'AUFFÄLLIG: Falschpositivrate signifikant über 2 % bei ' + bad.map(r => r.model).join(', ') : 'OK: keine Rauschart mit Falschpositivrate signifikant über 2 % (Drift und fester Takt separat bewertet)');
  await b.close(); srv.close();
})().catch(e => { console.error(e); process.exitCode = 1; srv.close(); });
