# Référentiel radio Radio Assist

Document généré automatiquement depuis `js/data/referentiel.js`. Pour modifier une règle, éditez ce fichier JavaScript puis relancez `node tools/build-referentiel.mjs` et `node tests/run.mjs`.

> Les repères de page marqués « ≈ » sont estimés (le texte extrait des PDF ne contient pas la pagination). À vérifier sur les documents originaux.

## Sources

| Id | Document | Version | Rôle | Pagination |
|---|---|---|---|---|
| MEMO | Memo Message Radio.pdf | v1.0.10 (v1.0 novembre 2022), Protection Civile Paris Seine | principal | Mémo recto/verso. Repère = rubrique du mémo (pagination non extraite). |
| DIAPO | Radio - Diapo - Paris 13.pdf | 2023-03, mise à jour manœuvre mai 2026 (14/05/2026) | principal | Numéros de diapositive estimés (≈) par comptage du contenu extrait. |
| EVAC | Mémo Chef Évacuation V2.0.pdf | novembre 2025 | contexte | Fiche recto/verso. Repère = rubrique. |
| COND | Support formation conducteur VL - VTP - VTU - Version 2021 2.pptx | 2021, mise à jour janvier 2023 | contexte | Numéros de diapositive imprimés sur les diapos (lus dans le texte extrait). |

## Règles générales (conventions)

