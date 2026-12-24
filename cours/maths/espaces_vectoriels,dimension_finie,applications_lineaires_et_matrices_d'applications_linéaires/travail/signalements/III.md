# Signalements de la partie III

## Contradictions et définitions
- D4 (III.C.1, R258) : L8:p11 définit la base par l'existence et l'unicité de la décomposition ; définition retenue « libre et génératrice », l'équivalence est mentionnée après R258.

## Énoncés complétés (cadre ajouté, sens inchangé)
- R182, R203, R205 : L1:p13, L8:p9, L7:p50 ; « p ∈ ℕ* » et « Soit E un 𝕂-espace vectoriel » précisés (les familles des sources sont non vides).
- R239 : L3:p3 donne une implication pour une famille libre quelconque ; ajoutée après l'équivalence finie, sans la modifier.
- R261, R265, R268 : quantificateurs et cadre explicités (L1:p19, L7:p12).
- R225 : forme contraposée « libre ssi non colinéaires » reprise (L3:p3, L7:p47).

## Changements de notation
- Vecteurs des familles x_i, u_i, g_i renommés v_i (g_i gardé dans R183, L2) ; coordonnées λ_i renommées x_i ; α renommé λ ou μ ; base (v_i) de L3/L7 renommée (e_i) ; R^p de L7:p12 noté R^n (dimension) ; points d'interpolation de Lagrange x_i (L2:p22) notés a_i ; sous-espace E de l'exemple R186 (L2:p15) noté F.
- Les parties génératrices ou libres sont notées A, B comme dans L2, faute d'entrée dans notations.md (A désigne aussi une matrice) : à harmoniser avec la partie II si besoin.

## Erreurs et incohérences
ERREUR | R231 | corps/III.tex | L1:p17, L2:p19 | « Pour une famille de plus de trois vecteurs » | « Pour une famille d'au moins trois vecteurs » | le contre-exemple qui suit (R232) comporte exactement trois vecteurs
ERREUR | R192 | methodes/III.tex | L6:p5 | « p = Card F < dim E » | « p = Card 𝓕 < dim E » | la famille est notée 𝓕 dans toute la méthode
ERREUR | R211 | methodes/III.tex | L6:p5 | « p = Card F > dim E » | « p = Card 𝓕 > dim E » | la famille est notée 𝓕 dans toute la méthode
- R215 : L2:p17 écrit (1,0-1) au lieu de (1,0,-1) ; la version correcte de L1:p16 est retenue.
- R241 : L8:p10 omet « non nuls » ; l'hypothèse de L1 et L2 est conservée.
- R270 : L8:p11 écrit « base canonique de K[X] : (1, X, …, X^n) » (il s'agit de K_n[X]) ; la version des autres sources est retenue.

## Exercices sans correction écartés (hors tableau)
- L7:p49 et p51 (mini-exercices), L7:p53 (application « montrer que v_1, …, v_n forment une base de R^n »), L7:p54 (les quatre matrices M'_i de M_2(R)).

## Passages vus dans la partie III mais sans ligne
- L7:p48 proposition 2 (plus de n vecteurs de R^n) et L7:p52 (isomorphisme de 𝕂^n sur E associé à une base) : à vérifier dans les parties IV et VI.

## Figures à extraire
FIGURE | corps/III.tex | R228 | III.B.2 | après le renvoi à l'exemple « trois vecteurs de R^3 » (après la proposition « Famille de deux vecteurs ») | L7:p48, L8:p11 | deux vecteurs non colinéaires dans un plan ; deux vecteurs colinéaires sur une droite
FIGURE | corps/III.tex | R230 | III.B.2 | après la proposition « Famille de trois vecteurs » | L7:p48, L8:p11 | trois vecteurs non coplanaires ; trois vecteurs coplanaires
FIGURE | corps/III.tex | R263 | III.C.1 | après le corollaire « Base du sous-espace engendré » | L7:p51 | décomposition d'un vecteur du plan suivant deux vecteurs (parallélogramme)
FIGURE | corps/III.tex | R274 | III.C.3 | après les renvois aux exemples de bases canoniques et de Lagrange | L7:p52 | base canonique du plan et autre base ; base canonique de l'espace
