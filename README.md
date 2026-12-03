# DILEMME ⚡

Deux choix. Tu dois trancher.

Application mobile web : une seule question quotidienne commune à tous, renouvelée à minuit (Europe/Paris).

## Application en ligne

https://hellxbone.github.io/DILEMME-/

## Fonctions

- 90 dilemmes dans le catalogue et un vote par jour par identifiant de navigateur.
- Résultats réels après le vote et compte à rebours jusqu’au lendemain.
- Groupes nommés, pseudos et liens d’invitation.
- Invitation par SMS préparé dans la messagerie du téléphone ; envoi confirmé par l’utilisateur.
- Comparaison des réponses du groupe après son propre vote.
- Historique et badges sur le navigateur.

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
