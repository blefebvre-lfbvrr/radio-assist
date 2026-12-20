// Interface Radio Assist : un écran principal, quatre états.
import { processTranscript, TYPES } from './engine/index.js';
import { Recorder, speechSupport, SPEECH_ERRORS } from './speech.js';
import { loadSettings, saveSettings, clearAll, DEFAULT_SETTINGS } from './settings.js';

const VERSION = '1.0.0';
const $ = (id) => document.getElementById(id);
const app = $('app');
const support = speechSupport();

let settings = loadSettings();
if (settings.meter === null) settings.meter = !support.ios; // vumètre désactivé par défaut sur iPhone
// Session (mémoire vive uniquement, jamais persistée)
let session = { transcript: '', result: null, forcedType: null, urgentConfirmed: false };
let recorder = null, recMode = null, recStart = 0, timerInt = null, holdTimer = null, pressStart = 0, wakeLock = null;

// ------------------------------------------------------------------ thème
function applyTheme() {
  const dark = settings.theme === 'dark' || (settings.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => { m.content = dark ? '#050C1A' : '#F3F5F9'; m.removeAttribute('media'); });
}
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);

// ------------------------------------------------------------------ en-tête
function renderCallsigns() {
  $('csFrom').textContent = settings.emet || 'Mon indicatif ?';
  $('csTo').textContent = settings.dest || 'Destinataire ?';
  $('callsigns').classList.toggle('unset', !settings.emet);
}

function setState(s) {
  app.dataset.state = s;
  const rec = s === 'recording';
  $('result').hidden = s !== 'result';
  $('capture').hidden = s === 'result';
  $('recMeta').hidden = !rec;
  $('btnCancel').hidden = !rec;
  $('btnKeyboard').hidden = rec || s === 'processing';
  $('proc').hidden = s !== 'processing';
  $('mic').setAttribute('aria-label', rec ? 'Terminer l\'enregistrement' : 'Appuyer pour parler');
  $('micLabel').textContent = rec ? (recMode === 'hold' ? 'Relâcher pour terminer' : 'Appuyer pour terminer') : s === 'processing' ? 'Préparation…' : session.complement ? 'Appuyer pour compléter' : 'Appuyer pour parler';
  $('micSub').hidden = rec || s === 'processing';
  if (s === 'home') { $('live').innerHTML = ''; $('hint').textContent = session.complement ? 'Ajoute l\'information manquante, elle complétera le message.' : 'Décris la situation, l\'app rédige le message radio.'; }
}

// ------------------------------------------------------------------ enregistrement
function ensureConsent() {
  if (settings.dictationConsent) return true;
  openSheet('sheetConsent');
  return false;
}

function startRecording(mode) {
  if (!support.available) { showError('unsupported'); return; }
  if (!ensureConsent()) return;
  recMode = mode;
  recorder = new Recorder({
    meter: !!settings.meter,
    onInterim: (t) => { $('live').innerHTML = ''; const p = document.createElement('div'); p.textContent = t; $('live').append(p); },
    onLevel: (lv) => { targetLevel = lv; },
    onError: (code) => { stopTimer(); recorder?.cancel(); recorder = null; setState(session.result ? 'result' : 'home'); showError(code); },
    onState: (st) => { $('recLabel').textContent = st === 'speech' ? 'J\'écoute' : 'J\'écoute'; },
  });
  const ok = recorder.start();
  if (!ok) return;
  recStart = Date.now();
  setState('recording');
  startTimer();
  requestWake();
}

async function stopRecording() {
  if (!recorder) return;
  stopTimer();
  setState('processing');
  $('procStep1').className = 'proc-step on'; $('procStep2').className = 'proc-step';
  const r = recorder; recorder = null;
  const text = await r.stop();
  if (!text) { setState(session.result ? 'result' : 'home'); showError('no-result'); return; }
  $('procStep1').className = 'proc-step done'; $('procStep2').className = 'proc-step on';
  await nextFrame();
  runEngine(text, { append: !!session.complement });
}

