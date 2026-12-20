// Étapes 5 et 6 : sélection des règles applicables et génération du message.
// Le générateur n'utilise QUE des champs extraits (ou la configuration) :
// aucun texte médical ou opérationnel n'est produit sans preuve dans la dictée.

import { TYPES, CANAUX } from '../data/referentiel.js';
import { renderMoyen } from './extract.js';
import { spokenTime } from './normalize.js';
import { COMMANDEMENT } from './lexicon.js';

// ------------------------------------------------------------------ indicatifs
export function indicatifForms(ind) {
  if (!ind) return null;
  const low = ind.toLowerCase();
  let art = '', de = 'de ', fem = false;
  if (/^volante/.test(low)) { art = 'la '; de = 'de '; fem = true; }
  else if (/^infirmerie/.test(low)) { art = "l'"; de = "de l'"; fem = true; }
  else if (/^(vps|vl|vlhr|vtu|vtp|ctu|psa|pam|pma|pc |pc$|cdd|cop|poste|chef de dispositif)/.test(low)) { art = 'le '; de = 'du '; }
  else if (/^régulation/.test(low)) { art = 'la '; de = 'de la '; fem = true; }
  else if (/^[aeiouéèêh]/.test(low)) { de = "d'"; }
  const subj = art + ind;
  return { ind, art, de: de + ind, subj, Subj: subj.charAt(0).toUpperCase() + subj.slice(1), fem };
}
export function isCommandement(ind) {
  return !!ind && COMMANDEMENT.some((c) => ind.toLowerCase().startsWith(c.toLowerCase()));
}

// ------------------------------------------------------------------ mini moteur de modèles
// tokens : texte | {champ} | [ groupe ]
function parse(tpl) {
  const root = []; const stack = [root]; let buf = '';
  const flush = () => { if (buf) { stack[stack.length - 1].push({ t: 'txt', v: buf }); buf = ''; } };
  for (let i = 0; i < tpl.length; i++) {
    const c = tpl[i];
    if (c === '[') { flush(); const g = []; stack[stack.length - 1].push({ t: 'grp', v: g }); stack.push(g); }
    else if (c === ']') { flush(); stack.pop(); }
    else if (c === '{') { flush(); const j = tpl.indexOf('}', i); stack[stack.length - 1].push({ t: 'fld', v: tpl.slice(i + 1, j) }); i = j; }
    else buf += c;
  }
  flush();
  return root;
}

const MISSING_LABEL = { sexe: 'sexe ?', age: 'âge ?', uv: 'urgence vitale ?', motif: 'motif ?', lieu: 'lieu ?', moyens: 'moyen ?',
  motif_demande: 'pour quoi ?', hopital: 'hôpital ?', canal: 'canal ?', reception: 'réception ?', ambiance: 'ambiance ?',
  devenir: 'devenir ?', autre: 'avec qui ?', dest: 'destinataire ?', emet: 'mon indicatif ?', deEmet: 'de mon indicatif ?',
  emetArt: 'mon indicatif ?', Emet: 'mon indicatif ?', victime: 'victime ?', destination: 'destination ?', origine: 'origine ?',
  formule: 'formule ?', renseignement: 'message ?', corps: 'message ?' };

// fields[name] = { segs:[{text, kind, slot}] } ; required = Set des champs requis
function render(nodes, fields, required) {
  const out = [];
  let ok = true;
  for (const n of nodes) {
    if (n.t === 'txt') out.push({ text: n.v, kind: 'txt' });
    else if (n.t === 'fld') {
      const f = fields[n.v];
      if (f && f.segs && f.segs.length) out.push(...f.segs);
      else if (required.has(n.v)) out.push({ text: `[${MISSING_LABEL[n.v] || n.v + ' ?'}]`, kind: 'missing', slot: n.v });
      else ok = false;
    } else if (n.t === 'grp') {
      const r = render(n.v, fields, required);
      if (r.ok) out.push(...r.segs);
    }
  }
  return { ok, segs: out };
}

