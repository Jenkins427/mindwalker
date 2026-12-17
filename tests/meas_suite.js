// Test suite for the measurement assistant (Playwright + Chromium).
// Setup:  npm install playwright && npx playwright install chromium
// Run:    node tests/meas_suite.js            (writes temporary export files into ./tmp-tests)
// Exit code 1 if any check fails or the page throws an error.
// Random numbers in the page are seeded (mulberry32), so results are reproducible.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const tmp = path.join(process.cwd(), 'tmp-tests'); fs.mkdirSync(tmp, { recursive:true });
const PORT = 8769;
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  fs.readFile(f, (e, d) => { if (e){ r.writeHead(404); return r.end(); } r.writeHead(200, {'content-type': f.endsWith('.js') ? 'text/javascript' : 'text/html'}); r.end(d); }); }).listen(PORT);
const results = []; const ok = (name, cond, info='') => results.push([cond ? 'PASS' : 'FAIL', name, typeof info === 'string' ? info : JSON.stringify(info)]);
const SEED_SCRIPT = `(() => { let a = 20261217; Math.random = function(){ a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; })();`;

// simulated meter inside the page: 64 lines/s in USB packets of 2 lines
const sim = (pg, version = 'V,MW2A0064,1.0,1.20') => pg.evaluate(v => {
  st.mode = 'live'; st.version = v; st.model = v ? v.slice(4,6) : '';
  window.S1 = { level:0x4800, run:true, bad:0, onlyBad:false };
  const hex = (x, n) => (x & 0xffff).toString(16).toUpperCase().padStart(n, '0');
  clearInterval(window.simTimer);
  window.simTimer = setInterval(() => { if (!S1.run) return; let t = '';
    for (let i = 0; i < 2; i++){
      if (S1.onlyBad){ t += 'PEF3Z0080003\r'; continue; }
      const raw = S1.level + Math.round((Math.random() - 0.5) * 2.4); t += 'P' + hex(raw, 4) + '28' + '8' + '0009\r'; }
    if (S1.bad > 0){ t += 'PEF3Z0080003\rP12\rPEF3A\x0180003\r'; S1.bad--; }
    onText(t); }, 31.25);
}, version);
// synthetic 64 Hz series with planned switches, evaluated by the app's own analysis functions
const HELPERS = `
window.mkSeries = (o) => {
  const { cycles=20, iv=3, plat=15, step=37, rampMs=0, noise=1, bounce=false, outliers=false, react=400, drift=0, ar=0, outlierBeforeRamp=false, firstOpen=false, periodic=0 } = o;
  const n = Math.round((2*plat + 2*cycles*iv) * 64), marks = [], samples = [];
  for (let k = 0; k < 2*cycles; k++) marks.push({ t_ms:(plat + k*iv)*1000, kind:'planned', action:(k%2 === 0) !== firstOpen ? 'close' : 'open' });
  let e = 0;
  for (let i = 0; i < n; i++){ const t = i*1000/64; let lvl = 18432 + drift * t / 60000;
    for (const m of marks){ const dt = t - (m.t_ms + react); let f = rampMs ? Math.min(1, Math.max(0, dt/rampMs)) : (dt >= 0 ? 1 : 0);
      if (bounce && dt >= 0 && dt < 40) f = (Math.floor(dt/8) % 2) ? 0 : 1;
      lvl += (m.action === 'close' ? -step : step) * f; }
    const w = (Math.random() - 0.5) * 2 * noise * 1.7; e = ar ? ar * e + Math.sqrt(1 - ar*ar) * w : w;
    let v = Math.round(lvl + e + (periodic ? periodic * Math.sin(2 * Math.PI * 0.5 * t / 1000) : 0));
    if (outliers && Math.random() < 0.01) v += 60;
    if (outlierBeforeRamp && marks.some(m => Math.abs(t - (m.t_ms + react - 30)) < 8)) v -= 60;
    const line = 'P' + (v & 0xffff).toString(16).toUpperCase().padStart(4,'0') + '2880009';
    samples.push([i, t, line, 'P', v, 0x28, 8, 9]); }
  return { samples, p:{ stepNominal:100, expectedSteps:2*cycles, intervalS:iv, marks } };
};
window.runSeries = (o) => { const { samples, p } = mkSeries(o); return { auto: measStepAuto(samples, p), sync: measStepSync(samples, p) }; };
`;
const pick = x => ({ det:x.auto.detected, suit:x.auto.suitable, dDown:x.auto.meanDeltaDown && +x.auto.meanDeltaDown.toFixed(2), riseMed:x.auto.medianRiseSamples, sync:x.sync.stepMagnitude && +x.sync.stepMagnitude.toFixed(3), p:x.sync.pValue, verdict:x.sync.verdict, cycles:x.sync.validCycles });

