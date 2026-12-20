# Architecture, sécurité, coûts et limites

## Choix : PWA locale plutôt qu'app SwiftUI

| Critère | PWA (retenue) | App SwiftUI native |
|---|---|---|
| Installation | Safari > Sur l'écran d'accueil, gratuit | Xcode + compte Apple Developer (99 €/an) ou réinstallation tous les 7 jours |
| Dictée | `webkitSpeechRecognition` de Safari, fiabilité variable en mode écran d'accueil ; repli dictée clavier iOS | Framework Speech, plus fiable, reconnaissance sur l'appareil possible |
| Hors ligne | Oui (service worker), moteur 100 % local | Oui |
| Mise à jour | Redéposer les fichiers | Recompiler et réinstaller |
| Coût | 0 € | 99 €/an pour un usage confortable |

Conclusion : la PWA couvre tout le besoin à coût nul. La seule faiblesse est la dictée en mode écran d'accueil, compensée par le repli clavier/dictée iOS. Si les tests sur iPhone montrent une dictée trop instable, la migration vers SwiftUI ne concerne que la capture audio : le moteur (`js/engine/`) et le référentiel peuvent être réutilisés tels quels via JavaScriptCore.

## Chaîne de traitement

```
Voix → transcription (Safari / Apple) → normalize.js (hésitations, corrections orales, nombres, heures,
indicatifs, phonétique, retrait des noms et téléphones) → extract.js (sexe, âge, urgence vitale,
état, motif, circonstances, lieu, moyens, hôpital, canal, réception…) → intent.js (type de message,
score, alternatives) → referentiel.js (règles, modèles, sources) → generate.js (tours de parole,
champs manquants, questions) → fidelity.js (contrôle de fidélité) → affichage
```

- **Aucun modèle de langage, aucune clé API, aucun serveur.** Tout est déterministe et explicable : chaque élément du message vient d'un mot dicté (preuve conservée) et chaque règle cite son document.
- Temps de traitement mesuré : environ 1 ms par message (Node, conteneur Linux).
- Chaque information porte un statut : **présente**, **niée** (« pas d'urgence vitale »), **incertaine** (« il aurait chuté », « je crois ») ou **absente** (champ en pointillés orange + question).

## Règles de sécurité appliquées

| Exigence | Mise en œuvre |
|---|---|
| Pas de clé API exposée | Aucune clé, aucun appel réseau sortant (hors dictée Apple) |
| Ne jamais inventer | Contrôle de fidélité : chaque terme médical ou opérationnel doit avoir une preuve dans la dictée ; chiffres vérifiés |
| Négations et incertitudes | Conservées et soulignées (« ? » ondulé) ; « aurait chuté » → « chute non confirmée » |
| Ne jamais déduire l'absence d'urgence vitale | Si non dite : champ manquant + question, jamais « pas d'UV » par défaut |
| Pas d'urgence automatique | Le format URGENT n'est produit que si « urgent » est dit, ou après confirmation explicite d'une suggestion |
| Corrections orales | « non, pardon, plutôt… » : la dernière valeur l'emporte, la correction est signalée |
| Données nominatives | Noms après Madame/Monsieur et numéros de téléphone retirés, avec avertissement |
| Contradictions, ambiguïtés | Avertissements visibles ; type incertain → choix proposé |
| Vérification humaine | Mention permanente ; aucun envoi radio ; message modifiable |
| Pas d'historique | Rien n'est stocké hormis les réglages ; la session est effacée à la fermeture (`pagehide`) |
| Transfert externe | Écran de consentement avant la première dictée (la dictée Apple peut envoyer l'audio à Apple) |
| Mode dégradé honnête | Chaque échec (refus micro, pas de son, réseau, démarrage impossible, interruption) affiche une erreur explicite et propose le clavier |

## Coûts de fonctionnement

- Application : **0 €**. Aucun service payant, aucune clé.
- Hébergement : 0 € (Netlify, Cloudflare Pages ou Vercel, offre gratuite).
- Option app native : 99 €/an (Apple Developer), non nécessaire.

## Limites connues

1. La qualité de la dictée dépend d'Apple : bruit, vent, sirènes, accents et indicatifs inhabituels peuvent être mal transcrits. L'app montre la transcription d'origine pour vérification.
2. En mode écran d'accueil, la reconnaissance vocale de Safari peut ne pas démarrer ou s'arrêter ; un délai de 4 s détecte un démarrage raté et propose le clavier.
3. Le vumètre réel (micro ouvert en parallèle) peut couper la dictée sur iPhone : désactivé par défaut, une animation neutre est affichée à la place.
4. Le moteur reconnaît les formulations courantes ; une phrase très inhabituelle peut donner un type incertain (choix proposé) ou des champs manquants.
5. Cinq formats ne sont pas décrits dans les documents et ont été proposés par analogie : fin de maraude, disponibilité, changement de canal, accident de véhicule, retard de circulation. Ils sont marqués « à valider ».
6. Les numéros de page des deux PDF sont estimés (≈) : le texte extrait ne contenait pas la pagination.
7. Le maintien de l'écran allumé (Wake Lock) dépend de la version d'iOS.

## Vérifications restant à faire sur un vrai iPhone

- Dictée en français dans Safari, puis depuis l'icône écran d'accueil.
- Dictée en milieu bruyant (stade, rue), à une main, avec gants si possible.
- Appui long « talkie-walkie » : pas de menu contextuel iOS qui s'ouvre, relâcher arrête bien.
- Interruption par un appel ou le verrouillage pendant la dictée.
- Option vumètre : vérifier si elle coupe la dictée sur ton modèle.
- Copier puis coller dans une autre app.
- Mode avion : ouverture de l'app, saisie clavier, génération.
- Lisibilité au soleil (mode clair) et de nuit (mode sombre).
