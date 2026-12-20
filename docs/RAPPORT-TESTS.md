# Rapport des scénarios de test du moteur

Généré le 2026-12-20 00:47 UTC par `node tests/run.mjs`.

**Résultat : 68/68 scénarios réussis.** Temps de traitement du moteur : moyenne 1.2 ms, maximum 34.2 ms (Node v22.23.5, conteneur Linux ; à mesurer sur iPhone).

Configuration par défaut : émetteur « Volante Alpha », destinataire « VECTRA Seine », dispositif « Foire du Trône ».

Chaque scénario vérifie automatiquement : le type de message, les formulations attendues, l'absence d'éléments inventés, les questions posées pour les informations manquantes, les avertissements, et le contrôle de fidélité (chiffres, preuves, négations, incertitudes, données nominatives, urgence non déclenchée seule).

## ✅ S01 · Prise en charge

- **Dictée** : « Alors là je suis avec une dame qui a une quarantaine d'années, elle est tombée dans les escaliers, elle s'est fait mal au genou droit, pas d'urgence vitale et on est en train de faire le bilan. »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = femme · age = d'une quarantaine d'années · uv = pas d'urgence vitale (neg) · bilan = bilan en cours · motifs = douleur au genou droit · circonstances = une chute dans les escaliers
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'une femme d'une quarantaine d'années, pas d'urgence vitale, pour une douleur au genou droit suite à une chute dans les escaliers, bilan en cours, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S02 · Demande de matériel

- **Dictée** : « Il me faudrait une chaise de transport à l'entrée numéro 4 du stade, au niveau du portail bleu, pour descendre une personne blessée. »
- **Type** : Demande de moyens (`demande_moyens`)
- **Extrait** : motifDemande = brancardage d'une personne blessée · motifs = personne blessée · lieux = à l'entrée 4 du stade ; au niveau du portail bleu · moyens = chaise
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, je demande une chaise à l'entrée 4 du stade, au niveau du portail bleu, pour brancardage d'une personne blessée, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Règles** : MEMO rubrique « Demande » ; MEMO rubrique « Demande de moyen » ; MEMO rubrique « Exemples / Demande »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S03 · Départ hôpital

- **Dictée** : « On quitte le poste, direction l'hôpital Tenon avec la victime. »
- **Type** : Départ vers l'hôpital (en l'air) (`depart_hopital`) · config : {"emet":"VPS Seine Alpha","dest":"VECTRA Seine","dispositif":"Foire du Trône"}
- **Extrait** : hopital = l'hôpital Tenon
- **Message** :
  - 🎙️ Le VPS Seine Alpha fait route vers l'hôpital Tenon.
- **Règles** : MEMO rubrique « MESSAGE VPS EVAC / Départ vers l'hôpital » ; EVAC rubrique « Le transport »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S04 · Prise en charge complète (mémo)

- **Dictée** : « Prise en charge d'un homme de 20 ans, pas d'urgence vitale, traumatisme de la cheville suite à une chute mécanique, bilan en cours. »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = homme · age = de 20 ans · uv = pas d'urgence vitale (neg) · bilan = bilan en cours · motifs = traumatisme de la cheville · circonstances = une chute mécanique
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'un homme de 20 ans, pas d'urgence vitale, pour un traumatisme de la cheville suite à une chute mécanique, bilan en cours, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S05 · Malaise sans PC (mémo)

- **Dictée** : « On a une jeune fille de 15 ans qui a fait un malaise, pas de perte de connaissance, pas d'urgence vitale, bilan en cours »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`) · config : {"emet":"Volante Charlie","dest":"VECTRA Seine"}
- **Extrait** : sexe = femme · age = de 15 ans · uv = pas d'urgence vitale (neg) · bilan = bilan en cours · etat = sans perte de connaissance (neg) · motifs = malaise
- **Message** :
  - 🎙️ VECTRA Seine de Volante Charlie, parlez !
  - _(attendu)_ Attendre : « Volante Charlie de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Charlie, prise en charge d'une femme de 15 ans, pas d'urgence vitale, pour un malaise sans perte de connaissance, bilan en cours, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Charlie, correct, terminé.
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S06 · Incomplet : âge et UV manquants

- **Dictée** : « J'ai un monsieur qui s'est tordu la cheville en courant »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = homme · motifs = torsion de la cheville · circonstances = en courant
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'un homme [âge ?], [urgence vitale ?], pour une torsion de la cheville en courant, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Questions** : Quel âge approximatif ? · Urgence vitale ?
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S07 · Incomplet : sexe manquant

- **Dictée** : « Prise en charge d'une personne de 30 ans pour des maux de tête, pas d'urgence vitale »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : age = de 30 ans · uv = pas d'urgence vitale (neg) · motifs = céphalées
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'une personne [sexe ?] de 30 ans, pas d'urgence vitale, pour des céphalées, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Questions** : Homme ou femme ?
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S08 · Âge approximatif

- **Dictée** : « un papy d'environ 80 ans, il a mal au dos, pas de détresse vitale »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = homme · age = d'environ 80 ans · uv = pas d'urgence vitale (neg) · motifs = douleur au dos
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'un homme d'environ 80 ans, pas d'urgence vitale, pour une douleur au dos, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S09 · Âge en fourchette

- **Dictée** : « une femme de 30 ou 35 ans, douleur au poignet gauche, pas d'urgence vitale, bilan en cours »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = femme · age = de 30 à 35 ans · uv = pas d'urgence vitale (neg) · bilan = bilan en cours · motifs = douleur au poignet gauche
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'une femme de 30 à 35 ans, pas d'urgence vitale, pour une douleur au poignet gauche, bilan en cours, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S10 · Hésitations et répétitions

- **Dictée** : « euh alors euh on a on a une une dame de de 60 ans euh qui a fait un malaise, bon ben pas d'urgence vitale voilà »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = femme · age = de 60 ans · uv = pas d'urgence vitale (neg) · motifs = malaise
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'une femme de 60 ans, pas d'urgence vitale, pour un malaise, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S11 · Correction orale (âge)

