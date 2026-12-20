// Étape 2 : extraction structurée des informations EXPLICITEMENT communiquées.
// Chaque valeur garde sa preuve (extrait du texte) et son statut :
//   'ok' (affirmé), 'neg' (explicitement négatif), 'incertain' (conditionnel, doute).
// Aucune valeur n'est déduite : un champ absent reste absent.

import { MOYENS, PARTIES_CORPS, ETATS, MOTIFS, SEXE, HOPITAUX } from './lexicon.js';
import { parseTimes } from './normalize.js';

const SIDE = '(?:\\s+(?:droite?s?|gauches?))?';
const PART_RE = PARTIES_CORPS.sort((a, b) => b.length - a.length).map((p) => p.replace(/[-]/g, '[- ]')).join('|');
const UNCERTAIN_RE = /(peut-être|peut être|on (?:ne )?sait pas|je (?:ne )?sais pas|j'en sais rien|je crois|il semble|elle semble|semblerait|apparemment|probablement|possible|suspicion|à confirmer|il paraît|soupçon|on dirait|pas sûr|pas certain|je pense|a priori|aurait|serait|ferait|auraient|seraient)/;
const NEG_BEFORE_RE = /(?:\b(?:pas|sans|aucune?|ni|jamais|plus)\b|\bn'(?:a|est|y a)\b|\bne\b)(?:\s+[\p{L}'’-]+){0,3}\s*$/u;
const CORRECTION_RE = /\b(non pardon|pardon|je veux dire|plutôt|non attends|attends non|enfin non|correction|je rectifie|rectification|ah non|non non|je me suis trompée?|non en fait|en fait non)\b|\bnon,/;

function clauseStart(lower, idx) {
  let i = idx;
  while (i > 0 && !/[.;!?,]/.test(lower[i - 1])) i--;
  return i;
}
function before(lower, idx, n = 40) {
  const s = Math.max(clauseStart(lower, idx), idx - n);
  return lower.slice(s, idx);
}
export function isNegated(lower, idx) { return NEG_BEFORE_RE.test(before(lower, idx, 30)); }
export function isUncertain(lower, idx, len = 0) {
  const s = clauseStart(lower, idx);
  let e = idx + len; while (e < lower.length && !/[.;!?,]/.test(lower[e])) e++;
  return UNCERTAIN_RE.test(lower.slice(s, e));
}

// Choisit la valeur finale : la dernière l'emporte ; signale correction ou contradiction.
function pick(cands, lower, slot, notes) {
  if (!cands.length) return null;
  cands.sort((a, b) => a.index - b.index);
  const last = cands[cands.length - 1];
  const distinct = [...new Set(cands.map((c) => c.key ?? c.value))];
  if (distinct.length > 1) {
    const prev = [...cands].reverse().find((c) => (c.key ?? c.value) !== (last.key ?? last.value));
    const between = lower.slice(prev.index, last.index);
    if (CORRECTION_RE.test(between)) {
      notes.push({ kind: 'correction', slot, text: `Correction prise en compte : « ${prev.evidence} » remplacé par « ${last.evidence} ».` });
    } else {
      notes.push({ kind: 'contradiction', slot, text: `Information contradictoire : « ${prev.evidence} » puis « ${last.evidence} ». La dernière est retenue, à vérifier.` });
      last.contradiction = true;
    }
  }
  return last;
}

function all(re, s) {
  const out = []; let m;
  const g = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
  while ((m = g.exec(s))) { out.push(m); if (m[0] === '') g.lastIndex++; }
  return out;
}

// ------------------------------------------------------------------ sexe
function extractSexe(lower, notes) {
  const strong = [], weak = [];
  for (const s of SEXE) {
    for (const m of all(new RegExp(s.re.source, 'g'), lower)) {
      (s.faible ? weak : strong).push({ value: s.v, index: m.index, evidence: m[0].trim() });
    }
  }
  // « la victime », « la personne » : genre grammatical, ne renseigne pas le sexe
  const neutral = /(la victime|la personne|le patient|la patiente)/.test(lower);
  if (strong.length) {
    // enfant + sexe : garder le sexe si dit (« une petite fille »)
    return pick(strong, lower, 'sexe', notes);
  }
  if (weak.length && !neutral) {
    const w = weak[weak.length - 1];
    return { ...w, status: 'incertain', evidence: w.evidence, note: 'déduit du pronom' };
  }
  return null;
}

// ------------------------------------------------------------------ âge
const DECADES = { dizaine: 10, vingtaine: 20, trentaine: 30, quarantaine: 40, cinquantaine: 50, soixantaine: 60,
  'soixante-dizaine': 70, 'soixantaine-dizaine': 70, septantaine: 70, 'quatre-vingtaine': 80, octantaine: 80, centaine: 100 };
function extractAge(lower, notes) {
  const c = [];
  for (const m of all(/(?:d'une|une|la|dans la|la petite|environ la|vers la)\s+(dizaine|vingtaine|trentaine|quarantaine|cinquantaine|soixantaine|soixante-dizaine|septantaine|quatre-vingtaine)(?:\s+d'années)?/g, lower)) {
    const d = m[1];
    c.push({ index: m.index, evidence: m[0], key: 'a' + DECADES[d], value: `d'une ${d} d'années`, num: DECADES[d], approx: true });
  }
  for (const m of all(/(\d{1,3})\s*(?:ou|à|-)\s*(\d{1,3})\s*ans\b/g, lower)) {
    c.push({ index: m.index, evidence: m[0], key: 'r' + m[1] + m[2], value: `de ${m[1]} à ${m[2]} ans`, num: +m[1], approx: true });
  }
  for (const m of all(/(?:environ|à peu près|dans les|autour de|aux alentours de|plus ou moins|approximativement|genre|l'air d'avoir|doit avoir|semble avoir|vers)\s+(\d{1,3})\s*ans\b/g, lower)) {
    c.push({ index: m.index, evidence: m[0], key: 'e' + m[1], value: `d'environ ${m[1]} ans`, num: +m[1], approx: true });
  }
  for (const m of all(/(\d{1,3})\s*ans\b/g, lower)) {
    const pre = lower.slice(Math.max(0, m.index - 14), m.index);
    if (/(il y a|depuis|pendant|ça fait)\s*$/.test(pre)) continue;
    if (c.some((x) => m.index >= x.index && m.index < x.index + x.evidence.length)) continue;
    const n = +m[1]; if (n > 115) continue;
    c.push({ index: m.index, evidence: m[0], key: 'x' + n, value: `de ${n} ans`, num: n, approx: false });
  }
  for (const m of all(/(\d{1,2})\s*mois\b/g, lower)) {
    if (/(bébé|nourrisson|enfant)/.test(lower)) c.push({ index: m.index, evidence: m[0], key: 'm' + m[1], value: `de ${m[1]} mois`, num: 0, approx: false });
  }
  const unk = /(âge inconnu|sait pas (?:son|quel) âge|sais pas (?:son|quel) âge|âge indéterminé)/.exec(lower);
  const r = pick(c, lower, 'age', notes);
  if (!r && unk) return { value: 'd\'âge inconnu', status: 'incertain', evidence: unk[0], index: unk.index };
  if (r && isUncertain(lower, r.index, r.evidence.length) && !r.approx) r.status = 'incertain';
  return r;
}

