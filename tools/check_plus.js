// Erweiterung prüfen: Zahl der Erklärungen = Zahl der Aufgaben; Kennungen; Übersicht
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await p.goto(`http://127.0.0.1:${process.argv[2] || 8766}/index.html`); await p.waitForFunction(() => window.DW && DW.ACTS.length > 0);
  const r = await p.evaluate(() => {
    const out = { n: DW.PACTS.length, by: {}, bad: [], kinds: {} };
    DW.PACTS.forEach(a => {
      out.by[a.plus.key] = (out.by[a.plus.key] || 0) + 1; out.kinds[a.k] = (out.kinds[a.k] || 0) + 1;
      let n = null;
      if (a.k === 'gap' || a.k === 'sel') n = (a.x.match(/\{[^}]*\}/g) || []).length; else if (a.i) n = a.i.length;
      if (a.ex && n != null && a.ex.length !== n) out.bad.push(a.id + ' ' + a.t + ': ' + a.ex.length + ' Erklärungen, ' + n + ' Aufgaben');
      if (a.gh) a.gh.forEach(x => { if (!a.ch.g[x]) out.bad.push(a.id + ' gh ' + x + ' fehlt') });
      if (a.k === 'sel') (a.x.match(/\{[^}]*\}/g) || []).forEach(g => { const o = g.slice(1, -1).split('|'); if (new Set(o).size !== o.length) out.bad.push(a.id + ' doppelte Option ' + g) });
      if (a.k === 'mc') a.i.forEach((q, i) => { if (new Set(q[1]).size !== q[1].length) out.bad.push(a.id + ' mc ' + i + ' doppelte Option') });
    });
    return out;
  });
  console.log(JSON.stringify(r, null, 1)); console.log('Skriptfehler:', errs);
  await b.close();
})();
