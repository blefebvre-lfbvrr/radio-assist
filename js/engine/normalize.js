// Étape 1 bis : nettoyage de la transcription.
// Ne supprime que les hésitations, répétitions et données nominatives ;
// ne change jamais le sens. Chaque transformation est journalisée.

import { FILLERS, INDICATIF_FIXES, PHONETIC, HESITATION_REPEAT } from './lexicon.js';

const UNITS = { zéro: 0, zero: 0, un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9,
  dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16 };
const TENS = { vingt: 20, trente: 30, quarante: 40, cinquante: 50, soixante: 60, septante: 70, huitante: 80, nonante: 90 };
const NUM_WORDS = new Set([...Object.keys(UNITS), ...Object.keys(TENS), 'cent', 'cents', 'mille', 'et', 'vingts', 'quatre-vingt', 'quatre-vingts']);

// Convertit une suite de mots-nombres français en entier (ou null).
export function parseFrenchNumber(words) {
  const toks = words.toLowerCase().replace(/-/g, ' ').split(/\s+/).filter(Boolean);
  if (!toks.length) return null;
  let total = 0, current = 0, seen = false;
  for (let i = 0; i < toks.length; i++) {
    const t = toks[i];
    if (t === 'et') continue;
    if (t in UNITS) {
      // quatre vingt
      if (t === 'quatre' && (toks[i + 1] === 'vingt' || toks[i + 1] === 'vingts')) { current += 80; i++; seen = true; continue; }
      current += UNITS[t]; seen = true;
    } else if (t in TENS) {
      current += TENS[t]; seen = true;
    } else if (t === 'vingts') { current += 20; seen = true; }
    else if (t === 'cent' || t === 'cents') { current = (current || 1) * 100; seen = true; }
    else if (t === 'mille') { total += (current || 1) * 1000; current = 0; seen = true; }
    else return null;
  }
  return seen ? total + current : null;
}

// Remplace les nombres écrits en lettres par des chiffres, sauf « un/une » isolés (articles).
export function wordsToDigits(text) {
  const re = /\b((?:zéro|zero|un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize|vingts?|trente|quarante|cinquante|soixante|septante|huitante|nonante|cents?|mille)(?:(?:[\s-]+et[\s-]+|[\s-]+)(?:un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize|vingts?|trente|quarante|cinquante|soixante|cents?|mille))*)\b/giu;
  return text.replace(re, (m, _g, offset, full) => {
    const low = m.toLowerCase();
    if (low === 'un' || low === 'une') {
      const after = full.slice(offset + m.length, offset + m.length + 8);
      if (!/^\s+ans?\b/i.test(after)) return m;
    }
    // « deux fois », « un et un » de l'énumération des chiffres : laissé tel quel
    const n = parseFrenchNumber(m);
    return n === null ? m : String(n);
  });
}

function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

