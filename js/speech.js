// Enregistrement audio + transcription.
// Moteur : Web Speech API (webkitSpeechRecognition) = dictée Apple sur iPhone.
// Aucun audio n'est stocké par l'application. Le vumètre (getUserMedia) est
// optionnel car, sur iOS, deux captures simultanées du micro peuvent couper la dictée.

export function speechSupport() {
  const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
  const standalone = typeof window !== 'undefined' && (window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true);
  const ios = typeof navigator !== 'undefined' && /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  return { available: !!SR, SR, standalone, ios };
}

export const SPEECH_ERRORS = {
  'not-allowed': { title: 'Micro ou dictée refusés', text: 'Autorise le micro et la reconnaissance vocale pour Safari : Réglages › Apps › Safari › Micro, et Réglages › Général › Clavier › Activer Dictée. Tu peux aussi utiliser la saisie au clavier.' },
  'service-not-allowed': { title: 'Dictée indisponible', text: 'La reconnaissance vocale est désactivée ou bloquée (Dictée/Siri désactivés, ou mode écran d\'accueil). Ouvre Radio Assist dans Safari, ou utilise la saisie au clavier avec la touche micro du clavier.' },
  'no-speech': { title: 'Rien entendu', text: 'Aucune parole détectée. Rapproche le micro et recommence.' },
  'audio-capture': { title: 'Micro occupé', text: 'Le micro est utilisé par une autre application (appel, autre enregistrement). Réessaie.' },
  network: { title: 'Dictée hors ligne', text: 'La dictée n\'a pas pu joindre le service de reconnaissance (réseau). Utilise la saisie au clavier : la dictée du clavier iOS fonctionne souvent hors ligne.' },
  'no-start': { title: 'La dictée ne démarre pas', text: 'La reconnaissance vocale ne répond pas (fréquent quand l\'app est lancée depuis l\'écran d\'accueil). Utilise la saisie au clavier, ou ouvre l\'app dans Safari.' },
  'no-result': { title: 'Aucune transcription reçue', text: 'L\'enregistrement s\'est terminé sans texte reconnu. Recommence ou utilise la saisie au clavier.' },
  unsupported: { title: 'Dictée non prise en charge', text: 'Ce navigateur ne propose pas la reconnaissance vocale. Utilise la saisie au clavier (touche micro du clavier iPhone).' },
  aborted: { title: 'Enregistrement interrompu', text: 'L\'enregistrement a été interrompu (appel, changement d\'app ou verrouillage). Recommence.' },
};

export class Recorder {
  constructor({ onInterim, onLevel, onError, onState, meter = false, lang = 'fr-FR' } = {}) {
    this.cb = { onInterim, onLevel, onError, onState };
    this.meter = meter; this.lang = lang;
    this.finals = []; this.interim = '';
    this.active = false; this.started = false;
  }

  start() {
    const { SR } = speechSupport();
    if (!SR) { this._fail('unsupported'); return false; }
    this.finals = []; this.interim = ''; this.active = true; this.started = false; this.err = null;
    this._createAndStart(SR);
    // Watchdog : sans événement de démarrage en 4 s, on considère la dictée bloquée.
    clearTimeout(this.watchdog);
    this.watchdog = setTimeout(() => { if (this.active && !this.started) { this._fail('no-start'); this.cancel(); } }, 4000);
    if (this.meter) this._startMeter();
    return true;
  }

  _createAndStart(SR) {
    const rec = new SR();
    rec.lang = this.lang; rec.continuous = true; rec.interimResults = true; rec.maxAlternatives = 1;
    rec.onstart = () => { this.started = true; this.cb.onState?.('listening'); };
    rec.onaudiostart = () => { this.started = true; };
    rec.onspeechstart = () => { this.cb.onState?.('speech'); this.cb.onLevel?.(0.6, 'speech'); };
    rec.onresult = (e) => {
      this.started = true;
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) this.finals.push(r[0].transcript.trim());
        else interim += r[0].transcript;
      }
      this.interim = interim.trim();
      this.cb.onInterim?.(this.text());
      if (!this.meter) this.cb.onLevel?.(Math.min(1, 0.35 + Math.random() * 0.5), 'speech');
    };
    rec.onerror = (e) => {
      if (e.error === 'no-speech' && this.active) return; // iOS : silence, on relance
      if (e.error === 'aborted' && !this.active) return;
      this.err = e.error;
      if (e.error !== 'aborted') this._fail(e.error);
    };
    rec.onend = () => {
      // iOS coupe la reconnaissance sur un silence : relance tant que l'utilisateur enregistre
      if (this.interim) { this.finals.push(this.interim); this.interim = ''; }
      if (this.active && !this.err) {
        try { this._createAndStart(SR); } catch { this._finish(); }
      } else this._finish();
    };
    this.rec = rec;
    try { rec.start(); } catch (e) { this._fail('no-start'); }
  }

  text() { return [...this.finals, this.interim].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim(); }

  // Arrêt normal : attend les derniers résultats (2,5 s max)
  stop() {
    return new Promise((resolve) => {
      if (!this.rec) return resolve(this.text());
      this.active = false;
      this._resolveStop = resolve;
      clearTimeout(this.stopTimer);
      this.stopTimer = setTimeout(() => this._finish(), 2500);
      try { this.rec.stop(); } catch { this._finish(); }
    });
  }

  cancel() {
    this.active = false; this.finals = []; this.interim = '';
    clearTimeout(this.watchdog); clearTimeout(this.stopTimer);
    try { this.rec?.abort(); } catch { /* */ }
    this._stopMeter();
    this.rec = null;
  }

  _finish() {
    clearTimeout(this.watchdog); clearTimeout(this.stopTimer);
    this._stopMeter();
    const r = this._resolveStop; this._resolveStop = null;
    if (r) r(this.text());
  }

  _fail(code) {
    clearTimeout(this.watchdog);
    this.cb.onError?.(code, SPEECH_ERRORS[code] || { title: 'Erreur de dictée', text: `Erreur « ${code} ». Utilise la saisie au clavier.` });
  }

  async _startMeter() {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ac = new AC();
      const src = this.ac.createMediaStreamSource(this.stream);
      const an = this.ac.createAnalyser(); an.fftSize = 512; src.connect(an);
      const buf = new Uint8Array(an.fftSize);
      const loop = () => {
        if (!this.ac) return;
        an.getByteTimeDomainData(buf);
        let sum = 0; for (const v of buf) { const x = (v - 128) / 128; sum += x * x; }
        this.cb.onLevel?.(Math.min(1, Math.sqrt(sum / buf.length) * 4), 'meter');
        this.raf = requestAnimationFrame(loop);
      };
      loop();
    } catch { this.meter = false; }
  }
  _stopMeter() {
    cancelAnimationFrame(this.raf);
    try { this.stream?.getTracks().forEach((t) => t.stop()); } catch { /* */ }
    try { this.ac?.close(); } catch { /* */ }
    this.ac = null; this.stream = null;
  }
}