| Id | Thème | Règle | Sources |
|---|---|---|---|
| C01 | Ordre des indicatifs | Toujours « [Destinataire] de [Émetteur] » : on nomme d'abord celui qu'on appelle, puis soi-même. | MEMO rubrique « Structure classique » : « [Destinataire] de [Émetteur], Parlez ! »<br>DIAPO diapo ≈16 « Structure des conversations » : « Destinataire DE Emetteur » |
| C02 | Message en l'air | Les messages de déplacement et de présentation se passent sans appeler de destinataire : « [Émetteur] + [message] ». Pas de collation. | MEMO rubrique « Messages en l'air » : « [Emetteur] + [message] »<br>DIAPO diapo ≈15–16 « Deux types de message » : « Pas de destinataire - Informer de ses déplacements » |
| C03 | Conversation en 4 temps | Appel (« Parlez ! »), réponse du correspondant (« Transmettez ! »), message terminé par « est-ce reçu ? Parlez ! », collation du correspondant (« est-ce correct ? Parlez ! »), clôture par l'appelant (« correct, terminé »). | MEMO rubrique « Exemples / Renseignement » : « VECTRA Seine du VPS Seine Alpha, Parlez ! »<br>DIAPO diapo ≈16 « Structure des conversations » : « 4 temps » |
| C04 | Collation | Le destinataire collationne l'entièreté du message. L'application ne génère jamais la collation du correspondant : elle n'apparaît qu'en indication discrète. | MEMO rubrique « Demande » : « Le destinataire collationne l'entièreté du message. » |
| C05 | Fin d'échange | Celui qui appelle est celui qui raccroche : l'appelant clôt par « correct, terminé ». | DIAPO diapo ≈13 « Règles de base » : « Celui qui « appelle » est également celui qui « raccroche » »<br>MEMO rubrique « Exemples » : « VECTRA Seine du VPS Seine Alpha, correct terminé. » |
| C06 | Indicatifs, jamais de nom | Utiliser les indicatifs, jamais de nom de personne. L'application retire les noms et numéros de téléphone dictés. | DIAPO diapo ≈13 « Règles de base » : « Utiliser les indicatifs (jamais de nom) » |
| C07 | Concision | Être concis mais précis ; prendre quelques secondes pour formuler avant de transmettre ; si le message est long, interrompre l'émission par intermittence. | DIAPO diapo ≈13 « Règles de base » : « Être concis mais précis »<br>DIAPO diapo ≈9 « A savoir » : « Prendre quelques secondes pour formuler correctement un message » |
| C08 | Vouvoiement | Toujours vouvoyer son interlocuteur. | DIAPO diapo ≈13 « Règles de base » : « Toujours vouvoyer son interlocuteur » |
| C09 | Confidentialité | Toute communication est audible par toutes les radios du canal ; les réseaux relayés sont enregistrés. Pas d'information nominative. | DIAPO diapo ≈9 « A savoir » : « Toute communication sur les réseaux relayés sont enregistrées » |
| C10 | Réseau dirigé | En réseau dirigé, communications adressées uniquement au commandement ; autorisation obligatoire pour s'adresser à un autre destinataire. | DIAPO diapo ≈9 « Réseau dirigé » : « Autorisation obligatoire pour s'adresser à un autre destinataire »<br>MEMO rubrique « Messages divers » : « je demande l'autorisation de converser avec le VPS Seine Bravo » |
| C11 | Horaires | Les horaires se donnent sur 4 chiffres : 00h30 → « 0030 » (« trente ») ; 12h15 → « 1215 » (« mille deux cent quinze »). | MEMO rubrique « Horaires » : « 12h15: se dit 1215 mille deux cent quinze » |
| C12 | Alphabet phonétique | Épeler lettres isolées, indicatifs et coordonnées avec l'alphabet phonétique (« porte Charlie », « carroyage Hotel 15 »). | MEMO rubrique « Alphabet » : « Alpha … Zoulou »<br>DIAPO diapo ≈25–26 « Alphabet phonétique OTAN » : « Indicatifs (« Golf 2 »), Coordonnées (« Rendez-vous en Roméo 3 ») » |
| C13 | Chiffres | En cas de mauvaise réception, les chiffres s'énoncent : 0 « zéro comme rien », 1 « unité / un tout seul », 2 « deux comme un et un », 3 « deux et un », 4 « deux fois deux », 5 « trois et deux », 6 « deux fois trois », 7 « quatre et trois », 8 « deux fois quatre », 9 « cinq et quatre ». | MEMO rubrique « Chiffres » : « 2 Deux comme un et un »<br>DIAPO diapo ≈27 « Chiffre / Énumération » |
| C14 | Message urgent | « URGENT URGENT URGENT [Destinataire] de [Émetteur], Parlez ! » ; priorité sur le réseau ; autorisation de parole nécessaire. Réservé à la détresse vitale avec demande de moyens, ou à l'équipe en danger. Jamais déclenché automatiquement par l'application : l'utilisateur doit le demander explicitement ou le confirmer. | MEMO rubrique « MESSAGE URGENT » : « URGENT URGENT URGENT VECTRA Seine de Volante Alpha, Parlez ! »<br>MEMO rubrique « Messages divers » : « Détresse vitale avec demande de moyens (équipe médicale, police) ; Équipe en danger »<br>DIAPO diapo ≈53–54 Quiz Q13 : « Urgent Urgent Urgent, Vectra Seine de Volante Arrivée, parlez ! » |
| C15 | Message circonstanciel | Contenu : sexe, âge, urgence vitale (oui/non), ce qui s'est passé, quand, devenir (bilan en cours, LSP, transfert PSA). Autorisation de parole nécessaire. | MEMO rubrique « MESSAGE CIRCONSTANCIEL » : « Prise en charge d'un homme de 50 ans, pas d'urgence vitale, pour un traumatisme d'épaule suite à une chute mécanique, bilan en cours. »<br>DIAPO diapo ≈24 « Formules classiques » : « Bilan circonstanciel : Notion de détresse vitale, Bilan en cours » |
| C16 | Demande | « [Destinataire] de [Émetteur], je demande [matériel / moyen humain / médical] à [lieu], pour [motif], est-ce reçu ? Parlez ! » | MEMO rubrique « Demande » : « je demande [matériel, moyen humain, médical] à [lieu], pour [brancardage …], est-ce reçu ? Parlez ! »<br>DIAPO diapo ≈23 « Vocabulaire » : « Je demande… (quoi) pour… (raison) » |
| C17 | Indicatif VECTRA | Depuis 2018 (PCP → PCPS) on ne dit plus « VECTRA 75 » mais « VECTRA Seine ». Applicable aux autres indicatifs. | DIAPO diapo ≈11 « Indicatifs » : « on ne dit plus VECTRA 75, mais VECTRA Seine » |
| C18 | Mouvements de véhicule | Tout mouvement du véhicule (départ, arrivée…) est signalé par radio. En évacuation : message radio (canal dédié) + statut Argos au départ, à l'hôpital, au retour, à la disponibilité, puis message sur le canal OPS Seine. | COND diapo 11 « Prise en charge d'un véhicule » : « Par radio : tout mouvement du véhicule (départ, arrivée…) »<br>EVAC rubriques « Le transport », « À l'hôpital », « Retour vers le poste » : « Message radio + statut Argos » |
| C19 | Changement de canal | Une fois sur le poste de secours, passer sur le canal dédié au poste (note de service, briefing). | MEMO rubrique « Changement de canal » : « changement de canal vers le canal dédié au poste de secours » |
| C20 | Pas de décision médicale | L'application reformule uniquement ce qui est dicté. Elle n'ajoute ni diagnostic, ni gravité, ni absence d'urgence vitale non dite, et conserve les âges approximatifs et les conditionnels (« aurait chuté »). | DIAPO diapo ≈22 exemple « Intervention avec recherche de victime » : « un homme de 20 ans qui aurait chuté sans notion de malaise ni détresse vitale » |

## Types de messages

### Prise en charge (message circonstanciel) (`prise_en_charge`)

- Mode : conv
- Informations requises : sexe, age, uv, motif
- Corps du message : `[{apres_recherche} ]prise en charge {victime}[, {uv}][, {etat}][, pour {motif}][ {circ}][, {quand}][, {lieu}][, {devenir}][, {demande}]`
- Tours de parole :
  1. **Moi** (appel) : `{dest} {deEmet}, parlez !`
  2. _Correspondant (attendu)_ (attente) : `Attendre : « {emet} {deDest}, transmettez ! »`
  3. **Moi** (message) : `{dest} {deEmet}, {corps}, est-ce reçu ? Parlez !`
  4. _Correspondant (attendu)_ (attente) : `Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)`
  5. **Moi** (fin) : `{dest} {deEmet}, correct, terminé.`
