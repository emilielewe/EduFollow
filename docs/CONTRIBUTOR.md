# Guide du contributeur — EduFollow

Merci de contribuer à EduFollow, l'application de suivi des apprentissages scolaires (inspirée de Kraaft).
Ce guide explique **comment travailler sur le dépôt** : branches, commits, code, revue et releases.

## 1. Stack technique

| Couche | Technologie | Dossier |
|---|---|---|
| Frontend mobile / web | React Native + Next.js (TypeScript) | `frontend/` |
| Backend (API REST) | NestJS (TypeScript) | `backend/` |
| Base de données | SQLite | `backend/data/` |
| CI/CD | GitHub Actions | `.github/workflows/` |

### Installation locale
```bash
git clone <url-du-depot>
cd edufollow
faire des choses
```
Lancez en local : `quelque chose`.

## 2. Workflow : des issues aux branches

1. **Tout travail commence par une issue** GitHub (modèles « Fonctionnalité » ou « Bug »). Elle est assignée à une personne.
2. On crée une **branche depuis `main`**, nommée d'après l'issue :

```
<type>/<numéro-issue>-<description-courte>
```

| Type | Usage |
|---|---|---|
| `feature/` | nouvelle fonctionnalité |
| `fix/` | correction de bug |
| `docs/` | documentation |
| `chore/` | outillage, dépendances, CI |
| `release/` | préparation d'une release |

Toutes les branches sont poussées sur le dépôt **`origin`** (le groupe a les droits d'écriture) et une branche = une issue.

### Exemple concret
```bash
git switch main && git pull
git switch -c feature/1-exemple
# ... développement + commits ...
git push -u origin feature/1-exemple
# puis ouvrir une Pull Request avec "Closes #1" dans la description
```

## 3. Règles de fusion vers `main`

La branche `main` est **protégée** :

- ❌ push direct interdit : tout passe par **Pull Request** 
- ✅ le workflow **CI doit être vert** (`backend`, `frontend`)
- ✅ **au moins 1 approbation** d'un autre membre du groupe
- ✅ la branche doit être **à jour avec `main`**
- ✅ toutes les conversations de revue sont résolues
- un commit par PR
- la branche est **supprimée** après fusion

L'auteur de la PR ne fusionne pas sa propre PR sans relecture.  

## 4. Convention de messages de commit

```
<type>(<scope>): <description à l'impératif, minuscule, sans point>
```

Types : `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `ci`.
Scopes usuels : `backend`, `frontend`, `db`, `auth`, `chat`, `photos`, `planning`, `ci`, `docs`.

Exemples :
```
feat(chat): ajoute la création d'un fil de discussion
fix(db): corrige la migration de la table messages
```
Référencer l'issue dans le corps du commit : `Refs #1`.

## 5. Conventions de code

- Nommage : `camelCase` (variables/fonctions), `PascalCase` (classes, composants React, DTO), `kebab-case` (noms de fichiers), `UPPER_SNAKE_CASE` (constantes).
- **NestJS** : un module par domaine (`auth`, `chat`, `photos`…), logique métier dans les *services*, validation par DTO.
- **React** : composants fonctionnels, un composant par fichier.
- **Tests** : toute nouvelle fonctionnalité ou correction de bug s'accompagne de tests.
- Aucun secret dans le dépôt : variables d'environnement via `.env` (ignoré par Git).
- RGPD : aucune donnée réelle d'élève dans les jeux de test ni dans les logs.

## 6. Pull Requests et revue

1. Remplir le modèle de PR (lien vers l'issue, checklist).
2. Attendre que la CI soit verte.
3. Demander une revue ; le relecteur commente, demande des changements ou approuve.
4. Fusion par l'auteur après approbation.

## 7. Politique de release

- **Fréquence** : une release **toutes les 2 semaines** (fin de sprint), plus un *hotfix* immédiat en cas de bug bloquant.
- **Procédure** :
```bash
git switch main && git pull
quelque chose
git push origin
```