function cancelRecording() {
  stopTimer();
  recorder?.cancel(); recorder = null;
  setState(session.result ? 'result' : 'home');
  toast('Enregistrement annulé');
}

let targetLevel = 0, level = 0;
function startTimer() {
  const tick = () => { const s = Math.floor((Date.now() - recStart) / 1000); $('recTime').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; if (s >= 120) stopRecording(); };
  tick(); timerInt = setInterval(tick, 250);
  drawWave();
}
function stopTimer() { clearInterval(timerInt); timerInt = null; cancelAnimationFrame(waveRaf); targetLevel = 0; }

let waveRaf = 0; const bars = new Array(48).fill(0);
function drawWave() {
  const c = $('wave'); const ctx = c.getContext('2d');
  const dpr = window.devicePixelRatio || 1; const w = c.clientWidth * dpr, h = c.clientHeight * dpr;
  if (c.width !== w) { c.width = w; c.height = h; }
  level += (targetLevel - level) * 0.25; targetLevel *= 0.9;
  bars.shift(); bars.push(level);
  ctx.clearRect(0, 0, w, h);
  const color = getComputedStyle(document.documentElement).getPropertyValue('--orange').trim() || '#FF7F2F';
  ctx.fillStyle = color;
  const bw = w / bars.length;
  bars.forEach((v, i) => { const bh = Math.max(3 * dpr, v * h * 0.95); ctx.globalAlpha = 0.35 + 0.65 * (i / bars.length); ctx.beginPath(); ctx.roundRect ? ctx.roundRect(i * bw + bw * 0.2, (h - bh) / 2, bw * 0.6, bh, bw * 0.3) : ctx.rect(i * bw + bw * 0.2, (h - bh) / 2, bw * 0.6, bh); ctx.fill(); });
  ctx.globalAlpha = 1;
  $('micRing').style.transform = `scale(${1 + level * 0.35})`;
  waveRaf = requestAnimationFrame(drawWave);
}

// Bouton : appui court = bascule ; appui long = talkie-walkie (relâcher pour terminer)
const mic = $('mic');
mic.addEventListener('pointerdown', (e) => {
  if (app.dataset.state === 'processing') return;
  e.preventDefault();
  pressStart = Date.now();
  if (app.dataset.state === 'recording') return; // l'arrêt se fait au relâchement
  startRecording('tap');
  clearTimeout(holdTimer);
  holdTimer = setTimeout(() => { if (recorder) { recMode = 'hold'; $('micLabel').textContent = 'Relâcher pour terminer'; } }, 450);
});
const release = () => {
  clearTimeout(holdTimer);
  if (!recorder) return;
  const held = Date.now() - pressStart;
  if (recMode === 'hold' && held >= 450) { stopRecording(); return; }
  if (recMode === 'tap' && Date.now() - recStart > 600) stopRecording();
};
mic.addEventListener('pointerup', release);
mic.addEventListener('pointercancel', () => { clearTimeout(holdTimer); if (recMode === 'hold' && recorder) stopRecording(); });
mic.addEventListener('contextmenu', (e) => e.preventDefault());
mic.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); recorder ? stopRecording() : startRecording('tap'); } });
$('btnCancel').addEventListener('click', cancelRecording);

// Interruption (appel entrant, verrouillage, changement d'app)
document.addEventListener('visibilitychange', () => {
  if (document.hidden && recorder) { recorder.cancel(); recorder = null; stopTimer(); setState(session.result ? 'result' : 'home'); showError('aborted'); }
  if (!document.hidden && app.dataset.state !== 'home') requestWake();
});

