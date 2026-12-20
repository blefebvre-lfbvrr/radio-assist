// =====================================================================
// RÉFÉRENTIEL RADIO — Radio Assist
// Base de règles structurée construite à partir des 4 supports.
// Ce fichier est la source unique : l'application, les tests et le
// document REFERENTIEL.md (généré par tools/build-referentiel.mjs) en dérivent.
//
// Pour ajouter une fiche de procédure : ajouter une entrée dans TYPES
// (déclencheurs, champs requis, modèles de prises de parole, sources).
// Syntaxe des modèles :
//   {champ}       valeur du champ (obligatoire dans le segment)
//   [ ... ]       segment optionnel, affiché seulement si tous ses champs sont connus
// =====================================================================

import { ref } from './sources.js';

// ---------------------------------------------------------------------
// 1. Conventions générales
// ---------------------------------------------------------------------
export const CONVENTIONS = [
  {
    id: 'C01', theme: 'Ordre des indicatifs',
    regle: 'Toujours « [Destinataire] de [Émetteur] » : on nomme d\'abord celui qu\'on appelle, puis soi-même.',
    sources: [ref('MEMO', 'rubrique « Structure classique »', '[Destinataire] de [Émetteur], Parlez !'),
              ref('DIAPO', 'diapo ≈16 « Structure des conversations »', 'Destinataire DE Emetteur')],
  },
  {
    id: 'C02', theme: 'Message en l\'air',
    regle: 'Les messages de déplacement et de présentation se passent sans appeler de destinataire : « [Émetteur] + [message] ». Pas de collation.',
    sources: [ref('MEMO', 'rubrique « Messages en l\'air »', '[Emetteur] + [message]'),
              ref('DIAPO', 'diapo ≈15–16 « Deux types de message »', 'Pas de destinataire - Informer de ses déplacements')],
  },
  {
    id: 'C03', theme: 'Conversation en 4 temps',
    regle: 'Appel (« Parlez ! »), réponse du correspondant (« Transmettez ! »), message terminé par « est-ce reçu ? Parlez ! », collation du correspondant (« est-ce correct ? Parlez ! »), clôture par l\'appelant (« correct, terminé »).',
    sources: [ref('MEMO', 'rubrique « Exemples / Renseignement »', 'VECTRA Seine du VPS Seine Alpha, Parlez !'),
              ref('DIAPO', 'diapo ≈16 « Structure des conversations »', '4 temps')],
  },
  {
    id: 'C04', theme: 'Collation',
    regle: 'Le destinataire collationne l\'entièreté du message. L\'application ne génère jamais la collation du correspondant : elle n\'apparaît qu\'en indication discrète.',
    sources: [ref('MEMO', 'rubrique « Demande »', 'Le destinataire collationne l\'entièreté du message.')],
  },
  {
    id: 'C05', theme: 'Fin d\'échange',
    regle: 'Celui qui appelle est celui qui raccroche : l\'appelant clôt par « correct, terminé ».',
    sources: [ref('DIAPO', 'diapo ≈13 « Règles de base »', 'Celui qui « appelle » est également celui qui « raccroche »'),
              ref('MEMO', 'rubrique « Exemples »', 'VECTRA Seine du VPS Seine Alpha, correct terminé.')],
  },
  {
    id: 'C06', theme: 'Indicatifs, jamais de nom',
    regle: 'Utiliser les indicatifs, jamais de nom de personne. L\'application retire les noms et numéros de téléphone dictés.',
    sources: [ref('DIAPO', 'diapo ≈13 « Règles de base »', 'Utiliser les indicatifs (jamais de nom)')],
  },
  {
    id: 'C07', theme: 'Concision',
    regle: 'Être concis mais précis ; prendre quelques secondes pour formuler avant de transmettre ; si le message est long, interrompre l\'émission par intermittence.',
    sources: [ref('DIAPO', 'diapo ≈13 « Règles de base »', 'Être concis mais précis'),
              ref('DIAPO', 'diapo ≈9 « A savoir »', 'Prendre quelques secondes pour formuler correctement un message')],
  },
  {
    id: 'C08', theme: 'Vouvoiement',
    regle: 'Toujours vouvoyer son interlocuteur.',
    sources: [ref('DIAPO', 'diapo ≈13 « Règles de base »', 'Toujours vouvoyer son interlocuteur')],
  },
  {
    id: 'C09', theme: 'Confidentialité',
    regle: 'Toute communication est audible par toutes les radios du canal ; les réseaux relayés sont enregistrés. Pas d\'information nominative.',
    sources: [ref('DIAPO', 'diapo ≈9 « A savoir »', 'Toute communication sur les réseaux relayés sont enregistrées')],
  },
  {
    id: 'C10', theme: 'Réseau dirigé',
    regle: 'En réseau dirigé, communications adressées uniquement au commandement ; autorisation obligatoire pour s\'adresser à un autre destinataire.',
    sources: [ref('DIAPO', 'diapo ≈9 « Réseau dirigé »', 'Autorisation obligatoire pour s\'adresser à un autre destinataire'),
              ref('MEMO', 'rubrique « Messages divers »', 'je demande l\'autorisation de converser avec le VPS Seine Bravo')],
  },
  {
    id: 'C11', theme: 'Horaires',
    regle: 'Les horaires se donnent sur 4 chiffres : 00h30 → « 0030 » (« trente ») ; 12h15 → « 1215 » (« mille deux cent quinze »).',
    sources: [ref('MEMO', 'rubrique « Horaires »', '12h15: se dit 1215 mille deux cent quinze')],
  },
  {
    id: 'C12', theme: 'Alphabet phonétique',
    regle: 'Épeler lettres isolées, indicatifs et coordonnées avec l\'alphabet phonétique (« porte Charlie », « carroyage Hotel 15 »).',
    sources: [ref('MEMO', 'rubrique « Alphabet »', 'Alpha … Zoulou'),
              ref('DIAPO', 'diapo ≈25–26 « Alphabet phonétique OTAN »', 'Indicatifs (« Golf 2 »), Coordonnées (« Rendez-vous en Roméo 3 »)')],
  },
  {
    id: 'C13', theme: 'Chiffres',
    regle: 'En cas de mauvaise réception, les chiffres s\'énoncent : 0 « zéro comme rien », 1 « unité / un tout seul », 2 « deux comme un et un », 3 « deux et un », 4 « deux fois deux », 5 « trois et deux », 6 « deux fois trois », 7 « quatre et trois », 8 « deux fois quatre », 9 « cinq et quatre ».',
    sources: [ref('MEMO', 'rubrique « Chiffres »', '2 Deux comme un et un'),
              ref('DIAPO', 'diapo ≈27 « Chiffre / Énumération »', '')],
  },
  {
    id: 'C14', theme: 'Message urgent',
    regle: '« URGENT URGENT URGENT [Destinataire] de [Émetteur], Parlez ! » ; priorité sur le réseau ; autorisation de parole nécessaire. Réservé à la détresse vitale avec demande de moyens, ou à l\'équipe en danger. Jamais déclenché automatiquement par l\'application : l\'utilisateur doit le demander explicitement ou le confirmer.',
    sources: [ref('MEMO', 'rubrique « MESSAGE URGENT »', 'URGENT URGENT URGENT VECTRA Seine de Volante Alpha, Parlez !'),
              ref('MEMO', 'rubrique « Messages divers »', 'Détresse vitale avec demande de moyens (équipe médicale, police) ; Équipe en danger'),
              ref('DIAPO', 'diapo ≈53–54 Quiz Q13', 'Urgent Urgent Urgent, Vectra Seine de Volante Arrivée, parlez !')],
  },
  {
    id: 'C15', theme: 'Message circonstanciel',
    regle: 'Contenu : sexe, âge, urgence vitale (oui/non), ce qui s\'est passé, quand, devenir (bilan en cours, LSP, transfert PSA). Autorisation de parole nécessaire.',
    sources: [ref('MEMO', 'rubrique « MESSAGE CIRCONSTANCIEL »', 'Prise en charge d\'un homme de 50 ans, pas d\'urgence vitale, pour un traumatisme d\'épaule suite à une chute mécanique, bilan en cours.'),
              ref('DIAPO', 'diapo ≈24 « Formules classiques »', 'Bilan circonstanciel : Notion de détresse vitale, Bilan en cours')],
  },
  {
    id: 'C16', theme: 'Demande',
    regle: '« [Destinataire] de [Émetteur], je demande [matériel / moyen humain / médical] à [lieu], pour [motif], est-ce reçu ? Parlez ! »',
    sources: [ref('MEMO', 'rubrique « Demande »', 'je demande [matériel, moyen humain, médical] à [lieu], pour [brancardage …], est-ce reçu ? Parlez !'),
              ref('DIAPO', 'diapo ≈23 « Vocabulaire »', 'Je demande… (quoi) pour… (raison)')],
  },
  {
    id: 'C17', theme: 'Indicatif VECTRA',
    regle: 'Depuis 2018 (PCP → PCPS) on ne dit plus « VECTRA 75 » mais « VECTRA Seine ». Applicable aux autres indicatifs.',
    sources: [ref('DIAPO', 'diapo ≈11 « Indicatifs »', 'on ne dit plus VECTRA 75, mais VECTRA Seine')],
  },
  {
    id: 'C18', theme: 'Mouvements de véhicule',
    regle: 'Tout mouvement du véhicule (départ, arrivée…) est signalé par radio. En évacuation : message radio (canal dédié) + statut Argos au départ, à l\'hôpital, au retour, à la disponibilité, puis message sur le canal OPS Seine.',
    sources: [ref('COND', 'diapo 11 « Prise en charge d\'un véhicule »', 'Par radio : tout mouvement du véhicule (départ, arrivée…)'),
              ref('EVAC', 'rubriques « Le transport », « À l\'hôpital », « Retour vers le poste »', 'Message radio + statut Argos')],
  },
  {
    id: 'C19', theme: 'Changement de canal',
    regle: 'Une fois sur le poste de secours, passer sur le canal dédié au poste (note de service, briefing).',
    sources: [ref('MEMO', 'rubrique « Changement de canal »', 'changement de canal vers le canal dédié au poste de secours')],
  },
  {
    id: 'C20', theme: 'Pas de décision médicale',
    regle: 'L\'application reformule uniquement ce qui est dicté. Elle n\'ajoute ni diagnostic, ni gravité, ni absence d\'urgence vitale non dite, et conserve les âges approximatifs et les conditionnels (« aurait chuté »).',
    sources: [ref('DIAPO', 'diapo ≈22 exemple « Intervention avec recherche de victime »', 'un homme de 20 ans qui aurait chuté sans notion de malaise ni détresse vitale')],
  },
];