- Sources : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » : « VECTRA Seine du VPS Seine Alpha, prise en charge d'un homme de 20 ans, pas d'urgence vitale, pour un traumatisme de la cheville suite à une chute mécanique, bilan en cours, est-ce reçu ? Parlez ! »<br>MEMO rubrique « MESSAGE CIRCONSTANCIEL » : « Sexe, Âge, Urgence vitale ?, Ce qu'il s'est passé, Quand ?, Devenir »<br>DIAPO diapo ≈22 « Intervention avec recherche de victime » : « après recherche prise en charge d'un homme de 20 ans … Je demande un lot d'attelle de membre et une chaise. »

### Demande de moyens (`demande_moyens`)

- Mode : conv
- Informations requises : moyens, lieu, motif_demande
- Tours de parole :
  1. **Moi** (appel) : `{dest} {deEmet}, parlez !`
  2. _Correspondant (attendu)_ (attente) : `Attendre : « {emet} {deDest}, transmettez ! »`
  3. **Moi** (message) : `{dest} {deEmet}, je demande {moyens}[ {lieu}][, pour {motif_demande}], est-ce reçu ? Parlez !`
  4. _Correspondant (attendu)_ (attente) : `Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)`
  5. **Moi** (fin) : `{dest} {deEmet}, correct, terminé.`
- Sources : MEMO rubrique « Demande » : « je demande [matériel, moyen humain, médical] à [lieu], pour [brancardage, victime en arrêt cardio-respiratoire], est-ce reçu ? Parlez ! »<br>MEMO rubrique « Demande de moyen » : « VECTRA Seine de Volante Bravo, je demande un MID et un plan dur à l'aile Ouest pour brancardage d'une victime traumatisée, est-ce reçu ? Parlez ! »<br>MEMO rubrique « Exemples / Demande » : « je demande une chaise à l'entrée 4 du stade, carroyage Hotel 15, pour brancardage d'une personne blessée »

### Message URGENT (`message_urgent`)

- Mode : urgent
- Corps du message : `[{renseignement}][prise en charge {victime}][, {uv}][, {etat}][, pour {motif}][ {circ}][, {lieu}][, {gestes}][, je demande {moyens}]`
- Tours de parole :
  1. **Moi** (appel) : `URGENT URGENT URGENT, {dest} {deEmet}, parlez !`
  2. _Correspondant (attendu)_ (attente) : `Attendre : « À toutes les stations, silence sauf urgence. {emet} {deDest}, transmettez. »`
  3. **Moi** (message) : `{corps}, est-ce reçu ? Parlez !`
  4. _Correspondant (attendu)_ (attente) : `Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)`
  5. **Moi** (fin) : `{dest} {deEmet}, correct, terminé.`
- Sources : MEMO rubrique « MESSAGE URGENT » : « URGENT URGENT URGENT VECTRA Seine de Volante Alpha, Parlez ! — Priorité sur le réseau »<br>DIAPO diapo ≈53–54 Quiz Q13 (corrigé) : « Prise en charge d'un homme 40 ans en arrêt cardio-respiratoire, début de la RCP, je demande une équipe médical et un renfort massage, est-ce reçu ? Parlez ! »

### Essai radio (`essai_radio`)

- Mode : conv
- Tours de parole :
  1. **Moi** (appel) : `{dest} {deEmet}, pour essai radio, parlez !`
  2. _Correspondant (attendu)_ (attente) : `Attendre : « {emet} {deDest}, vous êtes reçu fort et clair, parlez ! »`
  3. **Moi** (fin) : `{dest} {deEmet}, {reception} également, terminé.`
  4. _Correspondant (attendu)_ (note) : `Adapter « fort et clair » à ta propre réception. Échelle : force (fort, assez fort, faible, très faible) × lisibilité (clair, lisible, déformé, avec interférences).`
- Sources : MEMO rubrique « Essai radio » : « Volante de VECTRA pour essai radio, Parlez ! — VECTRA de Volante vous êtes reçu Fort et Clair, Parlez ! »<br>DIAPO diapo ≈14 « Force et lisibilité » : « Volante Alpha de Infirmerie, fort et clair également, terminé »

### Réponse à un essai radio (`reponse_essai`)

- Mode : reponse
- Informations requises : reception
- Tours de parole :
  1. **Moi** (message) : `{dest} {deEmet}, vous êtes reçu {reception}, parlez !`
- Sources : MEMO rubrique « Essai radio » : « VECTRA de Volante vous êtes reçu Fort et Clair, Parlez ! »<br>DIAPO diapo ≈49–50 Quiz Q11 : « PSA Paris de Volante Paris, vous êtes reçu fort et clair. »

### Bilan d'ambiance (`bilan_ambiance`)

- Mode : conv
- Informations requises : ambiance
- Tours de parole :
  1. **Moi** (appel) : `{dest} {deEmet}, parlez !`
  2. _Correspondant (attendu)_ (attente) : `Attendre : « {emet} {deDest}, transmettez ! »`
  3. **Moi** (message) : `{dest} {deEmet}, [pour un bilan d'ambiance, ]le bilan d'ambiance est : {ambiance}[, {lieu}], est-ce reçu ? Parlez !`
  4. _Correspondant (attendu)_ (attente) : `Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)`
  5. **Moi** (fin) : `{dest} {deEmet}, correct, terminé.`
