import { chromium } from 'playwright';
import sc from '@sparticuz/chromium';
import fs from 'fs';
const axeSrc = fs.readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const exe = await sc.executablePath();
const browser = await chromium.launch({ executablePath: exe, args: sc.args.filter(a => !a.includes('single-process')) });
const BASE = 'http://localhost:8080/';
const PAGES = ['index.html', 'pages/galerie.html', 'pages/oeuvres.html', 'pages/inscription.html'];
const log = [];
const ok = (name, cond, detail = '') => { log.push(`${cond ? 'OK   ' : 'ECHEC'} ${name}${detail ? ' : ' + detail : ''}`); };

// 1. Débordement horizontal, erreurs console, images, polices
for (const w of [320, 360, 375, 414, 768, 1024, 1280, 1440, 1920]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 800 } });
  const page = await ctx.newPage();
  const errs = []; page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); page.on('pageerror', e => errs.push(e.message));
  const failed = []; page.on('requestfailed', r => failed.push(r.url())); page.on('response', r => { if (r.status() >= 400) failed.push(r.status() + ' ' + r.url()); });
  for (const p of PAGES) {
    await page.goto(BASE + p, { waitUntil: 'networkidle' });
    await page.evaluate(async () => { document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager'); window.scrollTo(0, document.body.scrollHeight); await new Promise(r => setTimeout(r, 400)); window.scrollTo(0, 0); });
    await page.waitForLoadState('networkidle');
    const r = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth, iw: window.innerWidth,
      broken: [...document.images].filter(i => i.closest('dialog') == null && (!i.complete || i.naturalWidth === 0)).map(i => i.src),
      fonts: [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.style)
    }));
    ok(`${p} @${w}px pas de défilement horizontal`, r.sw <= r.iw, `${r.sw}/${r.iw}`);
    if (w === 375 || w === 1440) {
      ok(`${p} @${w}px images chargées`, r.broken.length === 0, r.broken.join(', '));
      ok(`${p} @${w}px polices chargées`, r.fonts.length >= 2, [...new Set(r.fonts)].join(', '));
    }
  }
  ok(`@${w}px aucune erreur console`, errs.length === 0, errs.join(' | '));
  ok(`@${w}px aucune ressource en échec`, failed.length === 0, failed.join(' | '));
  await ctx.close();
}

// 2. Liens internes
{
  const ctx = await browser.newContext(); const page = await ctx.newPage();
  const seen = new Set(); let bad = [];
  for (const p of PAGES) {
    await page.goto(BASE + p);
    const links = await page.evaluate(() => [...document.querySelectorAll('a[href]')].map(a => a.href));
    for (const l of links) {
      if (!l.startsWith('http://localhost')) continue;
      const u = l.split('#')[0]; const hash = l.split('#')[1];
      if (seen.has(l)) continue; seen.add(l);
      const res = await page.request.get(u);
      if (res.status() !== 200) bad.push(res.status() + ' ' + l);
      if (hash && u.endsWith('.html')) {
        const p2 = await ctx.newPage(); await p2.goto(u);
        if (!(await p2.$('#' + hash))) bad.push('ancre absente ' + l);
        await p2.close();
      }
    }
  }
  ok(`liens internes et ancres (${seen.size} testés)`, bad.length === 0, bad.join(' | '));
  await ctx.close();
}

// 3. Accessibilité axe core (WCAG 2.0, 2.1, 2.2 A et AA) desktop et mobile
for (const w of [1440, 375]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  const page = await ctx.newPage();
  for (const p of PAGES) {
    await page.goto(BASE + p, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.querySelectorAll('.reveal').forEach(e => e.classList.add('is-in')));
    await page.waitForTimeout(1300);
    await page.addScriptTag({ content: axeSrc });
    const res = await page.evaluate(async () => await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }));
    ok(`axe ${p} @${w}px`, res.violations.length === 0, res.violations.map(v => `${v.id} (${v.nodes.length}) ${v.nodes.slice(0, 2).map(n => n.target).join(';')}`).join(' | '));
    if (res.incomplete.length) log.push(`      à revoir manuellement : ${res.incomplete.map(v => v.id + '(' + v.nodes.length + ')').join(', ')}`);
  }
  await ctx.close();
}