// ------------------------------------------------------------------ moteur
function runEngine(text, { append = false, forcedType = undefined } = {}) {
  const t0 = performance.now();
  if (append && session.transcript) { if (text) session.transcript = `${session.transcript}. ${text}`; }
  else if (!append) { session.transcript = text; session.forcedType = null; session.urgentConfirmed = false; }
  if (forcedType !== undefined) session.forcedType = forcedType;
  const keepType = append && session.result ? session.result.typeId : null;
  const r = processTranscript(session.transcript, settings, { forcedType: session.forcedType || keepType || null });
  if (session.urgentConfirmed && r.typeId === 'message_urgent') {
    const c = r.fidelity.checks.find((x) => x.id === 'urgent'); if (c) { c.ok = true; c.detail = 'confirmé par toi'; }
    r.fidelity.ok = r.fidelity.checks.every((x) => x.ok);
  }
  r.totalMs = Math.round(performance.now() - t0);
  session.result = r; session.complement = false;
  renderResult(r);
  setState('result');
  $('resultScroll').scrollTop = 0;
  requestWake();
}

// ------------------------------------------------------------------ rendu du message
const ROLE_LABEL = { appel: 'Appel', message: 'Message', fin: 'Clôture' };
const MODE_LABEL = { air: 'Message en l\'air', conv: 'Conversation · 4 temps', urgent: 'URGENT', reponse: 'Réponse' };

function segHTML(s) {
  const span = document.createElement('span');
  span.textContent = s.text;
  const cls = { call: 's-call', field: 's-field', alert: 's-alert', neg: 's-neg', approx: 's-approx', uncertain: 's-uncertain', missing: 's-missing', free: 's-free' }[s.kind];
  if (cls) span.className = cls;
  if (s.kind === 'missing') span.title = 'Information manquante';
  if (s.kind === 'uncertain') span.title = 'Information incertaine';
  if (s.kind === 'neg') span.title = 'Information explicitement négative';
  return span;
}

