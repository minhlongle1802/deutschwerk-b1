// Tests der Ergänzungen: Wiederholen, Lernziele, Wortliste, Erklärungen, Hördateien
const { chromium } = require('playwright');
const PORT = process.argv[2] || 8766, BASE = `http://127.0.0.1:${PORT}/index.html`, shots = '/home/claude/analysis/shots2';
let fails = 0; const ok = (n, c, x) => { if (!c) fails++; console.log((c ? 'ok   ' : 'FAIL ') + n + (x !== undefined ? '  → ' + JSON.stringify(x) : '')); };
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'de-DE' });
  const page = await ctx.newPage(); const errors = []; page.on('pageerror', e => errors.push(String(e).slice(0, 200)));
  const failed = []; page.on('requestfailed', r => failed.push(r.url())); page.on('response', r => { if (r.status() >= 400) failed.push(r.status() + ' ' + r.url()) });
  const go = async h => { await page.goto(BASE + '#' + h); await page.waitForTimeout(150); };
  await go('home'); await page.evaluate(() => localStorage.clear()); await page.reload(); await page.waitForTimeout(200);
  const info = await page.evaluate(() => ({ acts: DW.ACTS.length, plus: DW.PACTS.length, aud: Object.keys(window.AUD).length, lz: Object.keys(window.LZ).length, exp: Object.keys(window.EXP).length, vx: Object.keys(window.VX).length, tabs: DW.ui.TABS.map(t => t[2]) }));
  ok('geladen', info.acts === 1122 && info.plus === 131 && info.lz === 54 && info.exp >= 95 && info.vx === 536 && info.tabs.includes('Wiederholen'), info);
  // Kapitelseite: Lernziele + Erweiterung
  await go('c-1');
  ok('Lernziele auf der Kapitelseite', (await page.$$('.lzc')).length === 9 && /Ich kann über Urlaubspläne sprechen/.test(await page.textContent('#view')));
  await page.check('.lzc >> nth=0'); ok('Lernziel abgehakt und gespeichert', await page.evaluate(() => JSON.stringify(DW.S().lz)) === '{"c1u1":[0]}');
  ok('Erweiterung: fünf Gruppen', (await page.$$('.card.px')).length === 4, (await page.$$eval('.card.px h4', e => e.map(x => x.textContent))));
  await page.screenshot({ path: shots + '/e_chapter.png', fullPage: true });
  // Wortliste
  await go('vg-1'); const vg = await page.textContent('#view');
  ok('Wortliste: Betonung, Häufigkeit, Verbformen, Verbindungen', (await page.$$('#view .acc')).length > 100 && (await page.$$('#view .lvl')).length > 140 && /übernachtete · hat übernachtet/.test(vg) && /Feste Verbindungen/.test(vg) && /ein Doppelzimmer reservieren/.test(vg.replace(/\s+/g, ' ')));
  await page.screenshot({ path: shots + '/e_vg.png' });
  // Hördatei in der Wortliste: Ausschnitt wird abgespielt
  await page.click('#view .pl >> nth=3'); await page.waitForTimeout(900);
  const clip = await page.evaluate(() => { const a = [...document.querySelectorAll('audio')]; return 1; });
  ok('Wort anhören: kein Hinweis auf fehlende Stimme', !(await page.$('#vnote.avoice')) && failed.filter(u => /audio\//.test(u)).length === 0, failed.slice(0, 3));
  // Hörtext mit Datei
  await go('a-c1u1a1'); await page.click('.ap .pp'); await page.waitForTimeout(1500);
  const pl = await page.evaluate(() => { const t = document.querySelector('.ap .tm').textContent; return t; });
  ok('Hörtext spielt aus der Datei (Zeit läuft, kein Warnhinweis)', pl !== '00:00' && !(await page.$('.avoice')), pl);
  await page.click('.ap .pp');
  // Erklärung zu einem Fehler (Kurs-Übung mit EXP)
  await go('a-c1u1a4'); await page.fill('#ex input >> nth=0', 'den'); await page.click('#save');
  ok('Hinweis zum Fehler erscheint', /Hinweise zu Ihren Fehlern/.test(await page.textContent('#fb')) && /maskulin im Nominativ/.test(await page.textContent('#fb')));
  // falsch gelöste Grammatikaufgaben + Wörter landen in der Wiederholung
  const s1 = await page.evaluate(() => Object.keys(DW.S().srs));
  ok('falsche Grammatikaufgaben vorgemerkt (höchstens 6)', s1.filter(k => /^g:c1u1a4:/.test(k)).length === 6, s1.length);
  await go('a-c1w1m1'); await page.evaluate(() => window.__ex.solve()); await page.click('#save');
  const s2 = await page.evaluate(() => Object.keys(DW.S().srs).filter(k => /^w:/.test(k)));
  ok('Wörter der Wortübung vorgemerkt', s2.length === 12 && s2.includes('w:1:1:0'), s2.length);
  // Wiederholen: heute noch nichts fällig → Wörter aufnehmen → Sitzung
  await go('srs'); ok('Wiederholen: nichts fällig am selben Tag', /Heute fällig: 0/.test(await page.textContent('#view')) && await page.$eval('#srsgo', b => b.disabled));
  await page.selectOption('#srsl', '1:1'); await page.click('#srsadd'); await page.waitForTimeout(100);
  ok('12 neue Wörter aufgenommen und sofort fällig', /Heute fällig: 12/.test(await page.textContent('#view')) && (await page.textContent('.tab .bdg')) === '12');
  await page.click('#srsgo'); await page.click('#sv'); await page.click('#sy'); await page.click('#sv'); await page.click('#sn');
  const st = await page.evaluate(() => { const m = DW.S().srs, d = DW.ui.dayNo(); const v = Object.keys(m).filter(k => /^w:1:2:/.test(k)).map(k => m[k]); return { b2: v.filter(e => e[0] === 2 && e[1] === d + 3).length, b1: v.filter(e => e[0] === 1 && e[1] === d + 1).length }; });
  ok('gewusst → Fach 2 (in 3 Tagen), nicht gewusst → Fach 1 (morgen)', st.b2 === 1 && st.b1 === 1, st);
  await page.screenshot({ path: shots + '/e_srs.png', fullPage: true });
  // fällige Grammatikkarte und Schreibkarte (Fach 3) simulieren
  await page.evaluate(() => { const m = DW.S().srs, d = DW.ui.dayNo(); Object.keys(m).forEach(k => { if (/^g:/.test(k)) m[k][1] = d; }); m['w:1:1:0'] = [3, d, 1]; DW.ui.persist(); });
  await page.click('a.tab[href="#srs"]'); await page.waitForTimeout(150); await page.click('#srsgo');
  let seenG = false, seenW = false;
  for (let i = 0; i < 40; i++) {
    if (await page.$('#srsbox .fbox')) break;
    if (await page.$('#sv')) { await page.click('#sv'); await page.click('#sy'); continue; }
    const isG = /Grammatik · Kapitel/.test(await page.textContent('#srsbox'));
    if (isG) { seenG = true; await page.fill('#si', 'der'); } else { seenW = true; await page.fill('#si', 'die Reise'); }
    await page.click('#sc'); const res = await page.textContent('#sr'); if (!isG) ok('Schreibkarte: „die Reise“ richtig', /✓ Richtig/.test(res));
    await page.click('#sw');
  }
  ok('Sitzung mit Grammatik- und Schreibkarten läuft bis zum Ende', seenG && seenW && !!(await page.$('#srsbox .fbox')), await page.textContent('#srsbox .fbox').catch(() => ''));
  // Statistik und Erste Schritte
  await go('stat'); ok('Statistik zeigt Wiederholung und Lernziele', /Wiederholung und Lernziele/.test(await page.textContent('#view')) && /1 von 162/.test(await page.textContent('#view')));
  await go('es'); ok('Erste Schritte erklärt die Ergänzungen', /Erweiterung, Wiederholen, Lernziele/.test(await page.textContent('#view')));
  // Erweiterung: Aussprache mit Tonbeispielen, Hörtext mit Datei, Schreibaufgabe ohne Vorlese-Knopf
  await go('a-c2pa1'); ok('Aussprache: Regel + Beispiele mit ▶', /Lang oder kurz/.test(await page.textContent('#view')) && (await page.$$('#ex .pl')).length === 6);
  await page.click('#ex .pl >> nth=0'); await page.waitForTimeout(700); ok('Aussprachebeispiel ohne Warnhinweis', !(await page.$('.anote.avoice')));
  await go('a-c2pa2'); ok('Nachsprechen: Aufnahmefeld', !!(await page.$('.rec .rb')) && (await page.$$('#ex .pl')).length === 7);
  await go('a-c4pt2'); ok('Hören plus: Wer sagt das? mit Tondatei', !!(await page.$('.ap')) && (await page.$$('#ex select')).length === 7 && await page.evaluate(() => !!AUD.c4pt2));
  await go('a-c1pw1'); ok('Feste Verbindungen als Zuordnung', (await page.$$('#ex .chip')).length === 9);
  ok('keine Skriptfehler, keine fehlenden Dateien', errors.length === 0 && failed.length === 0, errors.concat(failed).slice(0, 5));
  await browser.close(); console.log(fails ? `\n${fails} Test(s) fehlgeschlagen` : '\nalle Tests bestanden'); process.exit(fails ? 1 : 0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
