# DILEMME ⚡

Deux choix. Tu dois trancher.

Application mobile web : une question publique et un dilemme quotidien indépendant par groupe, renouvelée à minuit (Europe/Paris).

## Application en ligne

https://hellxbone.github.io/DILEMME-/

## Fonctions

L’accueil ouvre directement Mes groupes : groupes rejoints, création et invitation. L’onglet Public est séparé et sa question n’est chargée/réservée qu’à son ouverture. Les liens d’invitation restent directs ; le partage du dilemme public utilise `#public`. Le bouton Mes groupes revient toujours à la liste, même depuis le détail d’un groupe.

- 2 000 dilemmes directs sur le quotidien : couple, amis, famille, vacances, repas, logement, argent, téléphone, habitudes et sorties. Les quinze exemples validés sont inclus. Le reste décline 397 dilemmes dans cinq contextes personnels pertinents, sans simulation de métier. Les deux options portent leur contexte : pas de longue situation à lire avant de choisir.
- Catalogue v3 : `node scripts/build-catalogue.mjs` produit le fichier complet à partir de la matrice éditoriale ; les anciens textes ne sont plus servis.
- Attribution aléatoire et persistante par groupe, en privilégiant les dilemmes de base encore jamais rencontrés avant leurs variantes. Les côtés A/B varient aussi, mais restent stables pendant la réponse.
- Historique serveur commun au public et à tous les groupes d'un joueur. Les questions sont réservées pour chaque membre actuel avant une nouvelle attribution. Quitter, recréer ou supprimer un groupe ne supprime pas cette mémoire.
- Un dilemme commun aux membres d'un groupe. Lorsqu'un nouveau membre connaît déjà la question du jour, elle lui reste masquée ; il pourra participer au prochain inédit commun. Les invitations et la gestion du groupe restent accessibles.
- Pas de recyclage lorsque les 2 000 questions, ou les inédits communs aux membres, sont épuisés.
- À l'accueil, la question commune est privilégiée ; si elle a déjà été réservée à ce joueur dans un groupe, un autre inédit lui est attribué. Les résultats portent seulement sur la question affichée.
- Un vote par contexte et par jour, avec contrôle du jour et de l'identifiant de la question. Les anciens votes restent dans leurs tables historiques et ne sont pas interprétés avec les nouveaux textes.
- Groupes nommés, pseudos, invitation par SMS ou partage, suppression par le créateur après confirmation.
- Interface compacte et jingle original plus sonore pendant la réflexion, avec bouton muet et arrêt en arrière-plan.

## Technologie

React, TypeScript, Vinext et Cloudflare Workers/D1. Les migrations SQL sont dans `drizzle/`.
L’interface est publiée sur GitHub Pages par `.github/workflows/pages.yml`.
Les votes, groupes et abonnements push utilisent la base existante via une API HTTPS dédiée. Le serveur autorise uniquement l’origine GitHub Pages prévue ; aucune clef privée n’est publiée.

Construction : `npm ci`, puis `node scripts/build-pages.mjs`. La sortie statique se trouve dans `dist/pages`.
Dans Settings → Pages, choisir la source GitHub Actions si elle n’est pas encore activée.
Le stockage navigateur dépend du domaine : sur la nouvelle adresse, il faut réactiver les notifications et rejoindre les groupes existants avec leur invitation.

## Développement

Node.js 24 recommandé. `npm ci`, puis `npm run dev`. Les détails de configuration du runtime et des migrations locales sont conservés dans `DEVELOPMENT.md`.

## Vérification

`node scripts/tests/groups.cjs` : catalogue, confidentialité, votes, arrivée tardive, historique entre groupes et accueil, suppression sans remise à zéro, tirage et épuisement sur 2 000 jours.

`node scripts/tests/jingle.cjs` : lecture, arrêt, mode muet et blocage de lecture automatique.

## Données

Le carnet visible dans Mon profil est automatiquement nettoyé des entrées des anciens catalogues à chaque ouverture. Les nouveaux choix sont étiquetés avec leur catalogue pour rester présents aux ouvertures suivantes. Le vote actuel peut être restauré depuis le serveur. Ce nettoyage ne touche ni l’identifiant du joueur, ni ses groupes, ni la mémoire serveur anti-répétition.

L’identifiant aléatoire du navigateur sert de clé d’accès. Les groupes ne sont pas synchronisés entre appareils et effacer le stockage local fait perdre l’accès associé. Les liens d’invitation permettent de rejoindre les groupes : ils sont destinés aux copains invités.
Les votes et noms de groupes ne sont pas inclus dans le dépôt. La publicité n’est pas encore activée.

## Notifications

Rappel Web Push à 12 h (Europe/Paris), uniquement pour les appareils qui ont accepté les notifications. Service worker, abonnement/désabonnement et envoi chiffré VAPID. La tâche quotidienne liée à Sites appelle le point d’envoi serveur protégé `/api/reminders`. Les clefs VAPID et d’autorisation sont configurées dans les variables secrètes de l’hébergement, jamais dans le dépôt.

Tests : `node scripts/tests/notifications.cjs`.

## Éclairs et dilemmes personnalisés

Un vote public, de groupe ou bonus accepté rapporte 1 éclair par joueur et par jour de Paris, tous groupes confondus. Consulter une question ou envoyer un vote invalide ne rapporte rien. Le solde est conservé côté serveur et visible dans l'en-tête et le profil. Le vote déjà effectué aujourd'hui est reconnu à l'ouverture du compteur ; les journées anciennes ne sont pas créditées rétroactivement.

Pour 15 éclairs, tout membre peut publier une question et deux choix dans son groupe. L'aperçu est gratuit et le bouton de publication annonce le coût. C'est un bonus immédiat, indépendant du dilemme quotidien et disponible jusqu'à minuit, heure de Paris. Les résultats restent masqués avant son propre vote.

Le crédit quotidien est unique en base ; publication et débit sont atomiques et les nouvelles tentatives utilisent une clé d'idempotence. Supprimer un groupe efface ses bonus et leurs votes, mais conserve les crédits déjà gagnés et le journal des dépenses. Les éclairs restent associés à l'identifiant du navigateur.

Vérification : `node scripts/tests/lightning.cjs` (gain quotidien, votes invalides, contrôles d'accès, confidentialité, coût de 15, reprises, achats concurrents, expiration et suppression).

## Invitations et mascotte

Les nouveaux liens utilisent `?join=TOKEN` et conduisent directement au groupe : le navigateur rejoint avec son pseudo mémorisé ou un pseudo provisoire Pote-XXXXXX, modifiable dans le groupe. Les anciens liens `#join=TOKEN` continuent de fonctionner. Un membre déjà inscrit retrouve son groupe sans adhésion supplémentaire. Le jeton est retiré de l'adresse après l'ouverture ; le bouton Mes groupes revient bien à la liste. Les liens partagés pointent vers l'adresse GitHub Pages officielle.

La mascotte fournie remplace le symbole du titre. Le manifeste propose des icônes PNG 192/512 et une icône maskable 512, avec une icône Apple 180 et un favicon 64. Les fichiers d'icône ont de nouveaux noms pour permettre leur renouvellement. Vérification des invitations et du manifeste : `node scripts/tests/invitations.cjs`.