- Sources : MEMO rubrique « Bilan d'ambiance » : « VECTRA Seine de l'infirmerie Golf, le bilan d'ambiance est : calme-agitée-mouvementée/fluide-dense. »<br>DIAPO diapo ≈18 « Exemple – Bilan d'ambiance » et ≈24 « Formules classiques » : « Nombre de personnes, Agitation, En cours ou terminé, mouvement »

### Départ / déplacement (en l'air) (`depart_deplacement`)

- Mode : air
- Tours de parole :
  1. **Moi** (message) : `{Emet}[ {ecoute}] quitte {origine} et fait route vers {destination}.`
- Sources : MEMO rubrique « Exemples / Information » : « VPS Seine Alpha prend l'écoute, quitte son emplacement et fait route vers le Parc des Princes. »<br>COND diapo 11 : « Par radio : tout mouvement du véhicule (départ, arrivée…) »

### Début de poste (en l'air) (`debut_poste`)

- Mode : air
- Tours de parole :
  1. **Moi** (message) : `{Emet} se présente à son poste de secours[ {lieu}].`
- Notes : Une fois sur le poste : passer sur le canal dédié au poste de secours (note de service, briefing).
- Sources : MEMO rubrique « Message début et fin de poste » : « Le VPS Seine Alpha se présente à son poste de secours dans le 12° arrondissement. »

### Fin de poste (en l'air) (`fin_poste`)

- Mode : air
- Tours de parole :
  1. **Moi** (message) : `{Emet} quitte son poste de secours et fait route vers {destination}.`
- Sources : MEMO rubrique « Message début et fin de poste » : « Le VPS Seine Alpha quitte son poste de secours et fait route vers son local. »

### Début de volante (en l'air) (`debut_volante`)

- Mode : air
- Tours de parole :
  1. **Moi** (message) : `{Emet} débute sa volante.`
- Sources : DIAPO diapo ≈31–32 Quiz Q2 (corrigé) : « La volante -indicatif- débute sa volante. »

### Début de maraude (en l'air) (`debut_maraude`)

- Mode : air
- Tours de parole :
  1. **Moi** (message) : `[{adresse_air}, ]{emetArt} prend l'écoute, quitte son local et débute sa maraude.`
- Sources : DIAPO diapo ≈35–36 Quiz Q4 (corrigé) : « Bonsoir à tous, la VL Charenton Bravo prend l'écoute, quitte son local et débute sa maraude. »<br>DIAPO diapo ≈41–42 Quiz Q7 (corrigé) : « Régulation SAMU, la VL Paris 13 prend l'écoute, quitte son local et débute sa maraude. »

### Fin de maraude (en l'air) (`fin_maraude`)

- Mode : air · **format non documenté, proposé par analogie (à valider)**
- Tours de parole :
  1. **Moi** (message) : `{Emet} termine sa maraude et fait route vers {destination}.`
- Sources : DIAPO diapo ≈24 « Formules classiques » : « Début et fin de maraude »

### Départ sur intervention (`depart_intervention`)

- Mode : air
- Informations requises : lieu, motif
- Tours de parole :
  1. **Moi** (message) : `{dest}, {emetArt} {parti} {lieu} pour {motif}.`
- Sources : MEMO rubrique « Départ de volante sur intervention » : « VECTRA Seine, la Volante Charlie partie (adresse) pour [motif: personne malade/blessée/accident de la circulation/tentative de suicide...] »

### Collation d'un ordre de départ reçu (`collation_ordre`)

- Mode : reponse
- Informations requises : lieu, motif
- Tours de parole :
  1. **Moi** (message) : `Reçu, {emetArt} {parti} {lieu} pour {motif}, est-ce correct ? Parlez !`
  2. _Correspondant (attendu)_ (attente) : `Attendre : « Correct, terminé. »`
- Sources : DIAPO diapo ≈51–52 Quiz Q12 (corrigé) : « Reçu, la Volante Arrivée parti au kilomètre 19 pour un homme conscient qui ferait un malaise, est-ce correct ? Parlez ! »<br>DIAPO diapo ≈19 exemple : « PSA Principal c'est reçu pour la Volante PSA Principal Unité parti pour une personne blessée au niveau de l'escalier Alpha, est-ce correct parlez ? »

### Arrivée sur intervention (en l'air) (`arrivee_intervention`)

- Mode : air
- Tours de parole :
  1. **Moi** (message) : `{Emet} se présente sur les lieux de l'intervention[, {lieu}].`
- Sources : MEMO rubrique « Présentation de volante sur le lieu d'intervention » : « La Volante Charlie se présente sur les lieux de l'intervention. »<br>DIAPO diapo ≈16 : « Volante Alpha se présente en porte Charlie »

### Présentation sur un lieu (en l'air) (`presentation_lieu`)

- Mode : air
- Informations requises : lieu
- Tours de parole :
  1. **Moi** (message) : `{Emet} se présente {lieu}.`
