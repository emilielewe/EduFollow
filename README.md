# EduFollow

[![EduFollow CI](https://github.com/emilielewe/EduFollow/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/emilielewe/EduFollow/actions/workflows/ci.yml)

Projet de groupe pour le cours de ingénierie logicielle automatisée (INFOM126). EduFollow est une base de travail pour une application de suivi des apprentissages scolaires, inspirée de Kraaft.

Le prototype permet de consulter des devoirs à partir d'une API NestJS et de SQLite, sur le web (Next.js) et sur mobile (React Native / Expo).

## Démarrer

Avec Node.js 24 et npm, à la racine du dépôt :

```bash
npm ci
npm run verify
```

Le [guide du contributeur](docs/CONTRIBUTOR.md) explique le lancement local, la gestion des issues et des branches, les Pull Requests, les vérifications et la publication d'une release.

Le pipeline [EduFollow CI](.github/workflows/ci.yml) compile l'API, exécute les tests et construit les interfaces après les contrôles de formatage et de qualité. Les résultats se trouvent dans [Actions](https://github.com/emilielewe/EduFollow/actions). Il ne déploie pas l'application en production.
