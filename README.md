# Radio Assist

Application personnelle (non officielle) d'aide à la rédaction de messages radio pour les secouristes de la Protection Civile Paris Seine. On appuie sur le micro, on décrit la situation à voix haute, et l'application propose un message radio structuré, conforme au Mémo Message Radio et à la formation radio Paris 13, prêt à être lu.

L'application **ne transmet rien sur le réseau radio**, ne prend **aucune décision médicale** et demande toujours une relecture humaine.

## Utilisation en 10 secondes

1. Ouvrir l'app, toucher le gros bouton orange (ou le maintenir appuyé, façon talkie-walkie).
2. Parler naturellement : « je suis avec un homme d'une vingtaine d'années, il est tombé de vélo, douleur au poignet gauche, pas d'urgence vitale ».
3. Toucher à nouveau (ou relâcher). Le message s'affiche en grand, découpé en temps de parole : appel, réponse attendue, message, collation, fin.
4. S'il manque une information, une question courte apparaît : répondre à la voix (bouton Compléter) ou avec les boutons rapides.

## Contenu du dossier

| Chemin | Contenu |
|---|---|
| `index.html`, `css/`, `js/`, `icons/`, `manifest.webmanifest`, `sw.js` | L'application (PWA, aucun build nécessaire) |
| `js/data/referentiel.js` | **Référentiel modifiable** : règles, types de messages, modèles, sources, contradictions |
| `js/data/sources.js` | Liste des 4 documents sources |
| `js/engine/` | Moteur : nettoyage, extraction, classification, génération, contrôle de fidélité |
| `tests/scenarios.js`, `tests/run.mjs` | 68 scénarios fictifs et leur exécuteur |
| `tests/ui.mjs` | Tests d'interface automatisés (Playwright) |
| `docs/REFERENTIEL.md` | Référentiel lisible, généré depuis `referentiel.js` |
| `docs/RAPPORT-TESTS.md` | Rapport des tests moteur et interface |
| `docs/INSTALL-IPHONE.md` | Guide d'installation sur iPhone |
| `docs/ARCHITECTURE.md` | Choix techniques, coûts, sécurité, limites et vérifications restantes |
| `docs/screens/` | Captures d'écran |
| `SUIVI.md` | Fichier de suivi du projet (décisions, avancement, points bloquants) |

## Commandes utiles (ordinateur avec Node 18+)

```bash
npx http-server -p 8080 -c-1 .          # lancer en local puis ouvrir http://localhost:8080
node tests/run.mjs                       # 68 scénarios du moteur
node tests/run.mjs --only S12 -v         # un scénario en détail
node tests/run.mjs --md docs/RAPPORT-TESTS.md
node tools/build-referentiel.mjs         # régénérer docs/REFERENTIEL.md
node tests/ui.mjs http://localhost:8080 docs/screens   # nécessite Playwright + Chrome
```

## Ajouter ou modifier une fiche de procédure

1. Ouvrir `js/data/referentiel.js`, copier un bloc de `TYPES` proche.
2. Renseigner `label`, `mode` (`air`, `conv`, `urgent`), `requis`, `tours` (modèles avec `{champ}` et groupes optionnels `[...]`) et `sources` (document + page).
3. Ajouter une règle de détection dans `js/engine/intent.js` (`INTENT_RULES`).
4. Ajouter un scénario dans `tests/scenarios.js`, lancer `node tests/run.mjs`, puis `node tools/build-referentiel.mjs`.
5. Changer la version du cache dans `sw.js` pour que les iPhone récupèrent la mise à jour.