- Sources : DIAPO diapo ≈45–46 Quiz Q9 (corrigé) : « Le VPS Paris 13 se présente au Stade de France. »<br>DIAPO diapo ≈16 : « Volante Alpha se présente en porte Charlie »

### Confirmation d'appel et d'adresse (`confirmation_appel`)

- Mode : conv
- Informations requises : lieu
- Tours de parole :
  1. **Moi** (appel) : `{dest} {deEmet}, parlez !`
  2. _Correspondant (attendu)_ (attente) : `Attendre : « {emet} {deDest}, transmettez ! »`
  3. **Moi** (message) : `{dest} {deEmet}, je demande confirmation d'appel et d'adresse pour l'intervention {lieu}[ pour {motif}], est-ce reçu ? Parlez !`
  4. _Correspondant (attendu)_ (attente) : `Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)`
  5. **Moi** (fin) : `{dest} {deEmet}, correct, terminé.`
- Sources : MEMO rubrique « Confirmation appel et adresse » : « je demande confirmation d'appel et d'adresse pour l'intervention à gauche de la scène pour une personne malade, est-ce reçu ? Parlez ! »

### Victime introuvable (`victime_introuvable`)

- Mode : conv
- Tours de parole :
  1. **Moi** (appel) : `{dest} {deEmet}, parlez !`
  2. _Correspondant (attendu)_ (attente) : `Attendre : « {emet} {deDest}, transmettez ! »`
  3. **Moi** (message) : `{dest} {deEmet}, victime introuvable[ {lieu}] et recherche en cours, est-ce reçu ? Parlez !`
  4. _Correspondant (attendu)_ (attente) : `Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)`
  5. **Moi** (fin) : `{dest} {deEmet}, correct, terminé.`
- Sources : DIAPO diapo ≈20 « Intervention avec recherche de victime » : « victime introuvable au niveau de l'escalier Alpha et recherche en cours, est-ce reçu parlez ? »

### Devenir de la victime (`devenir_victime`)

- Mode : conv
- Informations requises : devenir
- Tours de parole :
  1. **Moi** (appel) : `{dest} {deEmet}, parlez !`
  2. _Correspondant (attendu)_ (attente) : `Attendre : « {emet} {deDest}, transmettez ! »`
  3. **Moi** (message) : `{dest} {deEmet}, {devenir}, est-ce reçu ? Parlez !`
  4. _Correspondant (attendu)_ (attente) : `Attendre la collation (le correspondant peut donner l'heure, ex. « … à 1144 »).`
  5. **Moi** (fin) : `{dest} {deEmet}, message reçu[ à {heure_collation}].`
- Sources : MEMO rubrique « Devenir de la victime » : « VECTRA Seine de Volante PSA Alpha, faisons route vers PSA Alpha, est-ce reçu ? Parlez ! … VECTRA Seine de Volante PSA Alpha, message reçu à 1144. »<br>MEMO rubrique « MESSAGE VPS EVAC » : « Devenir (bilan en cours, LSP, transfert PSA) »

### Départ vers l'hôpital (en l'air) (`depart_hopital`)

- Mode : air
- Informations requises : hopital
- Tours de parole :
  1. **Moi** (message) : `{Emet} fait route vers {hopital}.`
- Notes : Statut Argos à mettre à jour (Mémo Chef Évacuation).
- Sources : MEMO rubrique « MESSAGE VPS EVAC / Départ vers l'hôpital » : « Le VPS Seine Alpha fait route vers l'hôpital Tenon. »<br>EVAC rubrique « Le transport » : « Message radio (sur le canal dédié) + statut Argos »

### Présentation à l'hôpital (en l'air) (`arrivee_hopital`)

- Mode : air
- Informations requises : hopital
- Tours de parole :
  1. **Moi** (message) : `{Emet} se présente à {hopital}.`
- Notes : Statut Argos à mettre à jour (Mémo Chef Évacuation).
- Sources : MEMO rubrique « MESSAGE VPS EVAC / Présentation à l'hôpital » : « Le VPS Seine Alpha se présente à l'hôpital Tenon. »<br>EVAC rubrique « À l'hôpital » : « Message radio + statut Argos »

### Retour vers le dispositif (en l'air) (`retour_dps`)

- Mode : air
- Tours de parole :
  1. **Moi** (message) : `{Emet} quitte {origine} et fait route vers {destination}.`
- Notes : Retour sans avertisseur ; statut Argos (Mémo Chef Évacuation).
- Sources : MEMO rubrique « Retour vers le DPS » : « Le VPS Seine Alpha quitte l'hôpital et fait route vers son DPS "Foire du Trône" à Paris 12. »<br>EVAC rubrique « Retour vers le poste » : « Message radio + statut Argos ; retour sans avertisseur »

### Présentation au dispositif (en l'air) (`arrivee_dps`)

- Mode : air
- Tours de parole :
  1. **Moi** (message) : `{Emet} se présente à son DPS[ {dps}].`
- Sources : MEMO rubrique « Présentation au DPS » : « Le VPS Seine Alpha se présente à son DPS à la foire du trône. »

### Disponibilité (`disponibilite`)

