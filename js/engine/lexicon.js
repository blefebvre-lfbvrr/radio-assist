// Lexique métier : secourisme, indicatifs, matériel, hôpitaux.
// Toutes les expressions sont en minuscules et sans majuscule initiale.

export const FILLERS = [
  'euh', 'euuh', 'heu', 'hum', 'hmm', 'bah', 'ben', 'bon ben', 'alors là', 'alors', 'donc voilà', 'voilà', 'genre',
  'du coup', 'tu vois', 'enfin bref', 'bref', 'okay', 'ouais',
];

// Marqueurs de correction spontanée : la valeur qui suit remplace celle qui précède.
export const CORRECTION_MARKERS = [
  'non pardon', 'pardon', 'non non', 'enfin non', 'non attends', 'je veux dire', 'je me suis trompé', 'je me trompe',
  'plutôt', 'correction', 'je rectifie', 'rectification', 'pas', 'non en fait', 'ah non', 'non c\'est', 'enfin',
];

export const PHONETIC = {
  alpha: 'Alpha', alfa: 'Alpha', bravo: 'Bravo', charlie: 'Charlie', charly: 'Charlie', delta: 'Delta',
  echo: 'Echo', 'écho': 'Echo', foxtrot: 'Foxtrot', 'fox-trot': 'Foxtrot', golf: 'Golf', golfe: 'Golf',
  hotel: 'Hotel', 'hôtel': 'Hotel', india: 'India', juliet: 'Juliet', juliette: 'Juliet', kilo: 'Kilo',
  lima: 'Lima', mike: 'Mike', 'maïk': 'Mike', november: 'November', novembre: 'November', oscar: 'Oscar',
  papa: 'Papa', quebec: 'Quebec', 'québec': 'Quebec', romeo: 'Romeo', 'roméo': 'Romeo', sierra: 'Sierra',
  tango: 'Tango', uniform: 'Uniform', uniforme: 'Uniform', victor: 'Victor', whiskey: 'Whiskey', whisky: 'Whiskey',
  'x-ray': 'X-ray', xray: 'X-ray', yankee: 'Yankee', zoulou: 'Zoulou', zulu: 'Zoulou', unité: 'Unité', unite: 'Unité',
};

// Erreurs fréquentes de reconnaissance vocale sur les indicatifs.
export const INDICATIF_FIXES = [
  [/\b(?:vectra|vec tra|vektra|vectrat|victra|vectre|vecra|vectras|vect ra)\s*(?:75|soixante-quinze|soixante quinze)\b/gi, 'VECTRA Seine'],
  [/\b(?:vectra|vec tra|vektra|vectrat|victra|vectre|vecra|vectras|vect ra)(?:\s+(?:seine|scène|saine|sen|seines))?\b/gi, 'VECTRA Seine'],
  [/\b(?:v\.?\s?p\.?\s?s\.?|vé pé esse|vpm)\b/gi, 'VPS'],
  [/\b(?:p\.?\s?s\.?\s?a\.?|pé esse a)\b/gi, 'PSA'],
  [/\b(?:p\.?\s?m\.?\s?a\.?)\b/gi, 'PMA'],
  [/\b(?:p\.?\s?a\.?\s?m\.?)\b/gi, 'PAM'],
  [/\b(?:c\.?\s?d\.?\s?d\.?|cédédé)\b/gi, 'CDD'],
  [/\b(?:c\.?\s?o\.?\s?p\.?)\b/gi, 'COP'],
  [/\brégulation samu\b/gi, 'Régulation SAMU'],
  [/\bpc seine\b/gi, 'PC Seine'],
  [/\becho reuilly\b/gi, 'Echo Reuilly'],
  [/\b(?:la\s)?volant(?:e|es)?\b/gi, 'Volante'],
  [/\bvisu(?:\s+seine)?\b/gi, 'VISU'],
];

// Indicatif = préfixe + compléments (phonétique, nom de lieu, chiffre)
export const INDICATIF_HEADS = ['VECTRA Seine', 'Régulation SAMU', 'PC Seine', 'Echo Reuilly', 'Opé Seine', 'DG Seine',
  'Opé Crise', 'VISU', 'COP', 'CDD', 'Chef de Dispositif', 'Volante PSA', 'Volante', 'VPS', 'VL', 'VLHR', 'VTU', 'VTP',
  'CTU', 'PSA', 'PAM', 'PMA', 'Infirmerie'];

export const COMMANDEMENT = ['VECTRA Seine', 'Régulation SAMU', 'PC Seine', 'Echo Reuilly', 'CDD', 'Chef de Dispositif'];

