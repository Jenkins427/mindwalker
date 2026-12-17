// Test suite for the measurement assistant (Playwright + Chromium). Run: node tests/meas_suite.js
// Writes temporary export files into the current directory.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  fs.readFile(f, (e, d) => { if (e){ r.writeHead(404); return r.end(); } r.writeHead(200, {'content-type': f.endsWith('.js') ? 'text/javascript' : 'text/html'}); r.end(d); }); }).listen(8769);
const results = []; const ok = (name, cond, info='') => { results.push([cond ? 'PASS' : 'FAIL', name, info]); };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport:{width:1280,height:900}, acceptDownloads:true });
  let p = await ctx.newPage(); const errs=[]; p.on('pageerror', e => errs.push(e.message));
  let dialogAnswer = true; p.on('dialog', d => dialogAnswer ? d.accept() : d.dismiss());
  const url = 'http://localhost:8769/';
  const sim = async (pg) => pg.evaluate(() => {
    st.mode='live'; st.version='V,MW2A0064,1.0,1.20'; st.model='2A';
    window.S1 = { level:0x4800, run:true, bad:0, outlier:0, ss:'28', flags:'8' };
    const hex = (v,n) => (v & 0xffff).toString(16).toUpperCase().padStart(n,'0');
    window.simTimer = setInterval(() => { if (!S1.run) return; let t='';
      for (let i=0;i<2;i++){ let raw = S1.level + Math.round((Math.random()-0.5)*2.4);
        if (S1.outlier > 0 && Math.random() < 0.02){ raw += 50; }
        t += 'P'+hex(raw,4)+S1.ss+S1.flags+'0009\r'; }
      if (S1.bad > 0){ t += 'PEF3Z0080003\rP12\r'; S1.bad--; }
      onText(t); }, 31.25);
  });
  await p.goto(url); await sim(p);

  // --- 1 parser ---
  ok('Parser lehnt ungültige Hex-Zeile ab', await p.evaluate(() => parseLine('PEF3Z0080003') === 'err' && parseLine('XEF3A0080003') === 'err' && parseLine('PEF3A008000') === 'err' && typeof parseLine('PEF3A0080003') === 'object'));
  // --- 2 stats edge cases ---
  ok('Statistik mit 0 und 1 Wert ohne Absturz', await p.evaluate(() => { const a = measStats([]), b1 = measStats([[1,0,'P48000280009','P',18432,40,8,9]]); return a.n===0 && a.std===null && b1.n===1 && b1.std===null && b1.rateHz===null; }));

  // --- 3 curve points: open, short, resistor + redo ---
  await p.click('#btnMeas');
  await p.selectOption('#mLoad','open'); await p.selectOption('#mDmm','1'); await p.selectOption('#mDmmRange','DC V');
  ok('Messbereich DC V schlägt 10 MΩ vor', (await p.inputValue('#mDmmR')) === '10000000');
  await p.selectOption('#mDmmRange','DC mV'); ok('Messbereich DC mV schlägt 1 GΩ vor', (await p.inputValue('#mDmmR')) === '1000000000');
  await p.fill('#mVolt','1,2345'); await p.fill('#mSettle','0,5'); await p.fill('#mDur','2'); await p.fill('#mResId','OFFEN');
  await p.click('#btnMeasPoint'); await p.waitForTimeout(1200); await p.evaluate(() => { S1.bad = 2; }); await p.waitForFunction(() => meas.session.points.length === 1, null, { timeout:15000 });
  const p1 = await p.evaluate(() => meas.session.points[0]);
  ok('Offener Eingang ohne Nennwert gespeichert', p1.loadType === 'open' && p1.nominal === null && p1.dmmInputOhm === 1e9 && p1.dmmRange === 'DC mV', JSON.stringify({lt:p1.loadType, nom:p1.nominal}));
  ok('Ungültige Zeilen als Fehlzeilen gespeichert', p1.errors.length === 4 && p1.errors[0][2] === 'PEF3Z0080003', 'errors=' + p1.errors.length);
  ok('Abschluss completed, vollständig', p1.completionReason === 'completed' && !p1.incomplete);
  ok('Gerätedaten je Messung', p1.device.serial === '0064' && p1.device.model === '2A');
  ok('rx_index fortlaufend', p1.samples.every((s,i,a) => i===0 || s[0] > a[i-1][0]));
  await p.selectOption('#mLoad','short'); ok('Kurzschluss = 0 Ω + Warnung', (await p.inputValue('#mNom')) === '0' && await p.isVisible('#mShortWarn'));
  await p.selectOption('#mLoad','resistor'); await p.fill('#mNom','12400'); await p.fill('#mReal','12398,5'); await p.fill('#mResId','R12k4-A');
  await p.selectOption('#mDmm','1'); await p.selectOption('#mDmmRange','DC mV'); await p.fill('#mDmmR','1100000000'); await p.fill('#mDur','2'); await p.fill('#mSettle','0,5');
  await p.click('#btnMeasPoint'); await p.waitForFunction(() => meas.session.points.length === 2, null, { timeout:15000 });
  await p.click('[data-redo="2"]');
  ok('Wiederholung übernimmt Ri, Bereich, Zeiten, ID und schaltet DMM um', (await p.inputValue('#mDmm')) === '0' && (await p.inputValue('#mDmmR')) === '1100000000' && (await p.inputValue('#mDur')) === '2' && (await p.inputValue('#mSettle')) === '0,5' && (await p.inputValue('#mResId')) === 'R12k4-A');
  await p.click('#btnMeasPoint'); await p.waitForFunction(() => meas.session.points.length === 3, null, { timeout:15000 });
  ok('Ohne DMM: keine DMM-Werte gespeichert', await p.evaluate(() => { const q = meas.session.points[2]; return q.dmm === false && q.dmmInputOhm === null && q.voltage === null; }));

  // --- 4 offline step analysis tests ---
  const off = await p.evaluate(() => {
    const mk = (opts) => { // synthetic 64 Hz series with planned switches
      const { cycles=20, iv=3, plat=15, step=37, rampMs=0, noise=1, bounce=false, outliers=false } = opts;
      const n = Math.round((2*plat + 2*cycles*iv) * 64), marks = [], samples = [];
      for (let k=0;k<2*cycles;k++) marks.push({ t_ms:(plat + k*iv)*1000, kind:'planned', action:k%2?'open':'close' });
      const react = 400; // operator reacts 400 ms after the cue
      for (let i=0;i<n;i++){ const t = i*1000/64; let lvl = 18432;
        for (const m of marks){ const dt = t - (m.t_ms + react); let f = rampMs ? Math.min(1, Math.max(0, dt/rampMs)) : (dt >= 0 ? 1 : 0);
          if (bounce && dt >= 0 && dt < 40) f = (Math.floor(dt/8) % 2) ? 0 : 1;
          lvl += (m.action === 'close' ? -step : step) * f; }
        let v = Math.round(lvl + (Math.random()-0.5)*2*noise*1.7);
        if (outliers && Math.random() < 0.01) v += 60;
        samples.push([i, t, '', 'P', v, 40, 8, 9]); }
      const p = { stepNominal:100, expectedSteps:2*cycles, intervalS:iv, marks };
      return { auto: measStepAuto(samples, p), sync: measStepSync(samples, p) };
    };
    const r = {};
    r.noise = mk({ step:0 }); r.small1 = mk({ step:1 }); r.small2 = mk({ step:2 }); r.small3 = mk({ step:3 });
    for (const ms of [100,200,300,500]) r['ramp'+ms] = mk({ rampMs:ms });
    r.bounce = mk({ bounce:true }); r.outliers = mk({ outliers:true });
    const pick = x => ({ det:x.auto.detected, dDown:x.auto.meanDeltaDown, rise:x.auto.meanRiseSamples, sync:x.sync.stepMagnitude, t:x.sync.tValue, ok:x.sync.detectable, warn:x.auto.warnings.length });
    return Object.fromEntries(Object.entries(r).map(([k,v]) => [k, pick(v)]));
  });
  ok('Reines Rauschen: keine Sprünge erkannt, synchron nicht nachweisbar', off.noise.det === 0 && off.noise.ok === false, JSON.stringify(off.noise));
  for (const k of ['small1','small2','small3']) ok(`Kleiner Sprung ${k.slice(5)} Stufe(n): synchron nachweisbar, Betrag stimmt`, off[k].ok === true && Math.abs(Math.abs(off[k].sync) - +k.slice(5)) < 0.3, JSON.stringify(off[k]));
  for (const ms of [100,200,300,500]){ const x = off['ramp'+ms]; ok(`Rampe ${ms} ms: 40 Sprünge, Δ≈37, Anstieg plausibel`, x.det === 40 && Math.abs(x.dDown - 37) < 1.5 && x.rise !== null, JSON.stringify(x)); }
  ok('Kontaktprellen: keine Mehrfacherkennung', off.bounce.det === 40, JSON.stringify(off.bounce));
  ok('Ausreißer: keine Fehlsprünge', off.outliers.det === 40, JSON.stringify(off.outliers));

  // --- 5 guided step run live (short), simulated operator reacts to cues ---
  await p.click('.mtab[data-tab="step"]'); await p.fill('#sStep','100'); await p.fill('#sStepReal','100,2'); await p.fill('#sRk','0,1');
  await p.fill('#sCycles','3'); await p.fill('#sInt','2'); await p.fill('#sPlat','3'); await p.selectOption('#sBeep','0');
  await p.evaluate(() => { window.opT = setInterval(() => { const c = meas.cap; if (!c) return; for (const m of c.marks) if (!m._done && m.kind === 'planned'){ m._done = true; setTimeout(() => { S1.level += m.action === 'close' ? -37 : 37; }, 300); } }, 20); });
  await p.click('#btnStepStart');
  await p.waitForFunction(() => meas.session.points.some(x => x.kind === 'step'), null, { timeout:30000 });
  const sp = await p.evaluate(() => { clearInterval(opT); const x = meas.session.points.find(q => q.kind === 'step'); return { planned:x.marks.filter(m => m.kind==='planned').length, det:x.stepAuto.detected, exp:x.stepAuto.expectedSteps, eff:x.effectiveStepOhm, sync:x.stepSync.stepMagnitude, reason:x.completionReason }; });
  ok('Geführter Ablauf: 6 geplante Marker, 6 Sprünge, eff. Sprung mit Kontaktwiderstand', sp.planned === 6 && sp.det === 6 && sp.exp === 6 && Math.abs(sp.eff - 100.1) < 0.01 && Math.abs(Math.abs(sp.sync) - 37) < 1.5 && sp.reason === 'completed', JSON.stringify(sp));
  ok('Standarddauer frei = 150 s', (await p.inputValue('#sDur')) === '150');

  // --- 6 missing data -> no-data after 15 s; disconnect -> connection-lost ---
  await p.click('.mtab[data-tab="rate"]'); await p.fill('#rDur','1');
  await p.click('#btnRateStart'); await p.waitForTimeout(3000); await p.evaluate(() => { S1.run = false; });
  await p.waitForFunction(() => meas.session.points.at(-1).kind === 'rate', null, { timeout:25000 });
  const nd = await p.evaluate(() => { const x = meas.session.points.at(-1); return { reason:x.completionReason, inc:x.incomplete, gaps:x.gaps.length, n:x.stats.n }; });
  ok('Ausbleibende Daten: Abschluss no-data, unvollständig, Daten erhalten', nd.reason === 'no-data' && nd.inc && nd.gaps === 1 && nd.n > 0, JSON.stringify(nd));
  await p.evaluate(() => { S1.run = true; }); await p.click('#btnRateStart'); await p.waitForTimeout(1500);
  await p.evaluate(() => { st.mode = 'idle'; }); await p.waitForTimeout(600);
  const cl = await p.evaluate(() => { const x = meas.session.points.at(-1); return { reason:x.completionReason, inc:x.incomplete }; });
  ok('Verbindungsabbruch: connection-lost, unvollständig', cl.reason === 'connection-lost' && cl.inc, JSON.stringify(cl));
  await p.evaluate(() => { st.mode = 'live'; });
  // --- 7 abort saved / discarded, and capture with zero values ---
  await p.click('.mtab[data-tab="curve"]'); await p.fill('#mSettle','5'); await p.fill('#mDur','5');
  dialogAnswer = true; await p.click('#btnMeasPoint'); await p.waitForTimeout(300); await p.click('#btnMeasAbort');
  const z = await p.evaluate(() => { const x = meas.session.points.at(-1); return { reason:x.completionReason, n:x.stats.n, std:x.stats.std }; });
  ok('Abbruch mit Speichern bei 0 Werten (Einschwingphase)', z.reason === 'aborted-saved' && z.n === 0 && z.std === null, JSON.stringify(z));
  const cnt = await p.evaluate(() => meas.session.points.length);
  dialogAnswer = false; await p.click('#btnMeasPoint'); await p.waitForTimeout(300); await p.click('#btnMeasAbort'); dialogAnswer = true;
  ok('Abbruch mit Verwerfen speichert nichts', (await p.evaluate(() => meas.session.points.length)) === cnt);

  // --- 8 exports: chronology, markers, summary columns ---
  await p.click('.mtab[data-tab="data"]');
  const files = {};
  for (const id of ['#btnExpJson','#btnExpSumCsv','#btnExpRawCsv']){ const [dl] = await Promise.all([p.waitForEvent('download'), p.click(id)]); const f = 'suite_' + dl.suggestedFilename(); await dl.saveAs(f); files[id] = fs.readFileSync(f,'utf8'); }
  const raw = files['#btnExpRawCsv'].split('\n');
  const p1rows = raw.filter(l => l.startsWith('1;'));
  const times = p1rows.map(l => parseFloat(l.split(';')[4].replace(',','.')));
  ok('Einzelwerte-CSV chronologisch inkl. Fehlzeilen', times.every((t,i) => i===0 || t >= times[i-1]) && p1rows.some(l => l.includes('FEHLZEILE')));
  ok('Marker als eigene Ereignisse exportiert', raw.filter(l => l.includes('MARKER_GEPLANT')).length === 6);
  const sumHead = files['#btnExpSumCsv'].split('\n')[0];
  ok('Zusammenfassung enthält neue Felder', ['ankunftsluecken_ueber_100ms','abschluss','widerstand_id','dmm_bereich','geraet_seriennr','sprung_effektiv_ohm','sync_t'].every(c => sumHead.includes(c)));
  const js = JSON.parse(files['#btnExpJson']);
  ok('JSON Version 2 mit sessionId/appVersion', js.version === 2 && js.sessionId && js.appVersion && js.points[0].sampleFields[0] === 'rx_index');

  // --- 9 IndexedDB restore after reload ---
  const before = await p.evaluate(() => meas.session.points.length);
  await p.reload(); await sim(p); await p.click('#btnMeas'); await p.waitForFunction(() => meas.session);
  ok('Wiederherstellung aus IndexedDB', (await p.evaluate(() => meas.session.points.length)) === before);

  // --- 10 partial save + crash recovery ---
  await p.click('.mtab[data-tab="rate"]'); await p.fill('#rDur','5'); await p.click('#btnRateStart');
  await p.waitForTimeout(33000);
  await p.reload(); await sim(p); dialogAnswer = true; await p.click('#btnMeas'); await p.waitForTimeout(1500);
  const rec = await p.evaluate(() => { const x = meas.session.points.at(-1); return { reason:x.completionReason, n:x.stats.n }; });
  ok('Unterbrochene Aufnahme nach Absturz wiederhergestellt', rec.reason === 'recovered' && rec.n > 1000, JSON.stringify(rec));

  // --- 11 re-import v2 and v1 ---
  await p.click('.mtab[data-tab="data"]');
  await p.setInputFiles('#measImportFile', 'suite_' + Object.keys(files).length && fs.readdirSync('.').filter(f => f.startsWith('suite_') && f.endsWith('.json')).sort().at(-1));
  await p.waitForTimeout(800);
  ok('Re-Import der exportierten JSON', (await p.evaluate(() => meas.session.points.length)) === js.points.length);
  const v1 = { format:'mindwalker-measurement', version:1, created:'2026-12-17T10:00:00Z', device:{ version:'V,MW2A0064,1.0,1.20', model:'2A' }, points:[{ id:1, kind:'curve', started:'2026-12-17T10:00:00Z', nominal:5000, stats:{n:1}, errors:[[5,'X']], marks:[100], samples:[[0,'P48000280009','P',18432,40,8,9]] }] };
  fs.writeFileSync('v1.json', JSON.stringify(v1));
  await p.setInputFiles('#measImportFile', 'v1.json'); await p.waitForTimeout(800);
  const m1 = await p.evaluate(() => { const x = meas.session; return { v:x.version, from:x.migratedFrom, s:x.points[0].samples[0].length, m:x.points[0].marks[0].kind }; });
  ok('Import Version 1 wird umgewandelt', m1.v === 2 && m1.from === 1 && m1.s === 8 && m1.m === 'manual', JSON.stringify(m1));
  await p.setInputFiles('#measImportFile', { name:'x.json', mimeType:'application/json', buffer:Buffer.from('{"format":"anders"}') }); await p.waitForTimeout(400);
  ok('Fremde Datei wird abgelehnt', (await p.textContent('#mSessionInfo')).includes('nicht übernommen'));

  // --- 12 device change ---
  await p.evaluate(() => { st.version = 'V,MW2A0099,1.0,1.20'; });
  await p.click('.mtab[data-tab="curve"]'); await p.fill('#mSettle','0'); await p.fill('#mDur','1'); await p.selectOption('#mLoad','resistor'); await p.fill('#mNom','1000');
  const [bk] = await Promise.all([p.waitForEvent('download', { timeout:5000 }).catch(() => null), p.click('#btnMeasPoint')]);
  await p.waitForTimeout(2500);
  const dv = await p.evaluate(() => ({ dev:meas.session.device.serial, n:meas.session.points.length }));
  ok('Gerätewechsel: Sicherung + neue Sitzung', !!bk && dv.dev === '0099' && dv.n === 1, JSON.stringify(dv));

  // --- 13 30-minute session (115 200 values): stats, save, export ---
  const big = await p.evaluate(async () => {
    const t0 = performance.now(); const samples = [];
    for (let i=0;i<115200;i++) samples.push([i, i*15.625, 'P48000280009', 'P', 18432 + (i%3) - 1, 40, 8, 9]);
    const c = { kind:'curve', opts:{ settleS:0, durS:1800, meta:{ loadType:'resistor', nominal:12500 } }, samples, errors:[], marks:[], gaps:[], startedIso:new Date().toISOString(), rxStart:0 };
    const pt = measBuildPoint(c, 'completed'); const tB = performance.now();
    meas.session.points.push(pt); await measSavePoint(pt); const tS = performance.now();
    const csv = measRawCsv(), sum = measSummaryCsv(), json = JSON.stringify(meas.session); const tE = performance.now();
    return { n:pt.stats.n, rate:pt.stats.rateHz, build:Math.round(tB-t0), save:Math.round(tS-tB), export:Math.round(tE-tS), csvMB:(csv.length/1e6).toFixed(1), jsonMB:(json.length/1e6).toFixed(1), saveOk:meas.saveOk };
  });
  ok('30-min-Aufnahme (115 200 Werte): Statistik, Speichern, Export', big.n === 115200 && Math.abs(big.rate - 64) < 0.01 && big.saveOk, JSON.stringify(big));
  await p.reload(); await sim(p); await p.click('#btnMeas'); await p.waitForFunction(() => meas.session);
  ok('30-min-Messung nach Neuladen vorhanden', (await p.evaluate(() => meas.session.points.at(-1).stats.n)) === 115200);

  await p.screenshot({ path:'suite_last.png' });
  for (const r of results) console.log(r[0], '-', r[1], r[2] ? '| ' + r[2] : '');
  console.log('pass', results.filter(r => r[0]==='PASS').length, 'fail', results.filter(r => r[0]==='FAIL').length, 'pageerrors', errs);
  await b.close(); srv.close();
})();