- **Dictée** : « un homme de 40 ans, non pardon, 50 ans, douleur thoracique, urgence vitale à confirmer »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = homme · age = de 50 ans · uv = urgence vitale à confirmer (incertain) · motifs = douleur thoracique
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'un homme de 50 ans, urgence vitale à confirmer, pour une douleur thoracique, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Avertissements** : Correction prise en compte : « 40 ans » remplacé par « 50 ans ».
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S12 · Correction orale (côté)

- **Dictée** : « une femme de 25 ans, trauma du genou gauche, enfin non je veux dire une femme de 25 ans trauma du genou droit, pas d'urgence vitale »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = femme · age = de 25 ans · uv = pas d'urgence vitale (neg) · motifs = traumatisme du genou droit
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'une femme de 25 ans, pas d'urgence vitale, pour un traumatisme du genou droit, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Avertissements** : Correction prise en compte : « trauma du genou gauche » remplacé par « trauma du genou droit ».
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S13 · Négation conservée (conscient)

- **Dictée** : « un homme de 45 ans, il n'est pas inconscient, il est conscient, il respire, pas d'urgence vitale, il saigne du nez »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = homme · age = de 45 ans · uv = pas d'urgence vitale (neg) · etat = conscient ; respire · motifs = saignement de nez
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'un homme de 45 ans, pas d'urgence vitale, conscient, respire, pour un saignement de nez, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S14 · Information contradictoire

- **Dictée** : « une femme de 30 ans, pas d'urgence vitale, urgence vitale, douleur au ventre »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = femme · age = de 30 ans · uv = urgence vitale · motifs = douleur au ventre
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'une femme de 30 ans, urgence vitale, pour une douleur au ventre, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Avertissements** : Information contradictoire : « pas d'urgence vitale » puis « urgence vitale ». La dernière est retenue, à vérifier.
- **Suggestions** : Passer en message URGENT
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S15 · Désordre des informations

- **Dictée** : « bilan en cours, au niveau de la tribune Bravo, pas d'urgence vitale, chute de sa hauteur, une femme, 70 ans, douleur à la hanche »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = femme · age = de 70 ans · uv = pas d'urgence vitale (neg) · bilan = bilan en cours · motifs = douleur à la hanche · circonstances = une chute de sa hauteur · lieux = au niveau de la tribune Bravo
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'une femme de 70 ans, pas d'urgence vitale, pour une douleur à la hanche suite à une chute de sa hauteur, au niveau de la tribune Bravo, bilan en cours, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S16 · Données nominatives

- **Dictée** : « on prend en charge une dame, elle s'appelle Martine Dupont, 52 ans, son numéro c'est 06 12 34 56 78, malaise, pas d'urgence vitale »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = femme · age = de 52 ans · uv = pas d'urgence vitale (neg) · motifs = malaise
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'une femme de 52 ans, pas d'urgence vitale, pour un malaise, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Avertissements** : Données nominatives retirées du message (nom, numéro de téléphone). Règle : indicatifs, jamais de nom.
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S17 · Nominatif (Madame X)

- **Dictée** : « Madame Leblanc, 75 ans, chute dans sa salle de bain, douleur au bras, pas d'urgence vitale »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = femme · age = de 75 ans · uv = pas d'urgence vitale (neg) · motifs = douleur au bras · circonstances = une chute dans sa salle de bain
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'une femme de 75 ans, pas d'urgence vitale, pour une douleur au bras suite à une chute dans sa salle de bain, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Avertissements** : Données nominatives retirées du message (nom). Règle : indicatifs, jamais de nom.
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S18 · Sexe déduit du pronom

- **Dictée** : « la personne est tombée, elle a mal à la tête, 30 ans, pas d'urgence vitale »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : age = de 30 ans · uv = pas d'urgence vitale (neg) · motifs = douleur à la tête · circonstances = une chute
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'une personne [sexe ?] de 30 ans, pas d'urgence vitale, pour une douleur à la tête suite à une chute, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Questions** : Homme ou femme ?
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S19 · PEC + demande (diapo)

- **Dictée** : « après recherche on a trouvé la victime, un homme de 20 ans qui aurait chuté, pas de détresse vitale, trauma du membre supérieur gauche, au niveau de l'escalier Bravo, il me faut un lot d'attelles et une chaise »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = homme · age = de 20 ans (incertain) · uv = pas d'urgence vitale (neg) · motifs = traumatisme du membre supérieur gauche · circonstances = une chute (incertain) · lieux = au niveau de l'escalier Bravo · moyens = lot d'attelle de membre, chaise
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, après recherche prise en charge d'un homme de 20 ans, pas d'urgence vitale, pour un traumatisme du membre supérieur gauche suite à une chute non confirmée, au niveau de l'escalier Bravo, je demande un lot d'attelle de membre et une chaise, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S20 · Vital non urgent explicite

- **Dictée** : « un homme d'une cinquantaine d'années inconscient, il respire »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = homme · age = d'une cinquantaine d'années · etat = inconscient ; respire
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'un homme d'une cinquantaine d'années, [urgence vitale ?], inconscient, respire, pour [motif ?], est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Questions** : Urgence vitale ? · Quel motif ? (malaise, douleur, traumatisme…)
- **Suggestions** : Passer en message URGENT
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S21 · Enfant

- **Dictée** : « un enfant de 8 ans, plaie au genou, pas d'urgence vitale, les parents sont là, bilan en cours »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = enfant · age = de 8 ans · uv = pas d'urgence vitale (neg) · bilan = bilan en cours · motifs = plaie au genou
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'un enfant de 8 ans, pas d'urgence vitale, pour une plaie au genou, bilan en cours, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S22 · Alcoolisation

- **Dictée** : « un jeune homme de 22 ans alcoolisé, il a vomi, conscient, pas d'urgence vitale »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = homme · age = de 22 ans · uv = pas d'urgence vitale (neg) · etat = vomissements ; conscient · motifs = alcoolisation
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'un homme de 22 ans, pas d'urgence vitale, vomissements, conscient, pour une alcoolisation, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S23 · Message URGENT explicite (Q13)

