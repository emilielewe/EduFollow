# Guide du contributeur — EduFollow

Merci de contribuer à EduFollow, l'application de suivi des apprentissages scolaires (inspirée de Kraaft).
Ce guide explique **comment travailler sur le dépôt**, de la création d'une branche à la publication d'une release.

## 1. Stack technique

| Couche                | Technologie                                   | Dossier              |
| --------------------- | --------------------------------------------- | -------------------- |
| Frontend mobile / web | React Native avec Expo / Next.js (TypeScript) | `frontend/`          |
| Backend (API REST)    | NestJS (TypeScript)                           | `backend/`           |
| Base de données       | SQLite                                        | `backend/data/`      |
| CI                    | GitHub Actions                                | `.github/workflows/` |

### Installation locale

Installez Git et **Node.js 24.x** avec npm. Vérifiez les versions avant de commencer.

```bash
git --version
node -v
npm -v
```

Si `node -v` n'affiche pas `v24.x.x`, installez Node.js 24 puis rouvrez le terminal et VS Code. SQLite est intégré à Node.js 24.

Pour le premier clonage, remplacez `URL_DU_DEPOT` par l'adresse HTTPS du dépôt GitHub (https://github.com/emilielewe/EduFollow.git). Si le dépôt est déjà cloné, ouvrez directement le dossier qui contient `package.json` et `package-lock.json`.

```bash
git clone https://github.com/emilielewe/EduFollow.git
cd edufollow
```

Exécutez les commandes suivantes **à la racine du dépôt**, une par une. En cas d'erreur, corrigez-la avant de continuer.

```bash
npm ci
npm run verify
```

`npm ci` installe les dépendances à partir de `package-lock.json`. Relancez cette commande après une mise à jour des dépendances. Conservez les deux fichiers npm dans Git.

`npm run verify` compile l'API, lance les tests, construit le site web et vérifie le code mobile avant de produire le bundle Android. Pour relancer uniquement les tests après une modification du backend, exécutez d'abord `npm run build:api`, puis `npm test`.

### Lancement en local

Lancez l'API en premier et laissez son terminal ouvert. Pour chaque interface souhaitée, ouvrez un autre terminal à la racine du dépôt.