export const HOPITAUX = [
  'Tenon', 'Saint-Antoine', 'Pitié-Salpêtrière', 'Pitié', 'Salpêtrière', 'Lariboisière', 'Bichat', 'Cochin',
  'Georges-Pompidou', 'HEGP', 'Necker', 'Saint-Louis', 'Hôtel-Dieu', 'Trousseau', 'Robert-Debré', 'Bégin', 'Percy',
  'Saint-Joseph', 'Diaconesses', 'Bretonneau', 'Ambroise-Paré', 'Avicenne', 'Beaujon', 'Bicêtre', 'Henri-Mondor',
  'Rothschild', 'Saint-Camille', 'Croix-Saint-Simon', 'Montsouris', 'Jean-Verdier', 'Louis-Mourier', 'Delafontaine',
  'Foch', 'Sainte-Anne', 'Paris Saint-Joseph', 'Lariboisière-Fernand-Widal',
];

// Matériel et moyens : [regex, libellé canonique, catégorie]
export const MOYENS = [
  [/chaises?(?: de transport| porteuses?| de portage)?/, 'chaise', 'materiel'],
  [/brancards?(?!age|er|ons|ez)(?: cuillère| pliants?)?/, 'brancard', 'materiel'],
  [/plans? durs?/, 'plan dur', 'materiel'],
  [/\bmid\b|matelas (?:immobilisateur|immo|à dépression)(?: à dépression)?/, 'MID', 'materiel'],
  [/lots? d'attelles?(?: de membres?)?|attelles?(?: de membres?)?/, 'lot d\'attelle de membre', 'materiel'],
  [/colliers? cervica(?:l|ux)|minerves?/, 'collier cervical', 'materiel'],
  [/\bdae\b|défibrillateurs?/, 'DAE', 'materiel'],
  [/(?:bouteilles? d')?oxygène|\bo2\b|bouteille d'o 2/, 'bouteille d\'oxygène', 'materiel'],
  [/couvertures?(?: de survie| bombées?)?/, 'couverture', 'materiel'],
  [/sacs? de secours|sacs? (?:ps|pse|premiers secours)|lots? (?:a|b|alpha|bravo)\b/, 'sac de secours', 'materiel'],
  [/fauteuils? roulants?/, 'fauteuil roulant', 'materiel'],
  [/aspirateurs? de mucosités/, 'aspirateur de mucosités', 'materiel'],
  [/kits? (?:hémorragie|garrot)|garrots?/, 'garrot', 'materiel'],
  [/glace|poches? de froid|froid instantané/, 'poche de froid', 'materiel'],
  [/équipes? médicales?|(?:un |le )?médecin|\bsmur\b|\bsamu\b(?! social)/, 'équipe médicale', 'medical'],
  [/infirmi(?:er|ère)s?/, 'infirmier', 'medical'],
  [/renforts? (?:de |pour (?:le |du )?)?brancardage|bras pour (?:le )?brancardage|porteurs?/, 'renfort brancardage', 'humain'],
  [/renforts? (?:de |pour (?:le |du )?)?massage|relais (?:pour le|de) massage/, 'renfort massage', 'humain'],
  [/(?:un |une |des |\d+ )?(?:binômes?|équipes?|secouristes?|équipiers?)(?! médicale)(?! en danger)/, 'renfort secouristes', 'humain'],
  [/police|forces de l'ordre|gendarmerie/, 'police', 'externe'],
  [/pompiers|\bbspp\b|sapeurs?-pompiers/, 'pompiers', 'externe'],
  [/\bvps\b|ambulances?|véhicules? de (?:premiers|prompt) secours/, 'VPS', 'vehicule'],
  [/\bcop\b|cadre (?:opérationnel )?de permanence/, 'COP', 'cadre'],
  [/(?:agents? de )?sécurité|stewards?/, 'agents de sécurité', 'externe'],
  [/renforts?/, 'renfort', 'humain'],
];

export const PARTIES_CORPS = [
  'tête', 'crâne', 'visage', 'front', 'nez', 'oeil', 'œil', 'yeux', 'mâchoire', 'bouche', 'dent', 'dents', 'oreille', 'cou',
  'nuque', 'épaule', 'clavicule', 'bras', 'coude', 'avant-bras', 'poignet', 'main', 'doigt', 'doigts', 'pouce', 'thorax',
  'poitrine', 'côtes', 'côte', 'dos', 'colonne', 'lombaires', 'ventre', 'abdomen', 'bassin', 'hanche', 'fesse', 'cuisse',
  'jambe', 'genou', 'tibia', 'mollet', 'cheville', 'pied', 'orteil', 'orteils', 'talon', 'membre supérieur',
  'membre inférieur', 'cuir chevelu', 'arcade', 'lèvre', 'ventre',
];

// Termes cliniques dictés : [regex, libellé, polarité possible]
// Ils ne sont repris que s'ils sont explicitement dictés.
export const ETATS = [
  { re: /arrêt cardi(?:o-?|aque|o )?(?:-?respiratoire)?|\bacr\b/, label: 'en arrêt cardio-respiratoire', neg: null, vital: true },
  { re: /ne respire (?:plus|pas)|respire pas|pas de respiration|absence de respiration/, label: 'ne respire pas', neg: null, vital: true },
  { re: /inconscient(?:e)?|ne répond (?:plus|pas)|répond pas|aréactif/, label: 'inconscient', fem: 'inconsciente', vital: true, neg: 'conscient' },
  { re: /\bconscient(?:e)?\b/, label: 'conscient', fem: 'consciente', neg: 'inconscient' },
  { re: /perte de connaissance|\bpc\b(?! seine)|perdu connaissance|tombée? dans les pommes/, label: 'perte de connaissance', negLabel: 'sans perte de connaissance', vital: false },
  { re: /saigne (?:beaucoup|abondamment)|hémorragie|saignement abondant|pisse le sang/, label: 'hémorragie', vital: true },
  { re: /saigne(?!ment)(?! du nez| de nez)|saignement(?! de nez| du nez)/, label: 'saignement' },
  { re: /convuls(?:e|ion|ions)|crise d'épilepsie|crise convulsive/, label: 'convulsions' },
  { re: /difficultés? (?:à|pour) respirer|du mal à respirer|essouffl(?:é|ée|ement)|détresse respiratoire|respire mal/, label: 'difficultés respiratoires', vital: true },
  { re: /respire\b(?! pas| plus| mal)/, label: 'respire', neg: 'ne respire pas' },
  { re: /vomi(?:t|ssements?|e)?/, label: 'vomissements' },
];

// Motifs (ce qui amène la prise en charge)
export const MOTIFS = [
  { re: /saigne(?:ment)? (?:du|de) nez|épistaxis/, label: () => 'saignement de nez' },
  { re: /malaise(?: simple| vagal)?/, label: (m) => m },
  { re: /maux de tête|mal à la tête|céphalées?|migraine/, label: () => 'céphalées' },
  { re: /douleurs? thoraciques?|mal (?:à la|dans la) poitrine|douleur (?:à la|dans la) poitrine/, label: () => 'douleur thoracique' },
  { re: /crise d'angoisse|crise de panique|spasmophilie|attaque de panique/, label: (m) => m },
  { re: /hypoglycémie|hypo\b/, label: () => 'hypoglycémie' },
  { re: /réaction allergique|allergie|piqûre(?: de (?:guêpe|abeille|insecte))?/, label: (m) => m },
  { re: /brûlures?/, label: (m) => m },
  { re: /plaies?(?: au| à la| de la| du)? ?[a-zéèêûôîç' -]{0,20}/, label: (m) => m.trim() },
  { re: /intoxication(?: alcoolique| éthylique)?|alcoolisation|alcoolisée?|ivre|trop bu/, label: () => 'alcoolisation' },
  { re: /coup de chaleur|insolation|hyperthermie/, label: (m) => m },
  { re: /hypothermie|a froid|frigorifiée?/, label: () => 'hypothermie' },
  { re: /douleurs? abdominales?|mal au ventre/, label: () => 'douleur abdominale' },
  { re: /personne (?:malade|blessée)|blessé(?:e)? léger/, label: (m) => m },
  { re: /accident de (?:la circulation|la route|voiture|scooter|vélo|trottinette|moto)|\bavp\b/, label: (m) => (m === 'avp' ? 'accident de la circulation' : m) },
  { re: /tentative de suicide|\bts\b/, label: () => 'tentative de suicide' },
  { re: /rixe|bagarre|agression/, label: (m) => (m === 'bagarre' ? 'rixe' : m) },
  { re: /entorse|foulure/, label: (m) => m },
  { re: /fracture/, label: (m) => m },
];

export const SEXE = [
  { re: /\b(?:une|la|cette) (?:dame|femme|madame|jeune femme|jeune fille|fille|mamie|grand-mère|petite fille|adolescente|ado(?=\b))\b|\bune? (?:mère|maman)\b|\bmadame\b/, v: 'femme' },
  { re: /\b(?:un|le|ce) (?:monsieur|homme|jeune homme|garçon|gars|mec|papy|grand-père|petit garçon|adolescent|type)\b|\bmonsieur\b/, v: 'homme' },
  { re: /\b(?:un|une|l') ?(?:enfant|bébé|nourrisson|gamin|gamine|petit|petite)\b/, v: 'enfant' },
  { re: /\b(?:elle|celle-ci) (?:est|a|s'est|se|présente|souffre|ne|n'|respire|saigne)/, v: 'femme', faible: true },
  { re: /\b(?:il|celui-ci) (?:est|a|s'est|se|présente|souffre|ne|n'|respire|saigne)/, v: 'homme', faible: true },
];

export const HESITATION_REPEAT = /\b(\p{L}+)(?:\s+\1\b)+/giu;
