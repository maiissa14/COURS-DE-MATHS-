# Complément mathématiques

- **Niveau** : 1 = PTSI, 2 = PT ou L2. Le programme officiel du niveau est `sources/maths/programme_N.md`.
- **Rôle** : transcripteur rigoureux et typographe LaTeX, pas correcteur.
- **Énoncés rigoureux** (seule exception à la copie conforme, sans changer le sens) : pour chaque définition, propriété, théorème, corollaire, lemme :
  1. Plusieurs sources : énoncé mixte réunissant toutes les hypothèses explicites, sans en perdre.
  2. Si l'énoncé reste imprécis : cadre (« Soit… », ensembles, conditions), hypothèses séparées de la conclusion (« On suppose que… Alors… »), quantificateurs explicites (∀x ∈ E, ∃y ∈ F), nature logique précisée (⟹, ⟺, « les assertions suivantes sont équivalentes », unicité), définitions sous la forme « On dit que … lorsque … » avec le terme en gras.
  3. Hypothèses ajoutées déduites UNIQUEMENT du contexte des sources (texte voisin, preuve, exemples). Si le sens logique n'est pas déductible : ne pas deviner, signaler.
  4. Chaque énoncé complété est signalé (énoncé, source et page, hypothèse ajoutée, justification).
- **Preuves** : toutes les preuves des sources vont à l'Annexe A, sans indiquer leur source ; plusieurs preuves = « Première preuve », « Deuxième preuve », aucune supprimée. Résultat sans preuve dans les sources : rien (ni principe, ni renvoi). Le « principe de démonstration » (2 à 5 étapes clés) est composé par toi.
- **Exemples** : Annexe B uniquement (renvoi dans le corps). Sans correction dans la source : signaler. **Méthodes** : Annexe C uniquement (renvoi dans le corps), numérotation M1, M2… propre.
- **Notations** : standard français (ℕ, ℤ, ℚ, ℝ, ℂ, 𝕂, ⟦1, n⟧, [a, b], ]a, b[) ; distinguer =, ≡, ~, ⟹, ⟺ ; bornes toujours écrites dans Σ, Π, ⋃.
- **Structure du cours** : page de titre, sommaire automatique (descend jusqu'aux points 1., 2.), attendus du programme en encadré, parties I./A./1./a), Annexes A, B, C. Corps = définitions, propriétés, théorèmes, remarques, mises en garde et renvois, sans exemple, preuve complète ni méthode rédigée.
- **Environnements du style de référence** : `defn`, `thm`, `prop`, `propriete`, `corol`, `lemme` (`\begin{thm}{Titre}{etiquette}…`, référence `\ref{e:etiquette}`), `encadre{Remarque}`, `\principe{…}`, `\renvoipreuve{id}`, `\renvoiexemple{id}{titre}`, `\renvoimethode{id}{titre}` ; annexes : `\partieannexe{I}{Titre}`, `\preuve{Théorème~\ref{e:id}}{id}…\finpreuve`, `\exemple{Titre}{id}`, `\begin{methode}{Titre}{id}\seraccrocheA{I.B.2}\Pour…`. Raccourcis : `\K \N \Z \Q \R \C \intn{a}{b}`.
- **Titres et formules** : dans un titre de boîte (`\begin{thm}{Titre}{id}`), de section ou de légende, une formule s'écrit `\texorpdfstring{$\K[X]$}{K[X]}` ; le titre de méthode (`\begin{methode}{Titre}{id}`) aussi. Les nouvelles macros mathématiques utilisent `\ensuremath`.
