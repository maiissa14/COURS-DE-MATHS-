# Signalements — partie VI

Lignes traitées : R421 à R456 (36). Aucune figure à extraire.

## Erreurs de source (recopiées telles quelles)
ERREUR | R446 | corps/VI.tex | L5 p.19 | « pour 1 ⩽ j ⩽ n » | « pour 1 ⩽ j ⩽ p » | les vecteurs sont v₁, …, v_p
ERREUR | R450 | preuves/VI.tex | L6 p.11 | « P ∈ GL_n(ℂ) » | « P ∈ GL_n(𝕂) » | A et B sont dans M_n(𝕂), semblables dans M_n(𝕂)
ERREUR | R452 | exemples/VI.tex | L6 p.12 | « sp(J) = {0, n} » sans condition sur n | ajouter « pour n ⩾ 2 » (si n = 1, sp(J) = {1}) | χ_J = X^{n−1}(X − n)

## Énoncés complétés
- R421 (L5 p.15, L6 p.10, L7 p.5) : cadre n ∈ ℕ*, rappel du cofacteur et du mineur. Contexte des trois sources.
- R432, R433 (L5 p.16) : n ∈ ℕ*, b_i ∈ 𝕂 ; existence et unicité de la solution écrites dans la conclusion. La preuve les donne.
- R438 (L5 p.18) : 1 ⩽ k ⩽ min(n, p) au lieu de « k inférieur à n et à p ».
- R440 (L5 p.18) : ajout de « matrice non nulle » (sinon aucun mineur non nul n'existe).
- R446 (L5 p.19) : ajout de 1 ⩽ p.
- R455 (L6 p.13) : ajout de n ⩾ 1 (dimension non nulle, comme dans la définition du déterminant d'un endomorphisme sur la même page).

## Exemples sans correction détaillée
- R422 (L6 p.10) : résultat seul.

## Démonstrations
- R440 : la source annonce la preuve dans sa section 5.6, qui ne traite explicitement que l'indépendance de p vecteurs (R446). La déduction du théorème sur le rang n'est pas rédigée. Renvoi vers R447.
- R449 et R455 : pour R455, la source ne démontre que l'indépendance de la base (point (i)).

## Changements de notation et adaptations
- com(A), γ_{i,j}, Δ_{i,j} à la place de C, C_{ij}, Δ_{ij}(A), Ã ; B à la place de A′ (R427).
- VI.B : Y et A^(j) ; VI.C : matrice M ; VI.D : colonne V ; endomorphisme f au lieu de u.
- R431 : disposition (a b ; c d) (formule de L7 p.6) au lieu de (a c ; b d) de L6 p.11.
- R448 : « pas au programme de MPSI » écrit « pas au programme de première année ».
- R447 : « conséquence du théorème 7 » remplacé par « caractérisation des bases par le déterminant » (partie IV).

## Exercices sans correction écartés
- R437 (L5 p.20) : système à paramètre t.
- R445 (L5 p.21) : rang selon a, b.

## Exercices dont le corrigé a été trouvé (ajouté en Annexe B)
- R454 (L7 p.6) : polynôme caractéristique de la matrice compagnon. Corrigé trouvé : L4 p.8-9 du chapitre réduction des endomorphismes.

## Hors programme (mentions revues le 23/12/2026)
- Mention retirée (notion au programme de PTSI ou de PT) : R448, R449, R450, R451, R452, R454, R455, R456.
- Mention retirée avec la règle précisée (découle du programme, ou doute) : R453.
