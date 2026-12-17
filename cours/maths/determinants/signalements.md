# Signalements : determinants

## Partie conversion

# Signalements de conversion (déterminants)

- L2 (déterminant 2.pdf) : PDF entièrement en images ; les 10 pages ont été relues en image et transcrites (figures p. 4 et matrice anti-diagonale p. 10 décrites en texte, à refaire en TikZ si besoin).
- L3 (déterminants 3.pdf) : p. 1 (couverture), p. 2 (page de titre) et p. 15 (quadrillage) sans contenu mathématique, relues en image.
- Aucune page illisible.
- Observations sources (à traiter plus tard, rien corrigé) : L2 p. 5, le théorème 20.6 parle de « A » sans l'avoir introduite ; L2 p. 10, la formule finale de Δ_{n+1} omet « Δ_1 » dans la chaîne (copiée telle quelle) ; L1 est signalé comme concernant uniquement l'option PSI.

## Partie lecture

# Signalements du lecteur (déterminants)

## Contradictions entre sources (détail dans `travail/decisions.md`)
- C1 (R63, R64) : définition du déterminant par l'antisymétrie (L1, L2, L3, L4, L8, version du programme officiel) ou par « deux colonnes identiques donnent un déterminant nul » (L5). Les deux versions sont gardées.
- C2 (R128, R129) : « mineur » = det(A_{i,j}) (L1, L3, L4, L5, L6, L7) ou (-1)^{i+j} det(A_{i,j}) (L2, ce que les autres appellent cofacteur). Programme silencieux. Les deux versions sont gardées.

## Erreurs ou incohérences internes des sources (à corriger de façon tracée par l'agent 3b)
ERREUR | R57 | corps/II.tex | L3 p4 | « linéarité par rapport à la première ligne » | « linéarité par rapport à la première colonne » | la formule qui suit modifie la première colonne ; la phrase suivante parle de « la linéarité à la colonne i »
ERREUR | R132 | corps/IV.tex | L3 p8 | « en commençant par un + en haut à droite » | « en commençant par un + en haut à gauche » | même remarque : « Toujours un + pour le 1er coefficient : (−1)^{1+1} »
ERREUR | R19 | corps/I.tex | L4 p5 | « V est l'aire orientée du parallélépipède » | « V est le volume orienté du parallélépipède » | « [u,v,w] = Ah = V » (aire de base fois hauteur) ; L7 p2 : « volume algébrique »
ERREUR | R20 | corps/I.tex | L4 p5 | « base de R³ si et seulement si det(u, v) ≠ 0 » | « … si et seulement si det(u, v, w) ≠ 0 » | première phrase du théorème 6 : « libre dans R³ si et seulement si det(u, v, w) ≠ 0 »
ERREUR | R84 | preuves/II.tex | L4 p7 | dernière égalité de la preuve : « = det(C1, …, Cj + λCi, …, Cn) » (barres de la source remplacées par des virgules) | « = det(C1, …, Cj, …, Cn) » | énoncé de la proposition 14 (la transvection n'a pas d'effet) ; le premier membre est déjà det(C1, …, Cj + λCi, …, Cn)
ERREUR | R222 | corps/V.tex | L4 p11 | « f ∈ GL(E) est un automorphisme si et seulement si det(f) ≠ 0 » | « f ∈ L(E) est un automorphisme si et seulement si det(f) ≠ 0 » | définition 22 de la même page : « f ∈ L(E) »
ERREUR | R150 | methodes/IV.tex | L2 p6 | « Si A est triangulaire (ou triangulaire par blocs) son déterminant est le produit des coefficients diagonaux » | « Si A est triangulaire, son déterminant est le produit des coefficients diagonaux ; si A est triangulaire par blocs, c'est le produit des déterminants des blocs diagonaux » | la proposition 20.4 de L2 (p4) ne vise que les matrices triangulaires ; L6 p8, L7 p4, L8 p4 donnent le produit des déterminants des blocs
ERREUR | R244 | preuves/VI.tex | L5 p8 | « det A = (−1)^{n+r} det A_{n,r} + (−1)^{n+s} det A_{n,s} » puis « det A = ((−1)^{n+r} + (−1)^{n+2s−r−1}) det A_{n,r} = 0 » | « det A = (−1)^{n+r} a_{n,r} det A_{n,r} + (−1)^{n+s} a_{n,s} det A_{n,s} », puis « det A = ((−1)^{n+r} + (−1)^{n+2s−r−1}) a_{n,r} det A_{n,r} = 0 » (a_{n,r} = a_{n,s} car C_r = C_s) | formule de récurrence du théorème 2 (p8), où chaque terme porte le coefficient a_{n,j}
ERREUR | R244 | preuves/VI.tex | L5 p8 | « (−1)^{n+2} a_{n,2} det A_{1,2} » | « (−1)^{n+2} a_{n,2} det A_{n,2} » | les autres termes de la même ligne : det A_{n,1}, det A_{n,n}
ERREUR | R266 | corps/VI.tex | L5 p19 | « Posons v_j = Σ a_{i,j} e_i pour 1 ⩽ j ⩽ n » | « … pour 1 ⩽ j ⩽ p » | l'énoncé porte sur v_1, …, v_p et la matrice A ∈ M_{n,p}(K)
ERREUR | R53 | exemples/I.tex | L8 p3 | « Calculer le volume du parallélogramme engendré par (AB, AC, AD) » | « … du parallélépipède engendré par (AB, AC, AD) » | volume de trois vecteurs ; même page : « volume (algébrique) du parallélépipède engendré par ces trois vecteurs »
ERREUR | R111 | preuves/III.tex | L3 p7 | « E est inversible ssi … ssi det(E)=0 … ssi det(M)=0 » | « … ssi det(E) ≠ 0 … ssi det(M) ≠ 0 » | énoncé du théorème : « M ∈ GLn(K) ⟺ det(M) ≠ 0 » ; le symbole ≠ a probablement été perdu à la conversion (autres symboles perdus sur cette page)
ERREUR | R116 | preuves/III.tex | L3 p7 | « Comme A inversible, alors det(A)=0 » | « Comme A inversible, alors det(A) ≠ 0 » | caractérisation de la même page ; symbole ≠ probablement perdu à la conversion
ERREUR | R82 | corps/II.tex | L6 p7 | « Le déterminant n'est pas linéaire. En général : det(λA + μB) = λ det(A) + μ det(B) » | « … det(λA + μB) ≠ λ det(A) + μ det(B) » | la phrase « Le déterminant n'est pas linéaire » ; symbole ≠ probablement perdu à la conversion
ERREUR | R220 | corps/V.tex | L6 p13 | « En général, si λ, µ ∈ K : det(λu + µv) = λ det(u) + µ det(v) » | « … det(λf + μg) ≠ λ det(f) + μ det(g) » (notations du cours) | la phrase « Le déterminant n'est pas linéaire » ; symbole ≠ probablement perdu à la conversion

