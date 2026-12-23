# Signalements, partie V

## Erreurs et incohérences des sources (recopiées telles quelles)

ERREUR | R167 | preuves/V.tex | L2:p14 | « λ_1, ..., λ_n ∈ K » | λ_1, ..., λ_ℓ (notation source : λ_p) | la matrice diagonale écrite juste après s'arrête à λ_p (ℓ dans le cours)
ERREUR | R173 | exemples/V.tex | L1:p26 | E_5(A) = Vect(1, -2, 1), et troisième colonne de P égale à (1, -2, 1) | (1, 2, 1) | P est réécrite plus bas avec 2
ERREUR | R173 | exemples/V.tex | L1:p26 | première ligne de 2P^(-1) : (2, -1, 1) | (1, -1, 1) | A^0 doit valoir I_3
ERREUR | R173 | exemples/V.tex | L1:p26 | dernière ligne de PD^k : 5^k, 3^k, 5^k | 3^k, 3^k, 5^k | produit de P par D^k
ERREUR | R173 | exemples/V.tex | L1:p26 | dans A^k : « 2×3 + 5^k » | 3^k + 5^k | k = 0 doit donner I_3, k = 1 doit donner A
ERREUR | R173 | exemples/V.tex | L1:p26 | dans A^k : « -3 + 5^k » | -3^k + 5^k | k = 0 doit donner I_3, k = 1 doit donner A
ERREUR | R175 | exemples/V.tex | L1:p27 | dernière matrice : coefficient (3,3) égal à 0, coefficient (1,3) manquant | 2^k en (3,3) ; k2^(k-1) + k(k-1)/2 · 2^(k-2) en (1,3) | matrice précédente
ERREUR | R176 | preuves/V.tex | L2:p13 | « A admet deux racines simples » | « A admet deux valeurs propres simples » | ce sont les racines de χ_A, pas de A
ERREUR | R176 | corps/V.tex et preuves/V.tex | L2:p13 | cas de la racine double sans condition sur λ | supposer c ≠ 0 (ou λ ≠ 0) | si b = c = 0, λ = 0 est racine double et (α + kβ)·0^k ne permet pas y_1 ≠ 0
ERREUR | R183 | corps/V.tex | L2:p16 | colonne U écrite avec y, y', ..., y^(n-1) | x, x', ..., x^(n-1) | l'équation porte sur x
ERREUR | R184 | preuves/V.tex | L2:p17 | « donc y(t) = (γ_1 t + γ_2) e^(λt) » (source : c_1, c_2) | w_1(t) = (γ_1 t + γ_2) e^(λt) (source : y_1(t)) | système en w_1, w_2 juste au-dessus

## Énoncés complétés

- R171 (L1:p17, L2:p12, L3:p7, L4:p10) : énoncé mixte avec A dans M_n(K), P dans GL_n(K), D = diag(λ_i), k dans N ; déduit des quatre sources.
- R176 (L2:p13, théorème 6.32) : ajout de a, b, c réels, a non nul, suite réelle, définition de l'équation caractéristique aX² + bX + c = 0 ; relation écrite sous la forme a y_(k+2) + b y_(k+1) + c y_k = 0 (forme de la preuve) au lieu de u_(n+2) = a u_(n+1) + b u_n (forme du théorème) pour harmoniser ; « non réelles » ajouté pour les racines complexes (d'après la preuve).
- R177 (L2:p13) : « vérifiant la relation (*) » rattaché au cadre de R176.
- R180 (L2:p15, théorème 6.34) : le théorème écrit A dans M_n(C) et les constantes dans K ; énoncé écrit avec A dans M_n(K) (cadre de la preuve de la source) et constantes dans K. La preuve écrit « C_i ∈ R » : remplacé par K (décision du tableau).
- R183 (L2:p16) : ajout de « à coefficients constants » (titre de la section source).
- R184 (L2:p16-17) : ajout de a, b, c réels (A est réduite dans GL_2(R), solutions réelles) ; énoncé composé à partir des conclusions des trois cas ; « non réelles » repris de la preuve.
- R167 (L2:p14) : énoncé composé à partir du texte suivant le théorème 6.33 ; « dans K » précisé pour les valeurs propres simples.

## Passages illisibles ou incomplets

- R175 (L1:p26) : phrase « N est nilpotente d' » interrompue ; écrit « N est nilpotente ».
- R175 (L1:p26) : la conjecture par récurrence n'est pas achevée dans la source (conservée telle quelle).
- R175 (L1:p26) : la ligne « R = PTP^(-1), R^n = PT^nP^(-1) » est reprise avec la lettre B.

## Changements de notation

- Exposant n des sources (L1) ou p (L2) noté k ; indice de la somme du binôme noté i.
- Suites u_n notées y_k, colonnes X_n notées U_k, ordre p noté ℓ, espace E_p noté S_ℓ, application φ notée Φ.
- Constantes A, B du cas complexe notées α, β ; constantes complexes intermédiaires de la preuve de R176 notées α_0, β_0.
- Systèmes : X, Y, B notés U, W, b ; constantes C_i notées γ_i.
- R184 : variable r de l'équation caractéristique notée X ; α + iβ noté a_1 + i ω ; constantes complexes intermédiaires C_1, C_2, C notées z_1, z_2, z.

## Divers

- Aucune figure à extraire, aucun exercice sans correction dans les lignes de la partie V.
- R177 : la preuve renvoie au théorème R178 (cas ℓ = 2).

## Hors programme
- Notions marquées (exclues noir sur blanc par un programme, ou qui en découlent) : R174, R182.