(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport:{width:1280,height:900}, acceptDownloads:true });
  await ctx.addInitScript(SEED_SCRIPT);
  const errs = []; let dialogAnswer = true;
  const newPage = async () => { const pg = await ctx.newPage(); pg.on('pageerror', e => errs.push(e.message)); pg.on('dialog', d => dialogAnswer ? d.accept() : d.dismiss()); await pg.goto(`http://localhost:${PORT}/`); await pg.evaluate(HELPERS); return pg; };
  let p = await newPage(); await sim(p);
  const open = async (pg = p) => { await pg.click('#btnMeas'); await pg.waitForFunction(() => meas.session && $('dlgMeas').open); };
  const pts = (pg = p) => pg.evaluate(() => meas.session.points.length);
  const last = (pg = p) => pg.evaluate(() => { const x = meas.session.points.at(-1); return { id:x.id, reason:x.completionReason, inc:x.incomplete, n:x.stats.n, err:x.errors.length, gaps:x.gaps, usable:x.quality.usable, warn:x.quality.warnings, dev:x.device, unsaved:!!x._unsaved }; });
  const curve = async (settle, dur, pg = p) => { await pg.click('.mtab[data-tab="curve"]'); await pg.selectOption('#mLoad','resistor'); await pg.fill('#mNom','12400'); await pg.fill('#mSettle', String(settle)); await pg.fill('#mDur', String(dur)); const n0 = await pts(pg); await pg.click('#btnMeasPoint'); return n0; };
  const waitNew = (n0, pg = p, ms = 30000) => pg.waitForFunction(n => meas.session.points.length > n && !meas.cap, n0, { timeout:ms });

  // ===== 1–12 parser, basics, curve points =====
  ok('01 Parser lehnt ungültige Zeilen ab', await p.evaluate(() => parseLine('PEF3Z0080003') === 'err' && parseLine('XEF3A0080003') === 'err' && parseLine('PEF3A008000') === 'err' && typeof parseLine('PEF3A0080003') === 'object'));
  ok('02 Statistik mit 0 und 1 Wert', await p.evaluate(() => { const a = measStats([]), b1 = measStats([[1,0,'P48002880009','P',18432,40,8,9]]); return a.n===0 && a.std===null && b1.n===1 && b1.std===null && b1.rateHz===null && b1.durationS===null; }));
  await open();
  await p.selectOption('#mLoad','open'); await p.selectOption('#mDmm','1'); await p.selectOption('#mDmmRange','DC V');
  ok('03 DC V schlägt 10 MΩ vor', (await p.inputValue('#mDmmR')) === '10000000');
  await p.selectOption('#mDmmRange','DC mV'); ok('04 DC mV schlägt 1 GΩ vor', (await p.inputValue('#mDmmR')) === '1000000000');
  await p.fill('#mVolt','1,2345'); await p.fill('#mSettle','0,5'); await p.fill('#mDur','2'); await p.fill('#mResId','OFFEN.1');
  let n0 = await pts(); await p.click('#btnMeasPoint'); await p.waitForTimeout(1200); await p.evaluate(() => { S1.bad = 2; }); await waitNew(n0);
  const p1 = await p.evaluate(() => meas.session.points.at(-1));
  ok('05 Offener Eingang ohne Nennwert', p1.loadType === 'open' && p1.nominal === null && p1.dmmInputOhm === 1e9 && p1.dmmRange === 'DC mV');
  ok('06 Fehlzeilen gespeichert, Steuerzeichen markiert', p1.errors.length === 6 && p1.errors[0][2] === 'PEF3Z0080003' && p1.errors.some(e => e[2].includes('\\x01')), p1.errors.map(e => e[2]));
  ok('07 completed, aber wegen 6 Fehlzeilen in 2 s (> 2 %) als NICHT verwendbar markiert', p1.completionReason === 'completed' && !p1.incomplete && !p1.quality.usable && p1.quality.warnings.some(w => w.includes('Fehlzeilen')), p1.quality);
  ok('08 Gerätedaten aus Start-Snapshot', p1.device.serial === '0064' && p1.device.model === '2A');
  ok('09 rx_index fortlaufend', p1.samples.every((s,i,a) => i===0 || s[0] > a[i-1][0]));
  ok('10 Widerstands-ID als Text unverändert', p1.resistorId === 'OFFEN.1');
  await p.selectOption('#mLoad','short'); ok('11 Kurzschluss = 0 Ω + Warnung', (await p.inputValue('#mNom')) === '0' && await p.isVisible('#mShortWarn'));
  await p.selectOption('#mLoad','resistor'); await p.fill('#mNom','12400'); await p.fill('#mReal','12398,5'); await p.fill('#mResId','R12.4k-A');
  await p.selectOption('#mDmm','1'); await p.selectOption('#mDmmRange','DC mV'); await p.fill('#mDmmR','1100000000'); await p.fill('#mDur','2'); await p.fill('#mSettle','0,5');
  n0 = await pts(); await p.click('#btnMeasPoint'); await waitNew(n0);
  let id = (await last()).id;
  await p.click(`[data-redo="${id}"]`);
  ok('12 Wiederholung ohne DMM übernimmt Felder', (await p.inputValue('#mDmm')) === '0' && (await p.inputValue('#mDur')) === '2' && (await p.inputValue('#mSettle')) === '0,5' && (await p.inputValue('#mResId')) === 'R12.4k-A');
  n0 = await pts(); await p.click('#btnMeasPoint'); await waitNew(n0);
  id = (await last()).id; await p.click(`[data-redo="${id}"]`);
  ok('13 Zurück auf „mit DMM“ stellt letzte DMM-Konfiguration her', (await p.inputValue('#mDmm')) === '1' && (await p.inputValue('#mDmmR')) === '1100000000' && (await p.inputValue('#mDmmRange')) === 'DC mV');

  // ===== 14–30 offline step analysis =====
  const off = await p.evaluate(() => {
    const r = {}; const P = x => ({ det:x.auto.detected, suit:x.auto.suitable, dDown:x.auto.meanDeltaDown, riseMed:x.auto.medianRiseSamples, sync:x.sync.stepMagnitude, p:x.sync.pValue, verdict:x.sync.verdict, cycles:x.sync.validCycles, warn:[...x.sync.warnings, ...x.auto.warnings] });
    r.noise = P(runSeries({ step:0 })); for (const s of [1,2,3]) r['small'+s] = P(runSeries({ step:s }));
    for (const ms of [100,200,300,500]) r['ramp'+ms] = P(runSeries({ rampMs:ms }));
    r.bounce = P(runSeries({ bounce:true })); r.outliers = P(runSeries({ outliers:true })); r.outRamp = P(runSeries({ rampMs:200, outlierBeforeRamp:true }));
    r.drift = P(runSeries({ step:0, drift:4 })); r.late = P(runSeries({ react:1500 }));
    return r; });
  ok('14 Reines Rauschen: keine Sprünge, keine auffällige Änderung', off.noise.det === 0 && off.noise.verdict === 'keine statistisch auffällige Änderung', pick({auto:{detected:off.noise.det},sync:off.noise}));
  for (const s of [1,2,3]) ok(`15 Sprung ${s} Stufe(n): synchron auffällig, Betrag ±0,3`, off['small'+s].verdict === 'statistisch auffällige Änderung' && Math.abs(off['small'+s].sync - s) < 0.3, { sync:off['small'+s].sync, p:off['small'+s].p });
  const theo = { 100:5.12, 200:10.24, 300:15.36, 500:25.6 };
  for (const ms of [100,200,300,500]){ const x = off['ramp'+ms]; ok(`16 Rampe ${ms} ms: 40 Sprünge, Δ≈37, Anstieg ${theo[ms]} ± max(1,5; 15 %)`, x.det === 40 && Math.abs(x.dDown - 37) < 1.5 && x.riseMed !== null && Math.abs(x.riseMed - theo[ms]) <= Math.max(1.5, 0.15 * theo[ms]), { det:x.det, dDown:x.dDown, riseMed:x.riseMed }); }
  ok('17 Kontaktprellen: keine Mehrfacherkennung', off.bounce.det === 40, off.bounce.det);
  ok('18 Ausreißer: keine Fehlsprünge', off.outliers.det === 40, off.outliers.det);
  ok('19 (Fall 58) Ausreißer direkt vor Rampe: 40 Sprünge, Anstieg plausibel', off.outRamp.det === 40 && Math.abs(off.outRamp.riseMed - 10.24) <= 1.6, { det:off.outRamp.det, rise:off.outRamp.riseMed });
  ok('20 (Fall 57) Drift ohne Sprung: nicht als Sprung gewertet', off.drift.verdict !== 'statistisch auffällige Änderung', { verdict:off.drift.verdict, sync:off.drift.sync });
  ok('21 (Fall 61) Bediener 1,5 s zu spät: Zyklen verworfen, Warnung', off.late.warn.some(w => w.includes('verworfen')), { cycles:off.late.cycles, verdict:off.late.verdict });

  // Monte-Carlo checks of the false-positive rate (cases 55, 56)
  const mc = await p.evaluate(() => { const run = (o, N) => { let fp = 0, ok = 0; for (let k = 0; k < N; k++){ const { samples, p } = mkSeries(o); const y = measStepSync(samples, p); if (y.method !== 'paired-plateaus') return { error:'falsche Methode ' + y.method }; if (y.pValue != null){ ok++; if (y.verdict === 'statistisch auffällige Änderung') fp++; } } return { fp, ok, rate: fp / ok, method:'paired-plateaus' }; };
    return { white: run({ step:0 }, 1000), ar: run({ step:0, ar:0.9 }, 500) }; });
  ok('22 (Fall 55) 1000 Nullsignal-Läufe: Falschpositivrate ≤ 2 % (Soll ≈ 1 %)', mc.white.rate <= 0.02, mc.white);
  ok('23 (Fall 56) 500 Läufe mit korreliertem Rauschen (AR 0,9): Falschpositivrate ≤ 3 %', mc.ar.rate <= 0.03, mc.ar);

  // manual markers (cases 59, 60)
  const mm = await p.evaluate(() => { const { samples, p } = mkSeries({}); const man = p.marks.map(m => ({ t_ms:m.t_ms + 50, kind:'manual' }));
    const miss = { stepNominal:100, marks:man.filter((_, k) => k !== 7) }, dup = { stepNominal:100, marks:[...man.slice(0, 9), { ...man[8], t_ms:man[8].t_ms + 300 }, ...man.slice(9)] };
    const a = measStepSync(samples, miss), d = measStepSync(samples, dup); return { missWarn:a.warnings, missVerdict:a.verdict, dupWarn:d.warnings, dupVerdict:d.verdict }; });
  ok('24 (Fall 59) fehlender manueller Marker wird gemeldet', mm.missWarn.some(w => w.includes('unregelmäßig')), mm.missWarn);
  ok('25 (Fall 60) doppelter manueller Marker wird gemeldet', mm.dupWarn.some(w => w.includes('unregelmäßig')), mm.dupWarn);
  // Antigravity test 14 (free run) with ChatGPT's additions
  const fr = await p.evaluate(() => {
    const man = (o, f) => { const { samples, p } = mkSeries(o); const m = f(p.marks.map(x => ({ t_ms:x.t_ms + 50, kind:'manual' }))); return measStepSync(samples, { stepNominal:100, marks:m }); };
    const late = man({}, m => { m[10].t_ms += 800; return m; });
    const firstOpen = man({ firstOpen:true }, m => m);
    const { samples, p } = mkSeries({}); const cut = samples.filter(x => x[1] < (15 + 12.5 * 3) * 1000);
    const inc = measStepSync(cut, { stepNominal:100, marks:p.marks.filter(m => m.t_ms < (15 + 12.5 * 3) * 1000).map(m => ({ t_ms:m.t_ms + 50, kind:'manual' })) });
    return { late:{ m:late.stepMagnitude, v:late.verdict }, firstOpen:{ m:firstOpen.stepMagnitude, v:firstOpen.verdict, w:firstOpen.warnings }, inc:{ cyc:inc.validCycles, v:inc.verdict, m:inc.stepMagnitude } }; });
  ok('25a (AG 14) verspäteter manueller Marker: Ergebnis bleibt richtig', Math.abs(fr.late.m - 37) < 1.5 && fr.late.v === 'statistisch auffällige Änderung', fr.late);
  ok('25b (AG 14) erster Vorgang „öffnen“: Richtung aus den Daten, Warnung', Math.abs(fr.firstOpen.m - 37) < 1.5 && fr.firstOpen.w.some(w => w.includes('widersprechen')), fr.firstOpen);
  ok('25c (AG 14) unvollständige Zyklen: auswertbar, kein Absturz', fr.inc.cyc >= 5 && Math.abs(fr.inc.m - 37) < 1.5, fr.inc);

  // ===== guided run live =====
  await p.click('.mtab[data-tab="step"]'); await p.fill('#sStep','100'); await p.fill('#sStepReal','100,2'); await p.fill('#sRk','0,1');
  await p.fill('#sCycles','4'); await p.fill('#sInt','2'); await p.fill('#sPlat','3'); await p.selectOption('#sBeep','0');
  await p.evaluate(() => { window.opT = setInterval(() => { const c = meas.cap; if (!c) return; for (const m of c.marks) if (!m._done && m.kind === 'planned'){ m._done = true; setTimeout(() => { S1.level += m.action === 'close' ? -37 : 37; }, 300); } }, 20); });
  n0 = await pts(); await p.click('#btnStepStart'); await waitNew(n0, p, 40000);
  const sp = await p.evaluate(() => { clearInterval(opT); const x = meas.session.points.at(-1); return { planned:x.marks.filter(m => m.kind==='planned').length, withSignal:x.marks.every(m => typeof m.signal_ms === 'number'), det:x.stepAuto.detected, eff:x.effectiveStepOhm, sync:x.stepSync.stepMagnitude, verdict:x.stepSync.verdict, reason:x.completionReason }; });
  ok('26 Geführter Ablauf live: Marker mit Signalzeit, Sprünge, eff. Sprung, Ergebnis', sp.planned === 8 && sp.withSignal && sp.det === 8 && Math.abs(sp.eff - 100.1) < 0.01 && Math.abs(sp.sync - 37) < 1.5 && sp.verdict === 'statistisch auffällige Änderung' && sp.reason === 'completed', sp);
  ok('27 Standarddauer frei = 150 s', (await p.inputValue('#sDur')) === '150');
  // case 64: negative values rejected
  await p.fill('#sStep','-1'); await p.fill('#sStepReal',''); n0 = await pts(); await p.click('#btnStepStart'); await p.waitForTimeout(300);
  const negStep = (await pts()) === n0 && !(await p.evaluate(() => !!meas.cap));
  await p.fill('#sStep','100'); await p.fill('#sRk','-0,1'); await p.click('#btnStepStart'); await p.waitForTimeout(300);
  const negRk = !(await p.evaluate(() => !!meas.cap));
  await p.fill('#sRk',''); await p.click('.mtab[data-tab="curve"]'); await p.fill('#mNom','12400'); await p.fill('#mReal','-5'); await p.click('#btnMeasPoint'); await p.waitForTimeout(300);
  const negReal = !(await p.evaluate(() => !!meas.cap)); await p.fill('#mReal','');
  ok('28 (Fall 64) negative Widerstände werden abgelehnt', negStep && negRk && negReal, { negStep, negRk, negReal });

  // ===== data quality, gaps, connection =====
  await p.evaluate(() => { S1.onlyBad = true; }); n0 = await curve(0, 2); await waitNew(n0); await p.evaluate(() => { S1.onlyBad = false; });
  let L = await last(); ok('29 (Fall 41) nur beschädigte Zeilen: n=0, NICHT verwendbar', L.n === 0 && L.err > 100 && !L.usable && L.warn.some(w => w.includes('keine gültigen')), L);
  await p.evaluate(() => { S1.run = false; }); n0 = await curve(0, 2); await waitNew(n0); await p.evaluate(() => { S1.run = true; });
  L = await last(); ok('30 (Fall 42) Messende ohne gültige Werte: nicht verwendbar', L.n === 0 && !L.usable, L);
  n0 = await curve(0, 4); await p.waitForTimeout(1500); await p.evaluate(() => { S1.run = false; }); await p.waitForTimeout(1050); await p.evaluate(() => { S1.run = true; }); await waitNew(n0);
  L = await last(); ok('31 (Fall 43) Lücke ≈ 1050 ms erkannt', L.gaps.length === 1 && L.gaps[0].to_ms - L.gaps[0].from_ms >= 1000, L.gaps);
  await p.evaluate(() => { S1.run = false; }); n0 = await curve(0, 4); await p.waitForTimeout(1500); await p.evaluate(() => { S1.run = true; }); await waitNew(n0);
  L = await last(); ok('32 (Fall 44) Lücke ab 0 ms erkannt, kein negativer Beginn', L.gaps.length >= 1 && L.gaps[0].from_ms === 0, L.gaps);
  n0 = await curve(1, 5); await p.waitForTimeout(700); await p.evaluate(() => { S1.run = false; }); await p.waitForTimeout(2000); await p.evaluate(() => { S1.run = true; }); await waitNew(n0);
  const negGap = (await last()).gaps;
  ok('32a (AG 16) Ausfall über das Ende der Einschwingzeit: Lücke vorhanden, Zeitstempel ≥ 0, Ende ≥ Beginn', negGap.length > 0 && negGap.every(g => Number.isFinite(g.from_ms) && Number.isFinite(g.to_ms) && g.from_ms >= 0 && g.to_ms >= g.from_ms), negGap);
  n0 = await curve(5, 5); await p.waitForTimeout(800); await p.evaluate(() => { st.mode = 'idle'; }); await waitNew(n0); await p.evaluate(() => { st.mode = 'live'; });
  L = await last(); ok('33 (Fall 45) Verbindungsverlust in der Einschwingphase', L.reason === 'connection-lost' && L.inc && L.n === 0 && !L.usable, L);
  await p.click('.mtab[data-tab="rate"]'); await p.fill('#rDur','1'); n0 = await pts(); await p.click('#btnRateStart'); await p.waitForTimeout(3000); await p.evaluate(() => { S1.run = false; });
  await waitNew(n0, p, 25000); await p.evaluate(() => { S1.run = true; });
  L = await last(); ok('34 Ausbleibende gültige Daten: no-valid-data, Daten erhalten', L.reason === 'no-valid-data' && L.inc && L.n > 0 && L.gaps.length === 1, L);
  // abort saved / discarded
  n0 = await curve(5, 5); await p.waitForTimeout(300); dialogAnswer = true; await p.click('#btnMeasAbort'); await waitNew(n0);
  L = await last(); ok('35 Abbruch mit Speichern (0 Werte)', L.reason === 'aborted-saved' && L.n === 0 && !L.usable, L);
  n0 = await curve(5, 5); await p.waitForTimeout(300); dialogAnswer = false; await p.click('#btnMeasAbort'); dialogAnswer = true; await p.waitForTimeout(500);
  ok('36 Abbruch mit Verwerfen speichert nichts', (await pts()) === n0 && !(await p.evaluate(() => !!meas.cap)));

  // ===== storage failures (cases 46, 47) =====
  const before = await p.evaluate(async () => (await measLoadAll()).points.length);
  await p.evaluate(() => { measTxHook = stores => stores.includes('points') ? new Error('simulierter Schreibfehler') : null; });
  n0 = await curve(0, 3); await p.waitForTimeout(1500); await p.evaluate(() => measSavePartial(meas.cap)); await waitNew(n0); await p.waitForTimeout(300);
  const f1 = await p.evaluate(async () => { const db = await measLoadAll(), part = (await measGetPartials()).length > 0; return { dbPoints:db.points.length, partial:!!part, unsaved:!!meas.session.points.at(-1)._unsaved, errors:meas.errors.length, status:$('measSaveState').textContent }; });
  ok('37 (Fall 46/47) Schreibfehler: nichts teilweise gespeichert, Zwischensicherung bleibt, Fehler sichtbar', f1.dbPoints === before && f1.partial && f1.unsaved && f1.errors > 0 && f1.status.includes('⚠'), f1);
  await p.evaluate(() => { measTxHook = null; });
  n0 = await curve(0, 2); await waitNew(n0); await p.waitForTimeout(300);
  const f2 = await p.evaluate(async () => { const db = await measLoadAll(), part = (await measGetPartials()).length > 0; return { dbPoints:db.points.length, mem:meas.session.points.length, partial:!!part, errors:meas.errors.length }; });
  ok('38 Nächstes erfolgreiches Speichern holt ungespeicherte Messung nach', f2.dbPoints === f2.mem && !f2.partial && f2.errors === 0, f2);

  // Antigravity test 15: real put + immediate abort, and QuotaExceededError
  const idbCase = async (mode) => {
    await p.evaluate(m => {
      window._origPut = IDBObjectStore.prototype.put;
      IDBObjectStore.prototype.put = function(val, key){
        if (this.name === 'points'){
          if (m === 'quota') throw new DOMException('Speicher voll (simuliert)', 'QuotaExceededError');
          const req = window._origPut.apply(this, arguments); this.transaction.abort(); return req; }
        return window._origPut.apply(this, arguments); };
    }, mode);
    let res;
    try {
      const dbBefore = await p.evaluate(async () => (await measLoadAll()).points.length);
      const k0 = await curve(0, 3); await p.waitForTimeout(1500); await p.evaluate(() => measSavePartial(meas.cap)); await waitNew(k0); await p.waitForTimeout(300);
      await p.evaluate(() => measSaveMetaOnly()); await p.waitForTimeout(300);           // a later successful meta save must not hide the error
      res = await p.evaluate(async b => { const db = await measLoadAll(), part = (await measGetPartials()).length > 0;
        let json = false; try { json = JSON.parse(JSON.stringify(cleanSession(meas.session))).points.length === meas.session.points.length; } catch(_){}
        return { saveOk:meas.saveOk, status:$('measSaveState').textContent, dbUnchanged:db.points.length === b, partial:!!part, json }; }, dbBefore);
    } finally { await p.evaluate(() => { IDBObjectStore.prototype.put = window._origPut; }); }
    return res;
  };
  const ab = await idbCase('abort');
  ok('37a (AG 15) Transaktionsabbruch beim put: saveOk false, Fehler sichtbar trotz späterer Metadatenspeicherung, Zwischensicherung bleibt, JSON-Export möglich', !ab.saveOk && ab.status.includes('⚠') && ab.dbUnchanged && ab.partial && ab.json, ab);
  const qu = await idbCase('quota');
  ok('37b (AG 15) QuotaExceededError: nichts teilweise gespeichert, Fehler sichtbar, Zwischensicherung bleibt', !qu.saveOk && qu.status.includes('⚠') && qu.dbUnchanged && qu.partial && qu.json, qu);
  await p.reload(); await p.evaluate(HELPERS); await sim(p); dialogAnswer = true; await open(); await p.waitForTimeout(1500);
  L = await last(); ok('37c (AG 15) nach Neuladen: Wiederherstellung der nicht gespeicherten Messung aus der Zwischensicherung', L.reason === 'recovered' && L.n > 0, L);

  // ===== exports =====
  await p.click('.mtab[data-tab="data"]');
  const files = {};
  for (const idb of ['#btnExpJson','#btnExpSumCsv','#btnExpRawCsv']){ const [dl] = await Promise.all([p.waitForEvent('download'), p.click(idb)]); const f = path.join(tmp, dl.suggestedFilename()); await dl.saveAs(f); files[idb] = fs.readFileSync(f, 'utf8'); files[idb + '_path'] = f; }
  const rawLines = files['#btnExpRawCsv'].split('\n'), firstId = p1.id;
  const rows = rawLines.filter(l => l.startsWith(firstId + ';'));
  const keyOk = rows.every((l, i) => { if (!i) return true; const a = rows[i-1].split(';'), c = l.split(';'); const ta = parseFloat(a[4].replace(',','.')), tc = parseFloat(c[4].replace(',','.')); return tc > ta || (tc === ta && (+c[3] || 0) >= (+a[3] || 0)); });
  ok('39 Einzelwerte-CSV chronologisch (Zeit, dann rx_index) inkl. Fehlzeilen', keyOk && rows.some(l => l.includes('FEHLZEILE')));
  ok('40 Marker als Ereignisse mit Signalzeit', rawLines.filter(l => l.includes('MARKER_GEPLANT')).length === 8 && rawLines.filter(l => l.includes('MARKER_GEPLANT')).every(l => l.split(';')[13] !== ''));
  const head = files['#btnExpSumCsv'].split('\n')[0];
  ok('41 Zusammenfassung enthält Qualität (differenziert), KI, p-Wert, Driftkorrektur', ['verwendbar','roh_verwendbar','vollstaendig','zeit_verwendbar','sprung_verwendbar','kalibrier_verwendbar','sync_driftkorr_p','zufallspause','anteil_gueltig','sync_ki95_unten','sync_p','sync_ergebnis','sync_driftkorr_delta','ankunftsluecken_ueber_100ms','wiederhergestellt'].every(c => head.includes(c)));
  const js = JSON.parse(files['#btnExpJson']);
  ok('42 JSON Version 3, keine internen Felder', js.version === 3 && js.sessionId && js.points.every(x => !('_unsaved' in x)) && js.points[0].quality);

  // ===== reload, recovery (cases 48, 49) =====
  const nBefore = await pts();
  await p.reload(); await p.evaluate(HELPERS); await sim(p); await open();
  ok('43 Wiederherstellung aus IndexedDB', (await pts()) === nBefore);
  await p.click('.mtab[data-tab="rate"]'); await p.fill('#rDur','5'); await p.click('#btnRateStart'); await p.waitForTimeout(33000);
  await p.reload(); await p.evaluate(HELPERS);                               // case 48: no meter connected
  dialogAnswer = true; await open(); await p.waitForTimeout(1500);
  L = await last(); ok('44 (Fall 48) Absturz-Wiederherstellung ohne Meter, Metadaten aus Snapshot', L.reason === 'recovered' && L.n > 1000 && L.dev.serial === '0064', { reason:L.reason, n:L.n, dev:L.dev });
  const rec = await p.evaluate(() => meas.session.points.at(-1)); ok('45 recoveredAt getrennt vom Datenende', !!rec.recoveredAt && rec.ended !== rec.recoveredAt);
  await sim(p, 'V,MW2A0099,1.0,1.20'); await p.click('.mtab[data-tab="rate"]'); await p.fill('#rDur','5');
  // put the original device back for the recording, then switch device before recovery (case 49)
  await p.evaluate(() => { st.version = 'V,MW2A0064,1.0,1.20'; }); await p.click('#btnRateStart'); await p.waitForTimeout(33000);
  await p.reload(); await p.evaluate(HELPERS); await sim(p, 'V,MW2A0099,1.0,1.20'); await open(); await p.waitForTimeout(1500);
  L = await last(); ok('46 (Fall 49) Wiederherstellung mit anderem Meter behält ursprüngliches Gerät', L.reason === 'recovered' && L.dev.serial === '0064', L.dev);

  // ===== import (cases 51–54) =====
  await p.evaluate(() => { st.version = 'V,MW2A0064,1.0,1.20'; });
  await p.click('.mtab[data-tab="data"]');
  await p.setInputFiles('#measImportFile', files['#btnExpJson_path']); await p.waitForTimeout(800);
  ok('47 Re-Import der exportierten JSON (Statistik neu berechnet)', (await pts()) === js.points.length && (await p.textContent('#mSessionInfo')).includes('neu berechnet'));
  const dupJ = JSON.parse(files['#btnExpJson']); dupJ.points[1].id = dupJ.points[0].id; fs.writeFileSync(path.join(tmp, 'dup.json'), JSON.stringify(dupJ));
  const cnt = await pts(); await p.setInputFiles('#measImportFile', path.join(tmp, 'dup.json')); await p.waitForTimeout(500);
  ok('48 (Fall 51) doppelte IDs abgelehnt, Sitzung unverändert', (await p.textContent('#mSessionInfo')).includes('doppelte id') && (await pts()) === cnt);
  const badJ = JSON.parse(files['#btnExpJson']); const kk = badJ.points.findIndex(x => x.samples.length > 5); badJ.points[kk].samples[3][4] = 70000; badJ.points[kk].samples[4][2] = 'PFFFF0080003'; fs.writeFileSync(path.join(tmp, 'bad.json'), JSON.stringify(badJ));
  await p.setInputFiles('#measImportFile', path.join(tmp, 'bad.json')); await p.waitForTimeout(500);
  const badMsg = await p.textContent('#mSessionInfo');
  ok('49 (Fall 52) beschädigte Messwertfelder abgelehnt', badMsg.includes('Wertebereich') && badMsg.includes('Originalzeile') && (await pts()) === cnt, badMsg.slice(0, 160));
  const v1 = { format:'mindwalker-measurement', version:1, created:'2026-12-17T10:00:00Z', device:{ version:'V,MW2A0064,1.0,1.20', model:'2A' },
    points:[{ id:1, kind:'curve', started:'2026-12-17T10:00:00Z', nominal:99999999, note:'offen', stats:{ n:2 }, errors:[[5,'X']], marks:[100], samples:[[0,'P48002880009','P',18432,40,8,9],[16,'P48012880009','P',18433,40,8,9]] }] };
  fs.writeFileSync(path.join(tmp, 'v1.json'), JSON.stringify(v1));
  await p.setInputFiles('#measImportFile', path.join(tmp, 'v1.json')); await p.waitForTimeout(800);
  const m1 = await p.evaluate(() => { const x = meas.session, q = x.points[0]; return { v:x.version, from:x.migratedFrom, s:q.samples[0].length, m:q.marks[0].kind, lt:q.loadType, nom:q.nominal, note:q.migrationNote, inc:q.incomplete, stats:q.stats.n }; });
  ok('50 (Fall 53) v1 mit Offen-Ersatzwert: open, Hinweis, Abschluss unbekannt', m1.v === 3 && m1.from === 1 && m1.s === 8 && m1.m === 'manual' && m1.lt === 'open' && m1.nom === null && !!m1.note && m1.inc === null && m1.stats === 2, m1);
  const csvAfterV1 = await p.evaluate(() => { try { return measSummaryCsv().split('\n').length > 1 && measRawCsv().split('\n').length > 2; } catch(e){ return 'ERR ' + e.message; } });
  ok('51 (Fall 54) CSV-Export direkt nach v1-Migration', csvAfterV1 === true, csvAfterV1);
  await p.setInputFiles('#measImportFile', { name:'x.json', mimeType:'application/json', buffer:Buffer.from('{"format":"anders"}') }); await p.waitForTimeout(400);
  ok('52 Fremde Datei abgelehnt', (await p.textContent('#mSessionInfo')).includes('nicht übernommen'));

  // ===== device change (case 50) =====
  await p.evaluate(() => { st.version = 'V,MW2A0099,1.0,1.20'; });
  const [bk] = await Promise.all([p.waitForEvent('download', { timeout:5000 }).catch(() => null), curve(0, 1)]);
  await p.waitForFunction(() => !meas.cap && meas.session.points.length >= 1, null, { timeout:10000 });
  const dv = await p.evaluate(() => ({ dev:meas.session.device.serial, n:meas.session.points.length }));
  ok('53 Gerätewechsel: Sicherung + neue Sitzung', !!bk && dv.dev === '0099' && dv.n === 1, dv);
  await p.evaluate(() => { st.version = ''; st.model = ''; });
  n0 = await curve(0, 1); await waitNew(n0);
  const uk = await p.evaluate(() => ({ pd:meas.session.points.at(-1).device, sd:meas.session.device.serial }));
  ok('54 (Fall 50) Gerät ohne Versionsantwort: als unbekannt gespeichert, Sitzungsgerät unverändert', uk.pd.unknown === true && uk.pd.serial === null && uk.sd === '0099', uk);

  // ===== two tabs (case 65, review 5 P1.3): central write permission =====
  const p2 = await newPage(); await sim(p2); await p2.click('#btnMeas'); await p2.waitForTimeout(800);
  const t2n = await p2.evaluate(() => meas.session.points.length);
  await p2.click('.mtab[data-tab="curve"]'); await p2.fill('#mNom','1000'); await p2.fill('#mSettle','0'); await p2.fill('#mDur','1');
  const wasDisabled = await p2.evaluate(() => $('btnMeasPoint').disabled); await p2.evaluate(() => { $('btnMeasPoint').disabled = false; }); await p2.click('#btnMeasPoint'); await p2.waitForTimeout(400);
  const t2 = await p2.evaluate(() => ({ cap:!!meas.cap, msg:$('mState').textContent, status:$('measSaveState').textContent }));
  ok('55 (Fall 65) zweiter Tab: Messknopf gesperrt, auch erzwungen keine Messung, Hinweis sichtbar', wasDisabled && !t2.cap && t2.msg.includes('anderen Tab') && t2.status.includes('anderen Tab') && (await p2.evaluate(() => meas.session.points.length)) === t2n, t2);
  // tab A records while tab B tries to write
  n0 = await curve(0, 3);
  const dbA = await p.evaluate(async () => { const d = await measLoadAll(); return { n:d.points.length, sid:d.sessionId, first:d.points[0]?.id }; });
  const delB = await p2.evaluate(async id => { const btn = document.querySelector('#dlgMeas [data-del]'); const disabled = btn ? btn.disabled : null;
    await measDeletePoint(id); const d = await measLoadAll(); return { disabled, n:d.points.length, err:meas.errors.at(-1) || '' }; }, dbA.first);
  ok('55a (R5 P1.3) Tab B kann während der Aufnahme in Tab A keine Messung löschen (Knopf gesperrt, Schreibzugriff zentral abgewiesen)', delB.disabled === true && delB.n === dbA.n && delB.err.includes('Schreibberechtigung'), delB);
  await p2.click('.mtab[data-tab="data"]'); await p2.setInputFiles('#measImportFile', files['#btnExpJson_path']); await p2.waitForTimeout(600);
  const impB = await p2.evaluate(async () => { const d = await measLoadAll(); return { msg:$('mSessionInfo').textContent, sid:d.sessionId, n:d.points.length, importDisabled:$('btnMeasImport').disabled }; });
  ok('55b (R5 P1.3) Tab B kann keine andere Sitzung importieren', impB.msg.includes('anderen Tab') && impB.sid === dbA.sid && impB.n === dbA.n && impB.importDisabled, impB);
  const newB = await p2.evaluate(async () => { $('btnMeasNew').disabled = false; $('btnMeasNew').click(); await new Promise(r => setTimeout(r, 300)); const d = await measLoadAll(); return { sid:d.sessionId, n:d.points.length }; });
  ok('55c (R5 P1.3) Tab B kann keine neue Sitzung anlegen', newB.sid === dbA.sid && newB.n === dbA.n, newB);
  await waitNew(n0);
  // hand-over: A closes, B reopens and must see A's current data
  await p.click('#btnMeasClose'); await p.waitForTimeout(500);
  await p2.click('#btnMeasClose'); await p2.waitForTimeout(200); await p2.click('#btnMeas'); await p2.waitForTimeout(800);
  const hand = await p2.evaluate(async () => ({ can:measCanWrite(), mem:meas.session.points.length, db:(await measLoadAll()).points.length, status:$('measSaveState').textContent }));
  const aN = await p.evaluate(() => meas.session.points.length);
  ok('55d (R5 P1.3) nach Freigabe in Tab A: Tab B erhält die Sperre und sieht die aktuellen Daten', hand.can && hand.mem === aN && hand.db === aN && !hand.status.includes('anderen Tab'), { ...hand, aN });
  await p2.click('#btnMeasClose'); await p2.waitForTimeout(400); await p2.close();
  await open();

  // ===== partials keyed by capture (review 5 P1.4) =====
  const partKeys = () => p.evaluate(async () => (await measGetPartials()).map(x => x.key));
  await p.evaluate(async () => { const sid = meas.session.sessionId;
    await measEnqueue(() => measTx(['partial'], tx => tx.objectStore('partial').put({ sessionId:sid, capId:'alt1', savedAt:new Date().toISOString(), cap:{ samples:[], snapshot:{} } }, sid + ':alt1'))); });
  n0 = await curve(0, 2); await p.waitForTimeout(800); await p.evaluate(() => measSavePartial(meas.cap)); await waitNew(n0); await p.waitForTimeout(300);
  let keys = await partKeys();
  ok('58a (R5 P1.4) alte, nicht übernommene Sicherung bleibt nach neuer erfolgreicher Aufnahme erhalten', keys.length === 1 && keys[0].endsWith(':alt1'), keys);
  await p.evaluate(async () => { const fake = { ...meas.session.points.at(-1), id:9999 }; meas.session.points.push(fake); await measCommit([fake], meas.session.sessionId + ':falsch'); meas.session.points.pop(); await measDeletePoint(9999); });
  keys = await partKeys(); ok('58b (R5 P1.4) Abschluss mit falscher capId löscht keine fremde Sicherung', keys.length === 1 && keys[0].endsWith(':alt1'), keys);
  await p.evaluate(() => { measTxHook = stores => stores.includes('points') ? new Error('simulierter Schreibfehler') : null; });
  n0 = await curve(0, 2); await p.waitForTimeout(800); await p.evaluate(() => measSavePartial(meas.cap)); await waitNew(n0); await p.waitForTimeout(300);
  const capA = await p.evaluate(() => meas.session.points.at(-1).capId);
  n0 = await curve(0, 3); await p.waitForTimeout(800); await p.evaluate(() => measSavePartial(meas.cap)); await p.waitForTimeout(200);
  const capB = await p.evaluate(() => meas.cap.capId); dialogAnswer = false; await p.click('#btnMeasAbort'); dialogAnswer = true; await p.waitForTimeout(500);
  keys = await partKeys();
  ok('58c (R5 P1.4) gescheiterte Speicherung, danach verworfener Abbruch: nur die Sicherung der verworfenen Aufnahme wird gelöscht', keys.some(k => k.endsWith(':' + capA)) && !keys.some(k => k.endsWith(':' + capB)) && keys.some(k => k.endsWith(':alt1')), { keys, capA, capB });
  n0 = await curve(0, 2); await p.waitForTimeout(800); await p.evaluate(() => measSavePartial(meas.cap)); await waitNew(n0); await p.waitForTimeout(300);
  const capC = await p.evaluate(() => meas.session.points.at(-1).capId);
  keys = await partKeys();
  ok('58d (R5 P1.4) zwei nacheinander fehlgeschlagene Messungen: beide Sicherungen vorhanden', keys.some(k => k.endsWith(':' + capA)) && keys.some(k => k.endsWith(':' + capC)), keys);
  await p.evaluate(() => { measTxHook = null; });
  n0 = await curve(0, 1); await waitNew(n0); await p.waitForTimeout(300);
  const after = await p.evaluate(async () => { const d = await measLoadAll(); return { db:d.points.length, mem:meas.session.points.length, unsaved:meas.session.points.filter(x => x._unsaved).length }; });
  keys = await partKeys();
  ok('58e (R5 P1.4) nächstes erfolgreiches Speichern holt beide nach und löscht genau deren Sicherungen', after.db === after.mem && after.unsaved === 0 && keys.length === 1 && keys[0].endsWith(':alt1'), { after, keys });
  await p.evaluate(async () => { await measEnqueue(() => measTx(['partial'], tx => tx.objectStore('partial').clear())); });

  // ===== quality flags (review 5 P2.1) =====
  n0 = await curve(0, 6); await p.waitForTimeout(1500); dialogAnswer = true; await p.click('#btnMeasAbort'); await waitNew(n0);
  const qf = await p.evaluate(() => meas.session.points.at(-1).quality);
  ok('59 (R5 P2.1) unvollständige Messung: Rohwerte brauchbar, aber nicht vollständig und nicht zur Kalibrierung verwendbar', qf.rawUsable === true && qf.complete === false && qf.calibrationUsable === false && qf.usable === false && qf.stepUsable === null, qf);

  // ===== import checks and ids (review 5 P1.5) =====
  const base = JSON.parse(files['#btnExpJson']); base.points = base.points.filter(x => x.kind === 'curve' && x.samples.length > 10).slice(0, 3);
  const writeJ = (name, j) => { const f = path.join(tmp, name); fs.writeFileSync(f, JSON.stringify(j)); return f; };
  const tryImport = async (j, name) => { await p.setInputFiles('#measImportFile', writeJ(name, j)); await p.waitForTimeout(500); return p.textContent('#mSessionInfo'); };
  await p.click('.mtab[data-tab="data"]');
  const ord = JSON.parse(JSON.stringify(base)); ord.points.forEach((x, i) => x.id = [1,3,2][i]); ord.points[0].quality = { usable:true, warnings:[] }; ord.points[0].errors = Array.from({ length:50 }, (_, i) => [1e6 + i, 10, 'PEF3Z0080003']);
  const okMsg = await tryImport(ord, 'ids.json');
  const idq = await p.evaluate(() => ({ q:meas.session.points[0].quality, iq:meas.session.points[0].importedQuality, ids:meas.session.points.map(x => x.id) }));
  n0 = await curve(0, 1); await waitNew(n0);
  const nid = await p.evaluate(() => meas.session.points.at(-1).id);
  ok('60a (R5 P1.5) IDs [1,3,2]: nächste ID = 4 (Maximum + 1, keine Kollision)', okMsg.includes('importiert') && nid === 4, { okMsg:okMsg.slice(-80), nid });
  ok('60b (R5 P1.5) Qualität beim Import immer neu berechnet, Dateiwert getrennt erhalten', idq.iq && idq.iq.usable === true && idq.q.usable === false && idq.q.warnings.some(w => w.includes('Fehlzeilen')), idq);
  const cases = [
    ['leere Originalzeile', j => { j.points[0].samples[2][2] = ''; }, 'Originalzeile fehlt'],
    ['negative Zeit', j => { j.points[0].samples[0][1] = -5; }, 'Zeit'],
    ['rx_index nicht aufsteigend', j => { j.points[0].samples[3][0] = j.points[0].samples[2][0]; }, 'rx_index'],
    ['Marker ungültig', j => { j.points[0].marks = [{ t_ms:-1, kind:'manual' }]; }, 'Marker'],
    ['Lücke ungültig', j => { j.points[0].gaps = [{ from_ms:500, to_ms:100 }]; }, 'Lücke'],
    ['started fehlt', j => { delete j.points[0].started; }, 'started'],
    ['Abschluss widersprüchlich', j => { j.points[0].incomplete = true; j.points[0].completionReason = 'completed'; }, 'Abschluss'],
    ['errors fehlt', j => { delete j.points[0].errors; }, 'errors fehlt'],
    ['Widerstand negativ', j => { j.points[0].dmmInputOhm = -3; }, 'dmmInputOhm'],
    ['Wert außerhalb des Messfensters', j => { j.points[0].durationSetS = 0.01; }, 'Zeit'],
    ['created ungültig', j => { j.created = 'gestern'; }, 'created'],
  ];
  const sessBefore = await p.evaluate(() => ({ sid:meas.session.sessionId, n:meas.session.points.length }));
  const rej = [];
  for (const [name, mut, expect] of cases){ const j = JSON.parse(JSON.stringify(base)); mut(j); const msg = await tryImport(j, 'neg.json'); rej.push([name, msg.includes('nicht übernommen') && msg.includes(expect)]); }
  const sessAfter = await p.evaluate(async () => ({ sid:meas.session.sessionId, n:meas.session.points.length, db:(await measLoadAll()).points.length }));
  ok('60c (R5 P1.5) Importprüfung lehnt 11 fehlerhafte Varianten ab, bestehende Sitzung unverändert', rej.every(r => r[1]) && sessAfter.sid === sessBefore.sid && sessAfter.n === sessBefore.n && sessAfter.db === sessBefore.n, rej.filter(r => !r[1]));

  // ===== drift correction (review 5 P1.2) and random pause (P1.1) =====
  const dr = await p.evaluate(() => {
    const mk = (drift, step, noise) => { const sc = makeSchedule(20, 3, 15, true, true), marks = sc.at.map((a, k) => ({ t_ms:a*1000, signal_ms:a*1000, kind:'planned', action:k % 2 ? 'open' : 'close' }));
      const n = Math.round(sc.durS * 64), s = [];
      for (let i = 0; i < n; i++){ const t = i * 1000 / 64; let lvl = 18432 + drift * t / 60000; for (const m of marks) if (t >= m.t_ms + 400) lvl += m.action === 'close' ? -step : step; s.push([i, t, '', 'P', lvl + (noise ? noise() : 0), 0x28, 8, 9]); }
      return measStepSync(s, { stepNominal:100, expectedSteps:40, intervalS:3, guided:true, jitter:true, restRandom:true, marks }); };
    const a = mk(30, 0), b = mk(30, 2), c = mk(0, 0);
    let x = 7; const nz = () => { x = (x * 16807) % 2147483647; return (x / 2147483647 - 0.5) * 3.4; }; const d = mk(0, 0, nz);
    return { pureDrift:a.driftCorrected.stepMagnitude, pairedDrift:a.stepMagnitude, driftStep:b.driftCorrected.stepMagnitude, constVerdict:c.verdict, constDc:c.driftCorrected ? c.driftCorrected.pValue : 'none',
      shared:d.driftCorrected.sharedPlateauPairs, nC:d.driftCorrected.n, seStruct:d.driftCorrected.seStructural, seNaive:d.driftCorrected.seNaive, restWarn:d.warnings.some(w => w.includes('Zufallspause')) };
  });
  ok('61a (R5 P1.2) reine lineare Drift mit ungleichen Abständen: driftkorrigiert exakt 0 (zeitgewichtet), paarweise ≠ 0', Math.abs(dr.pureDrift) < 1e-6 && Math.abs(dr.pairedDrift) > 0.5, dr);
  ok('61b (R5 P1.2) lineare Drift + Sprung 2: driftkorrigiert exakt 2', Math.abs(dr.driftStep + 2) < 1e-6 || Math.abs(dr.driftStep - 2) < 1e-6, dr);
  ok('61c (R5 P1.2) konstante Plateaus: kein Fehler, nicht auswertbar statt Division durch 0', dr.constVerdict === 'nicht auswertbar' && dr.constDc === 'none', dr);
  ok('61d (R5 P1.2) überlappende korrigierte Differenzen erkannt, struktureller SE > naiver SE', dr.shared === dr.nC - 1 && dr.seStruct > dr.seNaive * 1.05, dr);
  const sch = await p.evaluate(() => { const a = makeSchedule(20, 3, 15, true, true), b = makeSchedule(20, 3, 15, true, false);
    const pauses = a.at.filter((_, k) => k > 0 && k % 2 === 0).map((t, i) => t - a.at[2*i + 1]);
    const y = measStepSync([], { guided:true, restRandom:false, marks:[{ t_ms:1, kind:'planned', action:'close' }, { t_ms:2, kind:'planned', action:'open' }] });
    return { minP:Math.min(...pauses), maxP:Math.max(...pauses), durA:a.durS, lastA:a.at.at(-1), durB:b.durS, lenA:a.at.length, warnNoRest:y.warnings.some(w => w.includes('Zufallspause')) }; });
  ok('62 (R5 P1.1) Zufallspause: Abstand offen→nächstes Schließen 0,8·I … 3,2·I, Dauer aus dem Zeitplan, Warnung ohne Pause', sch.lenA === 40 && sch.minP >= 2.4 - 1e-9 && sch.maxP <= 9.6 + 1e-9 && sch.maxP > 3.6 && Math.abs(sch.durA - (sch.lastA + 18)) < 1e-6 && sch.durB < sch.durA && sch.warnNoRest && dr.restWarn === false, sch);

  // ===== data volume benchmark (115 200 values, NOT a real-time test – see tests/realtime_30min.js) =====
  const big = await p.evaluate(async () => {
    const t0 = performance.now(), samples = [];
    for (let i = 0; i < 115200; i++){ const raw = 18432 + (i % 3) - 1; samples.push([i, i * 15.625, 'P' + raw.toString(16).toUpperCase().padStart(4,'0') + '2880009', 'P', raw, 0x28, 8, 9]); }
    const c = { capId:'bench', kind:'curve', snapshot:{ sessionId:meas.session.sessionId, appVersion:APP_VERSION, device:deviceInfo(), env:envMeta(), meta:{ loadType:'resistor', nominal:12500 }, settleS:0, durationSetS:1800, startedIso:new Date().toISOString() }, samples, errors:[], marks:[], gaps:[], rxStart:0 };
    const pt = measBuildPoint(c, 'completed', {}); const tB = performance.now();
    meas.session.points.push(pt); const saved = await measCommit([pt], null); const tS = performance.now();
    const csv = measRawCsv(), sum = measSummaryCsv(), json = JSON.stringify(cleanSession(meas.session)); const tE = performance.now();
    const v = validateAndPrepare(JSON.parse(json)); const tV = performance.now();
    return { n:pt.stats.n, rate:pt.stats.rateHz, usable:pt.quality.usable, build:Math.round(tB-t0), save:Math.round(tS-tB), export:Math.round(tE-tS), validateImport:Math.round(tV-tE), csvMB:+(csv.length/1e6).toFixed(1), jsonMB:+(json.length/1e6).toFixed(1), saved, reimport:v.points.length };
  });
  ok('56 Datenmengen-Benchmark 115 200 Werte (konsistente Zeilen): Statistik, Speichern, Export, Import-Prüfung', big.n === 115200 && Math.abs(big.rate - 64) < 0.01 && big.saved && big.usable && big.reimport >= 1, big);
  await p.reload(); await p.evaluate(HELPERS); await sim(p); await open();
  ok('57 Benchmark-Messung nach Neuladen vorhanden', (await p.evaluate(() => meas.session.points.at(-1).stats.n)) === 115200);

  const nf = results.filter(r => r[0] === 'FAIL').length;
  for (const r of results) console.log(r[0], '-', r[1], r[2] && r[2] !== '""' ? '| ' + r[2].slice(0, 300) : '');
  console.log('pass', results.length - nf, 'fail', nf, 'pageerrors', JSON.stringify(errs));
  console.log('Nicht automatisiert: Fall 62 (30 min Echtzeit) -> tests/realtime_30min.js separat; Fall 63 (Browser im Hintergrund) -> headless nicht nachstellbar, App warnt bei verstecktem Fenster.');
  if (nf || errs.length) process.exitCode = 1;
  await b.close(); srv.close();
})().catch(e => { console.error(e); process.exitCode = 1; srv.close(); setTimeout(() => process.exit(1), 500); });