// ------------------------------------------------------------------ urgence vitale
function extractUV(lower, notes) {
  const c = [];
  const NEG = /(?:pas|aucune|sans|ni|plus)\s+(?:d'|de\s+|une\s+|d’)?(?:signes?\s+d[e']\s*)?(?:urgence|détresse)s?\s+vitales?|pas d'uv\b|sans uv\b|(?:n'est|n'a) pas (?:en |d'|une )?(?:urgence|détresse) vitale|pas une urgence vitale|pas de détresse\b/g;
  for (const m of all(NEG, lower)) c.push({ index: m.index, evidence: m[0], key: 'non', value: 'pas d\'urgence vitale', status: 'neg' });
  const UNC = /(?:on (?:ne )?sait pas|je (?:ne )?sais pas|pas encore|à évaluer|peut-être|possible|on verra|à confirmer|pas sûr)[^.,;]{0,30}(?:urgence|détresse) vitale|(?:urgence|détresse) vitale\s*(?:\?|à confirmer|possible|probable|potentielle|non évaluée)/g;
  for (const m of all(UNC, lower)) c.push({ index: m.index, evidence: m[0], key: 'inc', value: 'urgence vitale à confirmer', status: 'incertain' });
  for (const m of all(/(?:urgence|détresse)s?\s+vitales?|\buv\b/g, lower)) {
    if (c.some((x) => m.index >= x.index && m.index <= x.index + x.evidence.length)) continue;
    if (isNegated(lower, m.index)) continue;
    c.push({ index: m.index, evidence: m[0], key: 'oui', value: 'urgence vitale', status: 'ok' });
  }
  return pick(c, lower, 'uv', notes);
}