// 4. Formulaire
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 800 } }); const page = await ctx.newPage();
  await page.goto(BASE + 'pages/inscription.html');
  const nav0 = page.url();
  await page.click('.btn-submit');
  let st = await page.evaluate(() => ({ errs: document.querySelectorAll('.form-errors li').length, summary: !document.getElementById('form-errors').hidden, focus: document.activeElement.id, inv: [...document.querySelectorAll('[aria-invalid=true]')].map(e => e.id) }));
  ok('formulaire vide : 3 erreurs signalées', st.errs === 3 && st.inv.length === 3, JSON.stringify(st));
  ok('formulaire vide : focus sur le récapitulatif', st.focus === 'form-errors');
  await page.fill('#nom', 'Martin'); await page.fill('#prenom', 'Léa'); await page.fill('#email', 'lea.martin@exemple');
  await page.click('.btn-submit');
  st = await page.evaluate(() => ({ errs: [...document.querySelectorAll('.form-errors li')].map(l => l.textContent), inv: [...document.querySelectorAll('[aria-invalid=true]')].map(e => e.id), described: document.getElementById('email').getAttribute('aria-describedby') }));
  ok('mail incorrect "lea.martin@exemple" refusé', st.inv.length === 1 && st.inv[0] === 'email', st.errs.join(' '));
  for (const bad of ['lea@', '@exemple.fr', 'lea martin@exemple.fr', 'lea.exemple.fr']) {
    await page.fill('#email', bad); await page.click('.btn-submit');
    const inv = await page.evaluate(() => document.getElementById('email').getAttribute('aria-invalid'));
    ok(`mail incorrect "${bad}" refusé`, inv === 'true');
  }
  await page.fill('#email', 'lea.martin@exemple.fr');
  await page.keyboard.press('Enter');
  st = await page.evaluate(() => ({ success: !document.getElementById('form-success').hidden, formHidden: document.getElementById('signup-form').hidden, focus: document.activeElement.id, text: document.getElementById('form-success').innerText, url: location.href }));
  ok('données valides : message de démonstration affiché', st.success && st.formHidden && /aucune donnée/.test(st.text), st.text.replace(/\n/g, ' '));
  ok('données valides : aucune navigation ni envoi (URL inchangée)', st.url === nav0, st.url);
  ok('données valides : focus sur le message', st.focus === 'form-success');
  await page.click('#form-reset');
  ok('bouton "Remplir à nouveau" fonctionne', await page.evaluate(() => !document.getElementById('signup-form').hidden && document.activeElement.id === 'nom'));
  // clavier uniquement
  await page.goto(BASE + 'pages/inscription.html');
  await page.focus('#nom'); await page.keyboard.type('Durand'); await page.keyboard.press('Tab'); await page.keyboard.type('Paul'); await page.keyboard.press('Tab'); await page.keyboard.type('paul@exemple.com'); await page.keyboard.press('Tab');
  const f = await page.evaluate(() => document.activeElement.className); await page.keyboard.press('Enter');
  ok('formulaire utilisable au clavier (Tab puis Entrée)', f.includes('btn-submit') && await page.evaluate(() => !document.getElementById('form-success').hidden));
  await ctx.close();
}