- Mode : air · **format non documenté, proposé par analogie (à valider)**
- Tours de parole :
  1. **Moi** (message) : `[{dest}, ]{emetArt} est disponible[ {lieu}].`
- Sources : EVAC rubrique « Retour vers le poste » : « Message radio + statut Argos indiquant au poste de secours sa disponibilité ; Message radio canal OPS Seine »

### Indisponibilité / faites partir les secours (`indisponibilite`)

- Mode : air
- Informations requises : lieu, motif
- Tours de parole :
  1. **Moi** (message) : `Faites partir les secours {lieu} pour {motif}[ en remplacement {deEmetRempl} indisponible[ ({raison_indispo})]].`
- Sources : MEMO rubrique « Présentation spontanée / si indisponible / Accident ou autre problème » : « Faites partir les secours au [adresse] pour [motif] en remplacement du VPS Seine Alpha indisponible [motif: panne/accident]. »

### Présentation spontanée (`presentation_spontanee`)

- Mode : air
- Informations requises : lieu, motif
- Tours de parole :
  1. **Moi** (message) : `Présentation spontanée {lieu} pour {motif}.`
- Sources : MEMO rubrique « Présentation spontanée » : « si disponible : Présentation spontanée ou ... [adresse] pour [motif]. »

### Changement de canal (`changement_canal`)

- Mode : air · **format non documenté, proposé par analogie (à valider)**
- Informations requises : canal
- Tours de parole :
  1. **Moi** (message) : `{Emet} passe sur le canal {canal}.`
- Sources : MEMO rubrique « Changement de canal » : « changement de canal vers le canal dédié au poste de secours (note de service, briefing) »<br>DIAPO diapo ≈8 « Canaux de transmission »

### Autorisation de converser (`autorisation_converser`)

- Mode : conv
- Informations requises : autre
- Tours de parole :
  1. **Moi** (appel) : `{dest} {deEmet}, parlez !`
  2. _Correspondant (attendu)_ (attente) : `Attendre : « {emet} {deDest}, transmettez ! »`
  3. **Moi** (message) : `{dest} {deEmet}, je demande l'autorisation de converser avec {autre}, est-ce reçu ? Parlez !`
  4. _Correspondant (attendu)_ (attente) : `Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)`
  5. **Moi** (fin) : `{dest} {deEmet}, correct, terminé.`
- Sources : MEMO rubrique « Messages divers » : « VECTRA Seine de VPS Seine Alpha, je demande l'autorisation de converser avec le VPS Seine Bravo, est-ce reçu ? Parlez ! »<br>DIAPO diapo ≈9 « Réseau dirigé » : « Volante Alpha demande autorisation de converser avec le VPS Jaurès »

### Message de renseignement (`renseignement`)

- Mode : conv
- Tours de parole :
  1. **Moi** (appel) : `{dest} {deEmet}, parlez !`
  2. _Correspondant (attendu)_ (attente) : `Attendre : « {emet} {deDest}, transmettez ! »`
  3. **Moi** (message) : `{dest} {deEmet}, {renseignement}, est-ce reçu ? Parlez !`
  4. _Correspondant (attendu)_ (attente) : `Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)`
  5. **Moi** (fin) : `{dest} {deEmet}, correct, terminé.`
- Sources : MEMO rubrique « Renseignement » : « [Destinataire] de [Émetteur], [message de renseignement], est-ce reçu / est-ce correct ? Parlez ! »<br>DIAPO diapo ≈23 « Vocabulaire » : « Vous informe de… »

### Accident / problème de véhicule (`accident_vehicule`)

- Mode : conv · **format non documenté, proposé par analogie (à valider)**
- Informations requises : lieu
- Tours de parole :
  1. **Moi** (appel) : `{dest} {deEmet}, parlez !`
  2. _Correspondant (attendu)_ (attente) : `Attendre : « {emet} {deDest}, transmettez ! »`
  3. **Moi** (message) : `{dest} {deEmet}, je vous informe d'un accident de notre véhicule[ {lieu}][, {blesses}][, je demande {moyens}], est-ce reçu ? Parlez !`
  4. _Correspondant (attendu)_ (attente) : `Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)`
  5. **Moi** (fin) : `{dest} {deEmet}, correct, terminé.`
- Notes : Hors radio : contacter le VISU (01 43 37 03 03), constat amiable, fiche DG-10-03.
- Sources : COND diapo 34 « Accident : conduite à tenir » : « Aviser sa régulation demandeuse pour : informer de l'accident et des éventuels secouristes blessés, un remplacement éventuel du véhicule… »<br>EVAC rubrique « Procédure accident » : « Rendre compte au CP / CDD ; contacter le VISU 01.43.37.03.03 »

### Retard / difficultés de circulation (`retard_circulation`)

- Mode : conv · **format non documenté, proposé par analogie (à valider)**
- Tours de parole :
  1. **Moi** (appel) : `{dest} {deEmet}, parlez !`
  2. _Correspondant (attendu)_ (attente) : `Attendre : « {emet} {deDest}, transmettez ! »`
  3. **Moi** (message) : `{dest} {deEmet}, je vous informe de difficultés de circulation[ {lieu}], retard pour notre arrivée sur les lieux, est-ce reçu ? Parlez !`
  4. _Correspondant (attendu)_ (attente) : `Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)`
  5. **Moi** (fin) : `{dest} {deEmet}, correct, terminé.`