// ------------------------------------------------------------------ état (termes cliniques dictés)
function extractEtat(lower, sexe, notes) {
  const found = [];
  const used = [];
  for (const e of ETATS) {
    for (const m of all(new RegExp(e.re.source, 'g'), lower)) {
      if (used.some(([a, b]) => m.index >= a && m.index < b)) continue;
      used.push([m.index, m.index + m[0].length]);
      const neg = isNegated(lower, m.index) && !/^(ne |n')/.test(m[0]);
      let label = e.label, status = 'ok';
      if (neg) {
        if (e.negLabel) { label = e.negLabel; status = 'neg'; }
        else if (e.neg) { label = e.neg; status = 'neg'; }
        else { label = 'pas ' + e.label; status = 'neg'; }
      }
      if (sexe === 'femme') {
        if (label === 'inconscient') label = 'inconsciente';
        if (label === 'conscient') label = 'consciente';
      }
      if (isUncertain(lower, m.index, m[0].length) && status === 'ok') status = 'incertain';
      found.push({ index: m.index, evidence: m[0], value: label, status, vital: !!e.vital && status !== 'neg', group: e.neg || e.label });
    }
  }
  // conscient / inconscient : la dernière mention l'emporte
  const byGroup = new Map();
  for (const f of found.sort((a, b) => a.index - b.index)) {
    const g = /conscient/.test(f.value) ? 'conscience' : /respir/.test(f.value) ? 'respi' : f.value;
    if (byGroup.has(g) && byGroup.get(g).value !== f.value) {
      const prev = byGroup.get(g);
      const between = lower.slice(prev.index, f.index);
      notes.push({ kind: CORRECTION_RE.test(between) ? 'correction' : 'contradiction', slot: 'etat',
        text: CORRECTION_RE.test(between) ? `Correction prise en compte : « ${prev.evidence} » → « ${f.evidence} ».`
          : `Information contradictoire : « ${prev.evidence} » puis « ${f.evidence} ». La dernière est retenue, à vérifier.` });
    }
    byGroup.set(g, f);
  }
  // « respire » seul n'apporte rien si « conscient » est dit ; on le garde s'il est dit.
  return [...byGroup.values()].sort((a, b) => a.index - b.index);
}

// ------------------------------------------------------------------ motif
function extractMotifs(lower, text) {
  const out = [];
  const used = [];
  const take = (m, value, status = 'ok') => {
    if (used.some(([a, b]) => m.index < b && m.index + m[0].length > a)) return;
    used.push([m.index, m.index + m[0].length]);
    if (status === 'ok' && isUncertain(lower, m.index, m[0].length)) status = 'incertain';
    out.push({ index: m.index, evidence: m[0], value, status });
  };
  const PREP = "(au|à la|à l'|aux|dans le|dans la|dans les|du|de la|de l'|des|d'|de|le|la|l'|les)";
  for (const m of all(new RegExp(`(?:trauma(?:tisme)?s?|traumatisée?)\\s+${PREP}?\\s*(${PART_RE})(${SIDE})`, 'g'), lower)) {
    const prep = m[1] ? ({ 'au': 'du', 'à la': 'de la', "à l'": "de l'", 'aux': 'des', 'le': 'du', 'la': 'de la', "l'": "de l'", 'les': 'des' }[m[1]] || m[1]) : 'du';
    take(m, `traumatisme ${prep}${/'$/.test(prep) ? '' : ' '}${m[2]}${m[3] || ''}`.replace(/\s+/g, ' '));
  }
  for (const m of all(new RegExp(`(?:mal|douleurs?)\\s+${PREP}\\s*(${PART_RE})(${SIDE})`, 'g'), lower)) {
    take(m, `douleur ${m[1]}${/'$/.test(m[1]) ? '' : ' '}${m[2]}${m[3] || ''}`.replace(/\s+/g, ' '));
  }
  for (const m of all(new RegExp(`(?:s'est|se sont|s'était|a)\\s+(?:fait\\s+)?(tordu|tordue|cogné|cognée|blessé|blessée|ouvert|ouverte|coupé|coupée|brûlé|brûlée|cassé|cassée|fait mal|luxé|luxée|déboîté)\\s+${PREP}\\s*(${PART_RE})(${SIDE})`, 'g'), lower)) {
    const v = m[1].replace(/e$/, '').replace(/ée$/, 'é');
    const part = `${m[3]}${m[4] || ''}`;
    const de = /^[aeiouéèêh]/.test(m[3]) ? "de l'" : (m[2] === 'la' || m[2] === 'à la' ? 'de la ' : m[2] === 'les' || m[2] === 'aux' ? 'des ' : 'du ');
    const a = m[2] === 'la' ? 'à la ' : m[2] === 'les' ? 'aux ' : m[2] === "l'" ? "à l'" : m[2] === 'le' ? 'au ' : `${m[2]} `.replace("' ", "'");
    const map = { 'tordu': `torsion ${de}${part}`, 'cogné': `choc ${a}${part}`, 'blessé': `blessure ${a}${part}`, 'ouvert': `plaie ${a}${part}`,
      'coupé': `coupure ${a}${part}`, 'brûlé': `brûlure ${a}${part}`, 'cassé': `fracture ${de}${part}`, 'fait mal': `douleur ${a}${part}`,
      'luxé': `luxation ${de}${part}`, 'déboîté': `luxation ${de}${part}` };
    take(m, (map[v] || map[m[1]] || `${m[1]} ${part}`).replace(/\s+/g, ' ').replace(/' /g, "'"));
  }
  for (const m of all(new RegExp(`blessée?\\s+${PREP}\\s*(${PART_RE})(${SIDE})`, 'g'), lower)) {
    take(m, `blessure ${m[1]} ${m[2]}${m[3] || ''}`.replace(/\s+/g, ' ').replace(/' /g, "'"));
  }
  for (const mm of MOTIFS) {
    for (const m of all(new RegExp(mm.re.source, 'g'), lower)) {
      let label = mm.label(m[0].trim());
      // « malaise » : conserver « sans perte de connaissance » qui est traité dans l'état
      take(m, label);
    }
  }
  // « elle a mal » sans localisation
  for (const m of all(/\ba (?:très )?mal\b(?!\s+(?:au|à|aux|dans))/g, lower)) take(m, 'douleur');
  // corrections : deux motifs sur la même partie du corps → le dernier l'emporte
  out.sort((a, b) => a.index - b.index);
  const partOf = (v) => (new RegExp(`(${PART_RE})`).exec(v) || [])[1];
  for (let i = out.length - 1; i > 0; i--) {
    for (let j = i - 1; j >= 0; j--) {
      const pi = partOf(out[i].value), pj = partOf(out[j].value);
      if (pi && pj && pi === pj && out[i].value !== out[j].value) {
        const corr = CORRECTION_RE.test(lower.slice(out[j].index, out[i].index));
        extractMotifs.notes.push({ kind: corr ? 'correction' : 'contradiction', slot: 'motif', text: corr
          ? `Correction prise en compte : « ${out[j].evidence} » remplacé par « ${out[i].evidence} ».`
          : `Information contradictoire : « ${out[j].evidence} » puis « ${out[i].evidence} ». La dernière est retenue, à vérifier.` });
        out.splice(j, 1); i--;
      }
    }
  }
  // négations : « pas de douleur » -> on retire / marque
  return out.map((o) => (isNegated(lower, o.index) && !/^pas /.test(o.value) ? { ...o, value: 'pas de ' + o.value.replace(/^(une?|la|le) /, ''), status: 'neg' } : o))
    .sort((a, b) => a.index - b.index);
}

// ------------------------------------------------------------------ circonstances
function extractCirc(lower, consumed) {
  const out = [];
  const END = "(?=$|[,.;]|\\s+et\\s|\\s+pour\\s|\\s+elle\\s|\\s+il\\s|\\s+on\\s|\\s+pas\\s|\\s+avec\\s|\\s+sans\\s|\\s+qui\\s|\\s+donc\\s|\\s+mais\\s|\\s+je\\s|\\s+nous\\s)";
  for (const m of all(new RegExp(`(?:est |s'est |a |aurait |serait |vient de )?(?:tombée?s?|chutée?|fait une chute|glissée?)\\s+(dans|de|du|des|en|sur|à|au|par)\\s+([^,.;]{2,40}?)${END}`, 'g'), lower)) {
    const conditional = /^(aurait|serait)/.test(m[0]);
    let lieu = `${m[1]} ${m[2]}`.trim();
    out.push({ index: m.index, evidence: m[0], value: `une chute ${lieu}`.replace(/\s+/g, ' '), status: conditional ? 'incertain' : 'ok' });
    consumed.push([m.index, m.index + m[0].length]);
  }
  for (const m of all(new RegExp(`(?:une )?chute(?: mécanique| de (?:sa|leur|son) hauteur| (?:dans|de|du|des|en|sur) [^,.;]{2,30}?)?${END}`, 'g'), lower)) {
    if (out.some((o) => m.index >= o.index && m.index < o.index + o.evidence.length + 2)) continue;
    if (/suite à\s*$/.test(lower.slice(0, m.index)) && false) continue;
    const v = m[0].trim().replace(/^une /, '');
    out.push({ index: m.index, evidence: m[0], value: 'une ' + v, status: isUncertain(lower, m.index, m[0].length) ? 'incertain' : 'ok' });
    consumed.push([m.index, m.index + m[0].length]);
  }
  for (const m of all(/(?:est |s'est |aurait |serait )?(?:tombée?|chutée?)(?=$|[,.;]|\s+(?:et|on|il|elle|pas|sans|pour)\b)/g, lower)) {
    if (out.some((o) => Math.abs(o.index - m.index) < 25)) continue;
    out.push({ index: m.index, evidence: m[0], value: 'une chute', status: /^(aurait|serait)/.test(m[0]) ? 'incertain' : 'ok' });
  }
  for (const m of all(/(?:en|pendant qu'(?:il|elle))\s+(courant|jouant|dansant|descendant|montant|faisant du sport|pédalant)(?:\s+[^,.;]{0,20}?)?(?=$|[,.;])/g, lower)) {
    out.push({ index: m.index, evidence: m[0], value: m[0].trim(), status: 'ok', mode: 'gerondif' });
  }
  for (const m of all(/(?:a reçu|a pris|s'est pris) (?:un coup|un ballon|un projectile|une bouteille)[^,.;]{0,25}/g, lower)) {
    out.push({ index: m.index, evidence: m[0], value: m[0].replace(/^(a reçu|a pris|s'est pris) /, '').trim(), status: 'ok' });
  }
  for (const m of all(/suite à ([^,.;]{3,40}?)(?=$|[,.;]|\s+et\s|\s+pour\s|\s+bilan)/g, lower)) {
    if (out.some((o) => o.index > m.index && o.index < m.index + m[0].length)) continue;
    out.push({ index: m.index, evidence: m[0], value: m[1].trim(), status: 'ok' });
  }
  return out.sort((a, b) => a.index - b.index);
}

// ------------------------------------------------------------------ quand
function extractQuand(lower) {
  const m = /(il y a (?:\d+|quelques|plusieurs|une|un|environ \d+) (?:minutes?|min|heures?|secondes?)|depuis (?:\d+ (?:minutes?|heures?)|ce matin|cet après-midi|hier|le début (?:du|de la) [\p{L}]+|tout à l'heure)|à l'instant|tout à l'heure)/u.exec(lower);
  return m ? { index: m.index, evidence: m[0], value: m[0], status: 'ok' } : null;
}

// ------------------------------------------------------------------ devenir / bilan
function extractDevenir(lower, text) {
  const c = [];
  const add = (m, value, extra = {}) => c.push({ index: m.index, evidence: m[0], value, status: 'ok', ...extra });
  let m;
  for (m of all(/bilan (?:est )?en cours|(?:en train de|on va|on commence à|commence à|on|nous) (?:faire|fait|faisons|commencer) (?:le|son|un|leur) bilan|on (?:fait|commence) le bilan|bilan complet en cours/g, lower)) add(m, 'bilan en cours', { key: 'bilan' });
  for (m of all(/bilan (?:est )?(?:terminé|fini|fait)/g, lower)) add(m, 'bilan terminé', { key: 'bilan' });
  for (m of all(/\blsp\b|laissée? sur place|on (?:la|le) laisse sur place|repart (?:par (?:ses|leurs) propres moyens|chez (?:elle|lui))|reste sur place/g, lower)) add(m, 'laissé sur place', { key: 'devenir', fem: 'laissée sur place' });
  for (m of all(/transf[eé]r(?:t|ée?|er)?\s+(?:au |vers le |vers |sur le |sur )?(psa|poste|infirmerie|pma|pam)(?:\s+([A-Z][\p{L}-]+))?/giu, text)) add({ index: m.index, 0: m[0] }, `transfert ${m[1].toUpperCase() === 'POSTE' ? 'au poste' : m[1].toUpperCase()}${m[2] ? ' ' + m[2] : ''}`, { key: 'devenir' });
  for (m of all(/(?:on|nous)\s+(?:la |le |les )?(?:ramène|ramenons|redescend|redescendons|emmène|emmenons|remonte|remontons|rentre|rentrons|retourne|retournons|faisons route|fait route|part|partons)\s+(?:avec (?:elle|lui|la victime) )?(?:la victime |le patient |la patiente |la personne )?(?:vers |au |à l'|à la |sur )(?:le |la |l')?(PSA|poste|infirmerie|PMA|PAM)(?:\s+([A-Z][\p{L}-]+(?:\s+[A-Z][\p{L}-]+)?))?/giu, text)) {
    const dest = m[1].toUpperCase() === 'POSTE' ? 'notre poste' : (m[1].toLowerCase() === 'infirmerie' ? "l'Infirmerie" : m[1].toUpperCase());
    add({ index: m.index, 0: m[0] }, `faisons route vers ${dest}${m[2] ? ' ' + m[2] : ''}`, { key: 'devenir', route: true });
  }
  for (m of all(/faisons route vers (?:le |la |l')?([^,.;]+?)(?=$|[,.;]|\s+est-ce)/g, text)) {
    if (c.some((x) => Math.abs(x.index - m.index) < 5)) continue;
    add(m, `faisons route vers ${m[1]}`, { key: 'devenir', route: true });
  }
  for (m of all(/refus(?:e)? (?:de )?(?:prise en charge|transport|l'évacuation|d'être transportée?)|refuse (?:le transport|la prise en charge|d'aller à l'hôpital)/g, lower)) add(m, m[0].startsWith('refuse') ? 'refus ' + m[0].replace(/^refuse (?:d'aller|le|la)?\s*/, 'de ') : m[0], { key: 'devenir' });
  for (m of all(/(?:évacuation|évacuée?|on l'évacue|transport) (?:vers|à|sur) (?:l'hôpital |les urgences (?:de |du )?)?([A-Z][\p{L}-]+(?:[\s-][A-Z][\p{L}-]+)*)/gu, text)) add(m, `évacuation vers l'hôpital ${m[1]}`, { key: 'devenir' });
  const bilan = c.filter((x) => x.key === 'bilan').pop() || null;
  const devenir = c.filter((x) => x.key === 'devenir').pop() || null;
  return { bilan, devenir };
}

// ------------------------------------------------------------------ gestes (urgence)
function extractGestes(lower) {
  const out = [];
  const add = (re, v) => { const m = re.exec(lower); if (m && !isNegated(lower, m.index)) out.push({ index: m.index, evidence: m[0], value: typeof v === 'function' ? v(m) : v, status: 'ok' }); };
  add(/(?:on |nous )?(?:commence|débute|démarre|a commencé|avons commencé|on a débuté|début de)\s+(?:la |le |une )?(?:rcp|massage(?: cardiaque)?|réanimation)/, 'début de la RCP');
  if (!out.length) add(/\brcp\b(?: en cours)?|massage cardiaque|on (?:le |la )?masse|compressions? thoraciques?|réanimation en cours/, 'RCP en cours');
  add(/(?:dae|défibrillateur) (?:posé|en place|branché|installé)|(?:posé|pose|mis|branché) (?:le |un )?(?:dae|défibrillateur)/, 'DAE posé');
  add(/choc (?:délivré|électrique)|(?:un|1|2|deux) chocs?/, (m) => m[0]);
  add(/\b(?:mise? en |en )pls\b|position latérale de sécurité/, 'mise en PLS');
  add(/garrot (?:posé|mis|en place)|(?:posé|mis) (?:un )?garrot/, 'garrot posé');
  add(/(?:sous|mis sous|mise sous|lui met(?:s|tons)? de l') ?oxygène|inhalation d'oxygène/, 'mise sous oxygène');
  return out;
}

// ------------------------------------------------------------------ moyens demandés
const GENDER = { 'chaise': 'f', 'brancard': 'm', 'plan dur': 'm', 'MID': 'm', "lot d'attelle de membre": 'm', 'collier cervical': 'm',
  'DAE': 'm', "bouteille d'oxygène": 'f', 'couverture': 'f', 'sac de secours': 'm', 'fauteuil roulant': 'm', 'aspirateur de mucosités': 'm',
  'garrot': 'm', 'poche de froid': 'f', 'équipe médicale': 'f', 'infirmier': 'm', 'renfort brancardage': 'm', 'renfort massage': 'm',
  'VPS': 'm', 'renfort': 'm' };
const PLURAL = { 'chaise': 'chaises', 'brancard': 'brancards', 'plan dur': 'plans durs', 'MID': 'MID', "lot d'attelle de membre": "lots d'attelle de membre",
  'collier cervical': 'colliers cervicaux', 'DAE': 'DAE', "bouteille d'oxygène": "bouteilles d'oxygène", 'couverture': 'couvertures', 'sac de secours': 'sacs de secours',
  'fauteuil roulant': 'fauteuils roulants', 'garrot': 'garrots', 'poche de froid': 'poches de froid', 'équipe médicale': 'équipes médicales', 'infirmier': 'infirmiers', 'VPS': 'VPS' };
const NUM_WORD = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'];

export function extractMoyens(lower) {
  const out = [];
  const used = [];
  for (const [re, label, cat] of MOYENS) {
    for (const m of all(new RegExp(re.source, 'g'), lower)) {
      if (used.some(([a, b]) => m.index < b && m.index + m[0].length > a)) continue;
      // contexte : éviter « la chaise » décrivant la scène ? on garde, le classifieur décide
      if (label === 'renfort secouristes' && !/(?:\d+|un|une|des|deux|trois|quatre)\s+(?:binômes?|équipes?|secouristes?|équipiers?)|renforts? (?:de |en )?(?:secouristes?|équipiers?)/.test(lower.slice(Math.max(0, m.index - 12), m.index + m[0].length))) continue;
      if (label === 'agents de sécurité' && !/agents? de sécurité|stewards?/.test(m[0])) continue;
      if (label === 'poche de froid' && !/poches? de froid|froid instantané|de la glace/.test(lower.slice(Math.max(0, m.index - 6), m.index + m[0].length))) continue;
      used.push([m.index, m.index + m[0].length]);
      if (label === 'renfort' && out.some((o) => o.cat === 'humain' && Math.abs(o.index - m.index) < 25)) continue;
      const pre = lower.slice(Math.max(0, m.index - 12), m.index);
      const inner = /^(\d+)\s/.exec(m[0]);
      const q = inner || /(\d+|deux|trois|quatre|cinq)\s+$/.exec(pre);
      const qty = q ? (isNaN(+q[1]) ? NUM_WORD.indexOf(q[1]) : +q[1]) : 1;
      out.push({ index: m.index, evidence: m[0], label, cat, qty, raw: m[0] });
    }
  }
  return out.sort((a, b) => a.index - b.index);
}

export function renderMoyen(mo) {
  const { label, qty, cat, raw } = mo;
  if (label === 'renfort secouristes') return /binôme/.test(raw) ? (qty > 1 ? `${NUM_WORD[qty] || qty} binômes` : 'un binôme') : `${qty > 1 ? (NUM_WORD[qty] || qty) + ' ' : 'un renfort de '}secouristes`.replace('un renfort de secouristes', 'un renfort de secouristes');
  if (label === 'police') return 'la police';
  if (label === 'pompiers') return 'les pompiers';
  if (label === 'COP') return 'le COP';
  if (label === 'agents de sécurité') return 'des agents de sécurité';
  if (qty > 1) return `${NUM_WORD[qty] || qty} ${PLURAL[label] || label}`;
  const g = GENDER[label] || 'm';
  return `${g === 'f' ? 'une' : 'un'} ${label}`;
}

function extractMotifDemande(lower, text, firstMoyenIdx) {
  const zone = firstMoyenIdx >= 0 ? firstMoyenIdx : 0;
  const re = /\bpour\s+(?:pouvoir\s+)?(?:(descendre|transporter|porter|évacuer|monter|déplacer|ramener|emmener|amener|brancarder|relever|transférer)\s+((?:une?|la|le|les|cette|ce|notre)\s+[^,.;]+?)|(le brancardage|un brancardage|brancardage)(?:\s+(d'une?|de la|du|des)\s+([^,.;]+?))?|((?:une?|la|le)\s+(?:victime|personne|patient|patiente|homme|femme|dame|monsieur|enfant)[^,.;]*?)|([^,.;]{3,50}?))(?=$|[,.;]|\s+est-ce|\s+s'il)/g;
  re.lastIndex = zone;
  const m = re.exec(lower);
  if (!m) return null;
  let value;
  if (m[1]) {
    const np = m[2].trim();
    const de = np.replace(/^une /, "d'une ").replace(/^un /, "d'un ").replace(/^la /, 'de la ').replace(/^le /, 'du ').replace(/^les /, 'des ').replace(/^cette /, 'de cette ').replace(/^ce /, 'de ce ').replace(/^notre /, 'de notre ');
    value = `brancardage ${de}`;
  } else if (m[3]) value = `brancardage${m[4] ? ' ' + m[4] + ' ' + m[5] : ''}`.replace("d'une ", "d'une ").replace(/\s+/g, ' ');
  else if (m[6]) value = m[6].trim();
  else value = m[7].trim();
  value = value.replace(/d' /g, "d'");
  const start = m.index + m[0].indexOf(m[0].trim().split(' ')[1] || '');
  return { index: m.index, evidence: m[0].trim(), value: text.slice(m.index, m.index + m[0].length).trim().length ? value : value, status: 'ok' };
}

// ------------------------------------------------------------------ lieux
const LIEU_HEAD = "(?:entrée|porte|portail|escalier|escaliers|tribune|hall|parking|accès|secteur|zone|carroyage|aile|bloc|bâtiment|niveau|stand|scène|poste|psa|pma|pam|infirmerie|kilomètre|km|rue|avenue|boulevard|bd|place|quai|allée|impasse|gare|station|stade|parc|salle|buvette|toilettes|sanitaires|pelouse|fosse|gradin|gradins|virage|loge|guichet|point de rendez-vous|prv|croisement|angle|carrefour|métro|sortie|terrasse|pont|square|jardin|esplanade|parvis|arche|kop|coursive|vestiaires?|piste|parcours|ravitaillement|départ|arrivée|village|espace|cour|couloir|ascenseur|rez-de-chaussée|étage|côté|gauche|droite|fond|milieu|bord|abords|mairie|église|marché|plage|bar|restaurant|magasin|boutique|centre|tente|chapiteau|camion|véhicule)";
const LIEU_PREP = "(?:à l'|à la|au|aux|à|devant (?:le |la |l'|les )?|derrière (?:le |la |l'|les )?|près (?:du|de la|de l'|des) |à côté (?:du|de la|de l'|des) |au niveau (?:du|de la|de l'|des) |en face (?:du|de la|de l'|des) |en |sur (?:le |la |l'|les )?|dans (?:le |la |l'|les )?|sous (?:le |la |l'|les )?|en bas (?:du|de la|de l'|des) |en haut (?:du|de la|de l'|des) )";
const LIEU_END = "(?=$|[.;!?]|,\\s*(?!au niveau|à côté|près|devant|derrière|carroyage|en face|porte|côté)|\\s+pour\\s|\\s+parce\\s|\\s+car\\s|\\s+avec\\s|\\s+est-ce|\\s+et\\s+(?:il|elle|on|je|nous|la|le|une?|pas)\\b|\\s+qui\\s|\\s+où\\s|\\s+on\\s|\\s+il\\s|\\s+elle\\s|\\s+je\\s|\\s+pas\\s|\\s+sans\\s|\\s+donc\\s|\\s+suite\\s|\\s+bilan\\b|\\s+prise\\s)";

export function extractLieux(lower, text, consumed = []) {
  const out = [];
  const re = new RegExp(`(?:^|\\s|,)(${LIEU_PREP}\\s*${LIEU_HEAD}\\b[^.;!?]*?)${LIEU_END}`, 'giu');
  let m;
  while ((m = re.exec(lower))) {
    const start = m.index + m[0].indexOf(m[1]);
    const end = start + m[1].length;
    if (consumed.some(([a, b]) => start < b && end > a)) { continue; }
    let v = text.slice(start, end).trim().replace(/[,\s]+$/, '');
    // « au niveau de l'escalier B » est déjà phonétisé par normalize
    if (v.length < 4) continue;
    out.push({ index: start, evidence: v, value: v, status: isUncertain(lower, start, v.length) ? 'incertain' : 'ok' });
  }
  // adresses numérotées : « 12 rue de la Roquette »
  const addr = /\b(?:au |à |le )?\d+(?:\s?(?:bis|ter))?,?\s+(?:rue|avenue|boulevard|bd|place|quai|allée|impasse|cours|chemin|passage|square)\s+[^,.;]+?(?=$|[,.;]|\s+pour\s|\s+est-ce)/gi;
  while ((m = addr.exec(text))) {
    if (out.some((o) => m.index >= o.index - 3 && m.index <= o.index + o.evidence.length)) continue;
    if (consumed.some(([a, b]) => m.index < b && m.index + m[0].length > a)) continue;
    let v = m[0].trim(); if (!/^(au|à|le)\s/i.test(v)) v = 'au ' + v;
    out.push({ index: m.index, evidence: m[0].trim(), value: v, status: 'ok' });
  }
  // carroyage isolé (« carroyage Hotel 15 »)
  const car = /carroyage\s+[A-Z][\p{L}-]+\s*\d*/gu;
  while ((m = car.exec(text))) {
    if (out.some((o) => m.index >= o.index && m.index < o.index + o.evidence.length)) continue;
    out.push({ index: m.index, evidence: m[0].trim(), value: m[0].trim(), status: 'ok' });
  }
  return out.sort((a, b) => a.index - b.index);
}

// ------------------------------------------------------------------ destination de route
export function extractDestination(lower, text) {
  const re = /(?:vers|direction|en direction (?:de|du|des)|jusqu'(?:à|au)|(?:on|nous) (?:rentre|rentrons|retourne|retournons|revient|revenons) (?:au|à la|à l'|à|sur)|fait route vers|faisons route vers|(?:on|nous) (?:va|allons|part|partons|file|filons) (?:au|à la|à l'|à|aux|sur|en))\s+((?:le |la |l'|les |notre |son |sa )?[^,.;]+?)(?=$|[,.;]|\s+avec\s|\s+pour\s|\s+et\s|\s+est-ce)/g;
  const out = [];
  let m;
  while ((m = re.exec(lower))) {
    const s = m.index + m[0].lastIndexOf(m[1]);
    let v = text.slice(s, s + m[1].length).trim();
    let low = v.toLowerCase();
    if (/^(?:le |notre |son )?local\b/.test(low)) v = 'son local';
    else if (/^(?:le |notre |son )?(?:poste(?: de secours)?)$/.test(low)) v = 'son poste de secours';
    else if (/^(?:le |notre |son )?dps\b/.test(low)) v = v.replace(/^(?:le |notre |son )?dps/i, 'son DPS');
    else if (/^(?:la |notre )?base\b/.test(low)) v = 'sa base';
    out.push({ index: m.index, evidence: m[0], value: v, end: s + m[1].length, start: s });
  }
  return out;
}

export function extractHopital(lower, text) {
  for (const h of HOPITAUX) {
    const re = new RegExp(`(?:l'hôpital |hôpital |les urgences (?:de |du |d')?|urgences (?:de |du |d')?|chu |hosto )?(?:la |le )?${h.replace(/-/g, '[- ]')}\\b`, 'i');
    const m = re.exec(text);
    if (m && !/^(l'hôpital|hôpital|les urgences|urgences|chu|hosto)/i.test(m[0]) && /(rue|avenue|boulevard|bd|place|faubourg|quai|allée|impasse|passage|porte|gare|métro|station|square|cours)\s+(?:de |du |des |de la |d')?(?:la |le )?$/i.test(text.slice(Math.max(0, m.index - 25), m.index))) continue;
    if (m) {
      const canon = h === 'Pitié' || h === 'Salpêtrière' ? 'Pitié-Salpêtrière' : h === 'HEGP' ? 'Georges-Pompidou' : h;
      return { index: m.index, evidence: m[0], value: `l'hôpital ${canon}`, nom: canon, status: 'ok' };
    }
  }
  const m = /(?:l'hôpital|hôpital|les urgences de|urgences de|chu de|ch de|clinique)\s+([A-ZÉ][\p{L}-]+(?:[\s-](?:de |du |des )?[A-ZÉ][\p{L}-]+)*)/u.exec(text);
  if (m) return { index: m.index, evidence: m[0], value: /clinique/i.test(m[0]) ? `la clinique ${m[1]}` : `l'hôpital ${m[1]}`, nom: m[1], status: 'ok' };
  const g = /\b(l'hôpital|hôpital|les urgences|aux urgences)\b/.exec(lower);
  if (g) return { index: g.index, evidence: g[0], value: null, generic: true, status: 'incertain' };
  return null;
}

// ------------------------------------------------------------------ indicatifs
const IND_RE = /\b(VECTRA Seine|Régulation SAMU|PC Seine|Echo Reuilly|Opé Seine|DG Seine|Opé Crise|Tech Seine Crise|VISU|COP|CDD|Chef de Dispositif|(?:Volante|VPS|VL|VLHR|VTU|VTP|CTU|PSA|PAM|PMA|Infirmerie)(?:\s+(?:PSA|Seine|Paris|[A-Z][\p{L}-]*|\d{1,3}))*)/gu;
export function findIndicatifs(text) {
  const out = []; let m;
  const re = new RegExp(IND_RE.source, 'gu');
  while ((m = re.exec(text))) {
    let v = m[1].trim().replace(/\s+(?:Est-ce|Parlez|Transmettez)$/, '');
    out.push({ index: m.index, value: v });
  }
  return out;
}

function extractIndicatifRoles(text, lower) {
  const res = {};
  const inds = findIndicatifs(text);
  // « [Dest] de [Émet] » dicté au format radio
  const fmt = /\b(VECTRA Seine|Régulation SAMU|PC Seine|CDD|Echo Reuilly|[A-Z][\p{L}]+(?:\s+[A-Z0-9][\p{L}0-9-]*){0,3})\s+(?:de|du|de la|de l')\s+((?:Volante|VPS|VL|PSA|PAM|PMA|Infirmerie|VECTRA Seine|CDD|PC Seine)(?:\s+(?:PSA|Seine|Paris|[A-Z][\p{L}-]*|\d{1,3}))*)/u.exec(text);
  if (fmt && inds.some((i) => i.index === fmt.index)) {
    res.dest = { value: fmt[1], evidence: fmt[0], index: fmt.index };
    res.emet = { value: fmt[2], evidence: fmt[0], index: fmt.index };
  }
  for (const i of inds) {
    const pre = lower.slice(Math.max(0, i.index - 30), i.index);
    if (!res.dest && /(?:message (?:au|à la|à l'|à|pour)|j'appelle|appeler|appelle|j'envoie (?:au|à)|je contacte|contacter|destinataire|pour le|pour la|à destination (?:du|de la|de))\s+(?:le |la |l')?$/.test(pre)) {
      res.dest = { value: i.value, evidence: pre.trim().split(' ').slice(-2).join(' ') + ' ' + i.value, index: i.index };
    }
    if (!res.emet && /(?:je suis|c'est|ici|on est|nous sommes|en tant que|moi c'est)\s+(?:la |le |l')?$/.test(pre)) {
      res.emet = { value: i.value, evidence: i.value, index: i.index };
    }
    if (/(?:converser|parler|discuter|communiquer) (?:avec|à) (?:le |la |l')?$/.test(pre)) {
      res.autre = { value: i.value, evidence: i.value, index: i.index };
    }
  }
  // sujet en tête de phrase : « la Volante Charlie part… »
  if (!res.emet) {
    const s = /^(?:la |le |l')?((?:Volante|VPS|VL|PSA|Infirmerie)(?:\s+(?:PSA|Seine|Paris|[A-Z][\p{L}-]*|\d{1,3}))+)\s+(?:part|quitte|se présente|fait route|arrive|débute|prend|est|termine|passe)/u.exec(text);
    if (s) res.emet = { value: s[1], evidence: s[0], index: 0 };
  }
  return res;
}

// ------------------------------------------------------------------ divers
function extractCanal(lower) {
  const m = /canal\s+(?:n°\s*)?(\d{1,2})\b|canal\s+(tactique\s*\d|ops seine|bilans? seine|vectra seine|opex seine|opex|parc des princes|accor(?:d)? arena)/.exec(lower);
  if (!m) return null;
  return { index: m.index, evidence: m[0], value: m[1] ? m[1] : m[2].replace(/\b\w/g, (c) => c.toUpperCase()).replace('Ops', 'OPS'), num: m[1] ? +m[1] : null, status: 'ok' };
}

function extractReception(lower) {
  const m = /(fort et clair|cinq sur cinq|5 sur 5|5\/5|assez fort et (?:clair|lisible)|assez fort|très faible|faible et (?:déformé|hachuré|lisible)|faible|hachurée?|non reçue?|pas reçu|déformée?|avec (?:des )?interférences|fort et lisible|lisible|clair)/.exec(lower);
  if (!m) return null;
  let v = m[1];
  if (/cinq sur cinq|5 sur 5|5\/5/.test(v)) v = 'fort et clair';
  if (v === 'pas reçu' || v === 'non reçue') v = 'non reçu';
  return { index: m.index, evidence: m[0], value: v, status: 'ok' };
}

function extractAmbiance(lower) {
  const parts = [];
  const ag = /\b(calme|agitée?|mouvementée?|tendue?|festive|excitée|houleuse|sereine|bon enfant)\b/.exec(lower);
  const de = /\b(fluide|dense|très dense|peu nombreuse|nombreuse|clairsemée|compacte|beaucoup de monde|peu de monde)\b/.exec(lower);
  const nb = /(?:environ |à peu près |une? )?(\d[\d\s]*|centaine|millier|milliers|quelques centaines)\s*(?:de )?personnes/.exec(lower);
  const mv = /(mouvements? de foule|bousculades?|pas de mouvement)/.exec(lower);
  const enc = /(événement (?:en cours|terminé)|concert (?:en cours|terminé)|match (?:en cours|terminé)|sortie (?:du public|de la foule|en cours))/.exec(lower);
  const items = [ag, de, nb, mv, enc].filter(Boolean);
  if (!items.length) return null;
  const words = [];
  if (ag) words.push(ag[1]);
  if (de) words.push(de[1]);
  let value = words.length ? `foule ${words.join(' et ')}` : '';
  if (nb) value += (value ? ', ' : '') + nb[0].trim();
  if (mv) value += (value ? ', ' : '') + mv[1];
  if (enc) value += (value ? ', ' : '') + enc[1];
  return { index: Math.min(...items.map((i) => i.index)), evidence: items.map((i) => i[0]).join(' / '), value, status: 'ok' };
}

function extractRaisonIndispo(lower) {
  const m = /(panne|accident|crevaison|batterie|plus d'essence|véhicule (?:hs|endommagé)|on est déjà engagés?|déjà sur (?:une )?intervention|déjà en intervention|en intervention)/.exec(lower);
  return m ? { index: m.index, evidence: m[0], value: m[1] === 'en intervention' || /déjà/.test(m[1]) ? 'déjà engagé' : m[1], status: 'ok' } : null;
}

function extractBlesses(lower) {
  const neg = /(pas de blessés?|aucun blessé|personne n'est blessé|pas de secouristes? blessés?|sans blessé)/.exec(lower);
  if (neg) return { index: neg.index, evidence: neg[0], value: 'pas de blessé', status: 'neg' };
  const m = /((?:\d+|un|une|deux) (?:secouristes?|équipiers?|blessés?) (?:blessés?|léger|légers)?|secouristes? blessés?|on a des blessés|un blessé)/.exec(lower);
  return m ? { index: m.index, evidence: m[0], value: m[1].trim(), status: isUncertain(lower, m.index, m[0].length) ? 'incertain' : 'ok' } : null;
}

// ------------------------------------------------------------------ point d'entrée
export function extract(norm) {
  const { text, lower } = norm;
  const notes = [];
  const consumed = [];
  const sexe = extractSexe(lower, notes);
  const age = extractAge(lower, notes);
  const uv = extractUV(lower, notes);
  const etat = extractEtat(lower, sexe?.value, notes);
  const circ = extractCirc(lower, consumed);
  extractMotifs.notes = notes;
  const motifs = extractMotifs(lower, text);
  const quand = extractQuand(lower);
  const { bilan, devenir } = extractDevenir(lower, text);
  const gestes = extractGestes(lower);
  const moyens = extractMoyens(lower);
  const hopital = extractHopital(lower, text);
  if (hopital && hopital.evidence) consumed.push([hopital.index, hopital.index + hopital.evidence.length]);
  const destinations = extractDestination(lower, text);
  for (const d of destinations) consumed.push([d.start, d.end]);
  if (devenir) consumed.push([devenir.index, devenir.index + devenir.evidence.length]);
  const lieux = extractLieux(lower, text, consumed);
  const firstMoyen = moyens.length ? moyens[0].index : -1;
  const motifDemande = moyens.length ? extractMotifDemande(lower, text, firstMoyen) : null;
  const times = parseTimes(lower);
  const roles = extractIndicatifRoles(text, lower);

  return {
    lieuxLoose: extractLieux(lower, text, hopital && hopital.evidence ? [[hopital.index, hopital.index + hopital.evidence.length]] : []),
    sexe, age, uv, etat, circ, motifs, quand, bilan, devenir, gestes, moyens, motifDemande, lieux, hopital,
    destinations, times, roles,
    canal: extractCanal(lower), reception: extractReception(lower), ambiance: extractAmbiance(lower),
    raisonIndispo: extractRaisonIndispo(lower), blesses: extractBlesses(lower),
    ecoute: /prend(?:s|re)? l'écoute|on prend l'écoute/.test(lower),
    notes,
  };
}
