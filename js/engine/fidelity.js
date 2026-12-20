// Étape 7 : contrôle de fidélité entre la transcription et le message généré.
// Vérifie que chaque élément factuel du message a une preuve dans la dictée.

const EVIDENCE = [
  // [terme dans le message, motif requis dans la dictée]
  [/pas d'urgence vitale/, /(pas|aucune|sans|ni|n'est pas|plus)[^.]{0,25}(urgence|détresse) vitale|pas d'uv|sans uv|pas de détresse/],
  [/(?<!pas d')urgence vitale(?! à confirmer)/, /(urgence|détresse) vitale|\buv\b/],
  [/urgence vitale à confirmer/, /(urgence|détresse) vitale/],
  [/\binconsciente?\b/, /inconscient|ne répond (plus|pas)|répond pas|aréactif|pas conscient/],
  [/(?<!in)\bconsciente?\b/, /\bconscient|pas inconscient/],
  [/arrêt cardio-respiratoire/, /arrêt cardi|\bacr\b/],
  [/ne respire pas/, /respire (pas|plus)|pas de respiration|absence de respiration/],
  [/perte de connaissance/, /perte de connaissance|\bpc\b|perdu connaissance|dans les pommes/],
  [/hémorragie/, /hémorragie|saigne (beaucoup|abondamment)|saignement abondant|pisse le sang/],
  [/traumatisme/, /trauma/],
  [/douleur/, /mal\b|douleur|douloureu/],
  [/torsion/, /tordu/],
  [/fracture/, /fractur|cassé/],
  [/malaise/, /malaise/],
  [/céphalées/, /céphal|mal à la tête|maux de tête|migraine/],
  [/chute/, /tomb|chut|glissé/],
  [/\bRCP\b/, /rcp|massage|masse|compressions|réanimation/],
  [/DAE posé/, /dae|défibrillateur/],
  [/brancardage/, /brancard|descendre|transporter|porter|évacuer|monter|déplacer|ramener|emmener|amener|relever|transférer/],
  [/bilan en cours/, /bilan/],
  [/laissée? sur place/, /lsp|laiss|sur place|propres moyens|repart/],
  [/équipe médicale/, /médic|médecin|smur|samu/],
  [/\bpolice\b/, /police|forces de l'ordre|gendarmerie/],
  [/alcoolisation/, /alcool|ivre|bu\b|éthyl/],
  [/hypoglycémie/, /hypo/],
  [/vomissements/, /vomi/],
];

export function checkFidelity(result, norm, ex, settings, removed) {
  const checks = [];
  const said = norm.lower;
  const msg = result.turns.filter((t) => t.who === 'moi').map((t) => t.segs.filter((s) => s.kind !== 'missing').map((s) => s.text).join('')).join(' \n ');
  const msgLow = msg.toLowerCase();

  // 1. chiffres : présents dans la dictée ou la configuration
  const allowed = new Set([...(said.match(/\d+/g) || []), ...((`${result.emet} ${result.dest} ${settings.dispositif || ''} ${settings.affectation || ''}`).match(/\d+/g) || [])]);
  for (const t of ex.times) allowed.add(t.hhmm);
  const nums = (msg.match(/\d+/g) || []).filter((n) => !allowed.has(n));
  checks.push({ id: 'chiffres', ok: nums.length === 0, label: 'Chiffres issus de la dictée', detail: nums.length ? `Non trouvés dans la dictée : ${nums.join(', ')}` : '' });

  // 2. termes médicaux et opérationnels : chacun doit avoir une preuve
  const unproven = [];
  for (const [term, proof] of EVIDENCE) {
    if (term.test(msg) && !proof.test(said)) unproven.push(msg.match(term)[0]);
  }
  checks.push({ id: 'preuves', ok: unproven.length === 0, label: 'Aucun fait ajouté', detail: unproven.length ? `Sans preuve dans la dictée : ${unproven.join(', ')}` : '' });

  // 3. négations conservées
  const negLost = [];
  if (ex.uv && ex.uv.status === 'neg' && result.fields.uv && !/pas d'urgence vitale/.test(msgLow) && /urgence vitale/.test(msgLow)) negLost.push('urgence vitale');
  for (const e of ex.etat) if (e.status === 'neg' && msgLow.includes(e.value.replace(/^(pas |sans |ne )/, '')) && !msgLow.includes(e.value)) negLost.push(e.value);
  if (!ex.uv && /(?<!\[)urgence vitale/.test(msgLow)) negLost.push('urgence vitale non dictée');
  checks.push({ id: 'negations', ok: negLost.length === 0, label: 'Négations et absences respectées', detail: negLost.join(', ') });

  // 4. incertitudes conservées
  const lostUnc = [];
  if (ex.age && ex.age.approx && !/aine d'années|environ|à \d+ ans/.test(msg)) lostUnc.push('âge approximatif');
  if (ex.uv && ex.uv.status === 'incertain' && !/à confirmer/.test(msgLow)) lostUnc.push('urgence vitale incertaine');
  checks.push({ id: 'incertitudes', ok: lostUnc.length === 0, label: 'Incertitudes conservées', detail: lostUnc.join(', ') });

  // 5. données nominatives absentes
  const leaked = (removed || []).filter((r) => r.kind === 'nominatif' || r.kind === 'telephone')
    .map((r) => r.text.replace(/^(?:elle|il) s'appelle\s+|^(?:son nom (?:c'est|est)|nommée?|prénommée?)\s+|^(?:madame|monsieur|mme|m\.|mademoiselle|mlle)\s+/i, ''))
    .filter((n) => n && msg.includes(n));
  checks.push({ id: 'nominatif', ok: leaked.length === 0, label: 'Aucune donnée nominative', detail: leaked.join(', ') });

  // 6. urgence : jamais déclenchée sans demande explicite
  const urgentOk = result.typeId !== 'message_urgent' || /\burgent\b|urgence urgence/.test(said);
  checks.push({ id: 'urgent', ok: urgentOk, label: 'Procédure urgente uniquement si demandée', detail: urgentOk ? '' : 'Message URGENT sans demande explicite' });

  return { ok: checks.every((c) => c.ok), checks };
}