| Terminal   | Commande             | Accès                                                                    |
| ---------- | -------------------- | ------------------------------------------------------------------------ |
| 1 — API    | `npm run dev:api`    | [Liste des devoirs](http://localhost:3001/devoirs)                       |
| 2 — Web    | `npm run dev:web`    | [Site EduFollow](http://localhost:3000)                                  |
| 3 — Mobile | `npm run dev:mobile` | Avec un émulateur Android ouvert, appuyez sur `a` dans le terminal Expo. |

Pour arrêter un processus, utilisez `Ctrl+C` dans son terminal.

## 2. Workflow : des issues aux branches

1. **Tout travail commence par une issue** GitHub (modèles « Fonctionnalité » ou « Bug » si disponibles). Elle est assignée à une personne.
2. On crée une **branche depuis `main`**, nommée d'après l'issue.

```text
<type>/<numéro-issue>-<description-courte>
```

| Type       | Usage                      |
| ---------- | -------------------------- |
| `feature/` | nouvelle fonctionnalité    |
| `fix/`     | correction de bug          |
| `docs/`    | documentation              |
| `chore/`   | outillage, dépendances, CI |
| `release/` | préparation d'une release  |

Toutes les branches sont poussées sur le dépôt **`origin`** (le groupe a les droits d'écriture) et une branche = une issue.

### Exemple concret

Adaptez le numéro de l'issue, le nom de la branche et les fichiers à votre tâche. Vérifiez avec `git status` qu'aucune modification en cours ne risque d'être mélangée à cette tâche.

```bash
git status
git switch main
git pull --ff-only origin main
git switch -c feature/1-tri-devoirs

# Après le développement et l'ajout des tests
npm run verify
git add backend/src/planning.ts tests/planning.test.cjs
git diff --cached --stat
git commit -m "feat(planning): trie les devoirs par échéance" -m "Refs #1"
git push -u origin feature/1-tri-devoirs
```

Ouvrez ensuite une Pull Request vers `main` avec `Closes #1` dans la description.

## 3. Règles de fusion vers `main`

La branche `main` doit être **protégée** dans les paramètres GitHub du dépôt.

- ❌ Push direct interdit, tout passe par **Pull Request**.
- ✅ Le contrôle **EduFollow verification** doit réussir avant la fusion.
- ✅ **Au moins 1 approbation** d'un autre membre du groupe est nécessaire.
- ✅ La branche doit être **à jour avec `main`**.
- ✅ Toutes les conversations de revue sont résolues.
- Un seul commit par PR sur `main` grâce à **Squash and merge**.
- La branche est **supprimée** après fusion.

L'auteur de la PR ne fusionne pas sa propre PR sans relecture.

## 4. Convention de messages de commit

```text
<type>(<scope>): <description à l'impératif, minuscule, sans point>
```

Types : `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `ci`.
Scopes usuels : `backend`, `frontend`, `db`, `auth`, `chat`, `photos`, `planning`, `ci`, `docs`.

Exemples

```text
feat(chat): ajoute la création d'un fil de discussion
fix(db): corrige la migration de la table messages
```

Référencer l'issue dans le corps du commit avec `Refs #1`.

## 5. Conventions de code

- Nommage : `camelCase` (variables/fonctions), `PascalCase` (classes, composants React, DTO), `kebab-case` (noms de fichiers sauf conventions des frameworks), `UPPER_SNAKE_CASE` (constantes).
- **NestJS** : un module par domaine (`auth`, `chat`, `photos`…), logique métier dans les _services_, validation par DTO.
- **React** : composants fonctionnels, un composant par fichier.
- **Tests** : toute nouvelle fonctionnalité ou correction de bug s'accompagne de tests.
- Aucun secret dans le dépôt. Utiliser les variables d'environnement via `.env` (ignoré par Git).
- RGPD : aucune donnée réelle d'élève dans les jeux de test ni dans les logs.

### Vérification automatique de la qualité du code

Le projet utilise ESLint et Prettier pour garantir le respect des conventions de code.

- **ESLint** : détecte les erreurs et certaines mauvaises pratiques dans le code JavaScript et TypeScript.
- **Prettier** : garantit un formatage uniforme du code (indentation de 2 espaces, guillemets simples, points-virgules et longueur de ligne cible de 100 caractères).

Avant de soumettre une Pull Request, chaque contributeur doit exécuter :

```bash
npm run format
npm run format:check
npm run lint
npm run verify
```

Les vérifications ESLint et Prettier sont aussi exécutées automatiquement dans le pipeline CI de GitHub Actions. En cas d'échec, la Pull Request ne doit pas être fusionnée.

## 6. Pull Requests et revue

1. Remplir le modèle de PR (lien vers l'issue, checklist).
2. Attendre que la CI soit verte. Le workflow **EduFollow CI** se lance à l'ouverture d'une PR vers `main`, à chaque nouveau push sur cette PR et à chaque push sur `main`. On peut aussi le lancer manuellement depuis **Actions → EduFollow CI → Run workflow**.
3. Demander une revue. Le relecteur commente, demande des changements ou approuve.
4. Fusion par l'auteur après approbation et validation des règles de la section 3.

## 7. Politique de release

- **Fréquence** : une release **toutes les 2 semaines** (fin de sprint), plus un _hotfix_ immédiat en cas de bug bloquant.
- **Version** : `vMAJEUR.MINEUR.CORRECTIF`. Une rupture de compatibilité augmente le majeur, une fonctionnalité compatible augmente le mineur et une correction augmente le dernier nombre.

### Procédure

Exemple pour passer de `0.1.0` à `0.2.0` avec l'issue nº 12. Adaptez le numéro et la version avant d'exécuter les commandes.

```bash
git switch main
git pull --ff-only origin main
git switch -c release/12-v0-2-0
npm version 0.2.0 --no-git-tag-version
npm ci
npm run verify
git add package.json package-lock.json
git commit -m "chore(release): prépare la version 0.2.0" -m "Refs #12"
git push -u origin release/12-v0-2-0
```

Ouvrez la PR vers `main` avec `Closes #12`. Après sa fusion, attendez que la CI réussisse sur `main`, puis récupérez le commit validé.

```bash
git switch main
git pull --ff-only origin main
git log -1 --oneline
```

Vérifiez que le commit affiché correspond à celui validé par la CI pour cette release. Créez ensuite le tag et envoyez-le sur GitHub.

```bash
git tag -a v0.2.0 -m "EduFollow v0.2.0"
git push origin v0.2.0
```

Dans **GitHub → Releases**, créez une release à partir du tag existant `v0.2.0`, résumez les changements et publiez-la.
