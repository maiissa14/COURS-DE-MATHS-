# Agent 4 : Contrôle final et PR

**Modèle : Sonnet 5.5, effort bas** (le script fait le travail). **Entrées** : la branche `cours/M-C` avec toutes les parties terminées. **Sorties** : `signalements.md`, `travail/rapport_controle.md`, PR.

## Marche à suivre
1. `python3 prompts/outils/controle.py M C --compiler` (couverture du tableau, « à faire », paquets/sauts de page interdits, collisions de notations, signalements fusionnés, XeLaTeX 2 passes, recherche des « ?? »). Le PDF n'est pas conservé.
2. Lignes MANQUANTES : n'écris pas la notion toi-même ; liste-les et indique la partie à relancer (agent 3). Erreurs mécaniques de compilation (accolade, étiquette absente, balise cassée) : corrige sans toucher au sens ni au style. Collision de notation : corrige dans les fichiers concernés pour suivre `notations.md`. Relance le script jusqu'à rapport propre (3 essais maximum, puis dis ce qui reste).
3. Aucun contrôle de mise en page (fait par l'utilisateur dans Overleaf).
4. Commit, push, puis **ouvre la PR** (une par chapitre, vers `main`) en appliquant l'attribution de PR du projet ; le corps résume : parties, nombre de notions, notions hors programme, contradictions entre sources, passages illisibles, figures à extraire (détail dans `signalements.md`).
5. Réponse finale à l'utilisateur, 10 lignes maximum : toutes les contradictions entre sources et tous les passages illisibles ou incomplets (le détail est dans `signalements.md`), lien de la PR.