function renderResult(r) {
  $('typeLabel').textContent = r.label;
  const mt = $('modeTag'); mt.textContent = MODE_LABEL[r.mode] || ''; mt.className = 'mode-tag' + (r.mode === 'urgent' ? ' urgent' : '');

  const ol = $('turns'); ol.innerHTML = '';
  let n = 0;
  for (const t of r.turns) {
    const li = document.createElement('li');
    if (t.who === 'moi') {
      n++;
      li.className = `turn moi ${t.role}`;
      const lab = document.createElement('div'); lab.className = 'turn-label';
      const num = document.createElement('span'); num.className = 'turn-num'; num.textContent = n;
      lab.append(num, document.createTextNode(r.mode === 'air' ? 'À dire' : (ROLE_LABEL[t.role] || 'À dire')));
      const tx = document.createElement('div'); tx.className = 'turn-text';
      t.segs.forEach((s) => tx.append(segHTML(s)));
      li.append(lab, tx);
    } else {
      li.className = `turn eux ${t.role}`;
      li.textContent = t.text;
    }
    ol.append(li);
  }

  // questions
  const qs = $('questions'); qs.innerHTML = '';
  for (const q of r.questions) {
    const d = document.createElement('div'); d.className = 'q';
    const p = document.createElement('p'); p.className = 'q-text'; p.textContent = q.q;
    const chips = document.createElement('div'); chips.className = 'chips';
    if (q.slot === 'emet' || q.slot === 'dest') {
      const b = document.createElement('button'); b.className = 'chip settings-link'; b.type = 'button'; b.textContent = 'Ouvrir les paramètres';
      b.onclick = () => openSettings(); chips.append(b);
    }
    for (const [label, text] of q.quick) {
      const b = document.createElement('button'); b.className = 'chip'; b.type = 'button'; b.textContent = label;
      b.onclick = () => runEngine(text, { append: true });
      chips.append(b);
    }
    const v = document.createElement('button'); v.className = 'chip voice'; v.type = 'button';
    v.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Z" fill="currentColor"/><path d="M6 11.5a6 6 0 0 0 12 0M12 17.5V21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
    v.append(document.createTextNode('Répondre'));
    v.onclick = () => complement();
    chips.append(v);
    d.append(p, chips); qs.append(d);
  }

  // suggestions (jamais automatiques)
  const sg = $('suggestions'); sg.innerHTML = '';
  for (const s of r.suggestions) {
    const d = document.createElement('div'); d.className = 'suggest';
    const p = document.createElement('p'); p.textContent = s.text;
    const b = document.createElement('button'); b.type = 'button'; b.textContent = s.label;
    b.onclick = () => { session.urgentConfirmed = true; runEngine('', { append: true, forcedType: 'message_urgent' }); };
    d.append(p, b); sg.append(d);
  }

  const w = $('warnings'); w.innerHTML = '';
  for (const x of r.warnings) { const li = document.createElement('li'); li.className = 'k-' + x.kind; li.textContent = x.text; w.append(li); }
  const nt = $('notes'); nt.innerHTML = '';
  for (const x of r.notes) { const li = document.createElement('li'); li.textContent = x; nt.append(li); }

  $('transcript').textContent = `« ${r.transcript} »`;
  const facts = $('facts'); facts.innerHTML = '';
  const ex = r.extracted;
  const addFact = (k, v, st) => { const dt = document.createElement('dt'); dt.textContent = k; const dd = document.createElement('dd'); dd.textContent = v; if (st && st !== 'ok') { dd.className = 'st-' + st; dd.textContent += st === 'neg' ? ' (négatif)' : ' (incertain)'; } facts.append(dt, dd); };
  const lbl = { sexe: 'Sexe', age: 'Âge', uv: 'Urgence vitale', quand: 'Quand', bilan: 'Bilan', devenir: 'Devenir', hopital: 'Hôpital', canal: 'Canal', reception: 'Réception', ambiance: 'Ambiance', motifDemande: 'Motif demande' };
  for (const k of Object.keys(lbl)) if (ex[k] && ex[k].value) addFact(lbl[k], ex[k].value, ex[k].status);
  for (const [k, l] of [['etat', 'État'], ['motifs', 'Motif'], ['circonstances', 'Circonstances'], ['gestes', 'Gestes'], ['lieux', 'Lieu']]) for (const x of ex[k]) addFact(l, x.value, x.status);
  if (ex.moyens.length) addFact('Moyens', ex.moyens.map((m) => (m.qty > 1 ? m.qty + ' × ' : '') + m.value).join(', '));
  if (ex.destDicte) addFact('Destinataire dicté', ex.destDicte);
  if (ex.emetDicte) addFact('Émetteur dicté', ex.emetDicte);
  if (!facts.children.length) addFact('Extraction', 'aucune information structurée');

  const fid = $('fidelity'); fid.innerHTML = '';
  for (const c of r.fidelity.checks) { const li = document.createElement('li'); li.className = c.ok ? 'ok' : 'ko'; li.textContent = `${c.ok ? '✓' : '✗'} ${c.label}${c.detail ? ' : ' + c.detail : ''}`; fid.append(li); }
  const okN = r.fidelity.checks.filter((c) => c.ok).length;
  const badge = $('fidBadge'); badge.textContent = `${okN}/${r.fidelity.checks.length}`; badge.className = 'fid-badge' + (r.fidelity.ok ? '' : ' ko');
  if (!r.fidelity.ok) $('foldRules').open = true;
  const src = $('sources'); src.innerHTML = '';
  for (const s of r.sources) { const li = document.createElement('li'); li.append(document.createTextNode(`${s.doc === 'MEMO' ? 'Mémo Radio' : s.doc === 'DIAPO' ? 'Diapo Radio Paris 13' : s.doc === 'EVAC' ? 'Mémo Chef Évacuation' : 'Formation conducteur'} · ${s.page} `)); if (s.extrait) { const q = document.createElement('q'); q.textContent = s.extrait; li.append(q); } src.append(li); }
  $('timing').textContent = `Message préparé en ${r.totalMs ?? r.ms} ms sur l'appareil.`;
}

function messageText() {
  if (!session.result) return '';
  const nodes = [...document.querySelectorAll('#turns .turn.moi .turn-text')];
  return nodes.map((n) => n.textContent.trim()).join('\n\n');
}

