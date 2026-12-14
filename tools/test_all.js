// Automatischer Durchlauf über alle Aktivitäten der lokalen Kopie.
// Aufruf: node test_all.js [port]
const { chromium } = require('playwright');
const PORT = process.argv[2] || 8766;
const BASE = `http://127.0.0.1:${PORT}/index.html`;
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'de-DE' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + String(e).slice(0, 300)));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push('console: ' + m.text().slice(0, 300)); });
  await page.goto(BASE + '#home'); await page.waitForTimeout(300);
  const info = await page.evaluate(() => ({ acts: DW.ACTS.length, plus: DW.PACTS.length, words: DW.COURSE.reduce((s, c) => s + c.words, 0) }));
  console.log('geladen:', JSON.stringify(info));
  // 1) alle Aktivitäten: leer < 100 %, Lösung = 100 %, keine Skriptfehler
  const res = await page.evaluate(async () => {
    const out = { n: 0, blankFull: [], solveNot: [], errs: [], kinds: {}, ids: new Set() };
    const all = DW.ACTS.concat(DW.PACTS);
    const dup = []; all.forEach(a => { if (out.ids.has(a.id)) dup.push(a.id); out.ids.add(a.id); });
    for (const a of all) {
      try {
        location.hash = '#a-' + a.id; await new Promise(r => setTimeout(r, 0));
        if (!window.__ex || window.__ex.a !== a) { await new Promise(r => setTimeout(r, 15)); }
        if (!window.__ex || window.__ex.a !== a) { out.errs.push(a.id + ': Ansicht nicht geladen'); continue; }
        const ex = document.querySelector('#ex'); out.n++; out.kinds[a.k] = (out.kinds[a.k] || 0) + 1;
        if (a.k === 'info') continue;
        const self = !!DW.ui.SELF[a.k];
        const b = DW.G[a.k](ex, a);
        if (!self && b[0] >= b[1]) out.blankFull.push(a.id);
        if (!self) {
          ex.querySelectorAll('.ok,.bad').forEach(x => x.classList.remove('ok', 'bad'));
          window.__ex.solve(); const s = DW.G[a.k](ex, a);
          if (s[0] !== s[1]) out.solveNot.push(a.id + ' ' + s[0] + '/' + s[1]);
        }
      } catch (e) { out.errs.push(a.id + ': ' + String(e).slice(0, 200)); }
    }
    out.ids = out.ids.size; out.dup = dup; return out;
  });
  console.log('Durchlauf:', JSON.stringify({ n: res.n, ids: res.ids, dup: res.dup, kinds: res.kinds }));
  console.log('leer = 100 %:', res.blankFull.length, res.blankFull.slice(0, 10));
  console.log('Lösung ≠ 100 %:', res.solveNot.length, res.solveNot.slice(0, 10));
  console.log('Fehler:', res.errs.length, res.errs.slice(0, 10));
  console.log('Skriptfehler:', errors.length, errors.slice(0, 8));
  await browser.close();
  if (res.blankFull.length || res.solveNot.length || res.errs.length || errors.length || res.dup.length) process.exit(1);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
