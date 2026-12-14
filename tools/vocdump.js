const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage(); await p.goto('http://127.0.0.1:8766/index.html'); await p.waitForFunction(() => window.DW && DW.ACTS.length > 0);
  const v = await p.evaluate(() => DW.COURSE.flatMap(c => c.vb.flatMap((blk, bi) => blk.map((w, i) => [c.n, bi + 1, i, w[0], w[1], w[2]]))));
  fs.writeFileSync('/home/claude/tts/work/vocab.json', JSON.stringify(v)); console.log(v.length); await b.close();
})();
