// Real-time endurance test (case 62): a simulated meter sends 64 lines/s for 30 minutes
// while the measurement assistant records one 1800-s curve point. Checks count, rate, gaps,
// quality, saving and export. Duration ≈ 31 minutes.
// Run: node tests/realtime_30min.js [minutes]   (default 30)
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), PORT = 8770, MIN = +(process.argv[2] || 30);
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  fs.readFile(f, (e, d) => { if (e){ r.writeHead(404); return r.end(); } r.writeHead(200, {'content-type': f.endsWith('.js') ? 'text/javascript' : 'text/html'}); r.end(d); }); }).listen(PORT);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(`http://localhost:${PORT}/`);
  await p.evaluate(() => { st.mode = 'live'; st.version = 'V,MW2A0064,1.0,1.20'; st.model = '2A';
    // packets every 31.25 ms with 2 lines -> 64 lines/s, scheduled against the clock to avoid drift
    const t0 = performance.now(); let sent = 0;
    window.simTimer = setInterval(() => { const due = Math.floor((performance.now() - t0) / 15.625); let t = '';
      while (sent < due){ const raw = 18432 + ((sent * 7) % 3) - 1; t += 'P' + raw.toString(16).toUpperCase().padStart(4,'0') + '2880009\r'; sent++; }
      if (t) onText(t); }, 31.25); });
  await p.click('#btnMeas'); await p.waitForFunction(() => meas.session && $('dlgMeas').open);
  await p.selectOption('#mLoad','resistor'); await p.fill('#mNom','12400'); await p.fill('#mSettle','2'); await p.fill('#mDur', String(MIN * 60));
  const t0 = Date.now(); await p.click('#btnMeasPoint');
  await p.waitForFunction(() => !meas.cap && meas.session.points.length > 0, null, { timeout:(MIN * 60 + 120) * 1000, polling:5000 });
  const r = await p.evaluate(async () => { const x = meas.session.points.at(-1), db = await measLoadAll();
    return { n:x.stats.n, rate:x.stats.rateHz, gaps:x.gaps.length, err:x.errors.length, usable:x.quality.usable, reason:x.completionReason, saved:db.points.some(q => q.id === x.id && q.stats.n === x.stats.n), csvMB:+(measRawCsv().length / 1e6).toFixed(1), jsonMB:+(JSON.stringify(cleanSession(meas.session)).length / 1e6).toFixed(1) }; });
  const exp = MIN * 60 * 64, okN = Math.abs(r.n - exp) <= 64 * 2;
  console.log(JSON.stringify({ minutes:MIN, wallSeconds:Math.round((Date.now() - t0) / 1000), expected:exp, ...r, pageErrors:errs }));
  const pass = okN && Math.abs(r.rate - 64) < 0.05 && r.gaps === 0 && r.err === 0 && r.usable && r.reason === 'completed' && r.saved && !errs.length;
  console.log(pass ? 'PASS - Echtzeit-Dauertest' : 'FAIL - Echtzeit-Dauertest');
  if (!pass) process.exitCode = 1;
  await b.close(); srv.close();
})().catch(e => { console.error(e); process.exitCode = 1; srv.close(); });