const NAME_PATTERNS = [
  /\b(?:elle|il) s'appelle\s+[A-ZÉÈÀ][\p{L}'-]+(?:\s+[A-ZÉÈÀ][\p{L}'-]+)?/gu,
  /\b(?:son nom (?:c'est|est)|nommée?|prénommée?|répond au nom de)\s+[A-ZÉÈÀ]?[\p{L}'-]+(?:\s+[A-ZÉÈÀ][\p{L}'-]+)?/giu,
  /\b(?:[Mm]adame|[Mm]onsieur|[Mm]me|M\.|[Mm]ademoiselle|[Mm]lle)\s+(?!de\b|d'|du\b|qui\b|est\b|a\b|et\b)[A-ZÉÈÀ][\p{L}'-]+(?:\s+[A-ZÉÈÀ][\p{L}'-]+)?/gu,
];
const PHONE_RE = /\b(?:0|\+33\s?)[1-9](?:[\s.-]?\d{2}){4}\b/g;

export function normalize(raw) {
  const log = [];
  let t = (raw || '').replace(/\s+/g, ' ').trim();
  const original = t;

  // Données nominatives
  for (const re of NAME_PATTERNS) {
    t = t.replace(re, (m) => {
      const keep = /^(madame|mme|mademoiselle|mlle)/i.test(m) ? 'une dame' : /^(monsieur|m\.)/i.test(m) ? 'un monsieur' : '';
      log.push({ kind: 'nominatif', text: m });
      return keep;
    });
  }
  t = t.replace(PHONE_RE, (m) => { log.push({ kind: 'telephone', text: m }); return ''; });

  // Indicatifs mal reconnus
  for (const [re, rep] of INDICATIF_FIXES) {
    t = t.replace(re, (m) => { if (m.toLowerCase() !== rep.toLowerCase()) log.push({ kind: 'indicatif', text: `${m} → ${rep}` }); return rep; });
  }

  // Hésitations (mots isolés uniquement, entre délimiteurs)
  for (const f of FILLERS) {
    const re = new RegExp(`(^|[\\s,.;!?])${escapeRe(f)}(?=$|[\\s,.;!?])`, 'giu');
    t = t.replace(re, (m, p1) => { log.push({ kind: 'hesitation', text: f }); return p1 + ' '; });
  }
  // Répétitions immédiates (« la la », « une une »)
  t = t.replace(HESITATION_REPEAT, (m, w) => { log.push({ kind: 'repetition', text: m }); return w; });

  // Nombres en lettres
  t = wordsToDigits(t);
  // « numéro 4 » → « 4 » ; « n° 4 »
  t = t.replace(/\b(?:numéro|n°|no\.)\s*(\d+)/gi, '$1');
  // Majuscules sur l'alphabet phonétique dans les indicatifs et repères
  t = t.replace(/\b([\p{L}-]+)\b/gu, (w) => {
    const p = PHONETIC[w.toLowerCase()];
    if (!p) return w;
    if (/^(papa|golf|golfe|hôtel|hotel|novembre|uniforme|écho|echo|lima|victor|unité|unite|kilo|delta|oscar|tango|sierra|mike|india|juliette|juliet|québec|quebec|roméo|romeo|whisky|whiskey|yankee|zoulou|zulu|charly)$/i.test(w)) {
      // mots ambigus : seulement après un indicatif ou un repère
      return w; // traité plus bas par contexte
    }
    return p;
  });
  t = applyContextPhonetic(t);

  t = t.replace(/\s+([,.;!?])/g, '$1').replace(/([,.;!?])(?=\S)/g, '$1 ').replace(/,\s*,/g, ',').replace(/\s+/g, ' ').trim();
  t = t.replace(/^[,.;\s]+/, '');
  return { original, text: t, lower: t.toLowerCase(), log };
}

const PHON_HEADS = '(?:Volante(?:\\s+PSA)?|VPS(?:\\s+Seine)?|VL|PSA|PAM|PMA|Infirmerie|entrée|porte|portail|escalier|tribune|secteur|zone|carroyage|aile|bloc|bâtiment|accès|hall|gate|niveau|sortie|lot|poste|point)';

// Lettre isolée ou mot phonétique après un repère → mot de l'alphabet OTAN.
export function applyContextPhonetic(t) {
  const LETTERS = { a: 'Alpha', b: 'Bravo', c: 'Charlie', d: 'Delta', e: 'Echo', f: 'Foxtrot', g: 'Golf', h: 'Hotel', i: 'India', j: 'Juliet', k: 'Kilo', l: 'Lima', m: 'Mike', n: 'November', o: 'Oscar', p: 'Papa', q: 'Quebec', r: 'Romeo', s: 'Sierra', t: 'Tango', u: 'Uniform', v: 'Victor', w: 'Whiskey', x: 'X-ray', y: 'Yankee', z: 'Zoulou' };
  // « porte C », « carroyage H15 », « carroyage H 15 »
  t = t.replace(new RegExp(`\\b(${PHON_HEADS})\\s+([A-Za-z])(?:\\s?(\\d+))?(?=$|[\\s,.;!?])`, 'giu'), (m, head, letter, num) => {
    const L = LETTERS[letter.toLowerCase()];
    if (!L) return m;
    if (letter === 'a' && !num) return m; // « porte à » : préposition
    return `${head} ${L}${num ? ' ' + num : ''}`;
  });
  // mot phonétique après un repère (« volante golf » → « Volante Golf »)
  t = t.replace(new RegExp(`\\b(${PHON_HEADS})((?:\\s+[\\p{L}-]+){1,2})`, 'giu'), (m, head, rest) => {
    const words = rest.trim().split(/\s+/);
    const out = [];
    for (const w of words) {
      const p = PHONETIC[w.toLowerCase()];
      if (p) out.push(p); else break;
    }
    if (!out.length) return m;
    const tail = words.slice(out.length).join(' ');
    return `${head} ${out.join(' ')}${tail ? ' ' + tail : ''}`;
  });
  return t;
}

// Horaires : « 14h30 », « 14 h 30 », « 14 heures 30 », « 0 h 30 »
export function parseTimes(text) {
  const out = [];
  const re = /\b(\d{1,2})\s?(?:h|heures?)\s?(\d{2})?\b/gi;
  let m;
  while ((m = re.exec(text))) {
    const h = +m[1], mn = m[2] ? +m[2] : 0;
    if (h > 23 || mn > 59) continue;
    out.push({ index: m.index, raw: m[0], hhmm: String(h).padStart(2, '0') + String(mn).padStart(2, '0') });
  }
  return out;
}

const SPOKEN_UNITS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
function spokenUnder100(n) {
  if (n < 17) return SPOKEN_UNITS[n];
  if (n < 20) return 'dix-' + SPOKEN_UNITS[n - 10];
  const tens = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante'];
  if (n < 70) { const t = Math.floor(n / 10), u = n % 10; return tens[t] + (u === 0 ? '' : u === 1 ? ' et un' : '-' + SPOKEN_UNITS[u]); }
  if (n < 80) return n === 71 ? 'soixante et onze' : 'soixante-' + spokenUnder100(n - 60);
  return 'quatre-vingt' + (n === 80 ? 's' : '-' + spokenUnder100(n - 80));
}
export function spokenNumber(n) {
  if (n < 100) return spokenUnder100(n);
  if (n < 1000) { const c = Math.floor(n / 100), r = n % 100; return (c === 1 ? 'cent' : SPOKEN_UNITS[c] + ' cent' + (r ? '' : 's')) + (r ? ' ' + spokenUnder100(r) : ''); }
  const m = Math.floor(n / 1000), r = n % 1000;
  return (m === 1 ? 'mille' : spokenUnder100(m) + ' mille') + (r ? ' ' + spokenNumber(r) : '');
}
// Prononciation d'un horaire sur 4 chiffres selon le mémo : 1215 → « mille deux cent quinze », 0030 → « trente »
export function spokenTime(hhmm) {
  const n = parseInt(hhmm, 10);
  return n === 0 ? 'zéro' : spokenNumber(n);
}