// ---------------------------------------------------------------------
// 2. Vocabulaire conventionnel et formules
// ---------------------------------------------------------------------
export const VOCABULAIRE = {
  formules: ['Vous informe de…', 'En présence de…', 'Prenons en charge…', 'Parti pour…', 'Je demande… (quoi) pour… (raison)',
    'Est-ce reçu ?', 'C\'est reçu / message non reçu', 'Est-ce correct ?', 'C\'est correct', 'Correction',
    'Pour bilan circonstanciel', 'Pour essai radio', 'Pour un bilan d\'ambiance', 'Affirmatif / négatif', 'Collationner',
    'Répéter', 'Attendez', 'Épeler', 'Demande autorisation de converser avec…', 'Attendez terminé', 'Attente sauf urgence'],
  messagesDivers: ['Je vous contacte par TPH', 'Répétez tout avant […]', 'Répétez tout après […]',
    'À toutes les stations, silence sauf urgence.', 'Annulez transmission'],
  force: ['Fort', 'Assez fort', 'Faible', 'Très faible'],
  lisibilite: ['Clair', 'Lisible', 'Déformé', 'Avec interférences'],
  forceLisibiliteDiapo: ['Fort et clair', 'Hachuré', 'Non reçu'],
  ambiance: { agitation: ['calme', 'agitée', 'mouvementée'], densite: ['fluide', 'dense'] },
  sources: [ref('DIAPO', 'diapo ≈23 « Vocabulaire spécifique à la radio »', ''),
            ref('MEMO', 'rubriques « Essai radio », « Messages divers », « Bilan d\'ambiance »', '')],
};

