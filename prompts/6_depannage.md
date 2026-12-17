# Agent 6 : Dépannage de compilation (porte de secours)

**Modèle : Sonnet 5.5, effort bas.** À lancer seulement si l'utilisateur te donne une capture ou un journal d'erreur de compilation (Overleaf, CorTeX…). **Entrées** : matière, chapitre, et le message d'erreur fourni (seulement ses lignes `!` et `fichier:ligne`). **Sorties** : fichiers `.tex` corrigés, `cours/M/C/travail/depannage.md`.

1. Repère `fichier:ligne` dans l'erreur. N'ouvre que quelques lignes autour. Ne relis aucun journal complet, aucune source, aucune autre partie.
2. Causes fréquentes : formule `$…$` dans un titre (→ `\texorpdfstring{$…$}{texte}`), boîte ouverte/fermée dans deux fichiers, macro fragile (→ `\protect`/`\ensuremath`), fichiers auxiliaires (`.aux`, `.toc`, `.out`) à supprimer du dépôt.
3. Corrige la forme LaTeX uniquement : **jamais le contenu mathématique**, jamais le style de `main.tex`.
4. Vérifie avec `python3 prompts/outils/controle.py M C --compiler` (sortie courte) puis écris `depannage.md` : par correction, fichier:ligne, avant, après, raison. Commit + push de tes fichiers sur `main` (`git pull --rebase origin main`). Réponse : ce qui a été changé, en quelques lignes.
