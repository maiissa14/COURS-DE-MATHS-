# Corrections : espaces vectoriels

La mention « (corrigé par rapport à la source) » est portée sur les énoncés (définitions, remarques, mise en garde, méthode, théorème), pas sur les coquilles de calcul des exemples.

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| 1 | R59 définition, partie stable | corps/II.tex | L4 p.7 | `(λ;µ) ∈ F²` | `(λ,µ) ∈ 𝕂²` (déjà écrit ainsi ; mention ajoutée) | la méthode de la même page dit « deux scalaires λ et µ de K » |
| 2 | R114 remarque, droite et plan | corps/II.tex | L4 p.8 | Vect(x) est une droite, Vect(x1,x2) un plan, sans hypothèse | ajout : « Si x ≠ 0_E » ; « Si x1 et x2 n'appartiennent pas à une même droite vectorielle » | définitions « Droite vectorielle » et « Plan vectoriel » de la même page |
| 3 | R155 remarque, trois vecteurs | corps/III.tex | L4 p.11 | `(λ,µ) ∈ ℝ²` | `(λ,µ) ∈ 𝕂²` | la définition de famille liée (L4 p.10) porte sur les scalaires d'un 𝕂-espace vectoriel |
| 4 | R162 mise en garde | corps/III.tex | L1 p.17 | famille « de plus de trois vecteurs » | famille « d'au moins trois vecteurs » | l'exemple 48 qui suit a exactement trois vecteurs |
| 5 | R263 méthode, dimension | methodes/V.tex | L7 p.8 | « E est une intersection : dim(F∩G)=dim F+dim G−dim(F∩G) » | « E est une somme : dim(F+G)=dim F+dim G−dim(F∩G) » | formule de Grassmann, proposition 18.8 (L7 p.2) |
| 6 | R315 exemple, supplémentaire | exemples/V.tex | L7 p.9 | « famille génératrice de F », « base de F » | « famille génératrice de G », « base de G » (H de la source) | l'exemple définit H = Vect(u1,u2) |
| 7 | R340 exemple, L(𝕂) | exemples/VI.tex | L5 p.4 | `∀x ∈ E, u(x)=λx` | `∀x ∈ 𝕂, u(x)=λx` | la ligne précédente écrit ∀x ∈ 𝕂 |
| 8 | R344 exemple, linéarité | exemples/VI.tex | L2 p.9 | une seule composante par terme | les deux composantes de chaque terme | lignes précédente et suivante à deux composantes |
| 9 | R372 exemple, image | exemples/VI.tex | L2 p.11 | `(E_0) ⟺` système de second membre (y1,y2) | `(E) ⟺` ce système | l'équation avec second membre est nommée (E) |
| 10 | R373 exemple, image | exemples/VI.tex | L3 p.40 | `y' = y` | `y = y'` | on choisit l'antécédent, y' est donné |
| 11 | R386 définition, système linéaire | corps/VI.tex | L7 p.4 | deuxième ligne : `a_{1,2}x2` | `a_{2,2}x2` | premier indice = numéro de ligne sur les autres lignes |
| 12 | R386 définition, système linéaire | corps/VI.tex | L7 p.4 | les `b_j` sont connus | les `b_i` sont connus | seconds membres indexés par la ligne |
| 13 | R510 exemple, composée | exemples/IX.tex | L3 p.13 | `Mat(u) = …` | `Mat(u∘v) = …` | la phrase qui précède annonce la matrice de la composée |
| 14 | R518 théorème, rang | corps/IX.tex | L4 p.14 | `i ∈ ⟦1,n⟧` | `i ∈ ⟦1,p⟧` | n ≥ p et p pivots ; le rang annoncé est p |

## Signalées non corrigées

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| 1 | R459 (et R263b) exemple, Fibonacci | exemples/VIII.tex, exemples/V.tex | L7 p.8 | « n=0 et n=1 : λ+µ=0 et λ−µ=0 » | inchangé | pas faux : λ−µ=0 se déduit de la relation en n=1 jointe à λ+µ=0 ; seul un calcul est sauté |
| 2 | R192 base canonique | exemples/III.tex | L4 p.11 | source : « base canonique de K[X] » | inchangé | sans objet : le cours écrit déjà K_n[X] (version L1 retenue) |
| 3 | R246 compléter une famille libre | corps/V.tex | L4 p.12 | source : « L ⊂ B ⊂ G » | inchangé | sans objet : inclusion non reprise (version L3 retenue) |
| 4 | fautes de langue relevées à la conversion (sans Rn) | — | L2 p.1, 3, 6, 11, 12 ; L7 p.1, 5, 11 | voir signalements/conversion.md | inchangé | non reproduites dans le cours (recherche de texte) |