export const ALPHABET = {
  A: 'Alpha', B: 'Bravo', C: 'Charlie', D: 'Delta', E: 'Echo', F: 'Foxtrot', G: 'Golf', H: 'Hotel', I: 'India',
  J: 'Juliet', K: 'Kilo', L: 'Lima', M: 'Mike', N: 'November', O: 'Oscar', P: 'Papa', Q: 'Quebec', R: 'Romeo',
  S: 'Sierra', T: 'Tango', U: 'Uniform', V: 'Victor', W: 'Whiskey', X: 'X-ray', Y: 'Yankee', Z: 'Zoulou',
};

export const CHIFFRES = ['zéro comme rien', 'unité (un tout seul)', 'deux comme un et un', 'trois comme deux et un',
  'quatre comme deux fois deux', 'cinq comme trois et deux', 'six comme deux fois trois', 'sept comme quatre et trois',
  'huit comme deux fois quatre', 'neuf comme cinq et quatre'];

export const CANAUX = [
  { n: 1, nom: 'OPS Seine', type: 'Relayé' }, { n: 2, nom: 'Bilans Seine', type: 'Relayé' },
  { n: 3, nom: 'Tactique 1', type: 'Tactique' }, { n: 4, nom: 'Tactique 2', type: 'Tactique' },
  { n: 5, nom: 'Tactique 3', type: 'Tactique' }, { n: 6, nom: 'Tactique 4', type: 'Tactique' },
  { n: 7, nom: 'Tactique 5', type: 'Tactique' }, { n: 8, nom: 'Tactique 6', type: 'Tactique' },
  { n: 9, nom: 'Parc des Princes', type: 'Tactique' }, { n: 10, nom: 'Accord Arena', type: 'Relayé' },
  { n: 11, nom: 'Vectra Seine', type: 'Relayé (si Vectra)' }, { n: 12, nom: 'OPEX', type: 'Relayé' },
  { n: 13, nom: 'OPEX Seine', type: 'Tactique' },
];

export const INDICATIFS_CONNUS = {
  commandement: ['Régulation SAMU', 'Chef de Dispositif', 'CDD', 'VECTRA Seine', 'Echo Reuilly', 'PC Seine'],
  cadres: ['Opé Seine', 'DG Seine', 'Opé Crise', 'VISU', 'COP', 'Tech Seine Crise'],
  dps: ['PAM', 'PMA', 'PSA', 'Volante', 'Infirmerie', 'VPS', 'VL'],
  source: ref('DIAPO', 'diapo ≈11 « Indicatifs »', 'indicatifs les plus entendus sur poste'),
};

// ---------------------------------------------------------------------
// 3. Types de messages (fiches de procédure)
//    mode : 'air' (en l'air) | 'conv' (conversation 4 temps) | 'urgent'
//    requis : champs dont l'absence déclenche une question
//    tours : prises de parole ; who 'moi' = à prononcer, 'eux' = indication discrète
// ---------------------------------------------------------------------
const APPEL = { who: 'moi', role: 'appel', tpl: '{dest} {deEmet}, parlez !' };
const REPONSE = { who: 'eux', role: 'attente', tpl: 'Attendre : « {emet} {deDest}, transmettez ! »' };
const COLLATION = { who: 'eux', role: 'attente', tpl: 'Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)' };
const FIN = { who: 'moi', role: 'fin', tpl: '{dest} {deEmet}, correct, terminé.' };
const FIN_NON = { who: 'eux', role: 'note', tpl: 'Si la collation est inexacte : « Correction, … » puis répéter l\'élément.' };

