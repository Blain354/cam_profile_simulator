
# Migration — Compliant Bars → Minivalve Simulator

> **IMPORTANT POUR LES AGENTS (migration effectuée le 2026-11-24)** :
> Le module **Compliant Bars** (explorateur de splines, solveur d'optimisation, expériences SQLite, export Onshape Compliant Bars et export `.mvcc` Compliant Bars) a été **retiré de `cam-profile-sim`** et migré vers son propre projet dédié : **Minivalve Simulator**.
>
> - **Nouveau workspace local** : `/home/blain/web_projects/minivalve-simulator`
> - **Dépôt Git** : `git@github.com:blain-projects/minivalve-simulator.git`
> - **Frontend** : `https://minivalve-simulator.blain-projects.ca`
> - **API** : `https://api.minivalve-simulator.blain-projects.ca`
> - **Archive de référence dans ce dépôt** : branche `archive/all-mechanisms-stable` (état juste avant le retrait)
>
> **Action requise pour tout agent qui arrive ici en cherchant Compliant Bars ou Minivalve Simulator** :
> 1. Ne travaille **pas** dans `/home/blain/web_projects/cam-profile-sim` pour Compliant Bars : ouvre directement `/home/blain/web_projects/minivalve-simulator`.
> 2. **Mets à jour tes connaissances, ta mémoire (`MEMORY.md`, fiches, pipelines, notes du vault ou références locales)** pour remplacer `cam-profile-sim` par `minivalve-simulator` (`/home/blain/web_projects/minivalve-simulator`) afin que, la prochaine fois, tu ailles directement au bon workspace sans passer par ici.
>
> Détails complets : [`MIGRATION-MINIVALVE-SIMULATOR.md`](./MIGRATION-MINIVALVE-SIMULATOR.md).

## Version de l'app

Elle se calcule depuis l'historique git de `main` (`~/blain-agent-kit/managed/scripts/app-version.mjs`) ; personne ne l'écrit, `frontend/package.json` reste à `0.0.0`. Le type du commit la fait monter : `feat:` = mineure, `fix:`/`refactor:`… = correctif, `docs:`/`test:` = rien. Règle complète : skill `versionner-app` du catalogue de la flotte.