// ------------------------------------------------------------------ actions
$('actRestart').onclick = () => { session = { transcript: '', result: null, forcedType: null, urgentConfirmed: false }; setState('home'); releaseWake(); };
$('actMore').onclick = () => complement();
function complement() {
  session.complement = true;
  if (!support.available || !settings.dictationConsent && !support.available) { openTextInput(); return; }
  setState('home');
  startRecording('tap');
}
$('actCopy').onclick = async () => {
  const t = messageText();
  try { await navigator.clipboard.writeText(t); } catch {
    const ta = document.createElement('textarea'); ta.value = t; document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove();
  }
  const b = $('actCopy'); $('copyLabel').textContent = 'Copié'; b.classList.add('done');
  setTimeout(() => { $('copyLabel').textContent = 'Copier'; b.classList.remove('done'); }, 1600);
};
$('actEdit').onclick = () => {
  $('txtTitle').textContent = 'Corriger la dictée';
  $('txtInput').value = session.transcript;
  $('txtHint').textContent = 'Corrige le texte reconnu : le message sera régénéré.';
  $('txtGo').textContent = 'Régénérer le message';
  $('txtEditMsg').hidden = false;
  openSheet('sheetText');
};
$('txtEditMsg').onclick = () => {
  closeSheets();
  document.querySelectorAll('#turns .turn.moi .turn-text').forEach((n) => { n.contentEditable = 'true'; });
  const first = document.querySelector('#turns .turn.moi .turn-text'); first?.focus();
  toast('Modifie le texte directement, puis copie-le.');
};
$('btnKeyboard').onclick = () => openTextInput();
function openTextInput() {
  $('txtTitle').textContent = session.complement ? 'Compléter au clavier' : 'Saisie au clavier';
  $('txtInput').value = '';
  $('txtHint').textContent = 'Astuce : la touche micro du clavier iPhone permet aussi de dicter ici.';
  $('txtGo').textContent = 'Rédiger le message';
  $('txtEditMsg').hidden = true;
  openSheet('sheetText');
  setTimeout(() => $('txtInput').focus(), 250);
}
$('txtGo').onclick = () => {
  const t = $('txtInput').value.trim();
  if (!t) { $('txtInput').focus(); return; }
  const editing = $('txtTitle').textContent.startsWith('Corriger');
  closeSheets();
  if (editing) runEngine(t, { append: false, forcedType: session.forcedType });
  else runEngine(t, { append: !!session.complement });
};
$('txtInput').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('txtGo').click(); } });

// type de message (changement manuel, jamais obligatoire)
$('typeChip').onclick = () => {
  const ul = $('typeList'); ul.innerHTML = '';
  const r = session.result;
  const add = (id, badge) => {
    const li = document.createElement('li'); const b = document.createElement('button'); b.type = 'button';
    b.setAttribute('role', 'option'); b.setAttribute('aria-selected', String(r && r.typeId === id));
    b.textContent = TYPES[id].label;
    if (badge) { const s = document.createElement('span'); s.className = 'badge'; s.textContent = badge; b.append(s); }
    b.onclick = () => { closeSheets(); if (id === 'message_urgent') session.urgentConfirmed = true; runEngine('', { append: true, forcedType: id }); };
    li.append(b); ul.append(li);
  };
  const grp = (t) => { const li = document.createElement('li'); li.className = 'grp'; li.textContent = t; ul.append(li); };
  if (r?.alternatives?.length) { grp('Suggestions'); r.alternatives.forEach((a) => add(a.id, 'probable')); }
  grp('Tous les types');
  Object.keys(TYPES).sort((a, b) => TYPES[a].label.localeCompare(TYPES[b].label, 'fr')).forEach((id) => add(id, TYPES[id].mode === 'air' ? 'en l\'air' : ''));
  openSheet('sheetTypes');
};

// ------------------------------------------------------------------ feuilles
function openSheet(id) {
  closeSheets(true);
  $('scrim').hidden = false; $(id).hidden = false;
  $(id).querySelector('button, input, textarea')?.focus({ preventScroll: true });
}
function closeSheets(silent) {
  document.querySelectorAll('.sheet').forEach((s) => { s.hidden = true; });
  $('scrim').hidden = true;
  if (!silent && !document.querySelector('.sheet:not([hidden])')) { /* */ }
}
$('scrim').onclick = () => closeSheets();
document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => closeSheets()));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheets(); });

