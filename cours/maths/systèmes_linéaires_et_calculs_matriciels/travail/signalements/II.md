# Signalements : partie II (Opérations élémentaires)

## Contradictions traitées
- C2 (R88) : sens de `~`. Notations de L3 retenues (`~L`, `~C`, `~`) ; le sens de L2:p14 (lignes seulement) est signalé en remarque. Le programme ne fixe pas la notation.
- C3 (R89) : facteur de dilatation quelconque (L1:p2) ou non nul (L2, L3, L4, L5). Version du programme (facteur non nul) retenue et mentionnée en remarque.

## Énoncés complétés
- R85, R86 (L5:p9) : ajout de `(i,j)` dans `⟦1,n⟧²` (lignes) ou `⟦1,p⟧²` (colonnes), et de `A ∈ M_{n,p}(K)` ; déduit de la phrase d'introduction de la section.
- R88 (L3:p13, L2:p14) : ajout de « par une suite d'opérations élémentaires » ; repris de la définition 8 de L2:p14.
- R89 (L4:p10) : ajout de `(i,j)` dans `⟦1,n⟧²` ; déduit de l'usage de `I_n` et `E_{i,j}`.
- R92 (L4:p10) : ajout de `A ∈ M_{n,p}(K)`, `i ≠ j`, `λ ∈ K`, `μ ∈ K*` ; repris de la preuve (L4:p27-28) et de la définition 10.
- R93 (L4:p10) : ajout des mêmes hypothèses avec indices dans `⟦1,p⟧` et matrices d'ordre `p` ; déduit de la taille du produit à droite (L3:p13).
- R95 (L2:p14) : ajout de `A ∈ M_{n,p}(K)` ; contexte du théorème 2 (L2:p15).

## Changements de notation
- Matrices d'opérations élémentaires : `T_{i,j,λ}`, `D_{i,μ}`, `P_{i,j}` (remplacent `E_{L_i...}` de L2, `T^n`, `D^n`, `P^n` de L1).
- `~` de L2 (opérations sur les lignes) écrit `~L` dans la preuve de R97 et l'exemple R99.
- Coefficients `a_{11}` écrits `a_{1,1}`.

## Autres
- R87 : la référence de la source à « la deuxième étape de l'exemple précédent » est retirée (exemple hors de cette partie) ; les deux transvections sont conservées.
- R97 : unicité admise dans la source.
- Exercices sans correction : aucun.
- Passages illisibles : aucun.

## Figures à extraire
FIGURE | corps/II.tex | R90 | II.B.1 | après la phrase « Voici la forme des trois types de matrices d'opérations élémentaires. » (1re figure) | L4 p.10 | matrice de transvection
FIGURE | corps/II.tex | R90 | II.B.1 | après la figure de la matrice de transvection | L4 p.10 | matrice de dilatation
FIGURE | corps/II.tex | R90 | II.B.1 | après la figure de la matrice de dilatation | L4 p.10 | matrice de permutation

## Erreurs repérées
ERREUR | R92 | preuves/II.tex | L4 p.28 (et L5 p.28) | « les i-èmes lignes de E_{i,i}A et E_{i,j}A et valent respectivement L_i et L_j » | « les i-èmes lignes de E_{i,i}A et E_{i,j}A valent respectivement L_i et L_j » | « et » en trop dans la phrase
ERREUR | R97 | preuves/II.tex | L2 p.16 | « au bout d'au plus p−1 itérations de la boucle, on aura obtenu une matrice échelonnée » | « au bout d'au plus p itérations » | après p−1 itérations il reste une colonne à traiter (exemple : n ≥ 2, p = 1, colonne non nulle : une itération est nécessaire)
