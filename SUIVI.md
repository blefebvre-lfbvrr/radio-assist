# Suivi du projet Radio Assist

Dernière mise à jour : 20 décembre 2026, version 1.0.0.

## Avancement

| Phase | Contenu | État |
|---|---|---|
| 1. Analyse | Lecture des 4 documents, quiz, exercices corrigés ; identité visuelle | Fait |
| 2. Référentiel | 20 règles générales, 32 types de messages, vocabulaire, alphabet, canaux, analyse de 10 questions de quiz, 12 contradictions | Fait |
| 3. Moteur | Nettoyage, extraction, classification, génération, contrôle de fidélité | Fait |
| 4. Interface | Accueil, enregistrement, traitement, message ; réglages ; clavier ; sombre ; hors ligne | Fait |
| 5. Tests | 68 scénarios moteur (68/68) ; 71 vérifications d'interface (71/71) | Fait |
| 6. Livraison | Documentation, guide iPhone, hébergement | Hébergement à décider |

## Décisions

| Date | Décision | Raison |
|---|---|---|
| 20/12/2026 | PWA en JavaScript sans build | Gratuite, installable depuis Safari, modifiable facilement |
| 20/12/2026 | Moteur déterministe local, sans LLM | Pas de clé API, pas de donnée envoyée, résultats explicables et traçables |
| 20/12/2026 | Dictée Safari + repli dictée clavier iOS | Seule dictée disponible sans app native |
| 20/12/2026 | Vumètre réel désactivé par défaut sur iPhone | Risque connu de coupure de la dictée |
| 20/12/2026 | « Transmettez ! » pour la réponse à un appel | Mémo + majorité des exemples (X01, à valider) |
| 20/12/2026 | Prise en charge en mode conversation | Mémo (X08, à valider) |
| 20/12/2026 | Âges approximatifs conservés tels quels | Ne jamais inventer de précision (X07) |
| 20/12/2026 | Pas de « Bonsoir à tous » ajouté | Concision (X12) |
| 20/12/2026 | Couleurs PCPS orange #FF7F2F, bleu marine #002D73 | Relevées sur protectioncivile.org ; app non officielle |

## Points à valider par un formateur radio

Voir `docs/REFERENTIEL.md`, section « Contradictions » (X01, X02, X03, X07, X08, X09, X11 en priorité) et les 5 formats proposés par analogie (fin de maraude, disponibilité, changement de canal, accident de véhicule, retard de circulation).

## Corrections apportées pendant les tests

- Correction orale gauche/droite sur la même partie du corps.
- Nom après « Madame » conservé à tort : retiré.
- « en arrêt » pris pour un lieu ; « brancarder » pris pour un brancard ; « rue de Lyon » pris pour un hôpital.
- Quantité « 2 secouristes » mal lue ; collation d'ordre VECTRA non détectée ; hôpital générique perdu.
- Devenir « on ramène la victime », accident de véhicule, renseignement : détection ajoutée.
- Texte libre dupliqué dans le message urgent ; dernière phrase de l'essai radio ; seuil d'incertitude du type.
- Interface : l'indicatif était tronqué dans l'en-tête sur petit écran.

## Points bloquants / en attente

- **Hébergement https** nécessaire pour installer sur iPhone : choix à faire (voir docs/INSTALL-IPHONE.md).
- Tests de dictée réelle sur iPhone (voir docs/ARCHITECTURE.md, dernière section).