$('conYes').onclick = () => { settings.dictationConsent = true; saveSettings(settings); closeSheets(); toast('Dictée activée. Appuie sur le micro.'); };
$('conNo').onclick = () => { closeSheets(); openTextInput(); };
$('errKeyboard').onclick = () => { closeSheets(); openTextInput(); };

function showError(code) {
  const e = SPEECH_ERRORS[code] || { title: 'Erreur', text: code };
  $('errTitle').textContent = e.title; $('errText').textContent = e.text;
  openSheet('sheetError');
}

// ------------------------------------------------------------------ paramètres
function openSettings() {
  const f = $('formSettings');
  f.emet.value = settings.emet; f.dest.value = settings.dest; f.affectation.value = settings.affectation;
  f.dispositif.value = settings.dispositif; f.favoris.value = (settings.favoris || []).join(', ');
  f.theme.value = settings.theme; f.wakeLock.checked = !!settings.wakeLock; f.meter.checked = !!settings.meter;
  f.dictationConsent.checked = !!settings.dictationConsent;
  renderFavs();
  $('version').textContent = `Radio Assist ${VERSION} · dictée ${support.available ? 'disponible' : 'non disponible'} dans ce navigateur${support.standalone ? ' · mode écran d\'accueil' : ''}`;
  openSheet('sheetSettings');
}
function renderFavs() {
  const row = $('favRow'); row.innerHTML = '';
  for (const fav of settings.favoris || []) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'chip' + (fav === settings.emet ? ' on' : ''); b.textContent = fav;
    b.onclick = () => { settings.emet = fav; $('formSettings').emet.value = fav; persist(); renderFavs(); };
    row.append(b);
  }
}
function persist() {
  const f = $('formSettings');
  settings.emet = f.emet.value.trim(); settings.dest = f.dest.value.trim(); settings.affectation = f.affectation.value.trim();
  settings.dispositif = f.dispositif.value.trim();
  settings.favoris = f.favoris.value.split(',').map((s) => s.trim()).filter(Boolean);
  settings.theme = f.theme.value || 'auto'; settings.wakeLock = f.wakeLock.checked; settings.meter = f.meter.checked;
  settings.dictationConsent = f.dictationConsent.checked;
  saveSettings(settings); applyTheme(); renderCallsigns();
  if (session.result && session.transcript) runEngine('', { append: true });
}
$('formSettings').addEventListener('change', persist);
$('formSettings').addEventListener('submit', (e) => { e.preventDefault(); persist(); closeSheets(); });
$('btnSettings').onclick = openSettings;
$('callsigns').onclick = openSettings;
$('btnReset').onclick = () => { clearAll(); settings = { ...DEFAULT_SETTINGS, meter: !support.ios }; applyTheme(); renderCallsigns(); closeSheets(); toast('Paramètres effacés'); };

// ------------------------------------------------------------------ divers
function toast(msg) { const t = $('toast'); t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => { t.hidden = true; }, 2200); }
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 30)));
async function requestWake() { if (!settings.wakeLock || !('wakeLock' in navigator) || wakeLock) return; try { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); } catch { /* */ } }
function releaseWake() { try { wakeLock?.release(); } catch { /* */ } wakeLock = null; }
function updateOnline() { $('offline').hidden = navigator.onLine; }
addEventListener('online', updateOnline); addEventListener('offline', updateOnline);
// Fin de session : effacer les données temporaires
addEventListener('pagehide', () => { session = { transcript: '', result: null }; });

if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});

applyTheme(); renderCallsigns(); updateOnline(); setState('home');
if (!support.available) { $('micSub').textContent = 'Dictée indisponible ici : saisie au clavier'; }

// Point d'accès pour les tests automatisés
window.__radioAssist = { runEngine, getSession: () => session, setSettings: (s) => { settings = { ...settings, ...s }; saveSettings(settings); renderCallsigns(); applyTheme(); } };
