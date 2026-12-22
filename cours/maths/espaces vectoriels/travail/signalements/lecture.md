# Signalements de lecture

## Erreurs et incohérences internes des sources (recopier tel quel, seul l'agent 3b corrige)
ERREUR | R59 | corps/II.tex | L4 p7 | (λ ; µ) ∈ F² (stabilité par combinaison linéaire) | (λ ; µ) ∈ 𝕂² | méthode juste après : « deux scalaires λ et µ de K »
ERREUR | R114 | corps/II.tex | L4 p8 | Vect(u) est une droite vectorielle, Vect(u ; v) un plan vectoriel, sans hypothèse | ajouter u ≠ 0 ; u et v n'appartenant pas à une même droite vectorielle | définitions de la même page L4 p8
ERREUR | R162 | corps/III.tex | L1 p17 | Pour une famille de plus de trois vecteurs | Pour une famille d'au moins trois vecteurs | l'exemple 48 qui suit a trois vecteurs
ERREUR | R192 | exemples/III.tex | L4 p11 | La base canonique de K[X] est (1 ; X ; … ; X^n) | La base canonique de K_n[X] est (1 ; X ; … ; X^n) | L4 p13 : dim K_n[X] = n + 1 ; L1 p19
ERREUR | R246 | corps/V.tex | L4 p12 | L ⊂ B ⊂ G (inclusions, symboles perdus) | L ⊂ B ⊂ L ∪ G | L n'est pas supposée formée de vecteurs de G ; L3 p54, théorème 5
ERREUR | R263 | methodes/V.tex | L7 p8 | E est une intersection : dim(E1∩E2) = dim E1 + dim E2 − dim(E1∩E2) | E est une somme : dim(E1+E2) = dim E1 + dim E2 − dim(E1∩E2) | formule de Grassmann, L7 p2
ERREUR | R315 | exemples/V.tex | L7 p9 | famille génératrice de F ; base de F | famille génératrice de H ; base de H | l'exemple définit H = Vect(u1, u2)
ERREUR | R340 | exemples/VI.tex | L5 p4 | ∀x ∈ E u(x) = λx | ∀x ∈ 𝕂 u(x) = λx | l'exemple porte sur L(𝕂)
ERREUR | R344 | exemples/VI.tex | L2 p9 | = (3λx1+λx2−λx3) + (3µy1+µy2−µy3) | = (3λx1+λx2−λx3 ; λx1+λx2+λx3) + (3µy1+µy2−µy3 ; µy1+µy2+µy3) | lignes précédente et suivante à deux composantes
ERREUR | R372 | exemples/VI.tex | L2 p11 | (E_0) ⟺ système de second membre y1, y2 | (E) ⟺ ce système | équation avec second membre notée (E) p10
ERREUR | R386 | corps/VI.tex | L7 p4 | deuxième ligne : a_{2,1}x1 + a_{1,2}x2 + … + a_{1,p}xp = y2 | a_{2,1}x1 + a_{2,2}x2 + … + a_{2,p}xp = y2 | premier indice = numéro de ligne sur les autres lignes
ERREUR | R459 | exemples/VIII.tex | L7 p8 | α+β=0 et α−β=0 | α+β=0 et α(1+√5)/2 + β(1−√5)/2 = 0 | substitution n = 1 dans la relation
ERREUR | R510 | exemples/IX.tex | L3 p13 | Mat(f) = matrice obtenue | Mat(f ∘ g) = matrice obtenue | phrase précédente : « la matrice de f ∘ g est »
ERREUR | R518 | corps/IX.tex | L4 p14 | a_{i,i} ≠ 0 pour tout i ∈ ⟦1 ; n⟧ | a_{i,i} ≠ 0 pour tout i ∈ ⟦1 ; p⟧ | matrice à p colonnes avec n ≥ p, rang annoncé p

Les fautes d'orthographe relevées par la conversion (L2, L7) sont dans `conversion.md` ; elles ne sont pas répétées ici.

## Passages dégradés par l'extraction (contenu présent, formules à relire)
- L4 : symboles logiques et ensemblistes perdus sur presque toutes les pages (p4 à p15).
- L3 : police de symboles remplacée (table dans `notations.md`) ; indices difficiles p59-60 (récurrence du lemme) et p62-63 (sommes de la preuve de Grassmann) ; matrices et vecteurs éclatés p46, p49, p51, p56, p63.
- L1 p15 : fractions de l'exemple 38 (1, j) éclatées.
- Aucune page totalement illisible ; L3 p64 est blanche.

## Éléments absents des sources
- Corrigés des mini-exercices de L3 et des exercices auxquels L1, L2, L5, L6 et L7 renvoient (exercices 21.x, 17.x, 22.x, 23.x, 18.x).
- Preuves des formules du binôme et de factorisation (L5 p9), de dim L(E, F) (L6 p14) et de la caractérisation des matrices inversibles (L3 p12) : renvoyées à d'autres chapitres.
