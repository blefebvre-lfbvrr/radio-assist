# Installer Radio Assist sur iPhone

Radio Assist est une web app (PWA). Elle s'installe depuis Safari, sans App Store, et fonctionne ensuite hors connexion pour tout sauf, éventuellement, la dictée.

## 1. Mettre l'app en ligne (une seule fois)

Safari exige une adresse **https** pour utiliser le micro et installer l'app. Il faut donc héberger le dossier une fois. Options gratuites :

- **Netlify Drop** (le plus simple) : aller sur app.netlify.com/drop, glisser le dossier `radio-assist` entier. Une adresse en `https://….netlify.app` est donnée en quelques secondes. Un compte gratuit permet de la garder.
- **Cloudflare Pages** ou **Vercel** : même principe, compte gratuit.
- **GitHub Pages** : gratuit mais le dépôt doit être public sur l'offre gratuite, donc le contenu des procédures serait visible de tous.

Aucune de ces options n'a besoin de clé API ni de serveur : ce ne sont que des fichiers.

## 2. Installer sur l'iPhone

1. Ouvrir l'adresse https dans **Safari** (pas Chrome).
2. Toucher le bouton **Partager** (carré avec flèche), puis **Sur l'écran d'accueil**, puis **Ajouter**.
3. Ouvrir Radio Assist depuis son icône.
4. Toucher l'engrenage : saisir **mon indicatif** (ex. Volante Alpha), le **destinataire habituel** (VECTRA Seine par défaut), l'affectation et le dispositif.
5. Au premier appui sur le micro, accepter le message de confidentialité, puis autoriser le micro et la reconnaissance vocale quand iOS le demande.

## 3. Si la dictée ne marche pas depuis l'icône

Sur certaines versions d'iOS, la reconnaissance vocale de Safari est moins fiable quand l'app est lancée depuis l'écran d'accueil. Dans ce cas :

- ouvrir la même adresse directement dans Safari (ajouter un signet) ; ou
- toucher l'icône **clavier** à côté du micro, puis la touche **micro du clavier iOS** (dictée Apple) : le texte dicté est traité exactement de la même façon.

L'app indique toujours clairement quand la dictée a échoué ; elle ne fait jamais semblant d'avoir compris.

## 4. Réglages iOS utiles

- Réglages > Safari > Micro : « Demander » ou « Autoriser ».
- Réglages > Général > Clavier > Activer la dictée : nécessaire pour le repli clavier.
- Réglages > Confidentialité > Reconnaissance vocale : autoriser Safari.

## 5. Mettre à jour

Après une modification, redéposer le dossier chez l'hébergeur. L'iPhone récupère la nouvelle version au lancement suivant avec réseau (fermer puis rouvrir l'app deux fois si besoin).
