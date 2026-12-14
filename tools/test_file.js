// Prüft, ob die Seite auch direkt aus dem Ordner (file://, ohne Server) läuft
const { chromium } = require('playwright');
const DIR = process.argv[2] || '/home/claude/verify', BASE = `file://${DIR}/index.html`;
let fails = 0; const ok = (n, c, x) => { if (!c) fails++; console.log((c ? 'ok   ' : 'FAIL ') + n + (x !== undefined ? '  → ' + JSON.stringify(x) : '')); };
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'de-DE' });
  await ctx.addInitScript(() => { window.__plays = []; const p = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { window.__plays.push(this); return p.apply(this, arguments); }; });
  const page = await ctx.newPage(); const errors = []; page.on('pageerror', e => errors.push(String(e).slice(0, 200)));
  const failed = []; let phase = 'start'; const aborted = []; page.on('requestfailed', r => { const e = (r.failure() || {}).errorText || '', u = r.url().split('/').slice(-2).join('/'); (/ERR_ABORTED/.test(e) ? aborted : failed).push(u + ' ' + e + ' @' + phase); });
  const go = async h => { await page.goto(BASE + '#' + h); await page.waitForTimeout(200); };
  const plays = () => page.evaluate(() => window.__plays.map(a => ({ src: (a.currentSrc || a.src).split('/').slice(-2).join('/'), t: +a.currentTime.toFixed(2), rs: a.readyState, err: a.error ? a.error.code : 0, paused: a.paused })));
  await go('home');
  const info = await page.evaluate(() => ({ acts: DW.ACTS.length, plus: DW.PACTS.length, aud: Object.keys(window.AUD).length }));
  ok('geladen', info.acts === 1122 && info.plus === 131 && info.aud === 336, info);
  // Hörtext
  await go('a-c1u1a1'); await page.click('.ap .pp'); await page.waitForTimeout(2500);
  let p = await plays(); ok('Hörtext spielt aus Datei', p.length > 0 && p[p.length - 1].t > 0.5 && !p[p.length - 1].err, p.slice(-1));
  ok('kein Hinweis auf fehlende Stimme', !(await page.$('.avoice')));
  // Wort in der Wortliste
  console.log('     abgebrochen bis hier:', JSON.stringify(aborted)); phase = 'nach Wechsel'; await go('vg-1'); await page.click('#view .pl >> nth=3'); await page.waitForTimeout(1200);
  p = await plays(); ok('Wort aus Datei', p.length > 0 && /audio\/w1_/.test(p[p.length - 1].src) && !p[p.length - 1].err, p.slice(-1));
  // Lernstand bleibt erhalten
  await go('c-1'); await page.check('.lzc >> nth=0'); await page.reload(); await page.waitForTimeout(300);
  ok('Lernstand nach Neuladen', await page.evaluate(() => JSON.stringify(DW.S().lz)) === '{"c1u1":[0]}');
  // Wiederholen und eine Übung der Erweiterung
  await go('srs'); ok('Wiederholen', /Wiederholen/.test(await page.textContent('#view')));
  await go('a-c2pa1'); ok('Aussprache-Übung', (await page.textContent('#view')).length > 200);
  ok('keine Skriptfehler, keine fehlgeschlagenen Anfragen', errors.length === 0 && failed.length === 0, { errors, failed: failed.slice(0, 5), abgebrochen: aborted });
  console.log(fails ? fails + ' fehlgeschlagen' : 'alle Tests bestanden');
  await browser.close();
})();
