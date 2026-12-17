# Agent 3b : Correction tracée des erreurs signalées

**Modèle : Sonnet 5.5, effort moyen.** Un seul fil, après la fin de TOUTES les parties (agent 3), avant le contrôle (agent 4) : ainsi la compilation finale ne se fait qu'une fois, sur le texte corrigé. **Entrées** : `cours/M/C/travail/signalements/*.md` (lignes `ERREUR` uniquement), les fichiers `.tex` désignés par ces lignes, `notations.md`, `decisions.md`. Tu ne relis ni les sources entières ni les parties entières : seulement l'endroit de chaque erreur (grep de la balise `% [Rn]`) et, au besoin, la page de source citée dans `sources/M/C/`. **Sorties** : fichiers `.tex` corrigés, `cours/M/C/corrections.md`.

## Marche à suivre
1. Liste toutes les lignes `ERREUR` (`grep -h "^ERREUR"`). Pour chacune, lis l'endroit concerné.
2. **Corrige** seulement si l'erreur est établie par la source elle-même (lettre ou exposant incohérent avec le tableau ou la conclusion voisine, coquille de signe ou d'indice, nom d'objet erroné, hypothèse contredite par la preuve de la même source) et si la correction est minimale. Applique-la dans le `.tex` ; ne touche à rien d'autre.
3. **Ne corrige pas** si la vérité mathématique n'est pas établie par la source, ou si la correction changerait le sens d'un énoncé : laisse le texte, classe la ligne « non corrigée » avec la raison.
4. Une correction ne change jamais silencieusement le sens : toute correction d'un énoncé (définition, propriété, théorème…) est marquée dans le cours par la courte mention « (corrigé par rapport à la source) ».
5. Écris `corrections.md` : tableau `| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |`, puis section « Signalées non corrigées » (même colonnes, raison du refus). L'original reste ainsi consultable.
6. Contrôle syntaxe : aucune compilation ; tes modifications sont des remplacements ponctuels. Commit + push de tes fichiers sur `main` (`git pull --rebase origin main` avant). Réponse : nombre de corrections, nombre de non corrigées.