export const TYPES = {
  prise_en_charge: {
    label: 'Prise en charge (message circonstanciel)', mode: 'conv', priorite: 60,
    requis: ['sexe', 'age', 'uv', 'motif'],
    tours: [APPEL, REPONSE,
      { who: 'moi', role: 'message', tpl: '{dest} {deEmet}, {corps}, est-ce reçu ? Parlez !' },
      COLLATION, FIN],
    corps: '[{apres_recherche} ]prise en charge {victime}[, {uv}][, {etat}][, pour {motif}][ {circ}][, {quand}][, {lieu}][, {devenir}][, {demande}]',
    sources: [ref('MEMO', 'rubrique « Prise en charge d\'une victime en PSA / par une volante »', 'VECTRA Seine du VPS Seine Alpha, prise en charge d\'un homme de 20 ans, pas d\'urgence vitale, pour un traumatisme de la cheville suite à une chute mécanique, bilan en cours, est-ce reçu ? Parlez !'),
              ref('MEMO', 'rubrique « MESSAGE CIRCONSTANCIEL »', 'Sexe, Âge, Urgence vitale ?, Ce qu\'il s\'est passé, Quand ?, Devenir'),
              ref('DIAPO', 'diapo ≈22 « Intervention avec recherche de victime »', 'après recherche prise en charge d\'un homme de 20 ans … Je demande un lot d\'attelle de membre et une chaise.')],
  },
  demande_moyens: {
    label: 'Demande de moyens', mode: 'conv', priorite: 55,
    requis: ['moyens', 'lieu', 'motif_demande'],
    tours: [APPEL, REPONSE,
      { who: 'moi', role: 'message', tpl: '{dest} {deEmet}, je demande {moyens}[ {lieu}][, pour {motif_demande}], est-ce reçu ? Parlez !' },
      COLLATION, FIN],
    sources: [ref('MEMO', 'rubrique « Demande »', 'je demande [matériel, moyen humain, médical] à [lieu], pour [brancardage, victime en arrêt cardio-respiratoire], est-ce reçu ? Parlez !'),
              ref('MEMO', 'rubrique « Demande de moyen »', 'VECTRA Seine de Volante Bravo, je demande un MID et un plan dur à l\'aile Ouest pour brancardage d\'une victime traumatisée, est-ce reçu ? Parlez !'),
              ref('MEMO', 'rubrique « Exemples / Demande »', 'je demande une chaise à l\'entrée 4 du stade, carroyage Hotel 15, pour brancardage d\'une personne blessée')],
  },
  message_urgent: {
    label: 'Message URGENT', mode: 'urgent', priorite: 100,
    requis: [],
    tours: [
      { who: 'moi', role: 'appel', tpl: 'URGENT URGENT URGENT, {dest} {deEmet}, parlez !' },
      { who: 'eux', role: 'attente', tpl: 'Attendre : « À toutes les stations, silence sauf urgence. {emet} {deDest}, transmettez. »' },
      { who: 'moi', role: 'message', tpl: '{corps}, est-ce reçu ? Parlez !' },
      COLLATION, FIN],
    corps: '[{renseignement}][prise en charge {victime}][, {uv}][, {etat}][, pour {motif}][ {circ}][, {lieu}][, {gestes}][, je demande {moyens}]',
    sources: [ref('MEMO', 'rubrique « MESSAGE URGENT »', 'URGENT URGENT URGENT VECTRA Seine de Volante Alpha, Parlez ! — Priorité sur le réseau'),
              ref('DIAPO', 'diapo ≈53–54 Quiz Q13 (corrigé)', 'Prise en charge d\'un homme 40 ans en arrêt cardio-respiratoire, début de la RCP, je demande une équipe médical et un renfort massage, est-ce reçu ? Parlez !')],
  },
  essai_radio: {
    label: 'Essai radio', mode: 'conv', priorite: 70, requis: [],
    tours: [
      { who: 'moi', role: 'appel', tpl: '{dest} {deEmet}, pour essai radio, parlez !' },
      { who: 'eux', role: 'attente', tpl: 'Attendre : « {emet} {deDest}, vous êtes reçu fort et clair, parlez ! »' },
      { who: 'moi', role: 'fin', tpl: '{dest} {deEmet}, {reception} également, terminé.' },
      { who: 'eux', role: 'note', tpl: 'Adapter « fort et clair » à ta propre réception. Échelle : force (fort, assez fort, faible, très faible) × lisibilité (clair, lisible, déformé, avec interférences).' }],
    sources: [ref('MEMO', 'rubrique « Essai radio »', 'Volante de VECTRA pour essai radio, Parlez ! — VECTRA de Volante vous êtes reçu Fort et Clair, Parlez !'),
              ref('DIAPO', 'diapo ≈14 « Force et lisibilité »', 'Volante Alpha de Infirmerie, fort et clair également, terminé')],
  },
  reponse_essai: {
    label: 'Réponse à un essai radio', mode: 'reponse', priorite: 72, requis: ['reception'],
    tours: [{ who: 'moi', role: 'message', tpl: '{dest} {deEmet}, vous êtes reçu {reception}, parlez !' }],
    sources: [ref('MEMO', 'rubrique « Essai radio »', 'VECTRA de Volante vous êtes reçu Fort et Clair, Parlez !'),
              ref('DIAPO', 'diapo ≈49–50 Quiz Q11', 'PSA Paris de Volante Paris, vous êtes reçu fort et clair.')],
  },
  bilan_ambiance: {
    label: 'Bilan d\'ambiance', mode: 'conv', priorite: 65, requis: ['ambiance'],
    tours: [APPEL, REPONSE,
      { who: 'moi', role: 'message', tpl: '{dest} {deEmet}, [pour un bilan d\'ambiance, ]le bilan d\'ambiance est : {ambiance}[, {lieu}], est-ce reçu ? Parlez !' },
      COLLATION, FIN],
    sources: [ref('MEMO', 'rubrique « Bilan d\'ambiance »', 'VECTRA Seine de l\'infirmerie Golf, le bilan d\'ambiance est : calme-agitée-mouvementée/fluide-dense.'),
              ref('DIAPO', 'diapo ≈18 « Exemple – Bilan d\'ambiance » et ≈24 « Formules classiques »', 'Nombre de personnes, Agitation, En cours ou terminé, mouvement')],
  },
  depart_deplacement: {
    label: 'Départ / déplacement (en l\'air)', mode: 'air', priorite: 40, requis: [],
    tours: [{ who: 'moi', role: 'message', tpl: '{Emet}[ {ecoute}] quitte {origine} et fait route vers {destination}.' }],
    sources: [ref('MEMO', 'rubrique « Exemples / Information »', 'VPS Seine Alpha prend l\'écoute, quitte son emplacement et fait route vers le Parc des Princes.'),
              ref('COND', 'diapo 11', 'Par radio : tout mouvement du véhicule (départ, arrivée…)')],
  },
  debut_poste: {
    label: 'Début de poste (en l\'air)', mode: 'air', priorite: 45, requis: [],
    tours: [{ who: 'moi', role: 'message', tpl: '{Emet} se présente à son poste de secours[ {lieu}].' }],
    sources: [ref('MEMO', 'rubrique « Message début et fin de poste »', 'Le VPS Seine Alpha se présente à son poste de secours dans le 12° arrondissement.')],
    notes: ['Une fois sur le poste : passer sur le canal dédié au poste de secours (note de service, briefing).'],
  },
  fin_poste: {
    label: 'Fin de poste (en l\'air)', mode: 'air', priorite: 45, requis: [],
    tours: [{ who: 'moi', role: 'message', tpl: '{Emet} quitte son poste de secours et fait route vers {destination}.' }],
    sources: [ref('MEMO', 'rubrique « Message début et fin de poste »', 'Le VPS Seine Alpha quitte son poste de secours et fait route vers son local.')],
  },
  debut_volante: {
    label: 'Début de volante (en l\'air)', mode: 'air', priorite: 46, requis: [],
    tours: [{ who: 'moi', role: 'message', tpl: '{Emet} débute sa volante.' }],
    sources: [ref('DIAPO', 'diapo ≈31–32 Quiz Q2 (corrigé)', 'La volante -indicatif- débute sa volante.')],
  },
  debut_maraude: {
    label: 'Début de maraude (en l\'air)', mode: 'air', priorite: 47, requis: [],
    tours: [{ who: 'moi', role: 'message', tpl: '[{adresse_air}, ]{emetArt} prend l\'écoute, quitte son local et débute sa maraude.' }],
    sources: [ref('DIAPO', 'diapo ≈35–36 Quiz Q4 (corrigé)', 'Bonsoir à tous, la VL Charenton Bravo prend l\'écoute, quitte son local et débute sa maraude.'),
              ref('DIAPO', 'diapo ≈41–42 Quiz Q7 (corrigé)', 'Régulation SAMU, la VL Paris 13 prend l\'écoute, quitte son local et débute sa maraude.')],
  },
  fin_maraude: {
    label: 'Fin de maraude (en l\'air)', mode: 'air', priorite: 47, requis: [],
    tours: [{ who: 'moi', role: 'message', tpl: '{Emet} termine sa maraude et fait route vers {destination}.' }],
    sources: [ref('DIAPO', 'diapo ≈24 « Formules classiques »', 'Début et fin de maraude')],
    nonDocumente: 'La formule exacte de fin de maraude n\'est pas donnée : construite par symétrie avec la fin de poste.',
  },
  depart_intervention: {
    label: 'Départ sur intervention', mode: 'air', priorite: 50, requis: ['lieu', 'motif'],
    tours: [{ who: 'moi', role: 'message', tpl: '{dest}, {emetArt} {parti} {lieu} pour {motif}.' }],
    sources: [ref('MEMO', 'rubrique « Départ de volante sur intervention »', 'VECTRA Seine, la Volante Charlie partie (adresse) pour [motif: personne malade/blessée/accident de la circulation/tentative de suicide...]')],
  },
  collation_ordre: {
    label: 'Collation d\'un ordre de départ reçu', mode: 'reponse', priorite: 52, requis: ['lieu', 'motif'],
    tours: [
      { who: 'moi', role: 'message', tpl: 'Reçu, {emetArt} {parti} {lieu} pour {motif}, est-ce correct ? Parlez !' },
      { who: 'eux', role: 'attente', tpl: 'Attendre : « Correct, terminé. »' }],
    sources: [ref('DIAPO', 'diapo ≈51–52 Quiz Q12 (corrigé)', 'Reçu, la Volante Arrivée parti au kilomètre 19 pour un homme conscient qui ferait un malaise, est-ce correct ? Parlez !'),
              ref('DIAPO', 'diapo ≈19 exemple', 'PSA Principal c\'est reçu pour la Volante PSA Principal Unité parti pour une personne blessée au niveau de l\'escalier Alpha, est-ce correct parlez ?')],
  },
  arrivee_intervention: {
    label: 'Arrivée sur intervention (en l\'air)', mode: 'air', priorite: 50, requis: [],
    tours: [{ who: 'moi', role: 'message', tpl: '{Emet} se présente sur les lieux de l\'intervention[, {lieu}].' }],
    sources: [ref('MEMO', 'rubrique « Présentation de volante sur le lieu d\'intervention »', 'La Volante Charlie se présente sur les lieux de l\'intervention.'),
              ref('DIAPO', 'diapo ≈16', 'Volante Alpha se présente en porte Charlie')],
  },
  presentation_lieu: {
    label: 'Présentation sur un lieu (en l\'air)', mode: 'air', priorite: 44, requis: ['lieu'],
    tours: [{ who: 'moi', role: 'message', tpl: '{Emet} se présente {lieu}.' }],
    sources: [ref('DIAPO', 'diapo ≈45–46 Quiz Q9 (corrigé)', 'Le VPS Paris 13 se présente au Stade de France.'),
              ref('DIAPO', 'diapo ≈16', 'Volante Alpha se présente en porte Charlie')],
  },
  confirmation_appel: {
    label: 'Confirmation d\'appel et d\'adresse', mode: 'conv', priorite: 58, requis: ['lieu'],
    tours: [APPEL, REPONSE,
      { who: 'moi', role: 'message', tpl: '{dest} {deEmet}, je demande confirmation d\'appel et d\'adresse pour l\'intervention {lieu}[ pour {motif}], est-ce reçu ? Parlez !' },
      COLLATION, FIN],
    sources: [ref('MEMO', 'rubrique « Confirmation appel et adresse »', 'je demande confirmation d\'appel et d\'adresse pour l\'intervention à gauche de la scène pour une personne malade, est-ce reçu ? Parlez !')],
  },
  victime_introuvable: {
    label: 'Victime introuvable', mode: 'conv', priorite: 57, requis: [],
    tours: [APPEL, REPONSE,
      { who: 'moi', role: 'message', tpl: '{dest} {deEmet}, victime introuvable[ {lieu}] et recherche en cours, est-ce reçu ? Parlez !' },
      COLLATION, FIN],
    sources: [ref('DIAPO', 'diapo ≈20 « Intervention avec recherche de victime »', 'victime introuvable au niveau de l\'escalier Alpha et recherche en cours, est-ce reçu parlez ?')],
  },
  devenir_victime: {
    label: 'Devenir de la victime', mode: 'conv', priorite: 54, requis: ['devenir'],
    tours: [APPEL, REPONSE,
      { who: 'moi', role: 'message', tpl: '{dest} {deEmet}, {devenir}, est-ce reçu ? Parlez !' },
      { who: 'eux', role: 'attente', tpl: 'Attendre la collation (le correspondant peut donner l\'heure, ex. « … à 1144 »).' },
      { who: 'moi', role: 'fin', tpl: '{dest} {deEmet}, message reçu[ à {heure_collation}].' }],
    sources: [ref('MEMO', 'rubrique « Devenir de la victime »', 'VECTRA Seine de Volante PSA Alpha, faisons route vers PSA Alpha, est-ce reçu ? Parlez ! … VECTRA Seine de Volante PSA Alpha, message reçu à 1144.'),
              ref('MEMO', 'rubrique « MESSAGE VPS EVAC »', 'Devenir (bilan en cours, LSP, transfert PSA)')],
  },
  depart_hopital: {
    label: 'Départ vers l\'hôpital (en l\'air)', mode: 'air', priorite: 53, requis: ['hopital'],
    tours: [{ who: 'moi', role: 'message', tpl: '{Emet} fait route vers {hopital}.' }],
    sources: [ref('MEMO', 'rubrique « MESSAGE VPS EVAC / Départ vers l\'hôpital »', 'Le VPS Seine Alpha fait route vers l\'hôpital Tenon.'),
              ref('EVAC', 'rubrique « Le transport »', 'Message radio (sur le canal dédié) + statut Argos')],
    notes: ['Statut Argos à mettre à jour (Mémo Chef Évacuation).'],
  },
  arrivee_hopital: {
    label: 'Présentation à l\'hôpital (en l\'air)', mode: 'air', priorite: 53, requis: ['hopital'],
    tours: [{ who: 'moi', role: 'message', tpl: '{Emet} se présente à {hopital}.' }],
    sources: [ref('MEMO', 'rubrique « MESSAGE VPS EVAC / Présentation à l\'hôpital »', 'Le VPS Seine Alpha se présente à l\'hôpital Tenon.'),
              ref('EVAC', 'rubrique « À l\'hôpital »', 'Message radio + statut Argos')],
    notes: ['Statut Argos à mettre à jour (Mémo Chef Évacuation).'],
  },
  retour_dps: {
    label: 'Retour vers le dispositif (en l\'air)', mode: 'air', priorite: 52, requis: [],
    tours: [{ who: 'moi', role: 'message', tpl: '{Emet} quitte {origine} et fait route vers {destination}.' }],
    sources: [ref('MEMO', 'rubrique « Retour vers le DPS »', 'Le VPS Seine Alpha quitte l\'hôpital et fait route vers son DPS "Foire du Trône" à Paris 12.'),
              ref('EVAC', 'rubrique « Retour vers le poste »', 'Message radio + statut Argos ; retour sans avertisseur')],
    notes: ['Retour sans avertisseur ; statut Argos (Mémo Chef Évacuation).'],
  },
  arrivee_dps: {
    label: 'Présentation au dispositif (en l\'air)', mode: 'air', priorite: 52, requis: [],
    tours: [{ who: 'moi', role: 'message', tpl: '{Emet} se présente à son DPS[ {dps}].' }],
    sources: [ref('MEMO', 'rubrique « Présentation au DPS »', 'Le VPS Seine Alpha se présente à son DPS à la foire du trône.')],
  },
  disponibilite: {
    label: 'Disponibilité', mode: 'air', priorite: 48, requis: [],
    tours: [{ who: 'moi', role: 'message', tpl: '[{dest}, ]{emetArt} est disponible[ {lieu}].' }],
    sources: [ref('EVAC', 'rubrique « Retour vers le poste »', 'Message radio + statut Argos indiquant au poste de secours sa disponibilité ; Message radio canal OPS Seine')],
    nonDocumente: 'Le mémo évacuation impose un message de disponibilité mais n\'en donne pas la formule : formulation proposée, à valider.',
  },
  indisponibilite: {
    label: 'Indisponibilité / faites partir les secours', mode: 'air', priorite: 56, requis: ['lieu', 'motif'],
    tours: [{ who: 'moi', role: 'message', tpl: 'Faites partir les secours {lieu} pour {motif}[ en remplacement {deEmetRempl} indisponible[ ({raison_indispo})]].' }],
    sources: [ref('MEMO', 'rubrique « Présentation spontanée / si indisponible / Accident ou autre problème »', 'Faites partir les secours au [adresse] pour [motif] en remplacement du VPS Seine Alpha indisponible [motif: panne/accident].')],
  },
  presentation_spontanee: {
    label: 'Présentation spontanée', mode: 'air', priorite: 56, requis: ['lieu', 'motif'],
    tours: [{ who: 'moi', role: 'message', tpl: 'Présentation spontanée {lieu} pour {motif}.' }],
    sources: [ref('MEMO', 'rubrique « Présentation spontanée »', 'si disponible : Présentation spontanée ou ... [adresse] pour [motif].')],
  },
  changement_canal: {
    label: 'Changement de canal', mode: 'air', priorite: 42, requis: ['canal'],
    tours: [{ who: 'moi', role: 'message', tpl: '{Emet} passe sur le canal {canal}.' }],
    sources: [ref('MEMO', 'rubrique « Changement de canal »', 'changement de canal vers le canal dédié au poste de secours (note de service, briefing)'),
              ref('DIAPO', 'diapo ≈8 « Canaux de transmission »', '')],
    nonDocumente: 'Les supports décrivent la règle mais pas la phrase à prononcer : formulation proposée, à valider.',
  },
  autorisation_converser: {
    label: 'Autorisation de converser', mode: 'conv', priorite: 62, requis: ['autre'],
    tours: [APPEL, REPONSE,
      { who: 'moi', role: 'message', tpl: '{dest} {deEmet}, je demande l\'autorisation de converser avec {autre}, est-ce reçu ? Parlez !' },
      COLLATION, FIN],
    sources: [ref('MEMO', 'rubrique « Messages divers »', 'VECTRA Seine de VPS Seine Alpha, je demande l\'autorisation de converser avec le VPS Seine Bravo, est-ce reçu ? Parlez !'),
              ref('DIAPO', 'diapo ≈9 « Réseau dirigé »', 'Volante Alpha demande autorisation de converser avec le VPS Jaurès')],
  },
  renseignement: {
    label: 'Message de renseignement', mode: 'conv', priorite: 20, requis: [],
    tours: [APPEL, REPONSE,
      { who: 'moi', role: 'message', tpl: '{dest} {deEmet}, {renseignement}, est-ce reçu ? Parlez !' },
      COLLATION, FIN],
    sources: [ref('MEMO', 'rubrique « Renseignement »', '[Destinataire] de [Émetteur], [message de renseignement], est-ce reçu / est-ce correct ? Parlez !'),
              ref('DIAPO', 'diapo ≈23 « Vocabulaire »', 'Vous informe de…')],
  },
  accident_vehicule: {
    label: 'Accident / problème de véhicule', mode: 'conv', priorite: 75, requis: ['lieu'],
    tours: [APPEL, REPONSE,
      { who: 'moi', role: 'message', tpl: '{dest} {deEmet}, je vous informe d\'un accident de notre véhicule[ {lieu}][, {blesses}][, je demande {moyens}], est-ce reçu ? Parlez !' },
      COLLATION, FIN],
    sources: [ref('COND', 'diapo 34 « Accident : conduite à tenir »', 'Aviser sa régulation demandeuse pour : informer de l\'accident et des éventuels secouristes blessés, un remplacement éventuel du véhicule…'),
              ref('EVAC', 'rubrique « Procédure accident »', 'Rendre compte au CP / CDD ; contacter le VISU 01.43.37.03.03')],
    notes: ['Hors radio : contacter le VISU (01 43 37 03 03), constat amiable, fiche DG-10-03.'],
    nonDocumente: 'Le contenu à transmettre est documenté, pas la phrase exacte : formulation construite avec « je vous informe de », à valider.',
  },
  retard_circulation: {
    label: 'Retard / difficultés de circulation', mode: 'conv', priorite: 43, requis: [],
    tours: [APPEL, REPONSE,
      { who: 'moi', role: 'message', tpl: '{dest} {deEmet}, je vous informe de difficultés de circulation[ {lieu}], retard pour notre arrivée sur les lieux, est-ce reçu ? Parlez !' },
      COLLATION, FIN],
    sources: [ref('COND', 'diapo 19 « Autoroutes et routes express »', 'informer immédiatement des difficultés de circulation qu\'il rencontre et par la même du retard pour son arrivée sur les lieux')],
    nonDocumente: 'Formulation construite avec « je vous informe de », à valider.',
  },
  divers: {
    label: 'Formule de procédure', mode: 'air', priorite: 30, requis: [],
    tours: [{ who: 'moi', role: 'message', tpl: '{formule}' }],
    sources: [ref('MEMO', 'rubrique « Messages divers »', 'Je vous contacte par TPH ; Répétez tout avant/après ; Annulez transmission')],
  },
};

