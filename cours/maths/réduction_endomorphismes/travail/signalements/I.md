# Signalements : partie I

## Erreurs des sources (recopiées telles quelles)

ERREUR | R10 | exemples/I.tex | L1 p.4 | « La matrice de f dans cette base » | « La matrice de r_θ dans cette base » | l'endomorphisme de l'exemple est nommé r_θ ; aucun f n'y est défini

## Contradictions et différences de forme

- R1 (L7 p.5) : pour deux sous-espaces, la somme directe est définie par F_1 ∩ F_2 = {0_E} ; pour r sous-espaces, par l'unicité de la décomposition du vecteur nul (version du programme). Les deux formulations sont gardées ; la source n'énonce pas leur équivalence pour r = 2.
- R3 (L4 p.7) : L4 prend l'unicité de la décomposition de tout vecteur de E comme définition de la somme directe égale à E ; chez L7 c'est une conséquence. Énoncé en proposition (version L7).

## Énoncés complétés

- R4 (L4 p.7) : ajout « E de dimension finie » et « B_i base de F_i » quelconque. Justification : bases des F_i, contexte de L4 (dimension finie).
- R5 (L7 p.6, L4 p.7) : ajout « E de dimension finie ». Justification : l'énoncé porte sur des dimensions.
- R6 (L7 p.6) : ajout « E de dimension finie » (décision du tableau) et nom « base adaptée » (ligne du tableau).
- R7 (L7 p.6) : ajout « E de dimension finie » ; sens direct de R5, énoncé seul, avec le cas E = F_1 ⊕ … ⊕ F_r.
- R9 (L1 p.5) : ajout « F ≠ {0_E} » (decisions.md, §5) et nom « endomorphisme induit » (programme).
- R12 (L1 p.4) : ajout « E de dimension finie n », « u » et « base B adaptée à la décomposition », p = dim F_1. Justification : contexte « Effet sur les matrices » qui précède la remarque.

## Notations

- f → u, g → v ; f_|F → u_F (annoncé dans le cours).
- R1, R3 à R7 : E_i → F_i, v_i → x_i ; R2 : (v_1,…,v_n) → (e_1,…,e_n).
- R10 : base canonique (e_1,e_2,e_3) → (ε_1,ε_2,ε_3) (notations.md). Le nom r_θ de la rotation est conservé.
- R11, R12 : bloc D → C et coefficients d_{i,j} → c_{i,j}, D étant réservée à la matrice diagonale semblable à A. À harmoniser avec la partie III si elle reprend ces blocs.
- R11, R12 : p = dim F (puis dim F_1), lettre locale à I.B.2.

## Autres

- R10 : la phrase « La matrice de cet exemple a une structure particulière. Voyons pourquoi. » est reformulée en renvoi vers I.B.2 (« diagonale par blocs, F_1 et F_2 étant stables »), d'après la remarque de L1 p.4.
- R8 (L1 p.3) : l'exemple « les sous-espaces propres sont stables » n'est pas repris en I.B.1 (notion définie en partie II) ; vérifier qu'il figure en II.B.3.
- L4 p.1 : la figure (portrait de Camille Jordan) et l'introduction ne relèvent d'aucune ligne de la partie I ; non traitées ici.
- R3 à R5 et R7 : aucune preuve dans les sources. Aucune méthode, aucun exercice sans correction, aucune figure à extraire pour la partie I.
- attendus.tex : signes mal extraits rétablis (λ, χ, ∈, ↦, −) ; « pour n 4 » rétabli en « n ⩾ 4 » (signe perdu à l'extraction, à vérifier sur le PDF du programme).
