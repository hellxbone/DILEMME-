# DILEMME ⚡

Deux choix. Tu dois trancher.

Application mobile web : une question publique et un dilemme quotidien indépendant par groupe, renouvelée à minuit (Europe/Paris).

## Application en ligne

https://hellxbone.github.io/DILEMME-/

## Fonctions

- 2 000 dilemmes distincts ; un vote public par jour et un vote indépendant par groupe et par jour.
- Résultats réels après le vote et compte à rebours jusqu’au lendemain.
- Groupes nommés, pseudos et liens d’invitation.
- Suppression définitive d’un groupe par son créateur après confirmation, avec effacement des membres et votes et invalidation de l’invitation.
- Invitation par SMS préparé dans la messagerie du téléphone ; envoi confirmé par l’utilisateur.
- Questions de groupe attribuées côté serveur, persistantes au rechargement, sans répétition dans le groupe et distinctes entre groupes le même jour.
- Comparaison des réponses du groupe après son propre vote dans ce groupe.
- Si tous les inédits sont épuisés, une erreur explicite remplace le recyclage d’une ancienne question.
- Catalogue reproductible : `node scripts/build-catalogue.mjs` ; 90 anciens identifiants conservés, puis paires uniques de choix rédigés dans 20 thèmes.
- Historique et badges sur le navigateur.
- Jingle de suspense original de 15 secondes, volume renforcé, pendant la réflexion (public et groupes). Arrêt au vote, au changement d’écran et en arrière-plan ; bouton son partagé. Si le navigateur bloque la lecture automatique, un bouton permet de lancer le jingle.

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

`node scripts/tests/groups.cjs` : création, invitation, adhésion, protection des membres, confidentialité des choix, vote quotidien, départ et retour dans un groupe.

## Données

L’identifiant aléatoire du navigateur sert de clé d’accès. Les groupes ne sont pas synchronisés entre appareils et effacer le stockage local fait perdre l’accès associé. Les liens d’invitation permettent de rejoindre les groupes : ils sont destinés aux copains invités.
Les votes et noms de groupes ne sont pas inclus dans le dépôt. La publicité n’est pas encore activée.

## Notifications

Rappel Web Push à 12 h (Europe/Paris), uniquement pour les appareils qui ont accepté les notifications. Service worker, abonnement/désabonnement et envoi chiffré VAPID. La tâche quotidienne liée à Sites appelle le point d’envoi serveur protégé `/api/reminders`. Les clefs VAPID et d’autorisation sont configurées dans les variables secrètes de l’hébergement, jamais dans le dépôt.

Tests : `node scripts/tests/notifications.cjs`.