function seg(text, kind = 'field', slot) { return { text, kind, slot }; }
function F(...segs) { return { segs: segs.filter(Boolean) }; }
function statusKind(s) { return s === 'neg' ? 'neg' : s === 'incertain' ? 'uncertain' : 'field'; }

function cleanup(segs) {
  // fusion et nettoyage typographique, sans toucher aux champs
  const s = segs.filter((x) => x.text !== '');
  for (let i = 0; i < s.length; i++) {
    if (s[i].kind !== 'txt') continue;
    s[i].text = s[i].text.replace(/\s{2,}/g, ' ').replace(/\s+,/g, ',').replace(/,\s*,/g, ',').replace(/\s+\./g, '.');
  }
  // retirer une virgule ou un espace en tête
  while (s.length && s[0].kind === 'txt' && /^[\s,.]+/.test(s[0].text)) { s[0].text = s[0].text.replace(/^[\s,.]+/, ''); if (!s[0].text) s.shift(); else break; }
  if (s.length) {
    const first = s[0];
    if (first.kind !== 'missing') first.text = first.text.charAt(0).toUpperCase() + first.text.slice(1);
  }
  return s;
}

// ------------------------------------------------------------------ articles
const FEM_HEADS = /^(douleur|plaie|brûlure|coupure|torsion|luxation|fracture|entorse|crise|hypoglycémie|réaction|allergie|piqûre|intoxication|alcoolisation|hypothermie|insolation|hyperthermie|rixe|agression|tentative|personne|blessure|migraine|chute|foulure|douleurs)/;
const PLUR_HEADS = /^(céphalées|vomissements|maux|douleurs|brûlures|plaies)/;
function withArticle(v) {
  if (/^(un|une|des|la|le|l'|les|pas)\b/.test(v)) return v;
  if (PLUR_HEADS.test(v)) return 'des ' + v;
  return (FEM_HEADS.test(v) ? 'une ' : 'un ') + v;
}
function joinFr(list) {
  if (list.length <= 1) return list.join('');
  return list.slice(0, -1).join(', ') + ' et ' + list[list.length - 1];
}

// ------------------------------------------------------------------ construction des champs
function buildFields(type, ex, ctx) {
  const f = {};
  const { emet, dest } = ctx;
  const E = indicatifForms(emet), D = indicatifForms(dest);
  if (D) { f.dest = F(seg(D.ind, 'call')); f.deDest = F(seg(D.de, 'call')); }
  if (E) {
    f.emet = F(seg(E.ind, 'call')); f.deEmet = F(seg(E.de, 'call'));
    f.emetArt = F(seg(E.subj, 'call')); f.Emet = F(seg(E.Subj, 'call'));
    f.deEmetRempl = F(seg(E.de, 'call'));
    f.parti = F(seg(E.fem ? 'partie' : 'parti', 'txt'));
  } else {
    f.parti = F(seg('partie', 'txt'));
  }

  // victime
  const sexe = ex.sexe, age = ex.age;
  const vic = [];
  if (sexe) {
    const noun = sexe.value === 'femme' ? "d'une femme" : sexe.value === 'homme' ? "d'un homme" : "d'un enfant";
    vic.push(seg(noun, statusKind(sexe.status), 'sexe'));
  } else if (age || ex.motifs.length || ex.uv) {
    vic.push(seg("d'une personne ", 'txt'), seg('[sexe ?]', 'missing', 'sexe'));
  }
  if (age) vic.push(seg(' ', 'txt'), seg(age.value, age.approx ? 'approx' : statusKind(age.status), 'age'));
  else if (vic.length && type.requis.includes('age')) vic.push(seg(' ', 'txt'), seg('[âge ?]', 'missing', 'age'));
  if (vic.length) f.victime = { segs: vic };

  if (ex.uv) f.uv = F(seg(ex.uv.value, ex.uv.status === 'neg' ? 'neg' : ex.uv.status === 'incertain' ? 'uncertain' : 'alert', 'uv'));

  // motif : malaise + perte de connaissance réunis comme dans le mémo
  let etat = [...ex.etat];
  let motifs = ex.motifs.filter((m) => m.status !== 'neg').map((m) => ({ ...m }));
  const negMotifs = ex.motifs.filter((m) => m.status === 'neg');
  const pc = etat.find((e) => /perte de connaissance/.test(e.value));
  const mal = motifs.find((m) => /^malaise/.test(m.value));
  if (pc && mal) { mal.value = `${mal.value} ${pc.status === 'neg' ? 'sans' : 'avec'} perte de connaissance`; etat = etat.filter((e) => e !== pc); }
  // « respire » n'est utile que s'il est dit avec « conscient »… on garde tout ce qui est dit
  if (motifs.length) {
    const segs = [];
    motifs.forEach((m, i) => {
      if (i) segs.push(seg(i === motifs.length - 1 ? ' et ' : ', ', 'txt'));
      segs.push(seg(withArticle(m.value), statusKind(m.status), 'motif'));
    });
    f.motif = { segs };
  }
  const etatAll = [...etat, ...negMotifs];
  if (etatAll.length) {
    const segs = [];
    etatAll.forEach((e, i) => { if (i) segs.push(seg(', ', 'txt')); segs.push(seg(e.value, e.status === 'neg' ? 'neg' : e.status === 'incertain' ? 'uncertain' : e.vital ? 'alert' : 'field', 'etat')); });
    f.etat = { segs };
  }
  if (ex.circ.length) {
    const c = ex.circ[0];
    const txt = c.mode === 'gerondif' ? c.value : (c.status === 'incertain' ? `suite à ${c.value} non confirmée` : `suite à ${c.value}`);
    f.circ = F(seg(txt, statusKind(c.status), 'circ'));
  }
  if (ex.quand) f.quand = F(seg(ex.quand.value, 'field', 'quand'));
  if (ex.lieux.length) {
    const segs = [];
    ex.lieux.forEach((l, i) => { if (i) segs.push(seg(', ', 'txt')); segs.push(seg(l.value, statusKind(l.status), 'lieu')); });
    f.lieu = { segs };
  }
  const dv = ex.devenir || ex.bilan;
  if (ex.bilan && ex.devenir && ex.devenir.value !== ex.bilan.value) {
    f.devenir = F(seg(ex.bilan.value, 'field', 'devenir'), seg(', ', 'txt'), seg(sexe?.value === 'femme' && ex.devenir.fem ? ex.devenir.fem : ex.devenir.value, 'field', 'devenir'));
  } else if (dv) f.devenir = F(seg(dv.fem && sexe?.value === 'femme' ? dv.fem : dv.fem && !sexe ? 'victime ' + dv.fem : dv.value, 'field', 'devenir'));
  if (/après (?:recherche|l'avoir cherchée?|avoir cherché)|on (?:l'a|a) (?:retrouvé|trouvé) la victime|on l'a retrouvée?/.test(ctx.lower)) f.apres_recherche = F(seg('après recherche', 'field'));

  if (ex.gestes.length) {
    const segs = []; ex.gestes.forEach((g, i) => { if (i) segs.push(seg(', ', 'txt')); segs.push(seg(g.value, 'field', 'gestes')); });
    f.gestes = { segs };
  }
  if (ex.moyens.length) {
    const list = ex.moyens.map(renderMoyen);
    const uniq = [...new Set(list)];
    const segs = [];
    uniq.forEach((m, i) => { if (i) segs.push(seg(i === uniq.length - 1 ? ' et ' : ', ', 'txt')); segs.push(seg(m, 'field', 'moyens')); });
    f.moyens = { segs };
  }
  if (ex.motifDemande) f.motif_demande = F(seg(ex.motifDemande.value, 'field', 'motif_demande'));
  if (ex.hopital && ex.hopital.value) f.hopital = F(seg(ex.hopital.value, 'field', 'hopital'));

  // origine / destination de déplacement
  const d = ex.destinations.find((x) => !ex.hopital || !x.value.toLowerCase().includes((ex.hopital.nom || '###').toLowerCase()));
  if (d) f.destination = F(seg(d.value, 'field', 'destination'));
  const orig = /quitte(?:r|ons)? (?:le |la |l'|notre |son )?(local|poste(?: de secours)?|emplacement|base|hôpital|dps|lieu|lieux|intervention)/.exec(ctx.lower);
  if (orig) {
    const o = orig[1];
    const v = o === 'local' ? 'son local' : /^poste/.test(o) ? 'son poste de secours' : o === 'emplacement' ? 'son emplacement' : o === 'base' ? 'sa base'
      : o === 'hôpital' ? "l'hôpital" : o === 'dps' ? 'son DPS' : 'les lieux de l\'intervention';
    f.origine = F(seg(v, 'field', 'origine'));
  }
  if (ex.ecoute) f.ecoute = F(seg("prend l'écoute,", 'field'));
  if (ctx.dps) f.dps = F(seg(ctx.dps, 'field', 'dps'));
  if (ex.canal) f.canal = F(seg(ex.canal.value, 'field', 'canal'));
  if (ex.reception) f.reception = F(seg(ex.reception.value, 'field', 'reception'));
  if (ex.ambiance) f.ambiance = F(seg(ex.ambiance.value, 'field', 'ambiance'));
  if (ex.roles.autre) f.autre = F(seg(indicatifForms(ex.roles.autre.value).subj, 'call', 'autre'));
  if (ex.raisonIndispo) f.raison_indispo = F(seg(ex.raisonIndispo.value, 'field'));
  if (ex.blesses) f.blesses = F(seg(ex.blesses.value, statusKind(ex.blesses.status), 'blesses'));
  if (ctx.adresseAir) f.adresse_air = F(seg(ctx.adresseAir, 'call'));
  return f;
}

// Texte libre (renseignement, urgence sans victime) : transcription nettoyée, horaires au format radio
function freeText(norm, ex) {
  let t = norm.text
    .replace(/\b(?:message\s+)?(?:urgent[\s,]*){1,3}/gi, '')
    .replace(/^(?:message (?:de renseignement|pour|à) [^,]+,\s*)/i, '')
    .replace(/\b(?:je voudrais|je veux|il faut) (?:dire|passer|faire passer|signaler|informer) (?:que|à [^,]+ que)\s*/i, 'je vous informe que ')
    .trim();
  for (const tm of ex.times) t = t.replace(new RegExp(tm.raw.replace(/\s/g, '\\s?'), 'i'), tm.hhmm);
  t = t.replace(/^[,.;\s]+|[,.;\s]+$/g, '');
  return t;
}

const QUESTIONS = {
  sexe: { q: 'Homme ou femme ?', quick: [['Femme', 'une femme'], ['Homme', 'un homme'], ['Enfant', 'un enfant']] },
  age: { q: 'Quel âge approximatif ?', quick: [['~10', 'une dizaine d\'années'], ['~20', 'une vingtaine d\'années'], ['~30', 'une trentaine d\'années'], ['~40', 'une quarantaine d\'années'], ['~50', 'une cinquantaine d\'années'], ['~60', 'une soixantaine d\'années'], ['~70', 'environ 70 ans'], ['~80', 'environ 80 ans'], ['Inconnu', 'âge inconnu']] },
  uv: { q: 'Urgence vitale ?', quick: [['Pas d\'urgence vitale', 'pas d\'urgence vitale'], ['Urgence vitale', 'urgence vitale'], ['À confirmer', 'urgence vitale à confirmer']] },
  motif: { q: 'Quel motif ? (malaise, douleur, traumatisme…)', quick: [['Malaise', 'malaise'], ['Céphalées', 'maux de tête'], ['Douleur thoracique', 'douleur thoracique'], ['Alcoolisation', 'alcoolisation']] },
  lieu: { q: 'Quelle localisation ?', quick: [] },
  moyens: { q: 'Quel moyen demandes-tu ?', quick: [['Chaise', 'je demande une chaise'], ['Brancard', 'je demande un brancard'], ['Plan dur', 'je demande un plan dur'], ['MID', 'je demande un MID'], ['Attelles', 'je demande un lot d\'attelles'], ['DAE', 'je demande un DAE'], ['Oxygène', 'je demande de l\'oxygène'], ['Équipe médicale', 'je demande une équipe médicale'], ['Renfort brancardage', 'je demande un renfort brancardage']] },
  motif_demande: { q: 'Pour quel motif ?', quick: [['Brancardage', 'pour brancardage d\'une personne blessée'], ['Victime traumatisée', 'pour une victime traumatisée']] },
  hopital: { q: 'Quel hôpital ?', quick: [['Tenon', 'hôpital Tenon'], ['Saint-Antoine', 'hôpital Saint-Antoine'], ['Pitié', 'hôpital Pitié-Salpêtrière'], ['Lariboisière', 'hôpital Lariboisière'], ['Bichat', 'hôpital Bichat'], ['Cochin', 'hôpital Cochin'], ['HEGP', 'hôpital Georges-Pompidou']] },
  canal: { q: 'Quel canal ?', quick: CANAUX.slice(0, 9).map((c) => [`${c.n} · ${c.nom}`, `canal ${c.n}`]) },
  reception: { q: 'Comment le reçois-tu ?', quick: [['Fort et clair', 'fort et clair'], ['Faible', 'faible'], ['Hachuré', 'hachuré'], ['Non reçu', 'non reçu']] },
  ambiance: { q: 'Quelle ambiance ?', quick: [['Calme', 'foule calme'], ['Agitée', 'foule agitée'], ['Mouvementée', 'foule mouvementée'], ['Fluide', 'fluide'], ['Dense', 'dense']] },
  devenir: { q: 'Quel devenir pour la victime ?', quick: [['Bilan en cours', 'bilan en cours'], ['LSP', 'laissé sur place'], ['Transfert PSA', 'transfert PSA'], ['Évacuation', 'évacuation vers l\'hôpital']] },
  autre: { q: 'Avec quel indicatif veux-tu converser ?', quick: [] },
  dest: { q: 'Quel destinataire ? (à régler dans les paramètres)', quick: [['VECTRA Seine', 'message à VECTRA Seine'], ['Régulation SAMU', 'message à Régulation SAMU'], ['CDD', 'message au CDD']] },
  emet: { q: 'Quel est ton indicatif ? (à régler dans les paramètres)', quick: [] },
  destination: { q: 'Vers où faites-vous route ?', quick: [['Local', 'vers le local'], ['Poste', 'vers le poste']] },
  motif_depart: { q: 'Pour quel motif ?', quick: [['Personne malade', 'pour une personne malade'], ['Personne blessée', 'pour une personne blessée'], ['Malaise', 'pour un malaise']] },
};

// ------------------------------------------------------------------ génération
export function generate(typeId, norm, ex, settings, extraWarnings = []) {
  const type = TYPES[typeId];
  const warnings = [...extraWarnings];
  const notes = [];
  const lower = norm.lower;

  // Indicatifs : configuration, remplacés temporairement par la dictée
  let emet = settings.emet || '';
  let dest = settings.dest || '';
  if (ex.roles.emet && ex.roles.emet.value !== emet) {
    if (emet) warnings.push({ kind: 'override', text: `Émetteur dicté « ${ex.roles.emet.value} » utilisé à la place de « ${emet} » (configuration).` });
    emet = ex.roles.emet.value;
  }
  if (ex.roles.dest && ex.roles.dest.value !== dest && ex.roles.dest.value !== emet) {
    if (dest) warnings.push({ kind: 'override', text: `Destinataire dicté « ${ex.roles.dest.value} » utilisé à la place de « ${dest} » (configuration).` });
    dest = ex.roles.dest.value;
  }
  const ctx = { emet, dest, lower, dps: settings.dispositif || '' };
  if (typeId === 'debut_maraude') {
    const m = /(régulation samu|bonsoir à tous|bonjour à tous)/.exec(lower);
    if (m) ctx.adresseAir = m[1] === 'régulation samu' ? 'Régulation SAMU' : m[1].charAt(0).toUpperCase() + m[1].slice(1);
  }
  const fields = buildFields(type, ex, ctx);

  // champs requis effectifs
  const required = new Set(type.requis);
  required.add('Emet'); required.add('emetArt'); required.add('deEmet'); required.add('emet');
  if (type.mode !== 'air' || typeId === 'depart_intervention') { required.add('dest'); required.add('deDest'); }
  if (typeId === 'depart_deplacement' || typeId === 'fin_poste' || typeId === 'fin_maraude' || typeId === 'retour_dps') {
    if (!fields.origine) fields.origine = F(seg(typeId === 'retour_dps' ? "l'hôpital" : typeId === 'fin_poste' ? '' : 'son emplacement', 'txt'));
    if (typeId === 'fin_poste') delete fields.origine;
    required.add('destination');
    if (!fields.destination && (typeId === 'fin_poste' || typeId === 'fin_maraude')) fields.destination = F(seg('son local', 'txt'));
    if (fields.destination && fields.destination.segs[0].text === 'son DPS' && ctx.dps) fields.destination.segs[0].text = `son DPS ${ctx.dps}`;
    if (!fields.destination && typeId === 'retour_dps') fields.destination = F(seg(ctx.dps ? `son DPS ${ctx.dps}` : 'son DPS', ctx.dps ? 'field' : 'txt'));
  }
  if (typeId === 'depart_hopital' || typeId === 'arrivee_hopital') {
    if (ex.hopital && ex.hopital.generic) warnings.push({ kind: 'missing', text: 'Hôpital non nommé dans la dictée.' });
  }
  if (typeId === 'devenir_victime' && ex.times.length) fields.heure_collation = null; // l'heure vient du correspondant
  if (typeId === 'depart_intervention' || typeId === 'collation_ordre' || typeId === 'indisponibilite' || typeId === 'presentation_spontanee' || typeId === 'confirmation_appel' || typeId === 'presentation_lieu') {
    if (!fields.lieu && ex.lieuxLoose.length) {
      const segs = []; ex.lieuxLoose.forEach((l, i) => { if (i) segs.push(seg(', ', 'txt')); segs.push(seg(l.value, statusKind(l.status), 'lieu')); });
      fields.lieu = { segs };
    }
    if (fields.motif) {
      // « pour une personne malade » : motif tel que dicté
    } else {
      const pm = /\bpour\s+((?:une?|la|le|des)\s+(?:personne|victime|homme|femme|dame|monsieur|enfant|jeune)[^,.;]*?|un malaise[^,.;]*?|une chute[^,.;]*?|un accident[^,.;]*?|une rixe[^,.;]*?|une? blessée?[^,.;]*?)(?=$|[,.;]|\s+est-ce)/.exec(lower);
      if (pm) fields.motif = F(seg(norm.text.substr(pm.index + pm[0].indexOf(pm[1]), pm[1].length), 'field', 'motif'));
    }
    if (fields.motif && fields.motif.segs.length === 1 && !/^(un|une|des|la|le)\b/.test(fields.motif.segs[0].text)) fields.motif.segs[0].text = withArticle(fields.motif.segs[0].text);
  }
  if (typeId === 'renseignement' || typeId === 'retard_circulation' || typeId === 'accident_vehicule' || typeId === 'message_urgent') {
    const victim = fields.victime && (ex.sexe || ex.age);
    if (typeId === 'message_urgent' && victim) { /* corps structuré */ }
    else if (typeId === 'renseignement' || typeId === 'message_urgent') {
      const t = freeText(norm, ex);
      if (t) { fields.renseignement = F(seg(t, 'free', 'renseignement')); warnings.push({ kind: 'free', text: 'Message libre : reformulation minimale de ta dictée. Vérifie la concision avant de transmettre.' }); }
      if (typeId === 'message_urgent') {
        for (const k of ['victime', 'uv', 'etat', 'motif', 'circ', 'lieu', 'gestes', 'moyens']) delete fields[k];
      }
    }
  }
  if (typeId === 'divers') {
    let formule = null;
    const m1 = /répète(?:z|r)? tout (avant|après) ([^,.;]+)/.exec(lower);
    if (/annule(?:z|r)? (?:la )?transmission/.test(lower)) formule = 'Annulez transmission.';
    else if (m1) formule = `Répétez tout ${m1[1]} ${norm.text.substr(m1.index + m1[0].indexOf(m1[2]), m1[2].length)}.`;
    else if (/téléphone|\btph\b/.test(lower)) formule = 'Je vous contacte par TPH.';
    else if (/silence sauf urgence/.test(lower)) { formule = 'À toutes les stations, silence sauf urgence.'; warnings.push({ kind: 'info', text: 'Formule réservée au commandement (VECTRA Seine).' }); }
    if (formule) fields.formule = F(seg(formule, 'field', 'formule'));
    if (/annule|répète/.test(lower) && dest && emet) fields.formule.segs.unshift(seg(`${indicatifForms(dest).ind} ${indicatifForms(emet).de}, `, 'call'));
  }

  // corps composé (prise en charge, urgent)
  if (type.corps) {
    if (typeId === 'prise_en_charge' && ex.moyens.length && fields.moyens) {
      const d = [seg('je demande ', 'txt'), ...fields.moyens.segs];
      fields.demande = { segs: d };
    }
    const r = render(parse(type.corps), fields, required);
    fields.corps = { segs: r.segs };
  }

  // rendu des prises de parole
  const turns = type.tours.map((t) => {
    if (typeId === 'essai_radio' && t.role === 'fin') {
      const rec = fields.reception ? fields.reception.segs : [seg('fort et clair', 'uncertain', 'reception')];
      const segs = cleanup([...(fields.dest?.segs || [seg('[destinataire ?]', 'missing', 'dest')]), seg(' ', 'txt'), ...(fields.deEmet?.segs || [seg('[de mon indicatif ?]', 'missing', 'emet')]), seg(', ', 'txt'), ...rec, seg(' également, terminé.', 'txt')]);
      return { who: 'moi', role: 'fin', segs, text: segs.map((s) => s.text).join('') };
    }
    const r = render(parse(t.tpl), fields, t.who === 'moi' ? required : new Set());
    const segs = t.who === 'moi' ? cleanup(r.segs) : r.segs.map((s) => ({ ...s, kind: s.kind === 'missing' ? 'txt' : s.kind }));
    return { who: t.who, role: t.role, segs, text: segs.map((s) => s.text).join('').replace(/\s{2,}/g, ' ').trim() };
  }).filter((t) => t.text && !/^\[.*\]$/.test(t.text) || t.who === 'moi');

  // questions pour les champs requis manquants
  const missing = new Set();
  for (const t of turns) for (const s of t.segs) if (s.kind === 'missing' && s.slot) missing.add(s.slot);
  const questions = [];
  for (const slot of missing) {
    let key = slot;
    if (['emetArt', 'Emet', 'deEmet'].includes(slot)) key = 'emet';
    if (slot === 'deDest') key = 'dest';
    if (slot === 'motif' && (typeId === 'depart_intervention' || typeId === 'collation_ordre' || typeId === 'indisponibilite')) key = 'motif_depart';
    if (QUESTIONS[key] && !questions.some((q) => q.slot === key)) questions.push({ slot: key, ...QUESTIONS[key] });
  }

  // notes documentaires
  if (type.notes) notes.push(...type.notes);
  if (type.nonDocumente) warnings.push({ kind: 'nondoc', text: type.nonDocumente });
  if (ex.canal && ex.canal.num) {
    const c = CANAUX.find((x) => x.n === ex.canal.num);
    if (c) notes.push(`Canal ${c.n} = ${c.nom} (${c.type}).`);
  }
  for (const tm of ex.times) notes.push(`Horaire ${tm.raw} → « ${tm.hhmm} », se dit « ${spokenTime(tm.hhmm)} ».`);
  if (dest && !isCommandement(dest) && type.mode === 'conv' && typeId !== 'essai_radio') {
    notes.push(`« ${dest} » n'est pas un indicatif de commandement : en réseau dirigé, demander d'abord l'autorisation de converser.`);
  }
  if (/\bvl\b/i.test(emet) && (typeId === 'depart_hopital' || /évacu|transport/.test(lower) && ex.sexe)) {
    warnings.push({ kind: 'info', text: 'Rappel : les VL ne sont pas des moyens d\'évacuation (pas de prise en charge de victime à bord).' });
  }

  return { typeId, label: type.label, mode: type.mode, turns, questions, warnings, notes, sources: type.sources, fields, emet, dest };
}
