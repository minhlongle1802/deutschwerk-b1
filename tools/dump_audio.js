// Alle zu sprechenden Texte aus der laufenden Seite holen → jobs.json
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage();
  await p.goto(`http://127.0.0.1:${process.argv[2] || 8766}/index.html`);
  await p.waitForFunction(() => window.DW && DW.ACTS.length > 0);
  const jobs = await p.evaluate(() => {
    const out = [];
    const strip = l => l.replace(/^\d+\.\s*/, '').replace(/\{([^}|]*)[^}]*\}/g, '$1');
    DW.ACTS.concat(DW.PACTS).forEach(a => {
      const base = { id: a.id, ch: a.ch.n, t: a.t, k: a.k };
      if (a.k === 'dik') out.push({ ...base, type: 'dik', lines: a.x.split('\n').map(strip) });
      else if (a.au) out.push({ ...base, type: a.raw ? 'sent' : 'text', lines: a.raw ? a.au.map(strip) : a.au });
      if (a.k === 'mc' && a.i.some(q => q[2])) out.push({ ...base, type: 'clips', lines: a.i.map(q => q[2] || '') });
      if (a.k === 'echo') out.push({ ...base, type: 'clips', lines: a.i.map(it => it[0]) });
      if (a.m && (a.k === 'speak' || a.k === 'write')) out.push({ ...base, id: a.id + 'm', type: 'model', k2: a.k, lines: a.m.split('\n') });
    });
    DW.COURSE.forEach(c => c.vb.forEach((blk, bi) => out.push({ id: 'w' + c.n + '_' + (bi + 1), ch: c.n, type: 'words', lines: blk.map(v => v[0]) })));
    return out;
  });
  fs.writeFileSync(process.argv[3] || '/home/claude/tts/work/jobs.json', JSON.stringify(jobs));
  const by = {}; jobs.forEach(j => { by[j.type] = by[j.type] || [0, 0, 0]; by[j.type][0]++; by[j.type][1] += j.lines.length; by[j.type][2] += j.lines.join(' ').split(/\s+/).length; });
  console.log(JSON.stringify(by));
  await b.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
