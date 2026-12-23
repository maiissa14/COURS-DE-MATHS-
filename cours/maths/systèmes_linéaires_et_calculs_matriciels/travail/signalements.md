# Signalements : systèmes_linéaires_et_calculs_matriciels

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

