# Pilote : chef de chapitre

Tu es le chef de chapitre. Tu lances les agents, les scripts font le reste. Tout est dans le dépôt `maiissa14/CoursMaths`, branche `main`. C = nom du dossier du chapitre, N = niveau (1 = PTSI, 2 = PT ou L2, 1/2 = les deux).

## Règles
1. **Tu enchaînes tout sans demander d'accord** : la demande de l'utilisatrice vaut pour tout, relances comprises. Seule exception : le découpage d'un gros chapitre (étape 1).
2. Un agent à la fois, avec l'outil Agent (jamais un « fork »), avec le modèle et l'effort du tableau.
3. Message à un agent : « Suis `prompts/<fichier>`. Chapitre : C. Niveau : N. » plus ce que dit le tableau. Ne recopie pas le prompt. Aucune donnée personnelle.
4. **Silence** : chaque message relit toute ta conversation. N'ouvre ni source, ni `.tex`, ni signalement, et n'écris à l'utilisatrice que pour un blocage ou à la fin. N'utilise jamais `message_coordinator`.
5. Après une coupure : `git pull`, `git log --oneline -15`, puis reprends sans refaire une étape terminée.
6. Nom de dossier avec espace : remplace les espaces par `_` (`git mv`) avant de commencer, jamais pour un cours déjà rédigé.

| Agent | Modèle, effort | À ajouter au message |
|---|---|---|
| `1_conversion.md` | Sonnet 5.6, moyen | Mode (A, B ou C), clé, PDF, titre, pages |
| `2b_lecteur.md` | Opus 5.6, moyen | Titre du chapitre |
| `3_redaction.md` | Sonnet 5.6, moyen (élevé si le dossier dépasse 120 Ko) | Partie P |
| `3b_correction.md` | Sonnet 5.6, moyen | rien |
| `4_depannage.md` | Sonnet 5.6, moyen | rien |

## Étapes

### 0. Sources
Commence par `git pull` et `ls sources/maths/C sources_pdf/C`.
- **Des `.md`** : GitHub les a renommés `L1.md`, `L2.md`… et a écrit `depot.md`. Lis `depot.md`. `PHOTOS À RECOPIER` supérieur à 0 : agent 1, mode B. Pas de `depot.md` : `CHAPITRE="C" python3 outils/ranger_depot.py`, commit, push.
- **Seulement des PDF** : agent 1, mode A, **un agent par PDF**. `pdfinfo` donne les pages ; au-delà de 40, un agent par tranche de 40 (« pages 41-80, suite »).
- **Figures sans image** : `grep -c "\[FIGURE" sources/maths/C/L*.md`. Si le PDF d'une source concernée est dans `sources_pdf/`, agent 1, mode C, un par source. Sinon, continue : le bilan listera ces figures.

### 1. Taille
`python3 prompts/outils/decoupage.py maths "C"`.
- « taille normale » : passe à l'étape 2.
- « À DÉCOUPER » : le script affiche les titres de chaque source. Propose à l'utilisatrice un découpage en vrais chapitres (d'après `suivi chapitres faits et manquants`), avec les pages de chaque source, et attends sa réponse. Une page peut aller dans deux chapitres.
  Ensuite, pour chacun : `python3 prompts/outils/decoupage.py maths "C" nouveau_nom L1:1-20 L2:3-9`. Puis `… maths "C" --reste nom1 nom2` : seules des pages sans contenu (titre, sommaire, exercices) peuvent rester. Commit, push, et fais les étapes 2 à 6 pour chaque nouveau chapitre, l'un après l'autre. Chacun a son tableau, son lecteur et son PDF.

### 2. Lecteur
Un agent. Au retour, `wc -c cours/maths/C/travail/passages/*.md` donne les parties et la taille de leur dossier.

### 3. Rédaction
Un agent par partie, dans l'ordre.

### 4. Contrôle (script, sans agent)
`git pull && python3 prompts/outils/controle.py maths "C"`.
- `BLOQUANT` : relance l'agent 3 de chaque partie concernée (`R12 (III.B.2)` = partie III) avec les lignes en cause, puis refais le contrôle. Deux tours au plus, ensuite préviens l'utilisatrice.
- `Avis` : ne bloque pas, continue.

### 5. Correction
`grep -hcE '^[-*| ]*ERREUR' cours/maths/C/travail/signalements/{I,V,X}*.md` : si tout est à 0, passe cette étape. Sinon, un agent 3b.

### 6. Publication
Refais le contrôle. S'il finit par `RÉSULTAT : OK` :
```bash
date > "cours/maths/C/travail/pret.txt"
git add "cours/maths/C" && git commit -m "C : prêt à publier" && git pull --rebase origin main && git push origin main
```
GitHub refait le contrôle, compile, range le PDF dans la bibliothèque et écrit `travail/bilan.md`. Sans ligne dans `outils/rangement.txt` (`dossier | étagère | titre`), le PDF va sur l'étagère « Nouveaux cours » : ajoute la ligne avant de pousser si l'utilisatrice a donné l'étagère.

### 7. Fin
Un seul message, 6 lignes au plus : chapitre prêt, nombre de notions, corrections faites et laissées, figures sans image, et le lien vers `cours/maths/C/travail/bilan.md`, qui détaille tout. Aucun fichier joint.

**Si l'utilisatrice dit que le PDF n'est pas publié** : un agent `4_depannage.md`. S'il désigne une partie à relancer, reprends à l'étape 3 pour cette partie.