// 5. Menu mobile, clavier, filtres, visionneuse
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 800 } }); const page = await ctx.newPage();
  await page.goto(BASE + 'index.html');
  ok('menu mobile fermé au chargement', await page.evaluate(() => getComputedStyle(document.getElementById('menu-principal')).display === 'none'));
  await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.press('Tab');
  const foc = await page.evaluate(() => document.activeElement.className);
  await page.keyboard.press('Enter');
  let st = await page.evaluate(() => ({ exp: document.querySelector('.menu-toggle').getAttribute('aria-expanded'), vis: getComputedStyle(document.getElementById('menu-principal')).display, focus: document.activeElement.textContent }));
  ok('menu mobile ouvert au clavier', foc === 'menu-toggle' && st.exp === 'true' && st.vis === 'block', JSON.stringify(st));
  await page.keyboard.press('Escape');
  st = await page.evaluate(() => ({ exp: document.querySelector('.menu-toggle').getAttribute('aria-expanded'), focus: document.activeElement.className }));
  ok('Échap ferme le menu et rend le focus au bouton', st.exp === 'false' && st.focus === 'menu-toggle');
  await page.click('.menu-toggle'); await page.click('#menu-principal a[href="pages/oeuvres.html"]');
  ok('lien du menu mobile mène à la page œuvres', page.url().endsWith('pages/oeuvres.html'));
  await page.click('.filter[data-filter="paysages"]');
  st = await page.evaluate(() => ({ vis: [...document.querySelectorAll('.work')].filter(w => !w.hidden).length, status: document.querySelector('.filter-status').textContent, pressed: document.querySelector('.filter[data-filter="paysages"]').getAttribute('aria-pressed') }));
  ok('filtre Paysages : 3 œuvres', st.vis === 3 && st.pressed === 'true', st.status);
  await page.click('.filter[data-filter="toutes"]');
  ok('filtre Toutes : 8 œuvres', await page.evaluate(() => [...document.querySelectorAll('.work')].filter(w => !w.hidden).length === 8));
  await page.click('.work-link >> nth=1');
  await page.waitForTimeout(500);
  st = await page.evaluate(() => ({ open: document.getElementById('viewer').open, title: document.querySelector('.viewer-title').textContent, alt: document.querySelector('.viewer-img').alt, loaded: document.querySelector('.viewer-img').naturalWidth, focus: document.activeElement.className }));
  ok('visionneuse ouverte avec titre, alternative et image', st.open && st.title && st.alt && st.loaded > 0, JSON.stringify(st));
  await page.keyboard.press('Escape');
  st = await page.evaluate(() => ({ open: document.getElementById('viewer').open, focus: document.activeElement.className }));
  ok('Échap ferme la visionneuse et rend le focus', !st.open && st.focus === 'work-link', JSON.stringify(st));
  await ctx.close();
}

// 6. Sans JavaScript
{
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 375, height: 800 } }); const page = await ctx.newPage();
  for (const p of PAGES) {
    await page.goto(BASE + p);
    const r = await page.evaluate(() => ({ nav: getComputedStyle(document.getElementById('menu-principal')).display, links: document.querySelectorAll('#menu-principal a').length, sw: document.documentElement.scrollWidth }));
    ok(`sans JS ${p} : navigation visible`, r.nav !== 'none' && r.links === 4 && r.sw <= 375, JSON.stringify(r));
  }
  await ctx.close();
}

// 7. Réduction des animations
{
  const ctx = await browser.newContext({ reducedMotion: 'reduce' }); const page = await ctx.newPage();
  await page.goto(BASE + 'index.html');
  const r = await page.evaluate(() => ({ d: getComputedStyle(document.querySelector('.hero-title .line > span')).animationDuration, rev: getComputedStyle(document.querySelector('.reveal')).opacity }));
  ok('prefers-reduced-motion : animations neutralisées', parseFloat(r.d) < 0.001 && r.rev === '1', JSON.stringify(r));
  await ctx.close();
}

await browser.close();
const out = log.join('\n'); fs.writeFileSync('../qa-result.txt', out); console.log(out);
console.log('\nECHECS :', log.filter(l => l.startsWith('ECHEC')).length, '/', log.filter(l => /^(OK|ECHEC)/.test(l)).length);
