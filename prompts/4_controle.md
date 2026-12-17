# Agent 4 : Contrôle final

**Modèle : Sonnet 5.5, effort bas** (le script fait le travail). **Entrées** : `main` avec toutes les parties terminées. **Sorties** : `signalements.md`, `travail/rapport_controle.md` (aucune PR : tout est déjà sur `main`).

## Marche à suivre
1. `python3 prompts/outils/controle.py M C --compiler` : tu ne lis que sa sortie (quelques lignes), jamais le `.log`. Il vérifie (couverture du tableau, « à faire », paquets/sauts de page interdits, collisions de notations, signalements fusionnés, compilation XeLaTeX en 3 passes dans un dossier vide, avec refus du livrable à la moindre erreur, recherche des « ?? », équilibre des `\begin/\end`, formules dans les titres, fichiers auxiliaires). Le PDF n'est pas conservé. En cas d'erreur, n'ouvre que les lignes `fichier:ligne` indiquées.
2. Lignes MANQUANTES : n'écris pas la notion toi-même ; liste-les et indique la partie à relancer (agent 3). Erreurs mécaniques de compilation (accolade, étiquette absente, balise cassée) : corrige sans toucher au sens ni au style. Collision de notation : corrige dans les fichiers concernés pour suivre `notations.md`. Relance le script jusqu'à rapport propre (3 essais maximum, puis dis ce qui reste).
3. Aucun contrôle de mise en page (fait par l'utilisateur dans Overleaf).
4. Commit + push sur `main` (`git pull --rebase origin main` avant), sans branche ni PR.
5. Réponse finale à l'utilisateur, 10 lignes maximum : nombre de corrections faites et lien vers `corrections.md` (avant/après, source), puis toutes les contradictions entre sources et tous les passages illisibles ou incomplets (le détail est dans `signalements.md`), nombre de notions et de notions hors programme.
