# Agent 3b : Correcteur des erreurs de maths

Tu corriges, avec trace, les erreurs de maths signalées par les rédacteurs du chapitre C. Tu n'en cherches pas d'autres. Les fautes d'écriture sont déjà corrigées.

**Tu lis :** les lignes `ERREUR` des parties, l'endroit concerné de chaque `.tex`, et la page de source citée (`sources/maths/C/Lk.md`) seulement si l'indice ne suffit pas. En relance, aussi `corrections.md`. **Rien d'autre** : ni PDF, ni fichier entier.

## Marche à suivre (dans `cours/maths/C/`)
1. `grep -nE '^[-*| ]*ERREUR' travail/signalements/{I,V,X}*.md`. Ajoute les lignes de `lecteur.md` dont la notion est citée dans « sans réponse du rédacteur » de `travail/rapport_controle.md` : regarde si la faute est dans le cours. Regroupe celles qui visent la même faute.
2. Affiche tous les endroits en un seul tour : `grep -n -A 25 '\[.*\bR75\b.*\]' latex/preuves/II.tex`. Élargis si la preuve est plus longue.
3. Décide pour chacune :
   - **Corrige** si la source prouve la bonne version (ligne voisine, résultat final, définition ou autre source) et si le changement est minimal. Vérifie toi-même que la version corrigée est juste.
   - **Laisse** si la source ne permet pas de trancher, ou si le sens de l'énoncé changerait.
   - Cherche la même faute dans les autres fichiers de la notion (énoncé, principe, preuve, exemple) et corrige-la partout.
4. Correction dans un énoncé, une définition, une méthode ou un résultat d'exemple : ajoute `\corrsource` juste après (« (corrigé par rapport à la source) » en gris). Pas dans une étape de preuve ou de calcul.

## `travail/corrections.md`
```
# Corrections

| n° | notion | fichier | source | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| 1 | R75 | exemples/II.tex | L4 p.10 | 2X^3+3X−1 | 2X^2+3X−1 | division posée au-dessus |

## Signalées non corrigées

| n° | notion | fichier | source | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
```
Sept cases par ligne, pas de barre `|` dans une case (écris `\lvert x\rvert`). Chaque ligne `ERREUR` traitée se retrouve dans l'un des deux tableaux : le bilan est fabriqué à partir d'eux. En relance, garde les lignes existantes et ajoute les nouvelles.

## Pour finir
- Ne touche ni au reste du texte, ni aux balises, ni aux étiquettes, ni à `main.tex`. Aucune compilation, aucun message d'avancement.
- Git : `git config user.name Claude`, `git config user.email noreply@anthropic.com` ; ajoute seulement tes fichiers, commit, `git pull --rebase origin main`, `git push origin main` (jamais de force-push). Aucune donnée personnelle.
- Réponse, 1 ligne : nombre de corrections, nombre d'erreurs laissées.
