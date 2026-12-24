# Signalements : systèmes_linéaires_et_calculs_matriciels

## Partie I

# Signalements : partie I

## Contradictions
- C1 (R1) : corps de base. L2:p1 : corps quelconque ; L1, L3, L4, L5, L6 : R ou C (programme). Les deux versions sont gardées.

## Énoncés complétés ou précisés
- R17 (L2:p2, L4:p3) : « de même taille » précisé. Justification : définition de L2:p2.
- R28 (L2:p3, « Justifier l'affirmation ») : ajout de A dans M_{n,p}(K), λ, μ dans K, entier k dans N*. Justification : cadre de la proposition 1 de L2.
- R29 (L2:p3) : ajout « A et B de même taille ». Justification : la somme A+B doit être définie. Sans preuve dans les sources.
- R49 (L1:p2, L2:p6) : tailles I_n, I_p d'après L2.
- R51 (L4:p7, L3:p2) : tailles des matrices ajoutées (preuve L4:p26, énoncé L3).
- R52 (L1:p2, L2:p5) : tailles ajoutées, déduites de la compatibilité des sommes et produits. Sans preuve propre (L2 : « comme celle de l'associativité », phrase placée à la fin de la preuve de R50).
- R53 (L1:p2, L2:p5) : tailles des matrices nulles ajoutées, déduites de la compatibilité des produits.
- R65 (L4:p7) : E_{i,j} dans M_{n,p}(K), E_{k,l} dans M_{p,q}(K), d'après la preuve L4:p26.
- R66 (L4:p7) : tailles ajoutées d'après la preuve L4:p27.
- R73 (L3:p3) : tailles des blocs (lignes p, p' ; colonnes q, q' ; puis r, r') d'après le schéma. Sans preuve.

## Résultats laissés à démontrer, gardés sans preuve
- R28, R29.

## Changements de notation
- R28 : entier noté k (annoncé dans le cours) au lieu de n.
- R34, R48 : matrice M des sources renommée A.
- R41 : vecteurs u, v de L2 notés A (ligne) et B (colonne).
- R65 : indices a, b, c de la preuve notés u, v, w.
- R71 : colonnes E_j écrites E_{j,1}^{(p,1)}.
- R3 : les variantes a_{ij} et A_{ij} sont citées dans la remarque, car elles en sont le contenu.

## Figures à extraire
FIGURE | latex/corps/I.tex | R32 | I.B.3 | après la définition « Matrices élémentaires » | L4:p4 | matrice élémentaire E_{i,j} annotée « ligne i » et « colonne j »
FIGURE | latex/corps/I.tex | R42 | I.C.1 | après la remarque « produit d'une ligne par une colonne » | L4:p5 | disposition pratique du produit matriciel
FIGURE | latex/corps/I.tex | R74 | I.C.6 | après le théorème « Produit par blocs » | L3:p3 | tailles des blocs indiquées par doubles flèches

## Erreurs et incohérences des sources
ERREUR | R3 | latex/corps/I.tex | L2:p2 | on note indifféremment a_{ij} où a_{i,j} | on note indifféremment a_{ij} ou a_{i,j} | « où » au lieu de « ou »
ERREUR | R26 | latex/preuves/I.tex | L4:p3 | viennent des même propriétés | viennent des mêmes propriétés | accord au pluriel
ERREUR | R31 | latex/corps/I.tex | L3:p1 | Pour tous i,j ∈ [1,n]×[1,p] | Pour tout (i,j) ∈ [1,n]×[1,p] (le cours suit déjà L4, correct) | L4:p4 écrit (i,j)
ERREUR | R50 | latex/preuves/I.tex | L4:p26, L5:p26 | [A(BC)]_{i,j} = somme sur l de 1 à q et sur k de 1 à q | somme sur l de 1 à p et sur k de 1 à q | la ligne précédente écrit la somme sur l jusqu'à p
ERREUR | R69 | latex/corps/I.tex | L3:p2 | B ∈ M_{q,r}(K) avec A de taille n×p | B ∈ M_{p,q}(K) (le cours suit déjà L4, correct) | le produit AB demande p colonnes et p lignes

## Partie II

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

## Partie III

# Signalements, partie III

## Contradictions traitées
- C4 (R135) : les deux définitions d'un système échelonné sont gardées (étiquettes R135 et R135bis), la première (pivots sur la diagonale) est signalée comme plus restrictive ; programme silencieux. R136 renvoie à R135bis, R137 à R135 (R143 : échanges d'inconnues mentionnés).
- C5 (R154, R155) : substitution présentée en méthode, mise en garde gardée, mention que le programme officiel prévoit l'algorithme du pivot.

## Énoncés complétés
- R164 (L3 p.7, L7 p.1-2) : ajout de (a,b) ≠ (0,0), (a',b') ≠ (0,0) et « parallèles sans être confondues » pour le cas vide (présents dans L3).
- R161, R162, R166 (L3 p.6-7) : repère orthonormal annoncé en tête de III.D.1 et III.D.2 (texte voisin de L3).
- R103, R106 : « Soient n, p ∈ ℕ* » et notation 𝒮 de l'ensemble des solutions (L6 p.1).
- R167 (L7 p.2-3) : « jamais une unique solution » ajouté en conclusion, comme dans le tableau.

## Résultats sans preuve dans les sources
- R119 laissé à démontrer. R117 : seule la phrase de justification de L7 p.9 est reprise, sans preuve en annexe.

## Changements de notation
- Rang d'un système échelonné : ρ (r en L6), annoncé en III.C.3.
- Paramètre géométrique λ de L3 noté t (R169, R170).
- R161 : point A de L3 noté M_0.
- R176 : second point A de L6 noté E ; plan Π noté P'.
- L6 p.6 : (S^(1)), (S^(2)) décrits comme sous-système, sans nom ; L4 : (ℰ) noté (E_1).
- R135 à R136 : la seconde définition porte l'étiquette R135bis.

## Erreurs repérées (recopiées telles quelles dans le cours)
ERREUR | R120 | preuves/III.tex | L4:p12, L5:p12 | X_0 ∈ M_{n,1}(K), X ∈ M_{n,1}(K) | M_{p,1}(K) pour X_0 et X | A ∈ M_{n,p}(K) et X colonne des p inconnues
ERREUR | R121 | corps/III.tex | L4:p12 | dirigé par H | dirigé par 𝒮_0 | H désigne un élément quelconque de 𝒮_0 dans la proposition
ERREUR | R122 | corps/III.tex | L3:p6 | combinaisons linéaires de X_1,…,X_n | X_1,…,X_r | la famille est X_1,…,X_r
ERREUR | R133 | corps/III.tex | L6:p2 | coefficients diagonaux de (T) | de (S) | le système est nommé (S)
ERREUR | R137 | corps/III.tex | L6:p2 | rang du système (E) | du système (S) | le système est nommé (S)
ERREUR | R144 | methodes/III.tex | L4:p14, L5:p14 | (x_2,…,x_p) solution de (S) (dernière phrase de l'étape « Sous-système ») | solution de (Ŝ) | la phrase précédente dit « solution de (Ŝ) »
ERREUR | R144 | methodes/III.tex | L6:p6 | a_{i_1}^{(1)} | a_{i,1}^{(1)} | coefficient de x_1 à la ligne i
ERREUR | R153 | exemples/III.tex | L7:p8 | x_1 − 2x_2 2x_4 = −8 | x_1 − 2x_2 + 2x_4 = −8 | signe manquant ; L_1 − 3L_3 donne +2x_4
ERREUR | R160 | exemples/III.tex | L6:p9 | L_1 ↔ L_1 | L_1 ↔ L_3 | échange des lignes 1 et 3

## Figures à extraire
FIGURE | corps/III.tex | R126 | III.B.3 | après « Les Vect ont une interprétation géométrique naturelle. » | L3:p6 | droite Vect(u) du plan
FIGURE | corps/III.tex | R126 | III.B.3 | juste après la figure de la droite Vect(u) | L3:p6 | plans Vect(u,v) et Vect(v,w)
FIGURE | corps/III.tex | R163 | III.D.1 | après la propriété « Vecteur directeur d'une droite du plan » | L3:p7 | vecteurs orthogonaux (a,b) et (−b,a)
FIGURE | corps/III.tex | R165 | III.D.1 | après la propriété « Intersection de deux droites » | L7:p2 | droites sécantes
FIGURE | corps/III.tex | R165 | III.D.1 | après la figure des droites sécantes | L7:p2 | droites parallèles distinctes
FIGURE | corps/III.tex | R165 | III.D.1 | après la figure des droites parallèles | L7:p2 | droites confondues
FIGURE | exemples/III.tex | R170 | III.D.2 | à la fin de l'exemple « Intersection de deux plans, une droite » | L3:p7 | droite dirigée par u, graduée par le paramètre
FIGURE | methodes/III.tex | R148 | III.C.4 | méthode « Échelonner un système », avant le premier cas | L3:p8 | système de départ figuré par des points
FIGURE | methodes/III.tex | R148 | III.C.4 | même méthode, après l'étape « Choix du pivot et échange » | L3:p8 | pivot choisi puis placé en (1,1)
FIGURE | methodes/III.tex | R148 | III.C.4 | même méthode, après l'étape « Élimination » | L3:p8 | élimination sous le pivot
FIGURE | methodes/III.tex | R148 | III.C.4 | même méthode, après l'étape « Itération » | L3:p8 | sous-système, nouveau pivot, élimination
FIGURE | methodes/III.tex | R148 | III.C.4 | même méthode, après « Le résultat final est une forme échelonnée du système. » | L3:p8 | forme échelonnée
FIGURE | methodes/III.tex | R148 | III.C.4 | à la fin de la méthode « Remontée et forme échelonnée réduite » | L3:p8 | remontée en trois systèmes

## Partie IV

# Signalements : partie IV

## Contradiction
- C6 (R193) : L1:p6 affirme que l'ordre de nilpotence est toujours au moins 2 ; L3:p3, L4:p16, L5:p16 donnent 1 pour la matrice nulle. Version L4 retenue, l'autre affirmation est mentionnée en remarque (IV.A.3). Programme silencieux.

## Énoncés complétés
- R178 (L1:p3, L4:p14-15) : ajout de « Soit n ∈ N* » (contexte : ordre d'une matrice carrée).
- R181 (L4:p15) : ajout de « Pour n ≥ 2, cet anneau n'est pas commutatif » dans la proposition (texte de la remarque voisine).
- R183 (L5:p15) : exposants notés k, ℓ entiers naturels, A carrée d'ordre n (contexte).
- R192, R193 (L4:p15-16) : matrice notée N, cadre « Soit N ∈ M_n(K) ».
- R217 (L1:p3) : « par récurrence sur k » repris de L2:p19, placé sous l'énoncé (pas de preuve en Annexe A).
- R228 (L4:p18) : ajout de la forme « a_{i,i} = 0 pour tout i » (conséquence directe de la définition, L3:p4).
- R233 (L2:p22) : « B quelconque » précisé en B ∈ M_{n,p}(K), avec les ordres n et p des deux produits.

## Changements de notation
- Exposants p (L1, L2, L4, L5) notés k ; indice de sommation du binôme noté ℓ.
- Suites de matrices (R206 à R209) : rang m, taille p (annoncé dans le corps).
- Matrices de coefficients tous égaux à 1 : J (A dans L1, R187).
- Matrices nilpotentes : N (A ou D dans les sources ; R192, R196, R197, R203).
- R186 : degré de la relation polynomiale noté d (m dans L1, lettre réservée au rang des suites).
- R214 : Diag(μ_i), Diag(ν_i) et scalaire λ (L3 : α_i, β_i).
- R235, R236 : parties symétrique et antisymétrique S_M, A_M ; matrice M.

## Exercices sans correction, figures, passages illisibles
- Aucun.

## Erreurs repérées dans les sources (recopiées telles quelles)
ERREUR | R185 | methodes/IV.tex | L1:p6 | A^k = (D+N)^k Σ_{ℓ=0}^{k} C(k,ℓ) N^ℓ D^{k-ℓ} | A^k = (D+N)^k = Σ_{ℓ=0}^{k} C(k,ℓ) N^ℓ D^{k-ℓ} | formule du binôme : le signe = manque
ERREUR | R191 | exemples/IV.tex | L4:p17, L5:p17 | « la matrice CL appartient à M_1(K) » puis « A^2 = λ(CL) = λA » | « la matrice LC appartient à M_1(K) » ; la conclusion A^2 = λ(CL) = λA reste | A^2 = C(LC)L et CL est d'ordre n
ERREUR | R203 | exemples/IV.tex | L1:p6 | « en supposant n ≥ 2 » et somme de ℓ = 0 à n | « en supposant k ≥ 2 » et somme de ℓ = 0 à k | la somme suivante va jusqu'à k (p dans la source)
ERREUR | R213 | corps/IV.tex | L4:p16, L5:p16 | « pour A ∈ M_n(K), on a (λI_n)M = λM = M(λI_n) » | (λI_n)A = λA = A(λI_n) | la matrice déclarée est A, M est utilisée ensuite

## Partie V

# Signalements, partie V

## Contradictions traitées
- Systèmes de Cramer (R275, R276) : deux formulations équivalentes (R277), pas de contradiction.
- C2 (notation ∼) : les calculs sur les lignes de L1 sont écrits avec ∼ indicé L (R301).

## Énoncés complétés ou précisés
- R269 (L4:p22) : ajout de n ≥ 2 (la sous-matrice doit exister).
- R279 (L6:p3) : « système de n équations à n inconnues » ajouté (contexte : systèmes de Cramer).
- R260 (L2:p9) : ajout « inversible » comme conclusion et m ≥ 1 (déduit de la formule).
- R261 (L3:p12, L5:p20) : énoncé mixte ; exposants notés k et k'.
- R277 : « de Cramer » précisé au sens « possède une unique solution » ; la preuve des sources ne traite que le sens « A inversible implique unique solution ».
- R311 (L3:p12, L7:p3) : coefficients pris dans K (L3 : C).

## Résultats sans preuve dans les sources
- R234, R260, R274, R278, R279, R320.

## Changements de notation
- R305 à R313 : taille 2 en disposition a b / c d, second membre (e,f) ; énoncés et preuves de L3 transposés (b et c échangés) (R306, R308, R311).
- R285, R286, R293 : inconnues x_i et seconds membres y_i au lieu de x, y, z et a, b, c.
- R280 : colonnes de I_n notées C_i(I_n) au lieu de E_i.
- R281, R315 : indice du premier zéro diagonal noté j_0.
- R296 : degré de la relation polynomiale noté d (annoncé dans la méthode).
- R303 : colonne notée X au lieu de C.
- R314 : coefficients λ_i, matrice inverse D'.
- R260 : m désigne le nombre de facteurs (annoncé).

## Renvois vers une autre partie
- methodes/V.tex (R283) renvoie à \ref{e:R71} (partie I) : vérifier que cette étiquette existe.

## Figures à extraire
FIGURE | preuves/V.tex | R271 | V.B.2 | après l'étape 3 de la preuve de la proposition R270 | L4:p31 | Matrice à l'étape 3 de la réduction : diagonale de 1, colonne j en cours d'annulation

## Exercices sans correction
- Aucun dans les lignes de la partie V. Le renvoi à l'exercice 19.12 (R290) est retiré.

## Erreurs repérées dans les sources
ERREUR | R264 | preuves/V.tex | L3:p10 | (1 −λ1 ⋯ −λn) = (0 ⋯ 0) | (1 −λ2 ⋯ −λn) = (0 ⋯ 0) | la ligne précédente écrit (1 −λ2 ⋯ −λn)
ERREUR | R291 | exemples/V.tex | L1:p9 | opération L2↔L2 | L1↔L2 | la matrice suivante a les deux premières lignes échangées
ERREUR | R291 | exemples/V.tex | L1:p9 | après L1←L1−L3, première ligne (1 −1 1 | 0 −1 1) | (1 −1 0 | 0 −1 1) | la matrice suivante a bien 0 en position (1,3)
ERREUR | R295 | exemples/V.tex | L4:p24 | « ce qui facile la suite » | « ce qui facilite la suite » | coquille
ERREUR | R314 | preuves/V.tex | L3:p10 | le second produit Diag(λ)×Diag(λ⁻¹) = I_n répète le premier | Diag(λ⁻¹)×Diag(λ) = I_n | il faut vérifier les deux ordres
ERREUR | R316 | preuves/V.tex | L4:p31 | « permettant transformer A en I_n » | « permettant de transformer A en I_n » | coquille

## Partie conversion_L1

# Signalements de conversion L1 (calcul matriciel 1)

- PDF sans texte (images) : les 11 pages ont été transcrites à partir de l'image. Aucune page illisible.
- Les exercices 12.1 à 12.14 cités dans les « Mise en œuvre » ne sont pas dans ce PDF (11 pages : résumé de cours et méthodes).

## Figures
- L1 p.5 : disposition pratique du produit matriciel (B en haut, A à gauche, C, colonne j et ligne i encadrées, flèches).

## Erreurs et incohérences (recopiées telles quelles)
ERREUR | - | - | L1 p.3 | « une matricce diagonale » (corollaire 12.8) | « une matrice diagonale » | coquille
ERREUR | - | - | L1 p.4 | « une matricce diagonale » (corollaire 12.13) | « une matrice diagonale » | coquille
ERREUR | - | - | L1 p.5 | M_{n,1}(K), M_{1,p}(K) avec K en italique | \mathbb{K} | notation du reste du chapitre
ERREUR | - | - | L1 p.6 | « p est un entier au moins égal à 2 (car N^0 = I_n) » | au moins égal à 1 | la matrice nulle vérifie N^1 = 0 et N^0 = I_n ≠ 0
ERREUR | - | - | L1 p.6 | A^p = (D+N)^p Σ_{k=0}^p binom(p,k) N^k D^{p−k} | A^p = (D+N)^p = Σ… | signe « = » manquant
ERREUR | - | - | L1 p.6 | exemple 2 : la matrice nilpotente est notée D | N | dans la méthode 12.2, D est diagonale et N nilpotente
ERREUR | - | - | L1 p.6 | « en supposant n ⩾ 2 » et Σ_{k=0}^{n} | « p ⩾ 2 » et Σ_{k=0}^{p} | l'exposant est p, la somme suivante va jusqu'à p
ERREUR | - | - | L1 p.9 | L_2 ↔ L_2 | L_1 ↔ L_2 | la matrice obtenue échange les lignes 1 et 2
ERREUR | - | - | L1 p.9 | après L_1 ← L_1 − L_3 : première ligne (1 −1 1 | 0 −1 1) | (1 −1 0 | 0 −1 1) | matrice suivante : (1 −1 0 | 0 −1 1)
ERREUR | - | - | L1 p.10 | « Calculons tout d'abord A, A², A³ : » : affichage décalé (deux copies de A au-dessus, puis « A = » suivi de A, A², A³ sans étiquettes) | afficher A, A², A³ séparément avec leurs noms | mise en page de la source
ERREUR | - | - | L1 p.10 | « de calculer 'inverse de A » | « l'inverse » | coquille
ERREUR | - | - | L1 p.11 | « suites récurrente » ; « une suite de matrice colonnes » (deux fois) | « suites récurrentes » ; « de matrices colonnes » | accords

## Partie conversion_L2

# Signalements de conversion L2 (calcul matriciel 3)

Texte extrait inutilisable pour les formules : les 24 pages ont été relues en image. Aucune page illisible. Page 24 blanche.

## Figures
- [FIGURE p.4] : schéma de disposition du produit matriciel (A à gauche, B au-dessus, AB à l'intersection).

## Incohérences de la source (recopiées telles quelles)
ERREUR | Rn | - | L2 p.2 | « a_ij où a_i,j » | « a_ij ou a_i,j » | phrase « on note indifféremment »
ERREUR | Rn | - | L2 p.14 | « d'un matrice élémentaire » | « d'une matrice élémentaire » | accord
ERREUR | Rn | - | L2 p.17 | « pour tout matrice carrée V » | « pour toute matrice carrée V » | accord
ERREUR | Rn | - | L2 p.18 | « Alors U à la forme suivante » | « Alors U a la forme suivante » | verbe avoir
ERREUR | Rn | - | L2 p.18 | mini-exercice 1, 2e système : « x+z=1 » en 1re et 3e équations, à « résoudre en inversant la matrice » | énoncé à vérifier (matrice non inversible) | deux équations identiques

## Partie conversion_L3

# Signalements conversion L3 (calcul matriciel 4.pdf)

Illisible : aucun. Pages relues en image : 1 à 15.

## Figures
- [FIGURE p.2 : schéma « Produit et somme » : la ligne 1 de A = (a11 … a1q) et la colonne 1 de B = (b11 … bq1), encadrées et fléchées, donnent le coefficient Σ_{k=1}^q a1k bk1 en position (1,1) de la matrice produit (coins : Σ a1k bkr, Σ apk bk1, Σ apk bkr)]
- [FIGURE p.3 : doubles flèches donnant les tailles des blocs : première matrice, lignes p et p', colonnes q et q' ; seconde matrice, lignes q et q', colonnes r et r']
- [FIGURE p.6 : dans un repère du plan, la droite en pointillés Vect(u), portée par le vecteur u issu de l'origine]
- [FIGURE p.6 : dans l'espace, deux plans Vect(u,v) et Vect(v,w) avec les vecteurs u, v, w de même origine]
- [FIGURE p.7 : repère (O, i, j) avec les vecteurs orthogonaux de coordonnées (a,b) et (−b,a), angle droit en O, projections en pointillés sur les axes]
- [FIGURE p.7 : droite passant par A dirigée par u, graduée avec les points correspondant à λ = −3/2, −1/2, 0 (point A), 1 (extrémité de u), 2]
- [FIGURE p.8 : système figuré de 3 équations à 5 inconnues, chaque coefficient et second membre représenté par un point •]
- [FIGURE p.8 : à gauche le système avec le pivot ✓ en ligne 3, colonne 2 ; « devient : » à droite le même système avec ✓ en position (1,1), annoté « Le pivot »]
- [FIGURE p.8 : système avec ✓ en (1,1) et plus aucun coefficient sous lui dans la première colonne]
- [FIGURE p.8 : trois systèmes successifs : sous-système des lignes 2 et 3 encadré avec un ✓ en ligne 3 ; « devient : » nouveau pivot en ligne 2, colonne 2 (« Le nouveau pivot ») ; « puis : » coefficient sous ce pivot annulé]
- [FIGURE p.8 : forme échelonnée, pivots ✓ en (1,1), (2,2), (3,3)]
- [FIGURE p.8 : trois systèmes successifs : forme échelonnée ; coefficients au-dessus du 3e pivot annulés ; puis coefficient au-dessus du 2e pivot annulé (restent les pivots et les colonnes 4, 5 et second membre)]
- [FIGURE p.13 : matrice P de permutation : diagonale de 1, sauf 0 aux positions (i,i) et (j,j) et 1 aux positions (i,j) et (j,i) ; lignes i, j et colonnes correspondantes repérées en pointillés]
- [FIGURE p.13 : matrice diagonale avec des 1 partout sauf λ en position (i,i), ligne i fléchée]
- [FIGURE p.13 : matrice avec diagonale de 1 et un coefficient λ en ligne i, colonne j (sous la diagonale sur le dessin)]

## Erreurs et incohérences de la source (recopiées telles quelles)
ERREUR | — | — | L3 p.2 | théorème « lignes et colonnes » : B ∈ M_{q,r}(K) puis AB | B ∈ M_{p,r}(K) | AB n'est défini que si q = p (définition du produit, même page)
ERREUR | — | — | L3 p.6 | combinaisons linéaires de X_1,…,X_n | X_1,…,X_r | la même définition pose X_1,…,X_r et Vect(X_1,…,X_r)
ERREUR | — | — | L3 p.6 | « Solution quelconque du sytème HOMOGÈNE » | système | coquille
ERREUR | — | — | L3 p.10 | (1 −λ1 ⋯ −λn) = (0 ⋯ 0) | (1 −λ2 ⋯ −λn) | la ligne précédente donne (1 −λ2 ⋯ −λn) × A
ERREUR | — | — | L3 p.10 | démonstration diag : le produit diag(α)×diag(α⁻¹) = I_n est écrit deux fois | second produit : diag(α⁻¹)×diag(α) | la définition de l'inverse demande AB = BA = I_n
ERREUR | — | — | L3 p.5 | A,B ∈ M_n(K) (K italique) | M_n(𝕂) | notation du reste du document

## Partie conversion_L4

# Signalements de conversion, L4 (calcul matriciel et système linéaire . .pdf, 31 pages)

Pages relues en image : 1 à 31 (formules et matrices abîmées par l'extraction ; script : 0 page douteuse). Aucune page illisible.

## Figures
- p.4 : matrice élémentaire E_{i,j} annotée « ligne i » / « colonne j » (aussi transcrite en formule)
- p.5 : schéma du produit matriciel AB (ligne i de A, colonne j de B)
- p.10 : matrice de transvection
- p.10 : matrice de dilatation
- p.10 : matrice de permutation
- p.31 : matrice en cours de réduction (étape 3 du pivot, Proposition 25)

Non comptés comme figures : pictogrammes de marge (renvois 834, 986, 872, 854 ; étiquettes « Exo 19.x ») et décor du titre p.2.

## Erreurs et incohérences de la source (recopiées telles quelles)
ERREUR | R1 | L4.md | L4 p.3 | « des même propriétés » | « des mêmes propriétés » | accord
ERREUR | R2 | L4.md | L4 p.12 | « dirigé par H » (sous-espace affine) | « dirigé par S_0 » | Proposition 11 : S = X_1 + S_0 ; H désigne un élément de S_0
ERREUR | R3 | L4.md | L4 p.14 | « avec (x_2,…,x_p) solution de (S) » | « solution de (Ŝ) » | phrases précédentes : (x_2,…,x_p) solution de (Ŝ)
ERREUR | R4 | L4.md | L4 p.16 | « Cet entier k_0 est appelée » | « appelé » | accord
ERREUR | R5 | L4.md | L4 p.16 | « des matrice diagonales » | « des matrices diagonales » | accord
ERREUR | R6 | L4.md | L4 p.16 | « A ∈ M_n(K), on a (λI_n)M = λM = M(λI_n) » | « M ∈ M_n(K) » | la formule porte sur M, l'hypothèse sur A
ERREUR | R7 | L4.md | L4 p.17 | « la matrice CL appartient à M_1(K) » puis « A² = λ(CL) » | « la matrice LC » (le λ(CL) final est juste) | C ∈ M_{n,1}, L ∈ M_{1,n} : c'est LC qui est de taille 1
ERREUR | R8 | L4.md | L4 p.18 et p.19 | « tout matrice » (Ex. 19 et Ex. 21) | « toute matrice » | accord
ERREUR | R9 | L4.md | L4 p.24 | « ce qui facile la suite » | « ce qui facilite la suite » | mot
ERREUR | R10 | L4.md | L4 p.26 | [A(BC)]_{i,j} = Σ_{ℓ=1}^{q} Σ_{k=1}^{q} | Σ_{ℓ=1}^{p} Σ_{k=1}^{q} | membre précédent : Σ_{ℓ=1}^{p} ; B ∈ M_{p,q}
ERREUR | R11 | L4.md | L4 p.28 | « de E_{i,i}A et E_{i,j}A et valent » | « de E_{i,i}A et E_{i,j}A valent » | « et » en trop
ERREUR | R12 | L4.md | L4 p.31 | « celles permettant transformer » | « permettant de transformer » | mot manquant

## Partie conversion_L5

# Conversion L5 (calcul matriciel et système linéaires)

31 pages ; 0 signalée par le script, mais formules abîmées : les 31 pages ont été lues en image et les pages 1 à 31 retranscrites. Aucune page illisible.

## Figures
- p.2 : pastille décorative « 19 »
- p.4 : pictogramme de marge « 751 » ; schéma de la matrice E_{i,j} (ligne i, colonne j)
- p.5 : schéma du produit matriciel AB
- p.9 : pictogramme de marge « 782 »
- p.10 : trois schémas (matrices de transvection, de dilatation, de permutation)
- p.30 : schéma de la matrice à l'étape 3 du pivot

## Erreurs et incohérences de la source (recopiées telles quelles)
ERREUR | — | — | L5 p.14 | « avec (x2,…,xp) solution de (S) » | solution de (Ŝ) | deux lignes plus haut : « solution de (Ŝ) »
ERREUR | — | — | L5 p.16 | « A ∈ Mn(IK), on a (λIn)M = λM = M(λIn) » | remplacer M par A (ou A par M) | la phrase introduit A
ERREUR | — | — | L5 p.16 | « l'ensemble des matrice diagonales » | des matrices diagonales | accord
ERREUR | — | — | L5 p.17 | « Or, la matrice CL appartient à M1(IK) » puis « λ(CL) » | la matrice LC (le résultat λ(CL) reste) | A² = C(LC)L ; CL est de taille (n,n)
ERREUR | — | — | L5 p.24 | « ce qui facile la suite » | ce qui facilite la suite | mot manquant
ERREUR | — | — | L5 p.26 | [A(BC)]_{i,j} = Σ_{ℓ=1}^{q} Σ_{k=1}^{q} | Σ_{ℓ=1}^{p} Σ_{k=1}^{q} | somme précédente : ℓ de 1 à p
ERREUR | — | — | L5 p.28 | « les i-èmes lignes de Ei,iA et Ei,jA et valent » | supprimer le second « et » | grammaire
ERREUR | — | — | L5 p.31 | « celles permettant transformer A en In » | permettant de transformer | mot manquant

## Partie conversion_L6

# Signalements de conversion L6 (systeme 2 .pdf)

PDF entièrement scanné (11 pages sans texte, pas d'OCR) : les 11 pages ont été transcrites depuis leur image. Aucune page illisible. Aucune figure.

- Exercices 5.1, 5.3, 5.4, 5.5, 5.6, 5.10 cités (p.7, p.8, p.9, p.11) mais absents de ce PDF.

ERREUR | - | - | L6 p.2 | Théorème 5.2 : « coefficients diagonaux de (T) » | « de (S) » | le système du théorème est nommé (S)
ERREUR | - | - | L6 p.2 | « r s'appelle le rang du système (E) » | « (S) » | la définition porte sur (S)
ERREUR | - | - | L6 p.9 | opération « L1 ↔ L1 » sur la 3e ligne | à retirer (l'échange L1 ↔ L3 est déjà noté sur la 1re ligne) | échange d'une ligne avec elle-même
ERREUR | - | - | L6 p.1 | « sonts dits équivalents » | « sont dits » | orthographe
ERREUR | - | - | L6 p.4 | « Soit (S) est un système triangulaire » | « Soit (S) un système triangulaire » | grammaire
ERREUR | - | - | L6 p.7 | « sont vérifées » | « vérifiées » | orthographe
ERREUR | - | - | L6 p.11 | « Supposons connues un système d'équations » | « Supposons connus » | accord

## Partie conversion_L7

# Signalements de conversion L7 (systeme 3 .pdf)

## Figures
- L7 p.2 : repère (x, y), droites D1 et D2 sécantes (gauche)
- L7 p.2 : repère (x, y), droites D1 et D2 parallèles distinctes (centre)
- L7 p.2 : repère (x, y), droites D1 = D2 confondues (droite)

## Pages illisibles
Aucune.

## Coquilles de la source (recopiées telles quelles)
- ERREUR | - | - | L7 p.6 | « Idem avec une infinité de solution » | « une infinité de solutions » | accord
- ERREUR | - | - | L7 p.8 | « sur le deuxième ligne » | « sur la deuxième ligne » | accord
- ERREUR | - | - | L7 p.8 | « x1 − 2x2  2x4 = −8 » (signe + absent devant 2x4) | « x1 − 2x2 + 2x4 = −8 » | étape suivante p.9 (L1 ← L1 + 2L2 donne −4x4)

## Partie lecteur

## Exercices sans correction écartés
- L2, p. 3, mini-exercices 1 et 3 (en partie) : sommes possibles de cinq matrices, 3A+2C, 5B−4D, valeur de α ; valeurs de 0·A et 1·A
- L2, p. 8, mini-exercices 1 à 3 : produits possibles, carrés et produits de matrices 3×3, puissances de A, B et A+B
- L2, p. 10, mini-exercices 1 à 3 : inverses de matrices 2×2 et 3×3, inverse déduit de 2A−A²
- L2, p. 12, mini-exercices 1 à 3 : inverses de matrices numériques et de la matrice de rotation
- L2, p. 18, mini-exercices 1 à 3 : systèmes à résoudre par inversion, matrices élémentaires 4×4, formes échelonnées
- L2, p. 23, mini-exercices 3, 4 et 5 (seconde question) : AᵀA et AAᵀ pour une colonne, tr(AAᵀ), inverse d'une antisymétrique
- L7, p. 4, mini-exercices 1 à 3 : systèmes 2×2 par trois méthodes, systèmes à paramètre t
- L7, p. 6, mini-exercices 1 à 3 : systèmes à inventer, système à n équations, trois systèmes à résoudre
- L7, p. 9-10, mini-exercices 1 à 5 : systèmes échelonnés à inventer ou à résoudre, opération inverse, pivot de Gauss, paramètres a et b

Gardés sans preuve (résultats de cours seulement laissés à démontrer) : R29 et R28 (L2, p. 3), R234 (L2, p. 23), R119 (L7, p. 6). Les autres résultats de L2, p. 23 (sommes, produits et transposées de matrices triangulaires, unicité de la décomposition) sont démontrés ou énoncés dans d'autres sources.

## Renvois à des exercices absents des sources
- L1 (exercices 12.x), L4 et L5 (exercices 19.x), L6 (exercices 5.x) : énoncés non présents dans les fichiers convertis, renvois supprimés.