// ---------------------------------------------------------------------
// 4. Exemples des quiz : corrects / incorrects
// ---------------------------------------------------------------------
export const QUIZ = [
  { q: 'Q2', page: 'diapo ≈31–32', statut: 'correct', texte: 'La volante -indicatif- débute sa volante.', remarque: 'Message en l\'air conforme.' },
  { q: 'Q3', page: 'diapo ≈33–34', statut: 'incomplet', texte: 'La volante -indicatif-, prise en charge d\'une femme de 28 ans, présentant des céphalées au niveau du grand hall.',
    remarque: 'Il manque le destinataire, la mention de l\'urgence vitale (oui/non) exigée par le message circonstanciel du mémo, le bilan en cours et « est-ce reçu ? Parlez ! ». Le corrigé est un message en l\'air alors que le mémo fait de la prise en charge une conversation.' },
  { q: 'Q4', page: 'diapo ≈35–36', statut: 'correct (coquille)', texte: 'Bonsoir à tous, la VL Charenton Bravo prends l\'écoute, quitte son local et débute sa maraude.', remarque: '« prends » → « prend ». « Bonsoir à tous » n\'apparaît dans aucun autre exemple.' },
  { q: 'Q7', page: 'diapo ≈41–42', statut: 'correct', texte: 'Régulation SAMU, la VL Paris 13 prend l\'écoute, quitte son local et débute sa maraude.', remarque: 'Message en l\'air adressé à la régulation associative (mercredi et vendredi).' },
  { q: 'Q8', page: 'diapo ≈43–44', statut: 'incorrect / à valider', texte: 'Vectra de volante alpha, prise en charge d\'un homme de 50 ans, inconscient, demande un plan dur et un renfort brancardage.',
    remarque: '« Vectra » au lieu de « VECTRA Seine » ; l\'âge approximatif (« une cinquantaine ») devient exact ; pas d\'appel préalable ni « est-ce reçu ? Parlez ! » ; « renfort brancardage » n\'est pas dans l\'énoncé ; un homme inconscient relève peut-être du message URGENT (détresse vitale) : à trancher par un formateur.' },
  { q: 'Q9', page: 'diapo ≈45–46', statut: 'correct', texte: 'Le VPS Paris 13 se présente au Stade de France.', remarque: '' },
  { q: 'Q10', page: 'diapo ≈47–48', statut: 'correct', texte: 'CDD de volante Bravo, parlez.', remarque: 'L\'énoncé cite « Bravo 2 », le corrigé « Bravo ».' },
  { q: 'Q11', page: 'diapo ≈49–50', statut: 'correct', texte: 'PSA Paris de Volante Paris, vous êtes reçu fort et clair.', remarque: 'Le mémo ajoute « Parlez ! » à la fin.' },
  { q: 'Q12', page: 'diapo ≈51–52', statut: 'incohérent', texte: 'Vectra : « … pour un homme conscient qui ferait un malaise » ; Volante : « Reçu, la Volante Arrivée parti au kilomètre 19 … » ; Vectra : « Correct, terminez. »',
    remarque: 'L\'énoncé dit « inconscient », le corrigé « conscient ». Accord « parti » → « partie ». Clôture « terminez » (diapo) contre « terminé » (mémo).' },
  { q: 'Q13', page: 'diapo ≈53–54', statut: 'correct (coquilles)', texte: 'Urgent Urgent Urgent, Vectra Seine de Volante Arrivée, parlez ! … Prise en charge d\'un homme 40 ans en arrêt cardio-respiratoire, début de la RCP, je demande une équipe médical et un renfort massage …',
    remarque: 'Conforme au mémo. « équipe médical » → « médicale ». L\'âge 40 ans n\'est pas dans l\'énoncé.' },
];

