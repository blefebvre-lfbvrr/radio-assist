// Étapes 3 et 4 : intention de l'utilisateur et type de message radio.
// Classification par règles pondérées, explicable (chaque score cite ses indices).

const R = (re, w) => ({ re, w });

export const INTENT_RULES = {
  essai_radio: [R(/essai (?:radio|de transmission)|test radio|tester la radio|faire un essai|vérifier la radio/, 10)],
  reponse_essai: [R(/(?:je|on) (?:le |la |vous |les )?(?:reçois|reçoit|recevons|entends|entend)\b|me demande un essai|nous demande un essai|répondre à (?:l'|son )essai|on me fait un essai/, 9),
    R(/fort et clair|5 sur 5|cinq sur cinq|hachuré|non reçu/, 3)],
  bilan_ambiance: [R(/bilan d'ambiance|ambiance/, 9), R(/la foule|du monde|public|spectateurs/, 2), R(/\b(calme|agitée?|mouvementée?|fluide|dense)\b/, 2)],
  message_urgent: [R(/(?<!pas |non |pas très |pas trop )\burgent\b|message urgent|urgence urgence/, 50)],
  prise_en_charge: [R(/prise en charge|prend(?:s|re)? en charge|prenons en charge|on a une victime|j'ai une victime|je suis avec|on est avec|on s'occupe d'|nous avons une victime|une victime|le patient|la patiente/, 6),
    R(/\b(?:un|une) (?:homme|femme|dame|monsieur|enfant|bébé|jeune|garçon|fille|personne)\b/, 3),
    R(/\d+ ans\b|aine d'années|aine\b/, 2), R(/urgence vitale|détresse vitale/, 3), R(/bilan en cours|faire le bilan|le bilan/, 2),
    R(/douleur|mal (?:au|à la|aux)|trauma|malaise|chute|tombée?|céphalée|saigne|plaie|inconscient|conscient|arrêt cardi/, 2)],
  demande_moyens: [R(/je demande|il (?:me|nous) (?:faut|faudrait)|on a besoin|j'ai besoin|nous avons besoin|besoin d['e]|envoyez|envoie(?:r)? (?:nous|moi)|apportez|amenez|ramenez|il faudrait|j'aurais besoin|on voudrait|demande(?:r)? (?:un|une|des|du) |pouvez-vous (?:envoyer|amener)/, 8)],
  depart_hopital: [R(/(?:hôpital|urgences|chu|hosto|clinique)/, 3), R(/(?:on part|on quitte|direction|en route|fait route|on file|on y va|on démarre|départ|on emmène|évacuation|on évacue|transport)/, 3)],
  arrivee_hopital: [R(/(?:hôpital|urgences|chu|hosto|clinique)/, 3), R(/(?:on arrive|arrivés?|sommes arrivés|on est (?:à|aux|arrivés)|se présente|on se présente|sur place|devant les urgences)/, 4)],
  retour_dps: [R(/quitte(?:r|ons)? l'hôpital|on repart de l'hôpital|retour (?:vers|au|sur)|on rentre (?:au|sur)|on retourne (?:au|sur)/, 7)],
  arrivee_dps: [R(/(?:de retour|revenus?|on est rentrés?|arrivés?|on se présente|se présente) (?:au|à|sur) (?:notre |le |son )?(?:dps|dispositif|poste)/, 8)],
  debut_poste: [R(/début de poste|on (?:arrive|est arrivés?|est installés?|s'installe) (?:sur|à) (?:notre|le) poste|se présente à (?:son|notre) poste|prise de poste|on prend (?:notre|le) poste|on ouvre le poste/, 9)],
  fin_poste: [R(/fin de poste|on (?:quitte|lève|ferme|démonte) (?:le|notre) poste|levée? du poste|on rentre au local|retour au local|fin du dispositif/, 9)],
  debut_volante: [R(/(?:débute|commence|démarre) (?:la|sa|notre) volante|on part en volante|début de (?:la )?volante|on commence la volante/, 10)],
  debut_maraude: [R(/(?:début|débute|commence|démarre) (?:de |la |sa |notre )?maraude|on part en maraude/, 10)],
  fin_maraude: [R(/fin (?:de )?(?:la |notre )?maraude|termine (?:la |sa |notre )?maraude/, 10)],
  depart_deplacement: [R(/prend(?:s)? l'écoute|on quitte|quitte(?:ons)? (?:notre|son|l')?(?:emplacement|local|base|poste)|fait route vers|on (?:part|bouge|se déplace|file) (?:vers|au|à|en direction)|en route vers|direction /, 4)],
  depart_intervention: [R(/on part|on file|on y va|on est partis?|départ|partons|on fonce|on décale/, 3), R(/\bpour (?:une?|la|le|des) (?:personne|victime|homme|femme|dame|monsieur|enfant|malaise|blessé|accident|chute|rixe)/, 4)],
  collation_ordre: [R(/(?:vectra(?: seine)?|le pc|la régulation|le cdd|on|ils?) (?:nous |me )?(?:envoie|envoient|engage|engagent|demande d'aller|demandent d'aller)|on (?:nous|m') (?:a )?(?:envoyé|engagé|demandé d'aller)|on est engagés?|nous sommes engagés|on me demande d'aller|on nous demande d'aller|on vient de (?:nous|m') envoyer/, 14)],
  arrivee_intervention: [R(/on (?:est|arrive) sur (?:les lieux|place|l'intervention|zone)|arrivés? sur (?:les lieux|place|l'intervention)|on se présente sur (?:les lieux|l'intervention)|on vient d'arriver|on est arrivés?\b(?!.*hôpital)/, 8)],
  presentation_lieu: [R(/(?:on se présente|se présente|on arrive|on est arrivés?) (?:au|à|en|devant|porte)/, 4)],
  confirmation_appel: [R(/confirmation d'(?:appel|adresse)|confirmer (?:l'appel|l'adresse)|vérifier l'adresse|demande(?:r)? confirmation/, 10)],
  victime_introuvable: [R(/introuvable|(?:on )?(?:ne )?trouve pas la victime|personne sur place|pas de victime|on ne trouve personne|victime non trouvée|on cherche la victime/, 10)],
  devenir_victime: [R(/\blsp\b|laissée? sur place|transfert|on (?:la |le )?(?:ramène|ramenons)|faisons route vers (?:le )?(?:psa|poste|infirmerie)|on (?:la|le) redescend|devenir|refus(?:e)? (?:de|le|la)|repart par/, 6)],
  disponibilite: [R(/\bdisponibles?\b|\bdispos?\b|de nouveau disponible|on est libres?/, 7)],
  indisponibilite: [R(/indisponibles?|indispo|faites partir|on (?:ne )?peut pas y aller|pas disponibles?|en panne|on est déjà engagé/, 9)],
  presentation_spontanee: [R(/présentation spontanée|on (?:se fait|est) interpell|des gens nous (?:arrêtent|interpellent)|on nous interpelle/, 10)],
  changement_canal: [R(/(?:changement de|change(?:r|ons)? de|passe(?:r|ons)? sur le|bascule(?:r|ons)? sur le|on passe en) canal|canal \d+|sur le canal/, 9)],
  autorisation_converser: [R(/converser|autorisation de (?:parler|converser|communiquer)|parler (?:avec|à) (?:le|la|l') ?(?:vps|volante|psa|infirmerie|vl|pam|pma)/, 10)],
  accident_vehicule: [R(/accident (?:avec|de) (?:notre|le|la) (?:véhicule|vps|vl|camion|voiture)|on a (?:eu )?(?:un )?accident|on s'est fait (?:percuter|accrocher|emboutir)|accrochage|on a accroché|on a tapé/, 15)],
  retard_circulation: [R(/bouchons?|embouteillages?|bloqués? dans (?:la circulation|les bouchons)|circulation (?:difficile|chargée|bloquée)|on va avoir du retard|on aura du retard|en retard/, 9)],
  renseignement: [R(/message de renseignement|\brenseignement\b|je vous informe|pour info(?:rmation)?|je voudrais signaler|à signaler/, 10)],
  divers: [R(/annule(?:z|r)? (?:la )?transmission|répète(?:z|r)? tout (?:avant|après)|(?:par|au) téléphone|\btph\b|silence sauf urgence/, 10)],
};

export function classify(lower, ex) {
  const scores = {};
  const why = {};
  for (const [type, rules] of Object.entries(INTENT_RULES)) {
    let s = 0; const w = [];
    for (const r of rules) { const m = r.re.exec(lower); if (m) { s += r.w; w.push(m[0]); } }
    if (s) { scores[type] = s; why[type] = w; }
  }
  // Renforts par les données extraites
  const victimData = [ex.sexe && ex.sexe.status !== 'incertain', ex.age, ex.uv, ex.motifs.length, ex.etat.length].filter(Boolean).length;
  if (victimData >= 2) scores.prise_en_charge = (scores.prise_en_charge || 0) + victimData * 2;
  if (ex.moyens.length && scores.demande_moyens) scores.demande_moyens += 3;
  if (ex.moyens.length && !scores.demande_moyens && /\b(?:une|un|des) (?:chaise|brancard|plan dur|mid|dae|attelle)/.test(lower) && ex.lieux.length) scores.demande_moyens = 6;
  if (ex.hopital) {
    if (!scores.arrivee_hopital || scores.depart_hopital >= scores.arrivee_hopital) scores.depart_hopital = (scores.depart_hopital || 0) + 3;
    else scores.arrivee_hopital += 3;
    if (scores.retour_dps && /quitte(?:r|ons)? l'hôpital|repart de l'hôpital/.test(lower)) scores.retour_dps += 10;
  } else {
    delete scores.depart_hopital; delete scores.arrivee_hopital;
  }
  if (ex.devenir) scores.devenir_victime = (scores.devenir_victime || 0) + 3;
  if (ex.canal) scores.changement_canal = (scores.changement_canal || 0) + 2;
  if (ex.ambiance && scores.bilan_ambiance) scores.bilan_ambiance += 3;
  if (ex.reception && /essai/.test(lower) && /(?:je|on) (?:le |la |vous )?(?:reçois|reçoit|entends)/.test(lower)) scores.reponse_essai = (scores.reponse_essai || 0) + 5;
  if (scores.reponse_essai && !scores.essai_radio) scores.reponse_essai += 2;
  if (scores.depart_intervention && ex.hopital && ex.hopital.value) delete scores.depart_intervention;
  if (scores.depart_intervention && !(ex.lieux.length || ex.motifs.length || /\bpour\b/.test(lower))) scores.depart_intervention = Math.min(scores.depart_intervention, 3);
  if (scores.collation_ordre) delete scores.depart_intervention;
  if (scores.arrivee_intervention && ex.hopital && ex.hopital.value) delete scores.arrivee_intervention;
  if (scores.disponibilite && scores.indisponibilite) delete scores.disponibilite;
  if (scores.arrivee_dps && scores.retour_dps && /de retour|revenus?|rentrés?|arrivés?/.test(lower) && !/quitte/.test(lower)) delete scores.retour_dps;
  if (scores.debut_maraude) delete scores.depart_deplacement;
  if (scores.fin_poste && scores.depart_deplacement) delete scores.depart_deplacement;
  if (scores.depart_hopital && scores.fin_poste && ex.hopital) delete scores.fin_poste;
  if (scores.depart_hopital && scores.depart_deplacement) delete scores.depart_deplacement;
  if (scores.retour_dps) { delete scores.depart_deplacement; if (!/quitte(?:r|ons)? l'hôpital|repart de l'hôpital/.test(lower)) delete scores.depart_hopital; else { delete scores.depart_hopital; delete scores.arrivee_hopital; } }
  if (scores.presentation_lieu && (scores.arrivee_hopital || scores.arrivee_dps || scores.arrivee_intervention || scores.debut_poste)) delete scores.presentation_lieu;
  if (scores.victime_introuvable) delete scores.depart_intervention;
  if (scores.debut_poste) { delete scores.arrivee_intervention; delete scores.presentation_lieu; }
  if (scores.accident_vehicule) { delete scores.prise_en_charge; }
  if (scores.essai_radio && scores.reponse_essai && /(?:me|nous) demande un essai|répondre/.test(lower)) delete scores.essai_radio;

  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  return { ranked, why };
}

export function explicitUrgent(lower) {
  return /(?<!pas |non |pas très |pas trop |pas si )\burgent\b|message urgent|urgence urgence/.test(lower);
}
