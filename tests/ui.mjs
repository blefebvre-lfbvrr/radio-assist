// Tests d'interface automatisés (Chrome headless via Playwright, émulation iPhone).
// La reconnaissance vocale est simulée : ces tests valident l'interface,
// pas la dictée réelle d'iOS (qui nécessite un iPhone).
// Usage : node tests/ui.mjs http://localhost:8080 docs/screens
import { chromium, devices } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const BASE = process.argv[2] || 'http://localhost:8080';
const OUT = process.argv[3] || 'docs/screens';
mkdirSync(OUT, { recursive: true });

// Fausse reconnaissance vocale pilotable depuis le test
const FAKE_SR = (mode) => `
  (() => {
    const MODE = ${JSON.stringify(mode)};
    class FakeSR {
      constructor(){ this.lang='fr-FR'; window.__sr = this; }
      start(){
        if (MODE === 'hang') return;
        setTimeout(() => {
          if (MODE === 'denied') { this.onerror && this.onerror({ error: 'not-allowed' }); this.onend && this.onend(); return; }
          if (MODE === 'network') { this.onerror && this.onerror({ error: 'network' }); this.onend && this.onend(); return; }
          this.onstart && this.onstart(); this.onaudiostart && this.onaudiostart();
        }, 50);
      }
      say(text, final=true){ const r=[{transcript:text}]; r.isFinal=final; const results=[r]; this.onresult && this.onresult({ resultIndex:0, results }); }
      stop(){ setTimeout(() => { this.onend && this.onend(); }, 60); }
      abort(){ this.onend && this.onend(); }
    }
    window.webkitSpeechRecognition = FakeSR; window.SpeechRecognition = FakeSR;
    localStorage.setItem('radioassist.settings.v1', JSON.stringify({ emet: 'Volante Alpha', dest: 'VECTRA Seine', dispositif: 'Foire du Trône', dictationConsent: true, theme: window.__theme || 'auto', favoris: ['Volante Alpha','VPS Seine Alpha'] }));
  })();`;

const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? '✓' : '✗'} ${name}${detail ? ' — ' + detail : ''}`); };

const DEVICES = [
  ['iPhone SE', devices['iPhone SE']],
  ['iPhone 13', devices['iPhone 13']],
  ['iPhone 14 Pro Max', devices['iPhone 14 Pro Max']],
];

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });

async function newPage(dev, scheme, mode = 'ok') {
  const ctx = await browser.newContext({ ...dev, colorScheme: scheme, locale: 'fr-FR', permissions: ['clipboard-read', 'clipboard-write'] });
  await ctx.addInitScript(FAKE_SR(mode));
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  return { ctx, page, errors };
}
const noHScroll = (page) => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1 && [...document.querySelectorAll('.result-scroll, .capture')].every((e) => e.scrollWidth <= e.clientWidth + 1));

const SAY = "Alors là je suis avec une dame qui a une quarantaine d'années, elle est tombée dans les escaliers, elle s'est fait mal au genou droit, pas d'urgence vitale et on est en train de faire le bilan.";

for (const [name, dev] of DEVICES) {
  for (const scheme of ['light', 'dark']) {
    const tag = `${name.replace(/\s+/g, '-')}-${scheme}`;
    const { ctx, page, errors } = await newPage(dev, scheme);
    // 1. accueil
    await page.screenshot({ path: `${OUT}/${tag}-1-accueil.png` });
    const micBox = await page.locator('#mic').boundingBox();
    const vh = dev.viewport.height;
    check(`${tag} : micro dans la zone du pouce`, micBox.y + micBox.height / 2 > vh * 0.5, `centre à ${Math.round((micBox.y + micBox.height / 2) / vh * 100)} % de la hauteur`);
    check(`${tag} : bouton micro ≥ 100 px`, micBox.width >= 100, `${Math.round(micBox.width)} px`);
    // 2. enregistrement (appui court = bascule)
    await page.locator('#mic').tap();
    await page.waitForTimeout(700);
    await page.evaluate((t) => window.__sr.say(t, false), SAY.slice(0, 90));
    await page.waitForTimeout(300);
    check(`${tag} : état enregistrement`, await page.evaluate(() => document.getElementById('app').dataset.state) === 'recording');
    await page.screenshot({ path: `${OUT}/${tag}-2-enregistrement.png` });
    await page.evaluate((t) => window.__sr.say(t, true), SAY);
    await page.locator('#mic').tap();
    // 3/4. traitement puis message
    await page.waitForSelector('#result:not([hidden])', { timeout: 5000 });
    await page.waitForTimeout(350);
    const txt = await page.locator('#turns').innerText();
    check(`${tag} : message généré`, /prise en charge d'une femme d'une quarantaine d'années, pas d'urgence vitale/.test(txt));
    check(`${tag} : aucun défilement horizontal`, await noHScroll(page));
    await page.screenshot({ path: `${OUT}/${tag}-4-message.png` });
    const bar = await page.locator('.actionbar').boundingBox();
    check(`${tag} : actions en bas d'écran`, bar.y > vh * 0.75, `barre à ${Math.round(bar.y / vh * 100)} %`);
    const fs = await page.locator('.turn.moi.message .turn-text').evaluate((e) => parseFloat(getComputedStyle(e).fontSize));
    check(`${tag} : message en grands caractères`, fs >= 21, `${fs} px`);
    check(`${tag} : aucune erreur JS`, errors.length === 0, errors.join(' | '));
    await ctx.close();
  }
}