- Sources : COND diapo 19 « Autoroutes et routes express » : « informer immédiatement des difficultés de circulation qu'il rencontre et par la même du retard pour son arrivée sur les lieux »

### Formule de procédure (`divers`)

- Mode : air
- Tours de parole :
  1. **Moi** (message) : `{formule}`
- Sources : MEMO rubrique « Messages divers » : « Je vous contacte par TPH ; Répétez tout avant/après ; Annulez transmission »

## Vocabulaire

| Terme | Sens |
|---|---|
| formules | Vous informe de… · En présence de… · Prenons en charge… · Parti pour… · Je demande… (quoi) pour… (raison) · Est-ce reçu ? · C'est reçu / message non reçu · Est-ce correct ? · C'est correct · Correction · Pour bilan circonstanciel · Pour essai radio · Pour un bilan d'ambiance · Affirmatif / négatif · Collationner · Répéter · Attendez · Épeler · Demande autorisation de converser avec… · Attendez terminé · Attente sauf urgence |
| messagesDivers | Je vous contacte par TPH · Répétez tout avant […] · Répétez tout après […] · À toutes les stations, silence sauf urgence. · Annulez transmission |
| force | Fort · Assez fort · Faible · Très faible |
| lisibilite | Clair · Lisible · Déformé · Avec interférences |
| forceLisibiliteDiapo | Fort et clair · Hachuré · Non reçu |
| ambiance | {"agitation":["calme","agitée","mouvementée"],"densite":["fluide","dense"]} |
| sources | DIAPO diapo ≈23 « Vocabulaire spécifique à la radio » · MEMO rubriques « Essai radio », « Messages divers », « Bilan d'ambiance » |

## Alphabet phonétique (graphie du mémo)

A = Alpha · B = Bravo · C = Charlie · D = Delta · E = Echo · F = Foxtrot · G = Golf · H = Hotel · I = India · J = Juliet · K = Kilo · L = Lima · M = Mike · N = November · O = Oscar · P = Papa · Q = Quebec · R = Romeo · S = Sierra · T = Tango · U = Uniform · V = Victor · W = Whiskey · X = X-ray · Y = Yankee · Z = Zoulou

## Épellation des chiffres

0 : zéro comme rien · 1 : unité (un tout seul) · 2 : deux comme un et un · 3 : trois comme deux et un · 4 : quatre comme deux fois deux · 5 : cinq comme trois et deux · 6 : six comme deux fois trois · 7 : sept comme quatre et trois · 8 : huit comme deux fois quatre · 9 : neuf comme cinq et quatre

## Canaux

| Canal | Usage |
|---|---|
| 1 | OPS Seine |
| 2 | Bilans Seine |
| 3 | Tactique 1 |
| 4 | Tactique 2 |
| 5 | Tactique 3 |
| 6 | Tactique 4 |
| 7 | Tactique 5 |
| 8 | Tactique 6 |
| 9 | Parc des Princes |
| 10 | Accord Arena |
| 11 | Vectra Seine |
| 12 | OPEX |
| 13 | OPEX Seine |

## Indicatifs connus

| Indicatif | Détail |
|---|---|
| commandement | Régulation SAMU · Chef de Dispositif · CDD · VECTRA Seine · Echo Reuilly · PC Seine |
| cadres | Opé Seine · DG Seine · Opé Crise · VISU · COP · Tech Seine Crise |
| dps | PAM · PMA · PSA · Volante · Infirmerie · VPS · VL |
| source | {"doc":"DIAPO","page":"diapo ≈11 « Indicatifs »","extrait":"indicatifs les plus entendus sur poste"} |

## Analyse des quiz (Diapo Paris 13)

