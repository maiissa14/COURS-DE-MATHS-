# Bilan : matrices_d'applications_linéaires

248 notions, dont 1 hors programme ; 12 figures.

## Questions pour toi

- L15 — l'exemple des deux valeurs propres λ1, λ2 (p. 4) est écarté avec la diagonalisation : penser à le reprendre, avec les p. 8 et suivantes, dans le chapitre de réduction ?

Contrôle réussi.

## Erreurs de maths corrigées : 1

- R28, L16 p.4 : pour $(a,b)\in\R^2$, la similitude directe $z\mapsto(a+ib)z$ → pour $(a,b)\in\R^2\setminus\{(0,0)\}$, la similitude directe $z\mapsto(a+ib)z$ (pour $a=b=0$ l'application est nulle, ce n'est pas une similitude)

## Erreurs de maths laissées telles quelles : 0

## Erreurs signalées mais non traitées : 0

## Fautes d'écriture corrigées par le rédacteur : 6

- R12 — corps/I.tex — L13 p.3 — indices « 1 ≤ j ≤ p » déplacés dans la formule — (a_{i,j}) avec 1 ≤ i ≤ n et 1 ≤ j ≤ p
- R19 — exemples/I.tex — L14 p.13 — colonne écrite comme la fraction (1/-2) — colonne (1,-2)
- R158 — preuves/IV.tex — L2 p.15 — A^⊤⊤ — (A^T)^T
- R215 — corps/V.tex — L16 p.15 — r ∈ [[0, min(n,p)] — crochet fermant ajouté
- R218 — preuves/V.tex — L15 p.6 — (e_i)_{1⩽j⩽p} — (e_j)_{1⩽j⩽p}
- R242 — corps/V.tex — L16 p.21 — M_{n,p} × M_{p,n}(K) — M_{n,p}(K) × M_{p,n}(K)

## Erreurs des sources absentes du cours : 24

- R11 — L12 p.1 — a(e_n) écrit comme dernier vecteur : a(e_p) utilisé (décision D4)
- R27 — L12 p.6 — deux fois Rot(i) : la seconde ligne porte sur le vecteur j, comme dans la version de L13
- R66 — L14 p.19 — le couple (t,-t) de la source est remplacé par (t,-t,t)
- R79 — L12 p.6 — la seconde image est écrite Rot_θ(i) au lieu de Rot_θ(j) ; la matrice des sources donne la bonne version
- R83 — L10 p.13 — la matrice est écrite Mat(u ∘ v)
- R87 — L12 p.7 — formule corrigée selon la décision C2 ; le polynôme aX^2+bX+X de la source est écrit aX^2+bX+c
- R99 — L13 p.7 — l'hypothèse n ≥ 2 est écrite
- R102 — L15 p.4 — 0_F de la source écrit 0_E (décision D10)
- R110 — L13 p.9 — « endomorphisme canoniquement associé » pour une matrice de taille (n,p) : écrit « application linéaire » d'après L2
- R110 — L12 p.3 — colonnes indexées jusqu'à n au lieu de p : indexées jusqu'à p d'après L13 et L16
- R113 — L13 p.8 — X dans R^p pour une matrice à coefficients dans K : écrit K^p d'après L12
- R126 — L16 p.24 — isomorphisme de K^p dans M_{p,1}(K) : la première preuve suit L13, de E dans K^p (décision D15)
- R127 — L13 p.21 — dernier vecteur u(e_j) : écrit u(e_p) (décision D14)
- R129 — L12 p.9 — base de E_p pour une famille de vecteurs de E_n : écrit une base de l'espace contenant les vecteurs d'après L2
- R131 — L12 p.8 — Vect(a_1,…,a_n) pour une famille de p vecteurs : indexé jusqu'à p d'après L2
- R164 — L9 p.14 — l'énoncé porte i de 1 à p (décision C4)
- R181 — L2 p.14 — la preuve utilise la base canonique de M_{n,1}(K) (décision D18)
- R158 — L2 p.15 — B est prise dans M_{n,r}(K) et non M_{n,r}(R) (décision D16)
- R182 — L16 p.26 — la preuve écrit rg(Ã) ≤ rg(A) et note k la taille (décision D19)
- R247 — L16 p.22 — énoncé écrit avec forme linéaire sur L(E) et non sur E (décision D27)
- R207 — L14 p.22 — les indices abîmés des bases ne sont pas repris (décision D24)
- R218 — L16 p.25 — la preuve avec H = Vect(e_{r+1},…,e_p) n'est pas reprise (décision D22)
- R231 — L15 p.7 — P = P_{B'} incomplet, version de L16 utilisée
- R237 — L16 p.21 — sous-espaces supplémentaires dans K^n et non dans E (décision D26)

## Contradictions entre sources : 1

- R218 — L16 p.25, L15 p.6 — supplémentaire de Ker u : Vect(e_{r+1},...,e_p) contre Vect(e_1,...,e_r) — D22 : version de L15, car Vect(e_{r+1},...,e_p) = Ker u par construction

## Étapes et hypothèses ajoutées par le rédacteur (à vérifier en premier) : 37

- R16 — exemples/I.tex — L15 p.1 — matrice de l'endomorphisme perdue — matrice de lignes (1 0 2), (3 1 4), (0 4 5) reconstruite à partir des images (décision C1)
- R20 — exemples/I.tex — L14 p.13 — « on montre facilement » que les deux familles sont des bases — vecteurs non colinéaires dans R^2 ; liberté des trois vecteurs de R^3 par le système
- R31 — exemples/I.tex — L12 p.6 — « on vérifie aisément » que f est un endomorphisme — linéarité et calcul du degré de f(P)
- R38 — preuves/I.tex — L15 p.1 — preuve remplacée par « appliquer la définition » — u_A(E_j)=AE_j, j-ième colonne de A
- R66 — exemples/II.tex — L14 p.19 — troisième coordonnée du noyau perdue, résolution non écrite — x_3=t, x_2=-t, x_1=t ; Ker u = Vect(e_1-e_2+e_3)
- R69 — corps/II.tex — L10 p.4 — formule du coefficient d'un produit — somme des a_{i,k} b_{k,j}
- R77 — preuves/II.tex — L14 p.16 — récurrence seulement annoncée — initialisation et hérédité
- R80 — exemples/II.tex — L14 p.16 — récurrence non écrite — récurrence à partir de R_θ R_φ = R_{θ+φ}
- R87 — exemples/II.tex — L12 p.7 — inversion de M non faite — pivot sur MX=Y
- R87 — exemples/II.tex — L12 p.7 — formule de la réciproque fausse (décision C2) — colonne (c,b,a) et facteur 1/3
- R88 — exemples/II.tex — L14 p.17 — second calcul de (BA)^{-1} laissé en pointillés — produit A^{-1}B
- R98 — exemples/II.tex — L12 p.5 — rang 3 non justifié — pivot sur les lignes
- R99 — exemples/II.tex — L13 p.7 — hypothèse n ≥ 2 et inversibilité renvoyée à un exercice — J^2=nJ puis inverse de J-I_n
- R106 — exemples/II.tex — L15 p.3 — calcul de A^2 non écrit — produit A A = I_4
- R106 — exemples/II.tex — L15 p.3 — égalité des deux familles génératrices de Ker(u-Id) — somme des deux polynômes
- R106 — exemples/II.tex — L15 p.3 — Ker(u+Id) obtenu par « de même » — résolution de (A+I_4)X=0
- R112 — exemples/III.tex — L2 p.6 — opération sur la troisième colonne non indiquée — C3 ← 4C1 − C3
- R115 — exemples/III.tex — L13 p.8 — résolution du système non détaillée — opérations sur les lignes, paramétrage et solution
- R123 — preuves/III.tex — L2 p.13 — majoration du rang sans justification — preuve par les dimensions
- R145 — preuves/III.tex — L14 p.12 — début de la preuve manquant (décision D12) — définition de X ↦ XA et injectivité
- R147 — preuves/III.tex — L13 p.9 — équivalence entre triangulaire supérieure et stabilité des E_k non démontrée — démonstration des deux sens
- R149 — preuves/IV.tex — L14 p.3 — cas général C_i ← C_i + somme non démontré — successions d'opérations C_i ← C_i + λ_j C_j
- R150 — preuves/IV.tex — L14 p.3 — premier et troisième points dits faciles — égalité des sous-espaces engendrés pour la multiplication et l'échange
- R150 — preuves/IV.tex — L14 p.3 — preuve faite seulement pour C_1 ← C_1 + λC_2 — cas C_i ← C_i + λC_j par C_i = (C_i + λC_j) − λC_j
- R154 — preuves/IV.tex — L2 p.13 — colonnes traitées par « de même » — rg(AQ) = rg(u_A ∘ u_Q) = rg(A) avec Q inversible
- R156 — preuves/IV.tex — L9 p.14 — énoncé sans preuve (décision : à compléter) — le sous-espace engendré par les colonnes est inchangé
- R158 — preuves/IV.tex — L2 p.15 — cas A = 0 non traité — les deux rangs sont nuls
- R163 — preuves/IV.tex — L14 p.3 — liberté des colonnes non nulles dite facile — indices des premiers coefficients non nuls strictement croissants, combinaison nulle
- R164 — preuves/IV.tex — L9 p.14 — énoncé sans preuve (décision : à compléter) — les p premières lignes forment une matrice triangulaire inversible, colonnes libres
- R168 — methodes/IV.tex — L12 p.9 — échanges nécessaires à la forme réduite non mentionnés — échanges de colonnes ou de lignes permis, sinon forme échelonnée
- R184 — exemples/IV.tex — L2 p.14 — inversibilité laissée en question — matrice triangulaire à diagonale non nulle
- R188 — preuves/IV.tex — L16 p.12 — ensemble des solutions sans preuve (décision : à compléter) — équivalences AX = B ⟺ X − X_1 ∈ S_0
- R198 — preuves/V.tex — L15 p.5 — unicité laissée au lecteur (décision : à compléter) — les colonnes de P donnent les vecteurs de la base
- R206 — exemples/V.tex — L15 p.5 — inversibilité par le déterminant, non disponible (décision D23) — produit avec la matrice d'angle −θ égal à I_2
- R235 — preuves/V.tex — L16 p.20 — récurrence annoncée non écrite — initialisation k = 0 et hérédité
- R241 — preuves/V.tex — L16 p.21 — preuve dite immédiate — calcul sur les coefficients diagonaux
- R247 — preuves/V.tex — L15 p.7 — trace du conjugué énoncée sans preuve — tr(v∘u∘v^{-1}) = tr(u∘v^{-1}∘v) = tr(u)

## Passages illisibles ou incomplets : 4

- L15 p.1 — matrice de l'exemple dans R_2[X], reconstituée en C1
- L14 p.19 — troisième coordonnée du vecteur directeur du noyau, reconstituée : (1,-1,1)
- L14 p.12 — début de la preuve de l'inverse à gauche (page 11 absente), reconstitué en D12
- L10 p.4 — début de la remarque sur le produit matriciel (page 3 absente), reconstitué dans R69

## Exercices sans correction écartés : 4

- L2.1,L2.2,L2.3,L2.7,L2.8,L2.9,L2.13,L2.14,L2.15,L2.16,L2.17,L2.23,L2.24,L2.25,L2.26,L2.27,L2.28,L2.34,L14.23 — sujet hors du chapitre : relève du chapitre Applications linéaires
- L2.41,L2.55,L2.56,L2.57,L9.7,L9.8,L9.9,L9.10,L10.48,L10.49,L10.50,L10.51,L14.1,L14.2,L14.3,L14.4,L15.30 — sujet hors du chapitre : relève du chapitre Dimension finie
- L15.33,L15.79,L15.80 — sujet hors du chapitre : diagonalisation, réservée au chapitre de réduction
- L10.2,L10.28,L10.47,L14.22,L14.25,L14.44,L14.68 — exercices sans corrigé

## Figures sans image : 0

## Changements de notation : 0

## Figures sans image dans les .md (à fournir) : 0

## Images écartées car décoratives (à vérifier) : 9

- appli-5-p7-2.jpg : coin de cadre
- appli-5-p7-3.jpg : signe plus d'une formule encadrée
- appli-5-p7-5.jpg : coin de cadre
- appli-5-p15-1.jpg : carré bleu, puce de titre
- ev-dim-finie-appli-3-p10-1.jpg : symbole en zigzag gris
- matrices-dappli-4-p1-1.jpg : carré bleu, puce de titre
- matrices-dappli-4-p6-1.jpg : carré bleu, puce de titre
- matrices-dappli-4-p7-1.jpg : carré bleu, puce de titre
- matrices-dappli-4-p8-1.jpg : carré bleu, puce de titre

## Autres remarques des agents (hors format) : 0

## Publication

PDF publié : bibliotheque/4 - Algèbre/Matrices d'applications linéaires.pdf