// --------- parcours détaillés sur iPhone 13 (clair)
const dev = devices['iPhone 13'];
{
  const { ctx, page, errors } = await newPage(dev, 'light');
  // saisie clavier + informations manquantes + réponse rapide
  await page.locator('#btnKeyboard').tap();
  await page.fill('#txtInput', "J'ai un monsieur qui s'est tordu la cheville en courant");
  await page.locator('#txtGo').tap();
  await page.waitForSelector('#result:not([hidden])');
  const qn = await page.locator('.q').count();
  check('Saisie clavier : questions affichées pour les infos manquantes', qn >= 2, `${qn} questions`);
  await page.screenshot({ path: `${OUT}/flow-questions.png` });
  await page.locator('.q .chip', { hasText: '~40' }).tap();
  await page.waitForTimeout(200);
  let t = await page.locator('#turns').innerText();
  check('Réponse rapide « ~40 » : âge approximatif ajouté sans recommencer', /d'une quarantaine d'années/.test(t));
  await page.locator('.q .chip', { hasText: "Pas d'urgence vitale" }).tap();
  await page.waitForTimeout(200);
  t = await page.locator('#turns').innerText();
  check('Réponse rapide UV : message mis à jour', /pas d'urgence vitale/.test(t) && !(await page.locator('.q').count()));
  // copie
  await page.locator('#actCopy').tap();
  const clip = await page.evaluate(() => navigator.clipboard.readText());
  check('Copier : prises de parole copiées', /parlez !/.test(clip) && /correct, terminé/.test(clip), clip.slice(0, 60) + '…');
  // changement de type
  await page.locator('#typeChip').tap();
  await page.locator('#typeList button', { hasText: 'Demande de moyens' }).first().tap();
  await page.waitForTimeout(200);
  check('Changement manuel de type', (await page.locator('#typeLabel').innerText()) === 'Demande de moyens');
  // corriger manuellement
  await page.locator('#actEdit').tap();
  await page.fill('#txtInput', 'une chaise à la porte C pour brancardage');
  await page.locator('#txtGo').tap();
  await page.waitForTimeout(200);
  t = await page.locator('#turns').innerText();
  check('Corriger : message régénéré depuis la dictée corrigée', /je demande une chaise à la porte Charlie, pour brancardage/.test(t));
  // transcription repliable
  check('Transcription originale repliable', await page.locator('#foldTranscript').evaluate((d) => !d.open));
  // recommencer
  await page.locator('#actRestart').tap();
  check('Recommencer : retour à l\'accueil et données effacées', await page.evaluate(() => document.getElementById('app').dataset.state === 'home' && !window.__radioAssist.getSession().transcript));
  // paramètres
  await page.locator('#btnSettings').tap();
  await page.screenshot({ path: `${OUT}/flow-parametres.png` });
  await page.fill('input[name=emet]', 'VPS Seine Bravo');
  await page.locator('input[name=dest]').focus();
  await page.locator('#sheetSettings [data-close]').tap();
  check('Paramètres : indicatif mis à jour dans l\'en-tête', (await page.locator('#csFrom').innerText()) === 'VPS Seine Bravo');
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('radioassist.settings.v1')).emet);
  check('Paramètres : mémorisés localement', stored === 'VPS Seine Bravo');
  // suggestion urgent jamais automatique
  await page.locator('#btnKeyboard').tap();
  await page.fill('#txtInput', 'un homme de 60 ans en arrêt cardiaque, on masse');
  await page.locator('#txtGo').tap();
  await page.waitForTimeout(200);
  check('Détresse vitale : pas de message URGENT automatique', !/URGENT/.test(await page.locator('#turns').innerText()) && await page.locator('.suggest').count() === 1);
  await page.screenshot({ path: `${OUT}/flow-suggestion-urgent.png` });
  await page.locator('.suggest button').tap();
  await page.waitForTimeout(200);
  check('Passage en URGENT après confirmation', /URGENT URGENT URGENT/.test(await page.locator('#turns').innerText()));
  await page.screenshot({ path: `${OUT}/flow-urgent.png`, fullPage: false });
  // hors ligne
  await ctx.setOffline(true); await page.evaluate(() => dispatchEvent(new Event('offline')));
  await page.waitForTimeout(100);
  check('Hors connexion : bandeau affiché', await page.locator('#offline').isVisible());
  await page.locator('#actRestart').tap();
  await page.locator('#btnKeyboard').tap();
  await page.fill('#txtInput', "on ramène la victime au PSA Alpha");
  await page.locator('#txtGo').tap();
  await page.waitForTimeout(200);
  check('Hors connexion : moteur fonctionnel (traitement local)', /faisons route vers PSA Alpha/.test(await page.locator('#turns').innerText()));
  await ctx.setOffline(false);
  check('Parcours : aucune erreur JS', errors.length === 0, errors.join(' | '));
  await ctx.close();
}