## Passages illisibles ou incomplets
- L3 p12 à p14 : corrigés manuscrits des exemples 1.1.2 à 2.4 ; le texte converti est illisible (OCR d'écriture manuscrite). Le signalement de conversion annonçait « aucune page illisible » : ces trois pages le sont. Exemples concernés, traités comme sans correction : R43, R71, R72, R91, R94, R115, R176, R189, R196 (et R213, exemple 3.1, sans correction lisible).
- L3 : les démonstrations sont à pointillés (à compléter par l'élève) ; seuls le principe et quelques étapes sont lisibles (R67, R76, R79, R85, R95, R111, R116, R118, R193, R204, R215, R222). La conversion a aussi perdu des symboles (≠, ∈, ⟺, ⩽, φ) sur plusieurs pages de L3.
- L5 p4 : la démonstration de la proposition 2 (volume) se limite à « le cas tridimensionnel se traite de façon analogue » (R49).

## Énoncés à compléter (le rédacteur complète d'après le contexte et le signale)
- R111 : L2 p5, théorème 20.6, A n'est pas introduite (ajouter « Soit A ∈ Mn(K) »).
- R93 : L3 p7, symbole perdu entre « det(A) = 0 » et « det(B) = 0 » ; équivalence déduite de l'explication de la source.
- R105, R120 : L5 p10 et p11, théorème 3 et corollaire 4 énoncés sans cadre (ajouter « Soient A, B ∈ Mn(K) »).
- R87 : L3 p6, « λ ≠ 0 » (symbole perdu), confirmé par L5 p5 et L8 p4.

## Exemples et exercices sans correction dans la source
R51, R52, R53, R83, R146, R167, R168, R169, R182, R190, R197 (exercice final), R198, R199, R200, R225, R271, et les exemples de L3 à corrigé illisible listés plus haut.

## Figures à extraire (TikZ si possible, sinon source et page)
R12 (L4 p2, L7 p1, parallélogramme), R19 (L4 p5, L7 p2, parallélépipède), R28 (L5 p1, diagonales), R38 (L1 p4, Sarrus sur les lignes), R39 (L5 p2, Sarrus sur les colonnes), R48 et R49 (L5 p2 à p4, aire et volume, découpage du parallélogramme), R102 (L5 p9, matrices élémentaires), R131 (L3 p8, L5 p13, matrice extraite), R201 (L2 p4, deux figures décrites en texte à la conversion), R202 (L6 p1), R203 (L6 p6), R206 (L6 p12).

## Observations
- L1 se présente comme un chapitre « option PSI » de deuxième année ; il est utilisé ici comme les autres sources (son contenu correspond à la section Déterminants des programmes PTSI et PT).
- L3 p3 recopie la section Déterminants du programme PT ; elle n'apporte pas de notion propre (citée en R63).
- L2 p10 : la chaîne d'égalités menant à (−1)^{n(n+1)/2} omet le facteur Δ_1 = 1 (déjà signalé à la conversion ; R224).
- Programme PTSI converti : des marques « F » isolées encadrent la section Déterminants (et la section Fonctions de deux variables) ; leur signification n'est pas donnée dans le texte converti. À vérifier sur le PDF du programme, sans effet sur le tableau.
- Outils : `couverture.py` et `passages.py` ou `controle.py` ne lisent pas `recoupement.md` et `notations.md` au même emplacement ; liens symboliques créés dans `travail/` (voir décisions, § 7).

