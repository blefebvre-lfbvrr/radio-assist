// Pipeline complet : transcription → message radio.
// 1 transcription (hors moteur) · 2 extraction · 3 intention · 4 type
// 5 règles · 6 génération · 7 fidélité · 8 présentation (UI)

import { normalize } from './normalize.js';
import { extract } from './extract.js';
import { classify, explicitUrgent } from './intent.js';
import { generate } from './generate.js';
import { checkFidelity } from './fidelity.js';
import { TYPES } from '../data/referentiel.js';

const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

export function processTranscript(transcript, settings = {}, opts = {}) {
  const t0 = now();
  const norm = normalize(transcript);
  const ex = extract(norm);
  const { ranked, why } = classify(norm.lower, ex);
  const urgentAsked = explicitUrgent(norm.lower);

  let typeId = opts.forcedType || (urgentAsked ? 'message_urgent' : ranked.length ? ranked[0][0] : 'renseignement');
  if (!TYPES[typeId]) typeId = 'renseignement';
  const lowConfidence = !opts.forcedType && !urgentAsked && (!ranked.length || ranked[0][1] < 4 || (ranked[1] && ranked[0][1] - ranked[1][1] <= 1));

  const warnings = [];
  for (const n of ex.notes) warnings.push({ kind: n.kind, text: n.text });
  const removed = norm.log.filter((l) => l.kind === 'nominatif' || l.kind === 'telephone');
  if (removed.length) warnings.push({ kind: 'nominatif', text: `Données nominatives retirées du message (${removed.map((r) => r.kind === 'telephone' ? 'numéro de téléphone' : 'nom').join(', ')}). Règle : indicatifs, jamais de nom.` });
  const fixes = norm.log.filter((l) => l.kind === 'indicatif');
  if (fixes.length) warnings.push({ kind: 'indicatif', text: `Indicatif reconnu et corrigé : ${fixes.map((f) => f.text).join(' ; ')}. À vérifier.` });
  if (ex.sexe && ex.sexe.status === 'incertain') warnings.push({ kind: 'incertain', text: `Sexe déduit du pronom « ${ex.sexe.evidence} » : à confirmer.` });
  for (const e of ex.etat) if (e.status === 'incertain') warnings.push({ kind: 'incertain', text: `Information incertaine conservée : « ${e.evidence} ».` });
  if (lowConfidence && norm.text) warnings.push({ kind: 'type', text: 'Type de message déduit avec une confiance faible : vérifie-le ou change-le.' });

  const result = generate(typeId, norm, ex, settings, warnings);

  // Suggestion (jamais automatique) de passer en message URGENT
  const suggestions = [];
  const vital = ex.etat.some((e) => e.vital) || (ex.uv && ex.uv.key === 'oui') || /équipe en danger|on est en danger|on se fait agresser|agression de l'équipe/.test(norm.lower);
  if (vital && typeId !== 'message_urgent') {
    suggestions.push({ id: 'urgent', label: 'Passer en message URGENT', text: 'Détresse vitale ou danger dicté : le mémo prévoit un message URGENT (priorité sur le réseau). À toi de décider.' });
  }

  const fidelity = checkFidelity(result, norm, ex, settings, norm.log);
  const alternatives = ranked.filter(([id]) => id !== typeId).slice(0, 4).map(([id, s]) => ({ id, label: TYPES[id]?.label, score: s }));

  return {
    ...result,
    transcript, cleaned: norm.text, extracted: summarize(ex), intentWhy: why[typeId] || [],
    alternatives, suggestions, fidelity, lowConfidence,
    ms: Math.round((now() - t0) * 10) / 10,
  };
}

function summarize(ex) {
  const v = (x) => (x ? { value: x.value, status: x.status || 'ok', evidence: x.evidence } : null);
  return {
    sexe: v(ex.sexe), age: v(ex.age), uv: v(ex.uv),
    etat: ex.etat.map(v), motifs: ex.motifs.map(v), circonstances: ex.circ.map(v), quand: v(ex.quand),
    bilan: v(ex.bilan), devenir: v(ex.devenir), gestes: ex.gestes.map(v),
    moyens: ex.moyens.map((m) => ({ value: m.label, qty: m.qty, evidence: m.evidence })), motifDemande: v(ex.motifDemande),
    lieux: ex.lieux.map(v), hopital: v(ex.hopital), destinations: ex.destinations.map((d) => ({ value: d.value, evidence: d.evidence })),
    canal: v(ex.canal), reception: v(ex.reception), ambiance: v(ex.ambiance),
    emetDicte: ex.roles.emet?.value || null, destDicte: ex.roles.dest?.value || null, autre: ex.roles.autre?.value || null,
    horaires: ex.times.map((t) => t.hhmm),
  };
}

export { TYPES };