// ---------------------------------------------------------------------
// 5. Contradictions entre supports (validation humaine)
// ---------------------------------------------------------------------
export const CONTRADICTIONS = [
  { id: 'X01', sujet: 'Réponse à un appel', a: 'MEMO : « [Émetteur] de [Destinataire], Transmettez ! »', b: 'DIAPO diapo ≈16 : « Infirmerie de Volante, parlez » (mais les exemples suivants disent « transmettez »)', choix: '« Transmettez ! » (mémo et majorité des exemples)', validation: true },
  { id: 'X02', sujet: 'Clôture', a: 'MEMO : « correct terminé » par l\'appelant', b: 'DIAPO Q12/Q13 et exemples : « Correct, terminez » ; règle diapo ≈13 « celui qui appelle raccroche »', choix: '« correct, terminé » prononcé par l\'appelant', validation: true },
  { id: 'X03', sujet: 'Format de l\'appel urgent', a: 'MEMO et DIAPO Q13 : « URGENT URGENT URGENT [Dest] de [Émet], Parlez ! »', b: 'DIAPO diapo ≈16 : « Infirmerie de Volante URGENT, parlez ! »', choix: 'Format du mémo (URGENT ×3 en tête)', validation: true },
  { id: 'X04', sujet: 'Contraction « de / du »', a: 'MEMO : « VECTRA Seine du VPS Seine Alpha », « de l\'infirmerie Golf »', b: 'DIAPO : « Volante de Infirmerie », « PSA Principal de Volante PSA Principal Unité »', choix: 'Contraction grammaticale du mémo (du VPS, de l\'infirmerie, de Volante) ; réglable', validation: false },
  { id: 'X05', sujet: 'Échelle de réception', a: 'MEMO : force (fort, assez fort, faible, très faible) × lisibilité (clair, lisible, déformé, avec interférences)', b: 'DIAPO diapo ≈14 : « Fort et clair », « Hachuré », « Non reçu »', choix: 'Les deux échelles sont reconnues', validation: false },
  { id: 'X06', sujet: 'Alphabet', a: 'MEMO : November, Whiskey, Zoulou', b: 'DIAPO : Novembre, Whisky, Zulu', choix: 'Graphie du mémo (prononciation identique)', validation: false },
  { id: 'X07', sujet: 'Âge approximatif', a: 'Cahier des charges : conserver le caractère approximatif', b: 'DIAPO Q8 : « une cinquantaine d\'années » → « 50 ans »', choix: 'Conserver « d\'une cinquantaine d\'années » (pas d\'invention de précision)', validation: true },
  { id: 'X08', sujet: 'Prise en charge : en l\'air ou conversation', a: 'MEMO : conversation avec autorisation, « est-ce reçu ? Parlez ! »', b: 'DIAPO Q3 : message sans destinataire', choix: 'Conversation (mémo)', validation: true },
  { id: 'X09', sujet: 'Demande : appel préalable', a: 'MEMO rubrique « Messages avec autorisation de prise de parole » : appel puis message', b: 'MEMO exemples « Demande » : le message commence directement par « VECTRA Seine de Volante Alpha, je demande… »', choix: 'Appel préalable affiché (réseau partagé, 4 temps de la diapo)', validation: true },
  { id: 'X10', sujet: 'Indicatif dans l\'appel du bilan d\'ambiance', a: 'Règle « [Destinataire] de [Émetteur] »', b: 'DIAPO ≈18 : « Volante PSA Principal Unité pour PSA Principal, parlez » (« pour » au lieu de « de »)', choix: '« de »', validation: false },
  { id: 'X11', sujet: 'Q12 conscient / inconscient', a: 'Énoncé : « serait inconscient »', b: 'Corrigé : « homme conscient »', choix: 'Sans effet sur l\'application (exemple de quiz)', validation: true },
  { id: 'X12', sujet: 'Formule « Bonsoir à tous »', a: 'DIAPO Q4 : « Bonsoir à tous, la VL … »', b: 'Aucun autre exemple ne salue', choix: 'Salutation non ajoutée par défaut', validation: false },
];
