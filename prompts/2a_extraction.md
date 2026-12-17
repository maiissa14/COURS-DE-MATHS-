# Agent 2a : Extraction d'une source (optionnel, un fil par source)

**Modèle : Sonnet 5.5, effort moyen.** **À utiliser** quand le chapitre dépasse ~40 pages de sources au total ; sinon l'agent 2b lit directement les `.md`. Un fil par source, en parallèle. **Entrées** : `sources/M/C/fichiers.md` et UNE source `sources/M/C/Lk.md` (donnée par le lancement). **Sortie** : `cours/M/C/travail/extraits/Lk.md`.

But : donner à l'agent 2b une version courte de la source, sans perdre aucune notion ni changer un mot des énoncés.

## Marche à suivre
1. Lis `Lk.md` en entier, une fois. Pour chaque notion, dans l'ordre de la source, écris une ligne :
   `- [Lk.n] p.N | nature | numéro ou titre dans la source | lettres des objets (ensembles, éléments, indices…) | texte`
   - nature : Déf, Prop, Th, Cor, Lem, Rem, MeG (mise en garde), Ex, Méth, Fig, Preuve (+ Axiome/Loi/Formule… selon la matière).
   - Déf, Prop, Th, Cor, Lem, Rem, MeG : **énoncé recopié mot pour mot**, hypothèses comprises, sans la preuve. Écris `preuve: oui p.N` ou `preuve: non`.
   - Ex, Méth, Fig, Preuve : seulement le titre ou la 1ʳᵉ phrase (≤ 15 mots) + `p.N`.
   - Notion que la source dit hors programme : ajoute `HP`.
2. Une notion = une ligne, même très courte. Ne regroupe pas, ne compare pas avec d'autres sources, ne reformule pas, ne corrige pas.
3. Contrôle : `grep -c` des mots-clés (Définition, Théorème, Proposition, Corollaire, Lemme, Exemple, Méthode, Remarque…) dans `Lk.md` ≤ nombre de lignes de ton extrait ; sinon cherche ce qui manque.
4. Passage illisible (`[ILLISIBLE]`) : recopie-le tel quel dans l'extrait. Commit + push. Réponse : nombre de lignes par nature.