| Question | Repère | Statut | Texte | Remarque |
|---|---|---|---|---|
| Q2 | diapo ≈31–32 | correct | La volante -indicatif- débute sa volante. | Message en l'air conforme. |
| Q3 | diapo ≈33–34 | incomplet | La volante -indicatif-, prise en charge d'une femme de 28 ans, présentant des céphalées au niveau du grand hall. | Il manque le destinataire, la mention de l'urgence vitale (oui/non) exigée par le message circonstanciel du mémo, le bilan en cours et « est-ce reçu ? Parlez ! ». Le corrigé est un message en l'air alors que le mémo fait de la prise en charge une conversation. |
| Q4 | diapo ≈35–36 | correct (coquille) | Bonsoir à tous, la VL Charenton Bravo prends l'écoute, quitte son local et débute sa maraude. | « prends » → « prend ». « Bonsoir à tous » n'apparaît dans aucun autre exemple. |
| Q7 | diapo ≈41–42 | correct | Régulation SAMU, la VL Paris 13 prend l'écoute, quitte son local et débute sa maraude. | Message en l'air adressé à la régulation associative (mercredi et vendredi). |
| Q8 | diapo ≈43–44 | incorrect / à valider | Vectra de volante alpha, prise en charge d'un homme de 50 ans, inconscient, demande un plan dur et un renfort brancardage. | « Vectra » au lieu de « VECTRA Seine » ; l'âge approximatif (« une cinquantaine ») devient exact ; pas d'appel préalable ni « est-ce reçu ? Parlez ! » ; « renfort brancardage » n'est pas dans l'énoncé ; un homme inconscient relève peut-être du message URGENT (détresse vitale) : à trancher par un formateur. |
| Q9 | diapo ≈45–46 | correct | Le VPS Paris 13 se présente au Stade de France. |  |
| Q10 | diapo ≈47–48 | correct | CDD de volante Bravo, parlez. | L'énoncé cite « Bravo 2 », le corrigé « Bravo ». |
| Q11 | diapo ≈49–50 | correct | PSA Paris de Volante Paris, vous êtes reçu fort et clair. | Le mémo ajoute « Parlez ! » à la fin. |
| Q12 | diapo ≈51–52 | incohérent | Vectra : « … pour un homme conscient qui ferait un malaise » ; Volante : « Reçu, la Volante Arrivée parti au kilomètre 19 … » ; Vectra : « Correct, terminez. » | L'énoncé dit « inconscient », le corrigé « conscient ». Accord « parti » → « partie ». Clôture « terminez » (diapo) contre « terminé » (mémo). |
| Q13 | diapo ≈53–54 | correct (coquilles) | Urgent Urgent Urgent, Vectra Seine de Volante Arrivée, parlez ! … Prise en charge d'un homme 40 ans en arrêt cardio-respiratoire, début de la RCP, je demande une équipe médical et un renfort massage … | Conforme au mémo. « équipe médical » → « médicale ». L'âge 40 ans n'est pas dans l'énoncé. |

## Contradictions et points à valider par un humain

| Id | Sujet | Version A | Version B | Choix retenu dans l'app | À valider |
|---|---|---|---|---|---|
| X01 | Réponse à un appel | MEMO : « [Émetteur] de [Destinataire], Transmettez ! » | DIAPO diapo ≈16 : « Infirmerie de Volante, parlez » (mais les exemples suivants disent « transmettez ») | « Transmettez ! » (mémo et majorité des exemples) | Oui |
| X02 | Clôture | MEMO : « correct terminé » par l'appelant | DIAPO Q12/Q13 et exemples : « Correct, terminez » ; règle diapo ≈13 « celui qui appelle raccroche » | « correct, terminé » prononcé par l'appelant | Oui |
| X03 | Format de l'appel urgent | MEMO et DIAPO Q13 : « URGENT URGENT URGENT [Dest] de [Émet], Parlez ! » | DIAPO diapo ≈16 : « Infirmerie de Volante URGENT, parlez ! » | Format du mémo (URGENT ×3 en tête) | Oui |
| X04 | Contraction « de / du » | MEMO : « VECTRA Seine du VPS Seine Alpha », « de l'infirmerie Golf » | DIAPO : « Volante de Infirmerie », « PSA Principal de Volante PSA Principal Unité » | Contraction grammaticale du mémo (du VPS, de l'infirmerie, de Volante) ; réglable | Non |
| X05 | Échelle de réception | MEMO : force (fort, assez fort, faible, très faible) × lisibilité (clair, lisible, déformé, avec interférences) | DIAPO diapo ≈14 : « Fort et clair », « Hachuré », « Non reçu » | Les deux échelles sont reconnues | Non |
| X06 | Alphabet | MEMO : November, Whiskey, Zoulou | DIAPO : Novembre, Whisky, Zulu | Graphie du mémo (prononciation identique) | Non |
| X07 | Âge approximatif | Cahier des charges : conserver le caractère approximatif | DIAPO Q8 : « une cinquantaine d'années » → « 50 ans » | Conserver « d'une cinquantaine d'années » (pas d'invention de précision) | Oui |
| X08 | Prise en charge : en l'air ou conversation | MEMO : conversation avec autorisation, « est-ce reçu ? Parlez ! » | DIAPO Q3 : message sans destinataire | Conversation (mémo) | Oui |
| X09 | Demande : appel préalable | MEMO rubrique « Messages avec autorisation de prise de parole » : appel puis message | MEMO exemples « Demande » : le message commence directement par « VECTRA Seine de Volante Alpha, je demande… » | Appel préalable affiché (réseau partagé, 4 temps de la diapo) | Oui |
| X10 | Indicatif dans l'appel du bilan d'ambiance | Règle « [Destinataire] de [Émetteur] » | DIAPO ≈18 : « Volante PSA Principal Unité pour PSA Principal, parlez » (« pour » au lieu de « de ») | « de » | Non |
| X11 | Q12 conscient / inconscient | Énoncé : « serait inconscient » | Corrigé : « homme conscient » | Sans effet sur l'application (exemple de quiz) | Oui |
| X12 | Formule « Bonsoir à tous » | DIAPO Q4 : « Bonsoir à tous, la VL … » | Aucun autre exemple ne salue | Salutation non ajoutée par défaut | Non |