- **Dictée** : « urgent urgent urgent, un homme de 40 ans en arrêt cardio-respiratoire, on commence la RCP, je demande une équipe médicale et un renfort massage »
- **Type** : Message URGENT (`message_urgent`)
- **Extrait** : sexe = homme · age = de 40 ans · etat = en arrêt cardio-respiratoire · gestes = début de la RCP · moyens = équipe médicale, renfort massage
- **Message** :
  - 🎙️ URGENT URGENT URGENT, VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « À toutes les stations, silence sauf urgence. Volante Alpha de VECTRA Seine, transmettez. »
  - 🎙️ Prise en charge d'un homme de 40 ans, en arrêt cardio-respiratoire, début de la RCP, je demande une équipe médicale et un renfort massage, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Règles** : MEMO rubrique « MESSAGE URGENT » ; DIAPO diapo ≈53–54 Quiz Q13 (corrigé)
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S24 · ACR sans « urgent »

- **Dictée** : « un homme de 60 ans en arrêt cardiaque, on masse, il faut le DAE »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = homme · age = de 60 ans · etat = en arrêt cardio-respiratoire · gestes = RCP en cours · moyens = DAE
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'un homme de 60 ans, [urgence vitale ?], en arrêt cardio-respiratoire, pour [motif ?], je demande un DAE, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Questions** : Urgence vitale ? · Quel motif ? (malaise, douleur, traumatisme…)
- **Suggestions** : Passer en message URGENT
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S25 · « Pas urgent » ne déclenche rien

- **Dictée** : « c'est pas urgent mais il me faudrait une couverture au PSA »
- **Type** : Demande de moyens (`demande_moyens`)
- **Extrait** : lieux = au PSA · moyens = couverture
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, je demande une couverture au PSA, pour [pour quoi ?], est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Questions** : Pour quel motif ?
- **Règles** : MEMO rubrique « Demande » ; MEMO rubrique « Demande de moyen » ; MEMO rubrique « Exemples / Demande »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S26 · Équipe en danger

- **Dictée** : « message urgent, on est en danger, une rixe devant la porte Charlie, je demande la police »
- **Type** : Message URGENT (`message_urgent`)
- **Extrait** : motifs = rixe · lieux = devant la porte Charlie · moyens = police
- **Message** :
  - 🎙️ URGENT URGENT URGENT, VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « À toutes les stations, silence sauf urgence. Volante Alpha de VECTRA Seine, transmettez. »
  - 🎙️ On est en danger, une rixe devant la porte Charlie, je demande la police, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Avertissements** : Message libre : reformulation minimale de ta dictée. Vérifie la concision avant de transmettre.
- **Règles** : MEMO rubrique « MESSAGE URGENT » ; DIAPO diapo ≈53–54 Quiz Q13 (corrigé)
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S27 · Demande moyens (mémo)

- **Dictée** : « il nous faut un MID et un plan dur à l'aile Ouest pour brancarder une victime traumatisée »
- **Type** : Demande de moyens (`demande_moyens`) · config : {"emet":"Volante Bravo","dest":"VECTRA Seine"}
- **Extrait** : motifDemande = brancardage d'une victime traumatisée · lieux = à l'aile Ouest · moyens = MID, plan dur
- **Message** :
  - 🎙️ VECTRA Seine de Volante Bravo, parlez !
  - _(attendu)_ Attendre : « Volante Bravo de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Bravo, je demande un MID et un plan dur à l'aile Ouest, pour brancardage d'une victime traumatisée, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Bravo, correct, terminé.
- **Règles** : MEMO rubrique « Demande » ; MEMO rubrique « Demande de moyen » ; MEMO rubrique « Exemples / Demande »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S28 · Demande carroyage

- **Dictée** : « je demande une chaise à l'entrée 4 du stade carroyage H 15 pour brancardage d'une personne blessée »
- **Type** : Demande de moyens (`demande_moyens`)
- **Extrait** : motifDemande = brancardage d'une personne blessée · motifs = personne blessée · lieux = à l'entrée 4 du stade carroyage Hotel 15 · moyens = chaise
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, je demande une chaise à l'entrée 4 du stade carroyage Hotel 15, pour brancardage d'une personne blessée, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Règles** : MEMO rubrique « Demande » ; MEMO rubrique « Demande de moyen » ; MEMO rubrique « Exemples / Demande »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S29 · Demande incomplète (lieu)

- **Dictée** : « j'ai besoin d'un brancard »
- **Type** : Demande de moyens (`demande_moyens`)
- **Extrait** : moyens = brancard
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, je demande un brancard [lieu ?], pour [pour quoi ?], est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Questions** : Quelle localisation ? · Pour quel motif ?
- **Règles** : MEMO rubrique « Demande » ; MEMO rubrique « Demande de moyen » ; MEMO rubrique « Exemples / Demande »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S30 · Demande sans moyen

- **Dictée** : « il me faudrait du renfort à la porte Delta »
- **Type** : Demande de moyens (`demande_moyens`)
- **Extrait** : lieux = à la porte Delta · moyens = renfort
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, je demande un renfort à la porte Delta, pour [pour quoi ?], est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Questions** : Pour quel motif ?
- **Règles** : MEMO rubrique « Demande » ; MEMO rubrique « Demande de moyen » ; MEMO rubrique « Exemples / Demande »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S31 · Demande moyens humains

- **Dictée** : « envoyez-nous deux secouristes en renfort au niveau de la buvette pour brancardage »
- **Type** : Demande de moyens (`demande_moyens`)
- **Extrait** : motifDemande = brancardage · lieux = au niveau de la buvette · moyens = renfort secouristes
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, je demande deux secouristes au niveau de la buvette, pour brancardage, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Règles** : MEMO rubrique « Demande » ; MEMO rubrique « Demande de moyen » ; MEMO rubrique « Exemples / Demande »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S32 · Demande médicale

- **Dictée** : « je demande une équipe médicale au PSA pour une victime en détresse respiratoire »
- **Type** : Demande de moyens (`demande_moyens`)
- **Extrait** : motifDemande = une victime en détresse respiratoire · etat = difficultés respiratoires · lieux = au PSA · moyens = équipe médicale
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, je demande une équipe médicale au PSA, pour une victime en détresse respiratoire, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Suggestions** : Passer en message URGENT
- **Règles** : MEMO rubrique « Demande » ; MEMO rubrique « Demande de moyen » ; MEMO rubrique « Exemples / Demande »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S33 · Départ (mémo info)

