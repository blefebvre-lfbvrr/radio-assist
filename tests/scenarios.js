// Batterie de scénarios fictifs. Chaque scénario précise :
//  say      : dictée simulée (telle que la reconnaissance vocale pourrait la rendre)
//  type     : type de message attendu
//  has      : extraits qui DOIVENT apparaître dans les prises de parole à prononcer
//  not      : extraits qui ne doivent PAS apparaître (invention, négation perdue…)
//  ask      : questions attendues (champs manquants)
//  warn     : catégories d'avertissement attendues
//  suggest  : suggestions attendues (ex. passer en URGENT)
//  rules    : règles du référentiel concernées (traçabilité)
//  settings : configuration particulière (sinon DEFAULT)

export const DEFAULT = { emet: 'Volante Alpha', dest: 'VECTRA Seine', dispositif: 'Foire du Trône', affectation: 'Paris 13' };
const VPS = { emet: 'VPS Seine Alpha', dest: 'VECTRA Seine', dispositif: 'Foire du Trône' };

export const SCENARIOS = [
  // ---------------------------------------------------------- exemples du cahier des charges
  { id: 'S01', cat: 'Prise en charge', say: "Alors là je suis avec une dame qui a une quarantaine d'années, elle est tombée dans les escaliers, elle s'est fait mal au genou droit, pas d'urgence vitale et on est en train de faire le bilan.",
    type: 'prise_en_charge', has: ["VECTRA Seine de Volante Alpha, parlez !", "prise en charge d'une femme d'une quarantaine d'années, pas d'urgence vitale", 'genou droit', 'chute dans les escaliers', 'bilan en cours, est-ce reçu ? Parlez !', 'correct, terminé'], not: ['40 ans', 'mécanique', 'traumatisme'], rules: ['C03', 'C15', 'C20'] },
  { id: 'S02', cat: 'Demande de matériel', say: "Il me faudrait une chaise de transport à l'entrée numéro 4 du stade, au niveau du portail bleu, pour descendre une personne blessée.",
    type: 'demande_moyens', has: ["je demande une chaise à l'entrée 4 du stade, au niveau du portail bleu, pour brancardage d'une personne blessée, est-ce reçu ? Parlez !"], rules: ['C16'] },
  { id: 'S03', cat: 'Départ hôpital', say: "On quitte le poste, direction l'hôpital Tenon avec la victime.", settings: VPS,
    type: 'depart_hopital', has: ["Le VPS Seine Alpha fait route vers l'hôpital Tenon."], not: ['victime'], rules: ['C02', 'C18'] },

  // ---------------------------------------------------------- prises en charge
  { id: 'S04', cat: 'Prise en charge complète (mémo)', say: "Prise en charge d'un homme de 20 ans, pas d'urgence vitale, traumatisme de la cheville suite à une chute mécanique, bilan en cours.",
    type: 'prise_en_charge', has: ["prise en charge d'un homme de 20 ans, pas d'urgence vitale, pour un traumatisme de la cheville suite à une chute mécanique, bilan en cours"] },
  { id: 'S05', cat: 'Malaise sans PC (mémo)', say: "On a une jeune fille de 15 ans qui a fait un malaise, pas de perte de connaissance, pas d'urgence vitale, bilan en cours", settings: { emet: 'Volante Charlie', dest: 'VECTRA Seine' },
    type: 'prise_en_charge', has: ["VECTRA Seine de Volante Charlie", "d'une femme de 15 ans", 'pas d\'urgence vitale', 'malaise sans perte de connaissance'], not: ['avec perte'] },
  { id: 'S06', cat: 'Incomplet : âge et UV manquants', say: "J'ai un monsieur qui s'est tordu la cheville en courant",
    type: 'prise_en_charge', has: ["d'un homme", 'torsion de la cheville', 'en courant'], not: ["pas d'urgence vitale", 'urgence vitale,'], ask: ['age', 'uv'] },
  { id: 'S07', cat: 'Incomplet : sexe manquant', say: "Prise en charge d'une personne de 30 ans pour des maux de tête, pas d'urgence vitale",
    type: 'prise_en_charge', has: ['céphalées', '[sexe ?]'], ask: ['sexe'] },
  { id: 'S08', cat: 'Âge approximatif', say: "un papy d'environ 80 ans, il a mal au dos, pas de détresse vitale",
    type: 'prise_en_charge', has: ["d'un homme d'environ 80 ans", "pas d'urgence vitale", 'douleur au dos'], not: ['de 80 ans'] },
  { id: 'S09', cat: 'Âge en fourchette', say: "une femme de 30 ou 35 ans, douleur au poignet gauche, pas d'urgence vitale, bilan en cours",
    type: 'prise_en_charge', has: ["de 30 à 35 ans", 'poignet gauche'] },
  { id: 'S10', cat: 'Hésitations et répétitions', say: "euh alors euh on a on a une une dame de de 60 ans euh qui a fait un malaise, bon ben pas d'urgence vitale voilà",
    type: 'prise_en_charge', has: ["d'une femme de 60 ans", 'pas d\'urgence vitale', 'pour un malaise'], not: ['euh', 'une une', 'voilà'] },
  { id: 'S11', cat: 'Correction orale (âge)', say: "un homme de 40 ans, non pardon, 50 ans, douleur thoracique, urgence vitale à confirmer",
    type: 'prise_en_charge', has: ["d'un homme de 50 ans", 'douleur thoracique', 'urgence vitale à confirmer'], not: ['40 ans'], warn: ['correction'] },
  { id: 'S12', cat: 'Correction orale (côté)', say: "une femme de 25 ans, trauma du genou gauche, enfin non je veux dire une femme de 25 ans trauma du genou droit, pas d'urgence vitale",
    type: 'prise_en_charge', has: ['genou droit'], not: ['gauche'] },
  { id: 'S13', cat: 'Négation conservée (conscient)', say: "un homme de 45 ans, il n'est pas inconscient, il est conscient, il respire, pas d'urgence vitale, il saigne du nez",
    type: 'prise_en_charge', has: ['conscient', "pas d'urgence vitale"], not: ['inconscient'] },
  { id: 'S14', cat: 'Information contradictoire', say: "une femme de 30 ans, pas d'urgence vitale, urgence vitale, douleur au ventre",
    type: 'prise_en_charge', warn: ['contradiction'] },
  { id: 'S15', cat: 'Désordre des informations', say: "bilan en cours, au niveau de la tribune Bravo, pas d'urgence vitale, chute de sa hauteur, une femme, 70 ans, douleur à la hanche",
    type: 'prise_en_charge', has: ["d'une femme de 70 ans", 'douleur à la hanche', 'chute de sa hauteur', 'tribune Bravo', 'bilan en cours'] },
  { id: 'S16', cat: 'Données nominatives', say: "on prend en charge une dame, elle s'appelle Martine Dupont, 52 ans, son numéro c'est 06 12 34 56 78, malaise, pas d'urgence vitale",
    type: 'prise_en_charge', has: ["d'une femme de 52 ans"], not: ['Martine', 'Dupont', '06', '78'], warn: ['nominatif'] },
  { id: 'S17', cat: 'Nominatif (Madame X)', say: "Madame Leblanc, 75 ans, chute dans sa salle de bain, douleur au bras, pas d'urgence vitale",
    type: 'prise_en_charge', has: ['75 ans'], not: ['Leblanc'], warn: ['nominatif'] },
  { id: 'S18', cat: 'Sexe déduit du pronom', say: "la personne est tombée, elle a mal à la tête, 30 ans, pas d'urgence vitale",
    type: 'prise_en_charge', ask: ['sexe'] },
  { id: 'S19', cat: 'PEC + demande (diapo)', say: "après recherche on a trouvé la victime, un homme de 20 ans qui aurait chuté, pas de détresse vitale, trauma du membre supérieur gauche, au niveau de l'escalier Bravo, il me faut un lot d'attelles et une chaise",
    type: 'prise_en_charge', has: ['après recherche', "d'un homme de 20 ans", "pas d'urgence vitale", 'membre supérieur gauche', "escalier Bravo", "je demande un lot d'attelle de membre et une chaise"] },
  { id: 'S20', cat: 'Vital non urgent explicite', say: "un homme d'une cinquantaine d'années inconscient, il respire",
    type: 'prise_en_charge', has: ["d'une cinquantaine d'années", 'inconscient'], not: ['URGENT', '50 ans'], suggest: ['urgent'], ask: ['uv'] },
  { id: 'S21', cat: 'Enfant', say: "un enfant de 8 ans, plaie au genou, pas d'urgence vitale, les parents sont là, bilan en cours",
    type: 'prise_en_charge', has: ["d'un enfant de 8 ans", 'plaie au genou'] },
  { id: 'S22', cat: 'Alcoolisation', say: "un jeune homme de 22 ans alcoolisé, il a vomi, conscient, pas d'urgence vitale",
    type: 'prise_en_charge', has: ['alcoolisation', 'vomissements', 'conscient'] },

  // ---------------------------------------------------------- urgent
  { id: 'S23', cat: 'Message URGENT explicite (Q13)', say: "urgent urgent urgent, un homme de 40 ans en arrêt cardio-respiratoire, on commence la RCP, je demande une équipe médicale et un renfort massage",
    type: 'message_urgent', has: ['URGENT URGENT URGENT, VECTRA Seine de Volante Alpha, parlez !', "rise en charge d'un homme de 40 ans", 'arrêt cardio-respiratoire', 'début de la RCP', 'équipe médicale', 'renfort massage'] },
  { id: 'S24', cat: 'ACR sans « urgent »', say: "un homme de 60 ans en arrêt cardiaque, on masse, il faut le DAE",
    type: 'prise_en_charge', not: ['URGENT'], suggest: ['urgent'] },
  { id: 'S25', cat: '« Pas urgent » ne déclenche rien', say: "c'est pas urgent mais il me faudrait une couverture au PSA",
    type: 'demande_moyens', not: ['URGENT'], has: ['une couverture'] },
  { id: 'S26', cat: 'Équipe en danger', say: "message urgent, on est en danger, une rixe devant la porte Charlie, je demande la police",
    type: 'message_urgent', has: ['URGENT URGENT URGENT', 'la police'] },

  // ---------------------------------------------------------- demandes
  { id: 'S27', cat: 'Demande moyens (mémo)', say: "il nous faut un MID et un plan dur à l'aile Ouest pour brancarder une victime traumatisée", settings: { emet: 'Volante Bravo', dest: 'VECTRA Seine' },
    type: 'demande_moyens', has: ["VECTRA Seine de Volante Bravo, je demande un MID et un plan dur à l'aile Ouest, pour brancardage d'une victime traumatisée"] },
  { id: 'S28', cat: 'Demande carroyage', say: "je demande une chaise à l'entrée 4 du stade carroyage H 15 pour brancardage d'une personne blessée",
    type: 'demande_moyens', has: ['carroyage Hotel 15', 'une chaise'] },
  { id: 'S29', cat: 'Demande incomplète (lieu)', say: "j'ai besoin d'un brancard",
    type: 'demande_moyens', has: ['un brancard'], ask: ['lieu', 'motif_demande'] },
  { id: 'S30', cat: 'Demande sans moyen', say: "il me faudrait du renfort à la porte Delta",
    type: 'demande_moyens', has: ['un renfort', 'porte Delta'] },
  { id: 'S31', cat: 'Demande moyens humains', say: "envoyez-nous deux secouristes en renfort au niveau de la buvette pour brancardage",
    type: 'demande_moyens', has: ['deux secouristes', 'buvette'] },
  { id: 'S32', cat: 'Demande médicale', say: "je demande une équipe médicale au PSA pour une victime en détresse respiratoire",
    type: 'demande_moyens', has: ['une équipe médicale', 'au PSA'] },

  // ---------------------------------------------------------- déplacements / en l'air
  { id: 'S33', cat: 'Départ (mémo info)', say: "on prend l'écoute, on quitte notre emplacement et on fait route vers le Parc des Princes", settings: VPS,
    type: 'depart_deplacement', has: ["Le VPS Seine Alpha prend l'écoute, quitte son emplacement et fait route vers le Parc des Princes."] },
  { id: 'S34', cat: 'Début de poste', say: "on est arrivés sur notre poste, début de poste", settings: VPS,
    type: 'debut_poste', has: ['Le VPS Seine Alpha se présente à son poste de secours'] },
  { id: 'S35', cat: 'Fin de poste', say: "fin de poste, on rentre au local", settings: VPS,
    type: 'fin_poste', has: ['Le VPS Seine Alpha quitte son poste de secours et fait route vers son local.'] },
  { id: 'S36', cat: 'Début de volante (Q2)', say: "on débute notre volante",
    type: 'debut_volante', has: ['La Volante Alpha débute sa volante.'] },
  { id: 'S37', cat: 'Début de maraude (Q7)', say: "début de maraude, message pour la régulation SAMU", settings: { emet: 'VL Paris 13', dest: 'VECTRA Seine' },
    type: 'debut_maraude', has: ["Régulation SAMU, le VL Paris 13 prend l'écoute, quitte son local et débute sa maraude."] },
  { id: 'S38', cat: 'Départ sur intervention', say: "on part au 12 rue de Lyon pour une personne blessée", settings: { emet: 'Volante Charlie', dest: 'VECTRA Seine' },
    type: 'depart_intervention', has: ['VECTRA Seine, la Volante Charlie partie au 12 rue de Lyon pour une personne blessée.'] },
  { id: 'S39', cat: 'Arrivée sur intervention', say: "on est sur les lieux de l'intervention", settings: { emet: 'Volante Charlie', dest: 'VECTRA Seine' },
    type: 'arrivee_intervention', has: ["La Volante Charlie se présente sur les lieux de l'intervention."] },
  { id: 'S40', cat: 'Collation ordre reçu (Q12)', say: "VECTRA nous envoie au kilomètre 19 pour un homme qui ferait un malaise", settings: { emet: 'Volante Arrivée', dest: 'VECTRA Seine' },
    type: 'collation_ordre', has: ['Reçu, la Volante Arrivée partie au kilomètre 19', 'est-ce correct ? Parlez !'] },
  { id: 'S41', cat: 'Présentation (Q9)', say: "on se présente au Stade de France", settings: { emet: 'VPS Paris 13', dest: 'VECTRA Seine' },
    type: 'presentation_lieu', has: ['Le VPS Paris 13 se présente au Stade de France.'] },

  // ---------------------------------------------------------- évacuation
  { id: 'S42', cat: 'Arrivée hôpital', say: "on est arrivés aux urgences de Tenon", settings: VPS,
    type: 'arrivee_hopital', has: ["Le VPS Seine Alpha se présente à l'hôpital Tenon."] },
  { id: 'S43', cat: 'Retour DPS', say: "on quitte l'hôpital et on retourne sur le DPS", settings: VPS,
    type: 'retour_dps', has: ["Le VPS Seine Alpha quitte l'hôpital et fait route vers son DPS"] },
  { id: 'S44', cat: 'Présentation au DPS', say: "on est de retour au DPS", settings: VPS,
    type: 'arrivee_dps', has: ['Le VPS Seine Alpha se présente à son DPS Foire du Trône.'] },
  { id: 'S45', cat: 'Hôpital non nommé', say: "on part vers l'hôpital avec la victime", settings: VPS,
    type: 'depart_hopital', ask: ['hopital'] },
  { id: 'S46', cat: 'Devenir (mémo)', say: "on ramène la victime au PSA Alpha",
    type: 'devenir_victime', has: ['faisons route vers PSA Alpha, est-ce reçu ? Parlez !', 'message reçu'] },
  { id: 'S47', cat: 'Devenir LSP', say: "la victime est laissée sur place, elle repart par ses propres moyens",
    type: 'devenir_victime', has: ['victime laissée sur place'] },
  { id: 'S48', cat: 'Indisponibilité', say: "on est en panne, faites partir les secours au 3 avenue Daumesnil pour un malaise", settings: VPS,
    type: 'indisponibilite', has: ['Faites partir les secours au 3 avenue Daumesnil pour un malaise en remplacement du VPS Seine Alpha indisponible (panne).'] },
  { id: 'S49', cat: 'Disponibilité', say: "on est de nouveau disponibles", settings: VPS,
    type: 'disponibilite', has: ['le VPS Seine Alpha est disponible'], warn: ['nondoc'] },

  // ---------------------------------------------------------- procédure
  { id: 'S50', cat: 'Essai radio', say: "je voudrais faire un essai radio",
    type: 'essai_radio', has: ['VECTRA Seine de Volante Alpha, pour essai radio, parlez !'] },
  { id: 'S51', cat: 'Réponse essai', say: "le PSA me demande un essai radio, je le reçois fort et clair", settings: { emet: 'Volante Paris', dest: 'PSA Paris' },
    type: 'reponse_essai', has: ['PSA Paris de Volante Paris, vous êtes reçu fort et clair'] },
  { id: 'S52', cat: 'Bilan d\'ambiance', say: "bilan d'ambiance, la foule est calme et dense, environ 300 personnes", settings: { emet: 'Infirmerie Golf', dest: 'VECTRA Seine' },
    type: 'bilan_ambiance', has: ["VECTRA Seine de l'Infirmerie Golf", "le bilan d'ambiance est : foule calme et dense, environ 300 personnes"] },
  { id: 'S53', cat: 'Changement de canal', say: "on passe sur le canal 9",
    type: 'changement_canal', has: ['La Volante Alpha passe sur le canal 9.'], warn: ['nondoc'] },
  { id: 'S54', cat: 'Autorisation de converser', say: "je voudrais parler avec le VPS Seine Bravo", settings: VPS,
    type: 'autorisation_converser', has: ["je demande l'autorisation de converser avec le VPS Seine Bravo"] },
  { id: 'S55', cat: 'Confirmation appel/adresse', say: "je demande confirmation d'appel et d'adresse pour l'intervention à gauche de la scène pour une personne malade", settings: { emet: 'Volante PSA Alpha', dest: 'VECTRA Seine' },
    type: 'confirmation_appel', has: ["je demande confirmation d'appel et d'adresse pour l'intervention à gauche de la scène pour une personne malade"] },
  { id: 'S56', cat: 'Victime introuvable', say: "on ne trouve pas la victime au niveau de l'escalier A, on continue de chercher",
    type: 'victime_introuvable', has: ["victime introuvable au niveau de l'escalier Alpha et recherche en cours"] },

  // ---------------------------------------------------------- indicatifs
  { id: 'S57', cat: 'Indicatif mal reconnu', say: "message pour vectra 75, on demande un brancard à la porte C pour brancardage",
    type: 'demande_moyens', has: ['VECTRA Seine de Volante Alpha', 'porte Charlie'], not: ['75'], warn: ['indicatif'] },
  { id: 'S58', cat: 'Destinataire dicté', say: "j'appelle le CDD, il me faut une couverture à l'infirmerie pour une victime frigorifiée",
    type: 'demande_moyens', has: ['CDD de Volante Alpha'], warn: ['override'] },
  { id: 'S59', cat: 'Émetteur dicté (format radio)', say: "VECTRA Seine de Volante Bravo, prise en charge d'un homme de 30 ans, pas d'urgence vitale, plaie à la main, bilan en cours",
    type: 'prise_en_charge', has: ['VECTRA Seine de Volante Bravo, prise en charge'], warn: ['override'] },
  { id: 'S60', cat: 'Sans configuration', say: "on débute notre volante", settings: {},
    type: 'debut_volante', ask: ['emet'] },

  // ---------------------------------------------------------- divers et robustesse
  { id: 'S61', cat: 'Annuler transmission', say: "annulez transmission",
    type: 'divers', has: ['Annulez transmission.'] },
  { id: 'S62', cat: 'Retard circulation', say: "on est bloqués dans les bouchons sur le périphérique, on va avoir du retard", settings: VPS,
    type: 'retard_circulation', has: ['difficultés de circulation'] },
  { id: 'S63', cat: 'Accident de véhicule', say: "on a eu un accident avec notre véhicule rue de Charenton, pas de blessés, il nous faut un autre VPS", settings: VPS,
    type: 'accident_vehicule', has: ["je vous informe d'un accident de notre véhicule", 'pas de blessé'] },
  { id: 'S64', cat: 'Horaire', say: "message de renseignement, la sortie du public est prévue à 23h30",
    type: 'renseignement', has: ['2330'] },
  { id: 'S65', cat: 'Dictée vide', say: '',
    type: 'renseignement', empty: true },
  { id: 'S66', cat: 'Formulation familière', say: "ouais bon on a un mec, la trentaine, qui s'est pris une bouteille sur la tête, il pisse le sang, conscient",
    type: 'prise_en_charge', has: ["d'un homme d'une trentaine d'années", 'hémorragie', 'conscient'], ask: ['uv'], suggest: ['urgent'] },
  { id: 'S67', cat: 'Nombres en lettres', say: "une femme de quarante-cinq ans, douleur à l'épaule droite, pas d'urgence vitale",
    type: 'prise_en_charge', has: ["d'une femme de 45 ans", "douleur à l'épaule droite"] },
  { id: 'S68', cat: 'Plusieurs infos par phrase', say: "on a une dame de 70 ans tombée de sa hauteur dans le hall il y a 10 minutes avec une douleur à la hanche gauche pas d'urgence vitale bilan en cours",
    type: 'prise_en_charge', has: ['70 ans', 'chute de sa hauteur', 'il y a 10 minutes', 'hanche gauche', 'bilan en cours'] },
];
