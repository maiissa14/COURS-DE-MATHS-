# Signalements de la partie II

## Contradiction
- C1 (R87, R88) : dimension d'un produit. L1 p2 donne le produit des dimensions ; L3 p7, L4 p7 et L5 p1 donnent la somme. Les deux versions sont dans le cours, avec une mise en garde ; le programme PT ne donne pas de formule.

## Erreurs recopiées telles quelles
- ERREUR | R84 | preuves/II.tex | L1 p2 | « n fois » ; « sous-espace vectoriel de E » ; « n-uplet » | « m fois » ; « de E^m » ; « m-uplet » | la propriété est énoncée pour E^m avec m facteurs
- ERREUR | R88 | corps/II.tex | L1 p2 | dim(F_1 × … × F_m) = produit des dim F_i | dim(F_1 × … × F_m) = somme des dim F_i | L3 p7 (avec preuve), L4 p7 et L5 p1 donnent la somme ; voir C1
- ERREUR | R117 | corps/II.tex | L1 p2 | « ∀i ∈ I, x_i ∈ F_i » | « ∀i ∈ ⟦1,m⟧, x_i ∈ F_i » | la famille est indexée par ⟦1,m⟧, I n'est pas défini
- ERREUR | R122,R136 | preuves/II.tex | L1 p3 et p6 | indices « x_n, F_n, ⟦1,n⟧ » pour le nombre de sous-espaces | « x_m, F_m, ⟦1,m⟧ » | l'énoncé démontré compte m sous-espaces
- ERREUR | R129 | exemples/II.tex | L1 p12 | « F_2 = {x ↦ λ / x ∈ ℝ} » ; « f_1(x) + x + αe^x = 0 » ; « f_1(x) + x = 0 » ; « Si λ ≠ 0 contradiction λ = 0 » avant la preuve | « λ ∈ ℝ » ; « f_1(x) + λ + αe^x = 0 » ; « f_1(x) + λ = 0 » ; ligne prématurée à retirer | la source pose f_2 : x ↦ λ et conclut λ = 0 deux lignes plus bas
- ERREUR | R79 | corps/II.tex | L3 p7 | « F × G est un sous-espace vectoriel de E » (énoncé et preuve) | « sous-espace vectoriel de E × E » | la preuve utilise le vecteur nul (0_E, 0_E) et des couples
- ERREUR | R85 | preuves/II.tex | L3 p7 | bases (f_i) de F et (g_j) de G annoncées, puis calcul avec (e_i) et (f_j) | garder (f_i) et (g_j) dans tout le calcul | la famille B est définie avec les f_i et les g_j
- ERREUR | R111 | corps/II.tex | L5 p3 | « concaténation d'une base F » | « d'une base de F » | même phrase : « d'une base de G »
- ERREUR | R116 | exemples/II.tex | L4 p8 | « un supplémentaire de F dans E » | « dans M_2(ℝ) » | l'énoncé se place dans M_2(R), E n'y est pas défini
- ERREUR | R132 | preuves/II.tex | L1 p4 | « cas particulier de la caractérisation du § 1.2 » | « du § 1.4 » (renvoi interne au cours) | la caractérisation de la somme directe est au § 1.4 de L1
- ERREUR | R141 | preuves/II.tex | L1 p6 | « ∑ Card F_i » | « ∑ dim F_i » | la source note dim F_i = Card B_i juste au-dessus

## Énoncés complétés
- R81 (L4 p2, L5 p1) : indices m au lieu de n (notations) ; cadre m ≥ 2 repris de L5.
- R92 (L4 p7) : quantificateurs ajoutés (u_1..u_n dans E, p entre 1 et n−1), déduits de l'énoncé.
- R105 (L3 p11, L4 p8) : F et G de dimension finie (hypothèse de L4 p8).
- R112 (L1 p6) : E de dimension finie, d'après le titre de la source.
- R136 (L1 p6, L3 p13) : E de dimension finie conservé (hypothèse de L1, L5).
- R137 (L3 p13, L4 p9, L5 p3) : E de dimension finie (hypothèse de L5 p3).

## Changements de notation
- Produit de deux espaces (R78, R80) : E_1, E_2 au lieu de E, F (L5).
- R85, R86 et leur preuve : les bases (f_i) de F et (g_j) de G de L3 p7 sont gardées (et les vecteurs f, g), pour que E14 reste visible ; à harmoniser par l'agent 3b.
- Composantes d'une somme : u_i (au lieu de x_i, f_i) ; seconde décomposition u'_i (au lieu de y_i).
- R95 : x, y, z au lieu de f, g, h. R107 : u_i au lieu de x_i. R102 et méthode R100 : f pour l'endomorphisme, (y,z) pour le couple.
- R128, R129 : u_i au lieu de u, v, w et f_i.

## Passages incomplets
- R130 (L1 p13) : correction commencée (« F_1 = Vect(1,0) ») et non poursuivie.
- R138 (L1 p7) : la preuve s'arrête à « les coefficients sont tous nuls », sans conclure que les composantes sont nulles.
- R118 (L5 p2) : la preuve n'est qu'une indication (non vide, stable par combinaison linéaire).

## Figure à extraire
FIGURE FAITE (TikZ) | corps/II.tex | R126 | Somme directe (II.C.2) | juste après la mise en garde « intersection nulle deux à deux » | L1 p4 | trois droites vectorielles D_1, D_2, D_3 et les deux décompositions d'un vecteur x

## Exercices sans correction écartés
- R90 (L4 p.7) : dimension et base de produits.
- R113 (L3 p.11) : plan et droite supplémentaires.
- R114 (L3 p.11) : deux sev de R^4.
- R115 (L3 p.11) : supplémentaire dans R_4[X].
- R134 (L3 p.12 / L4 p.9) : trois sev de fonctions supplémentaires.
- R135 (L3 p.13) : décomposition en trois noyaux.

## Exercices dont le corrigé a été trouvé (ajouté en Annexe B)
- R130 (L1 p.4 et p.13) : trois droites du plan, somme non directe. Corrigé trouvé : L4 p.9.

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R104 (L3 p.11) : dimensions de S_n et A_n.
- R116 (L4 p.8) : base adaptée dans M_2(R).

## Hors programme
- Notions marquées (exclues noir sur blanc par un programme, ou qui en découlent) : R137, R138.

## Ajouts de la source L6 (R335 à R350)
- Hors programme PTSI et PT : R341, R345, R346, R348 et le cas d'égalité de R350.
- Changements de notation : E_i devient F_i, x_i devient u_i ; familles indexées par un ensemble fini I (R335, R340, R341, R345, R346) ou I (R348), annoncé dans le cours ; p (nombre de paquets) devient r.
- Non repris : renvois de L6 à ses exercices et à ses pages (D11). La remarque dim E = somme des dim F_i (L6 p7) est déjà dans R141.
- Aucune erreur de source relevée dans la partie II, aucun énoncé complété, aucune nouvelle figure.