- **Dictée** : « on prend l'écoute, on quitte notre emplacement et on fait route vers le Parc des Princes »
- **Type** : Départ / déplacement (en l'air) (`depart_deplacement`) · config : {"emet":"VPS Seine Alpha","dest":"VECTRA Seine","dispositif":"Foire du Trône"}
- **Extrait** : —
- **Message** :
  - 🎙️ Le VPS Seine Alpha prend l'écoute, quitte son emplacement et fait route vers le Parc des Princes.
- **Règles** : MEMO rubrique « Exemples / Information » ; COND diapo 11
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S34 · Début de poste

- **Dictée** : « on est arrivés sur notre poste, début de poste »
- **Type** : Début de poste (en l'air) (`debut_poste`) · config : {"emet":"VPS Seine Alpha","dest":"VECTRA Seine","dispositif":"Foire du Trône"}
- **Extrait** : —
- **Message** :
  - 🎙️ Le VPS Seine Alpha se présente à son poste de secours.
- **Avertissements** : Type de message déduit avec une confiance faible : vérifie-le ou change-le.
- **Règles** : MEMO rubrique « Message début et fin de poste »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S35 · Fin de poste

- **Dictée** : « fin de poste, on rentre au local »
- **Type** : Fin de poste (en l'air) (`fin_poste`) · config : {"emet":"VPS Seine Alpha","dest":"VECTRA Seine","dispositif":"Foire du Trône"}
- **Extrait** : —
- **Message** :
  - 🎙️ Le VPS Seine Alpha quitte son poste de secours et fait route vers son local.
- **Règles** : MEMO rubrique « Message début et fin de poste »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S36 · Début de volante (Q2)

- **Dictée** : « on débute notre volante »
- **Type** : Début de volante (en l'air) (`debut_volante`)
- **Extrait** : —
- **Message** :
  - 🎙️ La Volante Alpha débute sa volante.
- **Règles** : DIAPO diapo ≈31–32 Quiz Q2 (corrigé)
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S37 · Début de maraude (Q7)

- **Dictée** : « début de maraude, message pour la régulation SAMU »
- **Type** : Début de maraude (en l'air) (`debut_maraude`) · config : {"emet":"VL Paris 13","dest":"VECTRA Seine"}
- **Extrait** : moyens = équipe médicale
- **Message** :
  - 🎙️ Régulation SAMU, le VL Paris 13 prend l'écoute, quitte son local et débute sa maraude.
- **Avertissements** : Destinataire dicté « Régulation SAMU » utilisé à la place de « VECTRA Seine » (configuration).
- **Règles** : DIAPO diapo ≈35–36 Quiz Q4 (corrigé) ; DIAPO diapo ≈41–42 Quiz Q7 (corrigé)
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S38 · Départ sur intervention

- **Dictée** : « on part au 12 rue de Lyon pour une personne blessée »
- **Type** : Départ sur intervention (`depart_intervention`) · config : {"emet":"Volante Charlie","dest":"VECTRA Seine"}
- **Extrait** : motifs = personne blessée
- **Message** :
  - 🎙️ VECTRA Seine, la Volante Charlie partie au 12 rue de Lyon pour une personne blessée.
- **Règles** : MEMO rubrique « Départ de volante sur intervention »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S39 · Arrivée sur intervention

- **Dictée** : « on est sur les lieux de l'intervention »
- **Type** : Arrivée sur intervention (en l'air) (`arrivee_intervention`) · config : {"emet":"Volante Charlie","dest":"VECTRA Seine"}
- **Extrait** : —
- **Message** :
  - 🎙️ La Volante Charlie se présente sur les lieux de l'intervention.
- **Règles** : MEMO rubrique « Présentation de volante sur le lieu d'intervention » ; DIAPO diapo ≈16
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S40 · Collation ordre reçu (Q12)

- **Dictée** : « VECTRA nous envoie au kilomètre 19 pour un homme qui ferait un malaise »
- **Type** : Collation d'un ordre de départ reçu (`collation_ordre`) · config : {"emet":"Volante Arrivée","dest":"VECTRA Seine"}
- **Extrait** : sexe = homme · motifs = malaise (incertain) · lieux = au kilomètre 19 (incertain)
- **Message** :
  - 🎙️ Reçu, la Volante Arrivée partie au kilomètre 19 pour un malaise, est-ce correct ? Parlez !
  - _(attendu)_ Attendre : « Correct, terminé. »
- **Avertissements** : Indicatif reconnu et corrigé : VECTRA → VECTRA Seine. À vérifier.
- **Règles** : DIAPO diapo ≈51–52 Quiz Q12 (corrigé) ; DIAPO diapo ≈19 exemple
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S41 · Présentation (Q9)

- **Dictée** : « on se présente au Stade de France »
- **Type** : Présentation sur un lieu (en l'air) (`presentation_lieu`) · config : {"emet":"VPS Paris 13","dest":"VECTRA Seine"}
- **Extrait** : lieux = au Stade de France
- **Message** :
  - 🎙️ Le VPS Paris 13 se présente au Stade de France.
- **Règles** : DIAPO diapo ≈45–46 Quiz Q9 (corrigé) ; DIAPO diapo ≈16
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S42 · Arrivée hôpital

- **Dictée** : « on est arrivés aux urgences de Tenon »
- **Type** : Présentation à l'hôpital (en l'air) (`arrivee_hopital`) · config : {"emet":"VPS Seine Alpha","dest":"VECTRA Seine","dispositif":"Foire du Trône"}
- **Extrait** : hopital = l'hôpital Tenon
- **Message** :
  - 🎙️ Le VPS Seine Alpha se présente à l'hôpital Tenon.
- **Règles** : MEMO rubrique « MESSAGE VPS EVAC / Présentation à l'hôpital » ; EVAC rubrique « À l'hôpital »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S43 · Retour DPS

- **Dictée** : « on quitte l'hôpital et on retourne sur le DPS »
- **Type** : Retour vers le dispositif (en l'air) (`retour_dps`) · config : {"emet":"VPS Seine Alpha","dest":"VECTRA Seine","dispositif":"Foire du Trône"}
- **Extrait** : hopital = null (incertain)
- **Message** :
  - 🎙️ Le VPS Seine Alpha quitte l'hôpital et fait route vers son DPS Foire du Trône.
- **Règles** : MEMO rubrique « Retour vers le DPS » ; EVAC rubrique « Retour vers le poste »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S44 · Présentation au DPS

- **Dictée** : « on est de retour au DPS »
- **Type** : Présentation au dispositif (en l'air) (`arrivee_dps`) · config : {"emet":"VPS Seine Alpha","dest":"VECTRA Seine","dispositif":"Foire du Trône"}
- **Extrait** : —
- **Message** :
  - 🎙️ Le VPS Seine Alpha se présente à son DPS Foire du Trône.
- **Règles** : MEMO rubrique « Présentation au DPS »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S45 · Hôpital non nommé

- **Dictée** : « on part vers l'hôpital avec la victime »
- **Type** : Départ vers l'hôpital (en l'air) (`depart_hopital`) · config : {"emet":"VPS Seine Alpha","dest":"VECTRA Seine","dispositif":"Foire du Trône"}
- **Extrait** : hopital = null (incertain)
- **Message** :
  - 🎙️ Le VPS Seine Alpha fait route vers [hôpital ?].
- **Questions** : Quel hôpital ?
- **Avertissements** : Hôpital non nommé dans la dictée.
- **Règles** : MEMO rubrique « MESSAGE VPS EVAC / Départ vers l'hôpital » ; EVAC rubrique « Le transport »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S46 · Devenir (mémo)

- **Dictée** : « on ramène la victime au PSA Alpha »
- **Type** : Devenir de la victime (`devenir_victime`)
- **Extrait** : devenir = faisons route vers PSA Alpha
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, faisons route vers PSA Alpha, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation (le correspondant peut donner l'heure, ex. « … à 1144 »).
  - 🎙️ VECTRA Seine de Volante Alpha, message reçu.
- **Règles** : MEMO rubrique « Devenir de la victime » ; MEMO rubrique « MESSAGE VPS EVAC »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S47 · Devenir LSP

- **Dictée** : « la victime est laissée sur place, elle repart par ses propres moyens »
- **Type** : Devenir de la victime (`devenir_victime`)
- **Extrait** : devenir = laissé sur place · lieux = sur place
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, victime laissée sur place, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation (le correspondant peut donner l'heure, ex. « … à 1144 »).
  - 🎙️ VECTRA Seine de Volante Alpha, message reçu.
- **Règles** : MEMO rubrique « Devenir de la victime » ; MEMO rubrique « MESSAGE VPS EVAC »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S48 · Indisponibilité

- **Dictée** : « on est en panne, faites partir les secours au 3 avenue Daumesnil pour un malaise »
- **Type** : Indisponibilité / faites partir les secours (`indisponibilite`) · config : {"emet":"VPS Seine Alpha","dest":"VECTRA Seine","dispositif":"Foire du Trône"}
- **Extrait** : motifs = malaise · lieux = au 3 avenue Daumesnil
- **Message** :
  - 🎙️ Faites partir les secours au 3 avenue Daumesnil pour un malaise en remplacement du VPS Seine Alpha indisponible (panne).
- **Règles** : MEMO rubrique « Présentation spontanée / si indisponible / Accident ou autre problème »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S49 · Disponibilité

- **Dictée** : « on est de nouveau disponibles »
- **Type** : Disponibilité (`disponibilite`) · config : {"emet":"VPS Seine Alpha","dest":"VECTRA Seine","dispositif":"Foire du Trône"}
- **Extrait** : —
- **Message** :
  - 🎙️ VECTRA Seine, le VPS Seine Alpha est disponible.
- **Avertissements** : Le mémo évacuation impose un message de disponibilité mais n'en donne pas la formule : formulation proposée, à valider.
- **Règles** : EVAC rubrique « Retour vers le poste »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S50 · Essai radio

- **Dictée** : « je voudrais faire un essai radio »
- **Type** : Essai radio (`essai_radio`)
- **Extrait** : —
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, pour essai radio, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, vous êtes reçu fort et clair, parlez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, fort et clair également, terminé.
  - _(attendu)_ Adapter « fort et clair » à ta propre réception. Échelle : force (fort, assez fort, faible, très faible) × lisibilité (clair, lisible, déformé, avec interférences).
- **Règles** : MEMO rubrique « Essai radio » ; DIAPO diapo ≈14 « Force et lisibilité »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S51 · Réponse essai

- **Dictée** : « le PSA me demande un essai radio, je le reçois fort et clair »
- **Type** : Réponse à un essai radio (`reponse_essai`) · config : {"emet":"Volante Paris","dest":"PSA Paris"}
- **Extrait** : reception = fort et clair
- **Message** :
  - 🎙️ PSA Paris de Volante Paris, vous êtes reçu fort et clair, parlez !
- **Règles** : MEMO rubrique « Essai radio » ; DIAPO diapo ≈49–50 Quiz Q11
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S52 · Bilan d'ambiance

- **Dictée** : « bilan d'ambiance, la foule est calme et dense, environ 300 personnes »
- **Type** : Bilan d'ambiance (`bilan_ambiance`) · config : {"emet":"Infirmerie Golf","dest":"VECTRA Seine"}
- **Extrait** : ambiance = foule calme et dense, environ 300 personnes
- **Message** :
  - 🎙️ VECTRA Seine de l'Infirmerie Golf, parlez !
  - _(attendu)_ Attendre : « Infirmerie Golf de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de l'Infirmerie Golf, pour un bilan d'ambiance, le bilan d'ambiance est : foule calme et dense, environ 300 personnes, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de l'Infirmerie Golf, correct, terminé.
- **Règles** : MEMO rubrique « Bilan d'ambiance » ; DIAPO diapo ≈18 « Exemple – Bilan d'ambiance » et ≈24 « Formules classiques »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S53 · Changement de canal

- **Dictée** : « on passe sur le canal 9 »
- **Type** : Changement de canal (`changement_canal`)
- **Extrait** : canal = 9
- **Message** :
  - 🎙️ La Volante Alpha passe sur le canal 9.
- **Avertissements** : Les supports décrivent la règle mais pas la phrase à prononcer : formulation proposée, à valider.
- **Règles** : MEMO rubrique « Changement de canal » ; DIAPO diapo ≈8 « Canaux de transmission »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S54 · Autorisation de converser

- **Dictée** : « je voudrais parler avec le VPS Seine Bravo »
- **Type** : Autorisation de converser (`autorisation_converser`) · config : {"emet":"VPS Seine Alpha","dest":"VECTRA Seine","dispositif":"Foire du Trône"}
- **Extrait** : moyens = VPS
- **Message** :
  - 🎙️ VECTRA Seine du VPS Seine Alpha, parlez !
  - _(attendu)_ Attendre : « VPS Seine Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine du VPS Seine Alpha, je demande l'autorisation de converser avec le VPS Seine Bravo, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine du VPS Seine Alpha, correct, terminé.
- **Règles** : MEMO rubrique « Messages divers » ; DIAPO diapo ≈9 « Réseau dirigé »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S55 · Confirmation appel/adresse

- **Dictée** : « je demande confirmation d'appel et d'adresse pour l'intervention à gauche de la scène pour une personne malade »
- **Type** : Confirmation d'appel et d'adresse (`confirmation_appel`) · config : {"emet":"Volante PSA Alpha","dest":"VECTRA Seine"}
- **Extrait** : motifs = pas de personne malade (neg) · lieux = à gauche de la scène
- **Message** :
  - 🎙️ VECTRA Seine de Volante PSA Alpha, parlez !
  - _(attendu)_ Attendre : « Volante PSA Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante PSA Alpha, je demande confirmation d'appel et d'adresse pour l'intervention à gauche de la scène pour une personne malade, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante PSA Alpha, correct, terminé.
- **Règles** : MEMO rubrique « Confirmation appel et adresse »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S56 · Victime introuvable

- **Dictée** : « on ne trouve pas la victime au niveau de l'escalier A, on continue de chercher »
- **Type** : Victime introuvable (`victime_introuvable`)
- **Extrait** : lieux = au niveau de l'escalier Alpha
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, victime introuvable au niveau de l'escalier Alpha et recherche en cours, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Règles** : DIAPO diapo ≈20 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S57 · Indicatif mal reconnu

- **Dictée** : « message pour vectra 75, on demande un brancard à la porte C pour brancardage »
- **Type** : Demande de moyens (`demande_moyens`)
- **Extrait** : motifDemande = brancardage · lieux = à la porte Charlie · moyens = brancard
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, je demande un brancard à la porte Charlie, pour brancardage, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Avertissements** : Indicatif reconnu et corrigé : vectra 75 → VECTRA Seine. À vérifier.
- **Règles** : MEMO rubrique « Demande » ; MEMO rubrique « Demande de moyen » ; MEMO rubrique « Exemples / Demande »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S58 · Destinataire dicté

- **Dictée** : « j'appelle le CDD, il me faut une couverture à l'infirmerie pour une victime frigorifiée »
- **Type** : Demande de moyens (`demande_moyens`)
- **Extrait** : motifDemande = une victime frigorifiée · motifs = hypothermie · lieux = à l'infirmerie · moyens = couverture
- **Message** :
  - 🎙️ CDD de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha du CDD, transmettez ! »
  - 🎙️ CDD de Volante Alpha, je demande une couverture à l'infirmerie, pour une victime frigorifiée, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ CDD de Volante Alpha, correct, terminé.
- **Avertissements** : Destinataire dicté « CDD » utilisé à la place de « VECTRA Seine » (configuration).
- **Règles** : MEMO rubrique « Demande » ; MEMO rubrique « Demande de moyen » ; MEMO rubrique « Exemples / Demande »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S59 · Émetteur dicté (format radio)

- **Dictée** : « VECTRA Seine de Volante Bravo, prise en charge d'un homme de 30 ans, pas d'urgence vitale, plaie à la main, bilan en cours »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = homme · age = de 30 ans · uv = pas d'urgence vitale (neg) · bilan = bilan en cours · motifs = plaie à la main
- **Message** :
  - 🎙️ VECTRA Seine de Volante Bravo, parlez !
  - _(attendu)_ Attendre : « Volante Bravo de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Bravo, prise en charge d'un homme de 30 ans, pas d'urgence vitale, pour une plaie à la main, bilan en cours, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Bravo, correct, terminé.
- **Avertissements** : Émetteur dicté « Volante Bravo » utilisé à la place de « Volante Alpha » (configuration).
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S60 · Sans configuration

- **Dictée** : « on débute notre volante »
- **Type** : Début de volante (en l'air) (`debut_volante`) · config : {}
- **Extrait** : —
- **Message** :
  - 🎙️ [mon indicatif ?] débute sa volante.
- **Questions** : Quel est ton indicatif ? (à régler dans les paramètres)
- **Règles** : DIAPO diapo ≈31–32 Quiz Q2 (corrigé)
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S61 · Annuler transmission

- **Dictée** : « annulez transmission »
- **Type** : Formule de procédure (`divers`)
- **Extrait** : —
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, Annulez transmission.
- **Règles** : MEMO rubrique « Messages divers »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S62 · Retard circulation

- **Dictée** : « on est bloqués dans les bouchons sur le périphérique, on va avoir du retard »
- **Type** : Retard / difficultés de circulation (`retard_circulation`) · config : {"emet":"VPS Seine Alpha","dest":"VECTRA Seine","dispositif":"Foire du Trône"}
- **Extrait** : —
- **Message** :
  - 🎙️ VECTRA Seine du VPS Seine Alpha, parlez !
  - _(attendu)_ Attendre : « VPS Seine Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine du VPS Seine Alpha, je vous informe de difficultés de circulation, retard pour notre arrivée sur les lieux, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine du VPS Seine Alpha, correct, terminé.
- **Avertissements** : Formulation construite avec « je vous informe de », à valider.
- **Règles** : COND diapo 19 « Autoroutes et routes express »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S63 · Accident de véhicule

- **Dictée** : « on a eu un accident avec notre véhicule rue de Charenton, pas de blessés, il nous faut un autre VPS »
- **Type** : Accident / problème de véhicule (`accident_vehicule`) · config : {"emet":"VPS Seine Alpha","dest":"VECTRA Seine","dispositif":"Foire du Trône"}
- **Extrait** : moyens = VPS
- **Message** :
  - 🎙️ VECTRA Seine du VPS Seine Alpha, parlez !
  - _(attendu)_ Attendre : « VPS Seine Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine du VPS Seine Alpha, je vous informe d'un accident de notre véhicule [lieu ?], pas de blessé, je demande un VPS, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine du VPS Seine Alpha, correct, terminé.
- **Questions** : Quelle localisation ?
- **Avertissements** : Le contenu à transmettre est documenté, pas la phrase exacte : formulation construite avec « je vous informe de », à valider.
- **Règles** : COND diapo 34 « Accident : conduite à tenir » ; EVAC rubrique « Procédure accident »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S64 · Horaire

- **Dictée** : « message de renseignement, la sortie du public est prévue à 23h30 »
- **Type** : Message de renseignement (`renseignement`)
- **Extrait** : ambiance = sortie du public
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, message de renseignement, la sortie du public est prévue à 2330, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Avertissements** : Message libre : reformulation minimale de ta dictée. Vérifie la concision avant de transmettre.
- **Règles** : MEMO rubrique « Renseignement » ; DIAPO diapo ≈23 « Vocabulaire »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S65 · Dictée vide

- **Dictée** : « (vide) »
- **Type** : Message de renseignement (`renseignement`)
- **Extrait** : —
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, , est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Règles** : MEMO rubrique « Renseignement » ; DIAPO diapo ≈23 « Vocabulaire »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S66 · Formulation familière

- **Dictée** : « ouais bon on a un mec, la trentaine, qui s'est pris une bouteille sur la tête, il pisse le sang, conscient »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = homme · age = d'une trentaine d'années · etat = hémorragie ; conscient · circonstances = une bouteille sur la tête
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'un homme d'une trentaine d'années, [urgence vitale ?], hémorragie, conscient, pour [motif ?] suite à une bouteille sur la tête, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Questions** : Urgence vitale ? · Quel motif ? (malaise, douleur, traumatisme…)
- **Suggestions** : Passer en message URGENT
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S67 · Nombres en lettres

- **Dictée** : « une femme de quarante-cinq ans, douleur à l'épaule droite, pas d'urgence vitale »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = femme · age = de 45 ans · uv = pas d'urgence vitale (neg) · motifs = douleur à l'épaule droite
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'une femme de 45 ans, pas d'urgence vitale, pour une douleur à l'épaule droite, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée

## ✅ S68 · Plusieurs infos par phrase

- **Dictée** : « on a une dame de 70 ans tombée de sa hauteur dans le hall il y a 10 minutes avec une douleur à la hanche gauche pas d'urgence vitale bilan en cours »
- **Type** : Prise en charge (message circonstanciel) (`prise_en_charge`)
- **Extrait** : sexe = femme · age = de 70 ans · uv = pas d'urgence vitale (neg) · quand = il y a 10 minutes · bilan = bilan en cours · motifs = douleur à la hanche gauche · circonstances = une chute de sa hauteur dans le hall
- **Message** :
  - 🎙️ VECTRA Seine de Volante Alpha, parlez !
  - _(attendu)_ Attendre : « Volante Alpha de VECTRA Seine, transmettez ! »
  - 🎙️ VECTRA Seine de Volante Alpha, prise en charge d'une femme de 70 ans, pas d'urgence vitale, pour une douleur à la hanche gauche suite à une chute de sa hauteur dans le hall, il y a 10 minutes, bilan en cours, est-ce reçu ? Parlez !
  - _(attendu)_ Attendre la collation du correspondant (« … est-ce correct ? Parlez ! »)
  - 🎙️ VECTRA Seine de Volante Alpha, correct, terminé.
- **Règles** : MEMO rubrique « Prise en charge d'une victime en PSA / par une volante » ; MEMO rubrique « MESSAGE CIRCONSTANCIEL » ; DIAPO diapo ≈22 « Intervention avec recherche de victime »
- **Fidélité** : ✓ Chiffres issus de la dictée · ✓ Aucun fait ajouté · ✓ Négations et absences respectées · ✓ Incertitudes conservées · ✓ Aucune donnée nominative · ✓ Procédure urgente uniquement si demandée


---

# Tests d'interface (navigateur automatisé)

Exécutés avec `node tests/ui.mjs http://localhost:8080 docs/screens` : Chromium headless (Playwright), émulation iPhone SE, iPhone 13 et iPhone 14 Pro Max, thèmes clair et sombre. La reconnaissance vocale est **simulée** (fausse API SpeechRecognition qui renvoie une phrase prédéfinie) : ces tests vérifient l'interface et les enchaînements, pas la qualité de la dictée réelle.

**Résultat : 71/71 vérifications réussies.** Captures d'écran dans `docs/screens/`.

| Vérification | Résultat | Détail |
|---|---|---|
| iPhone-SE-light : micro dans la zone du pouce | ✅ | centre à 80 % de la hauteur |
| iPhone-SE-light : bouton micro ≥ 100 px | ✅ | 112 px |
| iPhone-SE-light : état enregistrement | ✅ |  |
| iPhone-SE-light : message généré | ✅ |  |
| iPhone-SE-light : aucun défilement horizontal | ✅ |  |
| iPhone-SE-light : actions en bas d'écran | ✅ | barre à 85 % |
| iPhone-SE-light : message en grands caractères | ✅ | 21 px |
| iPhone-SE-light : aucune erreur JS | ✅ |  |
| iPhone-SE-dark : micro dans la zone du pouce | ✅ | centre à 80 % de la hauteur |
| iPhone-SE-dark : bouton micro ≥ 100 px | ✅ | 112 px |
| iPhone-SE-dark : état enregistrement | ✅ |  |
| iPhone-SE-dark : message généré | ✅ |  |
| iPhone-SE-dark : aucun défilement horizontal | ✅ |  |
| iPhone-SE-dark : actions en bas d'écran | ✅ | barre à 85 % |
| iPhone-SE-dark : message en grands caractères | ✅ | 21 px |
| iPhone-SE-dark : aucune erreur JS | ✅ |  |
| iPhone-13-light : micro dans la zone du pouce | ✅ | centre à 77 % de la hauteur |
| iPhone-13-light : bouton micro ≥ 100 px | ✅ | 136 px |
| iPhone-13-light : état enregistrement | ✅ |  |
| iPhone-13-light : message généré | ✅ |  |
| iPhone-13-light : aucun défilement horizontal | ✅ |  |
| iPhone-13-light : actions en bas d'écran | ✅ | barre à 87 % |
| iPhone-13-light : message en grands caractères | ✅ | 23.79 px |
| iPhone-13-light : aucune erreur JS | ✅ |  |
| iPhone-13-dark : micro dans la zone du pouce | ✅ | centre à 77 % de la hauteur |
| iPhone-13-dark : bouton micro ≥ 100 px | ✅ | 136 px |
| iPhone-13-dark : état enregistrement | ✅ |  |
| iPhone-13-dark : message généré | ✅ |  |
| iPhone-13-dark : aucun défilement horizontal | ✅ |  |
| iPhone-13-dark : actions en bas d'écran | ✅ | barre à 87 % |
| iPhone-13-dark : message en grands caractères | ✅ | 23.79 px |
| iPhone-13-dark : aucune erreur JS | ✅ |  |
| iPhone-14-Pro-Max-light : micro dans la zone du pouce | ✅ | centre à 79 % de la hauteur |
| iPhone-14-Pro-Max-light : bouton micro ≥ 100 px | ✅ | 136 px |
| iPhone-14-Pro-Max-light : état enregistrement | ✅ |  |
| iPhone-14-Pro-Max-light : message généré | ✅ |  |
| iPhone-14-Pro-Max-light : aucun défilement horizontal | ✅ |  |
| iPhone-14-Pro-Max-light : actions en bas d'écran | ✅ | barre à 89 % |
| iPhone-14-Pro-Max-light : message en grands caractères | ✅ | 26.23 px |
| iPhone-14-Pro-Max-light : aucune erreur JS | ✅ |  |
| iPhone-14-Pro-Max-dark : micro dans la zone du pouce | ✅ | centre à 79 % de la hauteur |
| iPhone-14-Pro-Max-dark : bouton micro ≥ 100 px | ✅ | 136 px |
| iPhone-14-Pro-Max-dark : état enregistrement | ✅ |  |
| iPhone-14-Pro-Max-dark : message généré | ✅ |  |
| iPhone-14-Pro-Max-dark : aucun défilement horizontal | ✅ |  |
| iPhone-14-Pro-Max-dark : actions en bas d'écran | ✅ | barre à 89 % |
| iPhone-14-Pro-Max-dark : message en grands caractères | ✅ | 26.23 px |
| iPhone-14-Pro-Max-dark : aucune erreur JS | ✅ |  |
| Saisie clavier : questions affichées pour les infos manquantes | ✅ | 2 questions |
| Réponse rapide « ~40 » : âge approximatif ajouté sans recommencer | ✅ |  |
| Réponse rapide UV : message mis à jour | ✅ |  |
| Copier : prises de parole copiées | ✅ | VECTRA Seine de Volante Alpha, parlez !

VECTRA Seine de Vol… |
| Changement manuel de type | ✅ |  |
| Corriger : message régénéré depuis la dictée corrigée | ✅ |  |
| Transcription originale repliable | ✅ |  |
| Recommencer : retour à l'accueil et données effacées | ✅ |  |
| Paramètres : indicatif mis à jour dans l'en-tête | ✅ |  |
| Paramètres : mémorisés localement | ✅ |  |
| Détresse vitale : pas de message URGENT automatique | ✅ |  |
| Passage en URGENT après confirmation | ✅ |  |
| Hors connexion : bandeau affiché | ✅ |  |
| Hors connexion : moteur fonctionnel (traitement local) | ✅ |  |
| Parcours : aucune erreur JS | ✅ |  |
| Maintenir pour parler : « Relâcher pour terminer » puis message | ✅ | Relâcher pour terminer |
| Annuler l'enregistrement : retour à l'accueil | ✅ |  |
| Micro refusé : explication + repli clavier | ✅ |  |
| Dictée qui ne démarre pas : détectée en 4 s, pas de faux succès | ✅ |  |
| Dictée sans réseau : message clair et repli clavier | ✅ |  |
| Enregistrement sans parole : « Aucune transcription reçue » | ✅ |  |
| Interruption (appel, verrouillage) : enregistrement arrêté et signalé | ✅ |  |
| Navigateur sans dictée : repli explicite | ✅ |  |

# Ce qui a été testé, et ce qui reste à tester sur un vrai iPhone

| Élément | Testé ici | Reste à vérifier sur iPhone |
|---|---|---|
| Moteur (compréhension, règles, génération, fidélité) | Oui, 68 scénarios, ~1 ms | Temps réel sur l'appareil (attendu < 50 ms) |
| Interface, états, boutons, réglages, thème sombre | Oui, 3 tailles d'écran simulées | Rendu Safari réel, zones sûres (encoche, Dynamic Island), clavier |
| Erreurs de micro (refus, pas de son, réseau, coupure) | Oui, simulées | Messages réels de Safari, permission micro |
| Dictée réelle en français | **Non** (impossible sans iPhone) | Qualité en milieu bruyant, accents, indicatifs |
| Dictée depuis l'icône écran d'accueil | **Non** | Fiabilité de la reconnaissance en mode « app » |
| Appui long « talkie-walkie » | Oui, simulé | Ressenti au doigt, conflit avec le menu contextuel iOS |
| Vumètre (onde réelle) | Oui, simulé | Vérifier qu'il ne coupe pas la dictée (désactivé par défaut) |
| Hors ligne | Oui (moteur et interface) | Dictée hors ligne (dépend du modèle d'iPhone) |
| Copier | Oui | Presse-papiers iOS |
| Écran maintenu allumé | Non (API absente en test) | Wake Lock sur Safari iOS |
