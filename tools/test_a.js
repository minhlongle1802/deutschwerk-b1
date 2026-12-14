// Gezielte Tests der Korrekturen (Bewertung, Hören, Hilfe, Tastatur, Smartphone)
const { chromium } = require('playwright');
const PORT = process.argv[2] || 8766;
const BASE = `http://127.0.0.1:${PORT}/index.html`;
const shots = '/home/claude/analysis/shots2';
require('fs').mkdirSync(shots, { recursive: true });
let fails = 0;
const ok = (name, cond, extra) => { if (!cond) fails++; console.log((cond ? 'ok   ' : 'FAIL ') + name + (extra !== undefined ? '  → ' + JSON.stringify(extra) : '')); };
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'de-DE' });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', e => errors.push(String(e).slice(0, 200)));
  const go = async h => { await page.goto(BASE + '#' + h); await page.waitForTimeout(120); };
  const fb = async () => (await page.textContent('#fb')).trim();
  // Migration: alter Lernstand mit automatischen 100 % für Schreiben
  await go('home');
  await page.evaluate(() => { localStorage.setItem('dw_b1_v2', JSON.stringify({ a: { c1x10: { att: [{ d: 1, s: 1 }], best: 1, n: 1 }, c1u1a3: { att: [{ d: 2, s: 1 }], best: 1, n: 1 }, c1u1a1: { att: [{ d: 3, s: .5 }], best: .5, n: 1 } }, bm: {}, time: {}, rs: 0, bmT: 0 })); });
  await page.reload(); await page.waitForTimeout(150);
  const mig = await page.evaluate(() => { const s = DW.S(); return { w: s.a.c1x10.best, r: s.a.c1u1a3.best, mv: s.mv, done: DW.ACTS.filter(a => DW.ui.isDone(a.id)).length }; });
  ok('Migration: alte Schreibaufgabe zählt nicht mehr, Leseaufgabe bleibt', mig.w === 0 && mig.r === 1 && mig.mv === 4 && mig.done === 1, mig);
  await page.evaluate(() => localStorage.removeItem('dw_b1_v2')); await page.reload(); await page.waitForTimeout(150);

  // Hören: Ankreuzaufgabe leer = 0, Transkript gesperrt, keine deutsche Stimme → Hinweis
  await ctx.route('**/audio/**', r => r.abort());
  await go('a-c1u1a1');
  ok('Transkript vor dem ersten Versuch gesperrt', await page.$('details.tr') === null && /nach dem ersten Versuch/.test(await page.textContent('#trbox')));
  await page.click('.ap .pp'); await page.waitForTimeout(1900);
  const an = await page.textContent('.avoice');
  ok('Hördatei fehlt und keine deutsche Stimme: Hinweis statt Vorlesen', /keine deutsche Stimme/.test(an) && await page.evaluate(() => !speechSynthesis.speaking), an.slice(0, 60));
  await page.screenshot({ path: shots + '/d_novoice.png' });
  await page.click('#notone'); ok('Ohne Ton weiterarbeiten öffnet das Transkript', await page.$('details.tr[open]') !== null);
  await page.click('#save'); const f1 = await fb();
  ok('Ankreuzaufgabe leer: 0 Punkte', /0 von 6 Punkten/.test(f1), f1.slice(0, 40));
  ok('Lösung nach dem 1. Versuch gesperrt', await page.$eval('#solve', b => b.disabled));
  // alles "richtig" ankreuzen → nicht mehr 4/6 geschenkt? (4 richtige Aussagen: 4/6, aber falsche Aussagen jetzt Fehler)
  await page.click('#again'); for (const r of await page.$$('#ex input[value="1"]')) await r.check();
  await page.click('#save'); ok('alles „richtig“: 4 von 6', /4 von 6/.test(await fb()));
  ok('Lösung nach dem 2. Versuch frei', !(await page.$eval('#solve', b => b.disabled)));
  await page.click('#solve'); await page.click('#again'); await page.evaluate(() => window.__ex.solve()); await page.click('#save');
  const st = await page.evaluate(() => DW.S().a.c1u1a1);
  ok('Versuch nach Lösung zählt nicht', st.best < 1 && st.att[st.att.length - 1].v === 1 && /zählt deshalb nicht/.test(await fb()), { best: st.best, f: st.f });
  ok('erster Versuch gespeichert', st.f === 0);

  await ctx.unroute('**/audio/**');
  // Lücken: Umlaut-Ersatz, Großschreibung, strenge Einstellung
  await go('a-c1w1s1');
  const want = await page.$$eval('#ex input[data-a]', els => els.map(e => e.dataset.a));
  const ins = await page.$$('#ex input[data-a]');
  for (let i = 0; i < ins.length; i++) await ins[i].fill(i === 0 ? want[i].toLowerCase() : want[i].replace(/Ü/g, 'Ue').replace(/ü/g, 'ue'));
  await page.click('#save'); const f2 = await fb();
  const spn = await page.$$eval('#ex .spn:not([hidden])', e => e.map(x => x.textContent));
  ok('ae/oe/ue und kleingeschriebenes Nomen angenommen, mit Hinweis', /12 von 12/.test(f2) && spn.length === 3, spn);
  await page.evaluate(() => { DW.S().set.cap = 1; });
  await page.click('#again'); const ins2 = await page.$$('#ex input[data-a]'); for (let i = 0; i < ins2.length; i++) await ins2[i].fill(i === 0 ? want[i].toLowerCase() : want[i]);
  await page.click('#save'); ok('strenge Großschreibung: kleingeschriebenes Nomen falsch', /11 von 12/.test(await fb()));
  await page.evaluate(() => { DW.S().set.cap = 0; });

  // Grammatik-Hilfe bei einer Übung, die vorher keine hatte; Hinweis bei < 60 %
  await go('a-c1u4a5');
  ok('Grammatik-Hilfe vorhanden (Infinitiv mit zu)', /Infinitiv mit zu/.test(await page.textContent('#help')));
  await page.click('#save'); ok('unter 60 %: Hilfe wird geöffnet', await page.$('#help[open]') !== null && /Noch nicht bestanden/.test(await fb()));
  await go('a-c1x3'); ok('Grammatik kompakt: alle Themen des Kapitels', (await page.$$('#help h5')).length >= 6, (await page.$$('#help h5')).length);
  await go('a-c1u5a1'); ok('Redemittel-Hilfe', /Redemittel/.test(await page.textContent('#help summary')));

  // Wortstellung: andere richtige Reihenfolge; Satzanfang und Satzzeichen verraten nichts
  await go('a-c16u4a1');
  const chips = await page.$$eval('#ex .ord[data-i="3"] .chip', e => e.map(x => x.textContent));
  ok('Kärtchen ohne Großbuchstaben am Satzanfang und ohne Punkt', chips.includes('ich') && chips.includes('gegeben') && !chips.includes('Ich'), chips);
  await page.evaluate(() => { const o = document.querySelector('#ex .ord[data-i="3"]'); const seq = ['ich', 'habe', 'es', 'ihm', 'gestern', 'schon', 'gegeben']; const sl = [...o.querySelectorAll('.slot')]; seq.forEach((w, j) => { const c = [...o.querySelectorAll('.bank .chip')].find(c => c.dataset.v === w); sl[j].appendChild(c); }); });
  await page.click('#save');
  ok('„gestern schon“ wird angenommen', await page.$eval('#ex .ord[data-i="3"] .osol', e => /Ich habe es ihm gestern schon gegeben/.test(e.textContent)));
  await page.screenshot({ path: shots + '/d_order.png' });

  // Tastatur: Kärtchen wählen und ablegen
  await go('a-c1w1m1');
  ok('Kärtchen und Ziele mit Tab erreichbar', await page.$$eval('#ex [tabindex="0"]', e => e.length) >= 24);
  await page.focus('#ex .bank .chip'); await page.keyboard.press('Enter'); await page.focus('#ex .mrow .slot'); await page.keyboard.press('Enter');
  ok('Ablegen mit der Tastatur', await page.$$eval('#ex .mrow .slot .chip', e => e.length) === 1);

  // Wörter hören: Sätze verdeckt, nach dem Speichern sichtbar
  await go('a-c1w1s2');
  ok('Hör-Wortübung: Sätze zunächst verdeckt', await page.$$eval('#ex .hid', e => e.length === 12 && e.every(x => x.hidden)) && await page.$$eval('#ex .pl', e => e.length) === 12);
  await page.screenshot({ path: shots + '/d_hl.png' });
  await page.click('#save'); ok('nach dem Speichern sichtbar', await page.$$eval('#ex .hid', e => e.every(x => !x.hidden)));

  // Schreiben: Mindestlänge, Selbstkontrolle, Bewertung
  await go('a-c1x10');
  await page.fill('#ex textarea', 'a b c d e'); await page.click('#save');
  ok('5 Wörter reichen nicht mehr', /mindestens 30 Wörter/.test(await page.textContent('#msg')), await page.textContent('#msg'));
  await page.fill('#ex textarea', 'Sehr geehrte Frau Berger, ich möchte im August mit meiner Frau vier Nächte in Ihrer Pension bleiben, weil wir die Donau sehen wollen. Was kostet ein Doppelzimmer, und ist das Frühstück im Preis enthalten? Außerdem möchte ich wissen, ob es einen Parkplatz gibt. Vielen Dank im Voraus. Mit freundlichen Grüßen Nam Tran');
  await page.click('#save');
  let w = await page.evaluate(() => DW.S().a.c1x10);
  ok('Schreiben: nach dem Speichern noch nicht erledigt (nur Länge erfüllt)', w.best > 0 && w.best < .6 && !await page.evaluate(() => DW.ui.isDone('c1x10')), w.best);
  ok('Verbindungswörter erkannt', /weil/.test(await page.textContent('#fb .note')));
  for (const cb of await page.$$('.chk input:not([disabled])')) await cb.check();
  w = await page.evaluate(() => DW.S().a.c1x10.best); ok('Selbstkontrolle vollständig: 100 %', w === 1, w);
  await page.screenshot({ path: shots + '/d_write.png', fullPage: true });

  // Sprechen: Speichern allein gibt keine Punkte
  await go('a-c1x12'); await page.click('#save');
  ok('Sprechen: Speichern = 0 %', await page.evaluate(() => DW.S().a.c1x12.best) === 0 && await page.$('.rec .rb') !== null);

  // Fortschritt: nur bestandene Aktivitäten
  const prog = await page.evaluate(() => ({ done: DW.ACTS.filter(a => DW.ui.isDone(a.id)).length, tried: DW.ACTS.filter(a => DW.ui.tries(a.id)).length }));
  ok('erledigt < bearbeitet', prog.done < prog.tried, prog);
  await go('stat'); await page.screenshot({ path: shots + '/d_stat.png', fullPage: true });
  ok('Kopfzeile ohne Attrappen', await page.$$eval('.hr > *', e => e.map(x => x.textContent)).then(a => a.join('|') === 'Hilfe'));
  await go('vg-1'); ok('Wortliste zeigt Rektion', /nach \+ Dat\./.test(await page.textContent('#view')));
  await go('vg-5'); ok('Bildwörter mit (Pl.)', /die Kopfhörer \(Pl\.\)/.test(await page.textContent('#view')));
  ok('keine Skriptfehler (Desktop)', errors.length === 0, errors.slice(0, 3));
  await ctx.close();

  // Smartphone
  const m = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'de-DE' });
  const mp = await m.newPage(); const mgo = async h => { await mp.goto(BASE + '#' + h); await mp.waitForTimeout(120); };
  await mgo('a-c1w1m1');
  const mm = await mp.evaluate(() => { const r = e => { const b = e.getBoundingClientRect(); return [Math.round(b.width), Math.round(b.height)]; }; const q = s => document.querySelector(s);
    return { overflowX: document.documentElement.scrollWidth > innerWidth, bank: getComputedStyle(q('#ex>.bank')).position, chip: r(q('#ex .chip')), slot: r(q('#ex .slot')), nav: r(q('.anav .sq')) }; });
  ok('Smartphone: Wortkasten bleibt sichtbar, größere Ziele', !mm.overflowX && mm.bank === 'sticky' && mm.chip[1] >= 38 && mm.slot[1] >= 42 && mm.nav[0] >= 44, mm);
  await mp.evaluate(() => window.scrollTo(0, 900)); await mp.waitForTimeout(100); await mp.screenshot({ path: shots + '/m_match_scrolled.png' });
  await mp.tap('#ex .bank .chip'); await mp.tap('#ex .mrow:nth-of-type(6) .slot'); ok('Antippen und Ablegen nach dem Scrollen', await mp.$$eval('#ex .mrow .slot .chip', e => e.length) === 1);
  await mgo('a-c1u1a4'); const mi = await mp.evaluate(() => ({ fs: getComputedStyle(document.querySelector('#ex input')).fontSize, kb: document.querySelector('.kb button').getBoundingClientRect().height }));
  ok('Smartphone: Eingabefelder 16 px', mi.fs === '16px' && mi.kb >= 40, mi);
  await mgo('c-1'); const tg = await mp.evaluate(() => { const b = document.querySelector('.side .tg').getBoundingClientRect(); return [Math.round(b.width), Math.round(b.height)]; });
  ok('Smartphone: Aufklapp-Tasten groß genug', tg[0] >= 40 && tg[1] >= 36, tg);
  await mgo('a-c1u1a3'); await mp.screenshot({ path: shots + '/m_rf.png', fullPage: true });
  await m.close(); await browser.close();
  console.log(fails ? `\n${fails} Test(s) fehlgeschlagen` : '\nalle Tests bestanden');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