// maintien du bouton (talkie-walkie)
{
  const { ctx, page } = await newPage(dev, 'dark');
  const box = await page.locator('#mic').boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(800);
  const label = await page.locator('#micLabel').innerText();
  await page.evaluate(() => window.__sr.say('on débute notre volante', true));
  await page.mouse.up();
  await page.waitForSelector('#result:not([hidden])', { timeout: 5000 });
  check('Maintenir pour parler : « Relâcher pour terminer » puis message', label === 'Relâcher pour terminer' && /débute sa volante/.test(await page.locator('#turns').innerText()), label);
  await ctx.close();
}
// annulation
{
  const { ctx, page } = await newPage(dev, 'light');
  await page.locator('#mic').tap(); await page.waitForTimeout(400);
  await page.locator('#btnCancel').tap();
  check('Annuler l\'enregistrement : retour à l\'accueil', await page.evaluate(() => document.getElementById('app').dataset.state) === 'home');
  await ctx.close();
}
// permission refusée
{
  const { ctx, page } = await newPage(dev, 'light', 'denied');
  await page.locator('#mic').tap(); await page.waitForTimeout(400);
  const vis = await page.locator('#sheetError').isVisible();
  check('Micro refusé : explication + repli clavier', vis && /Micro ou dictée refusés/.test(await page.locator('#errTitle').innerText()));
  await page.screenshot({ path: `${OUT}/flow-micro-refuse.png` });
  await ctx.close();
}
// dictée bloquée (mode écran d'accueil iOS)
{
  const { ctx, page } = await newPage(dev, 'light', 'hang');
  await page.locator('#mic').tap(); await page.waitForTimeout(4500);
  check('Dictée qui ne démarre pas : détectée en 4 s, pas de faux succès', await page.locator('#sheetError').isVisible() && /ne démarre pas/.test(await page.locator('#errTitle').innerText()));
  await ctx.close();
}
// perte réseau pendant la dictée
{
  const { ctx, page } = await newPage(dev, 'light', 'network');
  await page.locator('#mic').tap(); await page.waitForTimeout(400);
  check('Dictée sans réseau : message clair et repli clavier', /hors ligne/i.test(await page.locator('#errTitle').innerText()));
  await ctx.close();
}
// enregistrement vide
{
  const { ctx, page } = await newPage(dev, 'light');
  await page.locator('#mic').tap(); await page.waitForTimeout(700);
  await page.locator('#mic').tap(); await page.waitForTimeout(500);
  check('Enregistrement sans parole : « Aucune transcription reçue »', /Aucune transcription/.test(await page.locator('#errTitle').innerText()));
  await ctx.close();
}
// interruption (app en arrière-plan)
{
  const { ctx, page } = await newPage(dev, 'light');
  await page.locator('#mic').tap(); await page.waitForTimeout(400);
  await page.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
  await page.waitForTimeout(200);
  check('Interruption (appel, verrouillage) : enregistrement arrêté et signalé', /interrompu/.test(await page.locator('#errTitle').innerText()));
  await ctx.close();
}
// pas de dictée du tout (navigateur sans Web Speech)
{
  const ctx = await browser.newContext({ ...dev, locale: 'fr-FR' });
  await ctx.addInitScript(() => { delete window.webkitSpeechRecognition; delete window.SpeechRecognition; });
  const page = await ctx.newPage(); await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.locator('#mic').tap(); await page.waitForTimeout(200);
  check('Navigateur sans dictée : repli explicite', await page.locator('#sheetError').isVisible());
  await ctx.close();
}

await browser.close();
const ok = results.filter((r) => r.ok).length;
console.log(`\n${ok}/${results.length} vérifications d'interface réussies`);
writeFileSync(`${OUT}/ui-results.json`, JSON.stringify(results, null, 2));
process.exit(ok === results.length ? 0 : 1);
