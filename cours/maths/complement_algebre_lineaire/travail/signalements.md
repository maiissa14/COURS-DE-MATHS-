# Signalements : complement_algebre_lineaire

## Partie I

# Signalements : partie I

## Contradictions
Aucune contradiction Cn dans la partie I.

## Énoncés complétés
| énoncé | source | ajout | justification |
|---|---|---|---|
| R5 | L4:p2 | quantificateurs ∀x ∈ E, ∀λ ∈ 𝕂 | « Pour u ∈ E et λ ∈ K » dans la source |
| R9 | L1:p2, L3:p2, L4:p3 | F ⊂ E | L4 écrit « Soit F ⊂ E » |
| R30, R32 | L3:p3, L4:p4 | énoncé mixte (forme quantifiée et forme Vect) | les deux sources |
| R55, R56, R58, R62 | L3:p5, L4:p6 | E non nul conservé (D6) ; famille génératrice finie (R55) | hypothèses de L4 et L3 ; convention dim {0_E} = 0 |
| R61 | L3:p5 | familles finies de vecteurs de E | comparaison de cardinaux |
| R71 | L4:p7 | quantificateur sur k ∈ ⟦0,n⟧ | indices de la famille |
| R76 | L4:p7 | cadre « F = (u_1,…,u_p) famille de E » | remarque qui suit la définition du rang |

## Changements de notation
- Familles de vecteurs nommées 𝒰 (quelconque) et 𝒢 (génératrice) au lieu de F, G (réservés aux sous-espaces).
- Vecteurs x_i (L3) des familles notés u_i ; vecteurs de base e_i ; u, v, w (L4) notés x, y, z ; permutation φ notée σ.
- R20 : E_{a,b} noté F_{a,b} ; suites (u_n) notées (x_k). R53, R59 : sous-espace E noté F. R67 : plan P noté Π (P désigne un polynôme).

## Exemples sans correction dans les sources
R15 à R20 : gardés, l'énoncé donne le résultat. (R29, R42, R48 : résultats donnés sans justification.)

## Preuves
Aucune démonstration dans les sources pour la partie I : preuves/I.tex ne contient qu'un commentaire.

## Figures
FIGURE | corps/I.tex | R2 | I.A.1 | juste après l'encadré « Introduction historique » | L3 p1 | portrait de Carl Friedrich Gauss (non faite : portrait, impossible en TikZ)

## Erreurs (recopiées telles quelles)
ERREUR | R4 | corps/I.tex | L4 p1 | commutativité « ∀(x,y) ∈ E » | « ∀(x,y) ∈ E² » | les autres axiomes sur deux vecteurs portent sur E²
ERREUR | R12 | corps/I.tex | L4 p3 | « s.e.v. de 𝕂|X] » | « s.e.v. de 𝕂[X] » | définition de 𝕂_n[X] dans la même ligne
ERREUR | R19 | exemples/I.tex | L3 p2 | S_n(𝕂), A_n(𝕂) définis avec M ∈ M_n(ℝ) | M ∈ M_n(𝕂) | L4 p22 les définit dans M_n(K)
ERREUR | R29 | exemples/I.tex | L3 p3 | « (x,y,z) ℝ³ » | « (x,y,z) ∈ ℝ³ » | symbole d'appartenance oublié
ERREUR | R34 | corps/I.tex | L3 p4 | « (u_1) est libre si et seulement si x ≠ 0_E » | « u_1 ≠ 0_E » | la famille est (u_1)
ERREUR | R48 | exemples/I.tex | L3 p8 | « base ℝ » ; « Mat_B' = (2 ; −1) » | « base de ℝ² » ; « Mat_B'((2,1)) = (2 ; −1) » | décomposition de (2,1) dans les deux bases
ERREUR | R53 | exemples/I.tex | L5 p8 | « Soit i ∈ ⟦1,n⟧ » | « i ∈ ⟦0,n−1⟧ » | famille étudiée (I_n, A, …, A^{n−1})
ERREUR | R65 | (non reproduite) | L3 p6 | « dim M_n[X] = n² » | « dim M_n(𝕂) = n² » | version L4 retenue (np), rien à corriger dans le cours

## Exercices sans correction écartés
- R21 (L3 p.3) : suites géométriques : espace vectoriel ?.
- R22 (L4 p.3) : trois ensembles à tester.
- R43 (L4 p.4) : trois vecteurs : libre ou liée ?.
- R59 (L3 p.5) : extraire une base.
- R60 (L3 p.5) : compléter (X², X²+1).
- R66 (L3 p.6) : bases : triangulaires, P(2)=P(4)=0.
- R67 (L3 p.6) : droite et plan de suites.
- R72 (L3 p.6) : base de R^4 ; non-base de M_2(R).
- R77 (L4 p.7) : rang de (exp, ch, sh).

## Partie II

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

## Partie III

# Signalements : partie III

## Contradiction traitée
- C3 (R191) : projecteur défini de E dans E (L4 p21, version du programme, retenue) ou de E dans F (L3 p23, mentionnée en remarque).

## Énoncés complétés
| Rn | source+page | ajout | justification |
|---|---|---|---|
| R145 | L4 p11 | n ∈ ℕ* | quantificateur implicite |
| R146 | L4 p11 | E_1, E_2 sous-espaces de E, f, g ∈ ℒ(E,F) | contexte de la propriété 15 |
| R166, R168, R169, R170 | L4 p13, L3 p17 | E de dimension finie | une base finie (e_1, …, e_n) est donnée ; titre de la source |
| R171 | L4 p13 | F de dimension finie | dim(F) apparaît dans l'énoncé |
| R174 | L3 p15 | F de dimension finie | décision du lecteur |
| R176 | L4 p14 | E, F de dimension finie, f, g explicités | contexte de la propriété 18 |
| R178 | L4 p14 | S sous-espace de E | contexte |
| R181 | L3 p16, L4 p14 | E et F de dimension finie | L4 |
| R183, R184 | L3 p17, L4 p14 | cadre « Soient E, F… » et équivalences explicitées | texte de la source |
| R201, R202 | L3 p24, L4 p22 | s symétrie par rapport à F parallèlement à G | contexte |

## Changements de notation
- R146 à R148 : φ, ψ (L4) notés g, g' ; secondes applications de ℒ(E,F) notées f'.
- R162 : G (L4) noté W.
- R166 à R171 : dim(E) = p (L4) notée n ; λ_i (coordonnées, L3) notées x_i dans les preuves R166 et R170.
- R178, R180 : supplémentaire G (L4) et F (L4, exercice 11) notés S ; formes φ, ψ notées f, g.
- R186 : φ, ψ notées f, g ; suite (v_n) notée (w_n).
- R191, R199 : x = y + z (L3) et u = u_1 + u_2 (L4) notés x = x_F + x_G.
- R206 : f notée s.

## Erreurs repérées
ERREUR | R152 | exemples/III.tex | L3 p13 | « f(λP + X) = … (XQ' − 2Q') » | « f(λP + Q) = … (XQ' − 2Q) » | f(P) = XP' − 2P
ERREUR | R153 | exemples/III.tex | L3 p14 | « (x,y,z) = 2x + y − z » | « (x,y,z) ↦ 2x + y − z » | même forme que l'exemple suivant
ERREUR | R170 | preuves/III.tex | L3 p17 | « f(x) = 0_E » et « 0_E = f(x) » | « 0_F » | f va de E dans F
ERREUR | R179 | preuves/III.tex | L3 p16 | « la famille Vect(f(e_{p+1}), …) est libre » ; « ∀i ∈ ⟦1,p⟧, λ_i = 0 » | « la famille (f(e_{p+1}), …) » ; « ∀i ∈ ⟦1,n⟧ » | la conclusion porte sur λ_{p+1}, …, λ_n
ERREUR | R149 | preuves/III.tex | L3 p14 | « Mat_{B_F,B_E}(K) » | « Mat_{B_E,B_F}(f) » | notation de la définition 77 (L3 p19)
ERREUR | R155 | corps/III.tex | L3 p14 | définition d'un groupe réduite à « loi interne associative » | ajouter l'existence d'un neutre et d'un symétrique pour tout élément | la suite de la remarque les utilise
ERREUR | R189 | preuves/III.tex | L3 p25 | « Mat_B(λI_n) est inversible » | « Mat_B(h_λ) = λI_n est inversible » | ligne précédente

(Coquille d'orthographe « si f est g » de L3 p14 écrite « si f et g ».)

## Figures à extraire
FIGURE FAITE (TikZ) | corps/III.tex | R192 | III.C.2 | après la remarque qui suit la définition « Projecteur » | L4 p21 | projection sur F parallèlement à G
FIGURE FAITE (TikZ) | corps/III.tex | R200 | III.C.3 | après la définition « Symétrie vectorielle » | L4 p22 (autre version : L3 p24) | symétrie par rapport à F parallèlement à G

## Points à vérifier par le contrôle
- R149 : le point dim ℒ(E,F) = dim E × dim F (L3 p14) est placé ici avec son idée de preuve ; vérifier qu'il n'est pas répété en partie IV.
- R189 : la seule preuve des sources (L3 p25) suppose E de dimension finie ; l'énoncé reste général.
- Matrices en base adaptée des projecteurs et symétries, trace et rang (L3 p23-25, L4 p20-22) : non reprises ici, parties IV.C et VI.

## Exercices sans correction écartés
- R157 (L4 p.13) : (f-2id)(f-3id)=0 : inverse.
- R163 (L3 p.15) : noyau et injectivité.
- R164 (L4 p.12) : injective non surjective.
- R177 (L3 p.16) : rang de deux endomorphismes.
- R187 (L3 p.17) : suites récurrentes d'ordre 3.
- R190 (L3 p.22) : endomorphismes avec (x,h(x)) liée.
- R196 (L3 p.23) : projecteur du plan.
- R198 (L4 p.21) : projecteur sur une droite du plan.
- R205 (L3 p.24) : symétrie, matrice 3x3.
- R206 (L4 p.22) : reconnaître une symétrie.

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R180 (L4 p.14) : noyau d'une forme linéaire non nulle.
- R197 (L3 p.23) : projecteurs associés.

## Hors programme
- Notions marquées (exclues noir sur blanc par un programme, ou qui en découlent) : R155.

## Ajouts de L6 (R351 à R354)

- Changements de notation (III.C.4) : E_i → F_i, u_i → f_i, u → f, espace d'arrivée F → G, famille indexée par ⟦1, m⟧ au lieu de I.

ERREUR | R353 | preuves/III.tex | L6 p28 | « f = ∑_{i=1}^{p} f_i ∘ p_i » (source : u = ∑_{i=1}^p u_i ∘ p_i) | « f = ∑_{i=1}^{m} f_i ∘ p_i » | l'analyse, p27, somme sur tout I

## Partie IV

# Signalements : partie IV

## Contradiction traitée
Aucune.

## Énoncés complétés
| Rn | source+page | ajout | justification |
|---|---|---|---|
| R207 à R215 | L3 p19-20, L4 p15-16 | cadre commun (dim E = p, dim F = n, bases ℬ et 𝒞), f, g explicités | texte des sources |
| R214 | L3 p20, L4 p16 | E, F, G de dimension finie | bases données |
| R216 | L3 p20, L4 p16 | dim(E) = dim(F) = n | L4 p16 |
| R220, R236 | L4 p16-17 | B dans 𝕂^n ou ℳ_n(𝕂) | contexte |
| R230 | L3 p9 | famille (u_1, …, u_p) de F, base 𝒞 (notations de IV.A) | renommage |
| R231, R232 | L3 p9, L4 p16 | tailles des matrices | L4 p16 |
| R255, R258 à R260 | L3 p21-24, L4 p19-22 | cadre « Soient… » | contexte |

## Changements de notation
- IV.A : dim E = p, dim F = n. IV.B : dim E = n. M, M' (L3) et B (L4) deviennent A' ; C (R237) devient 𝓕 ; dimension de F notée d (p chez L3, k chez L4) ; base G de L4 notée 𝒢.
- R246 : repères (F, u, v) et (F, i, j) conservés (figure de la source) ; F désigne ici un foyer.

## Figures

## Erreurs
ERREUR | R207 | corps/IV.tex | L3 p19 | « f(e_j) = ∑ a_ij e_i » | « ∑ a_ij v_i » | la base d'arrivée est (v_1,…,v_n) (E23)
ERREUR | R213 | preuves/IV.tex | L3 p14 | « sa matrice Mat_{𝒞,ℬ}(𝕂) » | « sa matrice Mat_{ℬ,𝒞}(f) » | la base de départ s'écrit en premier
ERREUR | R216 | corps/IV.tex | L3 p20 | « f ∈ GL(E) est bijectif si et seulement si » | « f ∈ ℒ(E) est bijectif si et seulement si » | tout élément de GL(E) est déjà bijectif (E24)
ERREUR | R244 | corps/IV.tex | L3 p21 | « X' = Mat_ℬ'(x') » ; « P ∈ GL_n(ℝ) » | « X' = Mat_ℬ'(x) » ; « GL_n(𝕂) » | L3 p8 (E25)
ERREUR | R244 | preuves/IV.tex | L3 p8 | « ∑_{i=1}^n x'_j e'_j » | « ∑_{j=1}^n x'_j e'_j » | la somme externe porte sur j
ERREUR | R249 | corps/IV.tex | L2 p3 | « P = Mat_{ℬ,ℬ'}(u) » | « P = P_{ℬ,ℬ'} » | formule de changement de base L3 p21, L4 p18 (E26)
ERREUR | R258 | corps/IV.tex | L4 p20 | « Mat_ℬ(h_λ) = λI_p » | « λI_n », n = dim E | L3 p22 (E27)

## Exercices sans correction écartés
- R210 (L4 p.15) : matrice dans les bases canoniques.
- R218 (L4 p.16) : automorphisme et réciproque.
- R228 (L3 p.22) : noyau et image par la matrice.
- R229 (L4 p.17) : XP' − 2P dans une autre base.
- R237 (L3 p.9) : rang d'une famille de polynômes.
- R238 (L3 p.22) : image et rang.
- R239 (L4 p.17) : noyau, image, rang de deux matrices.
- R240 (L4 p.17) : AB = diag(0,9,9).
- R245 (L3 p.9) : photographie et orbite.
- R246 (L3 p.9) : orbite elliptique.
- R251 (L4 p.18) : diagonalisation et puissances.
- R257 (L4 p.19) : matrices semblables.

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R209 (L3 p.19) : matrices dans plusieurs bases.

## Ajouts de la source L6 (R355 à R385, section IV.D)

### Énoncés complétés
| Rn | source+page | ajout | justification |
|---|---|---|---|
| R355 | L6 p8 | M ∈ ℳ_{n,p}(𝕂), blocs = sous-matrices de M | phrase d'introduction de la source |
| R361 | L6 p9 | λ, μ ∈ 𝕂 | combinaison linéaire |
| R370 | L6 p11 | énoncé général sorti de l'exemple 14 (D8) | réutilisé ensuite |
| R371 | L6 p12 | A_1, …, A_m carrées ; justification de l'inverse par le produit par blocs R369 (D8) | la source annonce « par récurrence » et affirme l'inverse |
| R377 | L6 p13 | « si M est carrée » pour le déterminant | le déterminant n'est défini que pour une matrice carrée |
| R378 | L6 p13 | B ∈ ℳ_{n,p}(𝕂) | A ∈ GL_n(𝕂), C ∈ ℳ_p(𝕂) |

### Changements de notation
- IV.D : m × ℓ blocs (n × p dans L6) ; indice de sommation c (m dans L6) dans la preuve de R362 ; blocs diagonaux A_1, …, A_m.
- R356 : les blocs E et F de la source deviennent M_1 et M_2 (E et F désignent des espaces).
- R358 : dimension de F notée d (r dans L6), projecteur p et symétrie s.
- R370 : l'isomorphisme φ de la source est noté g.
- Renvois de L6 à ses exercices et pages non repris (D11).

### Figures
Aucune.

### Erreurs
ERREUR | R375 | corps/IV.tex | L6 p12 | « T = (t_{i,j}), 1 ≤ i ≤ n, 1 ≤ j ≤ p » | « 1 ≤ i ≤ p, 1 ≤ j ≤ n » | la même phrase utilise t_{j,i} avec i ∈ ⟦1,n⟧ et j ∈ ⟦1,p⟧ (E42)

## Partie V

# Signalements de la partie V

## Contradictions
Aucune.

## Énoncés complétés
- R261 (L3:p25, L4:p20) : ajout du cadre (E, F, f) et du quantificateur ; repris de L2:p2 et L5:p5.
- R263 (L4:p20, L5:p5) : ajout « F de dimension finie », p = dim F ; une base (e_1, …, e_p) est donnée.
- R276 (L3:p26-27, L4:p20, L5:p5) : ajout « E de dimension finie », base de E complétant une base de F ; L4 (« en dimension finie ») et L3 p26.
- R279 (L3:p27, L4:p20) : ajout « E de dimension finie », F et G supplémentaires ; L4 p20 et texte de L3 p27.
- R280 (L2:p3) : « formant une somme directe de E » écrit E = F_1 ⊕ … ⊕ F_m.

## Passages incomplets
- R265 (L2:p6, manuscrit) : les deux sommes intermédiaires du calcul de u(P) sont notées « … X^k » ; remplacées par « les autres termes sont de degré au plus n ».

## Figures à extraire
Aucune.

## Changements de notation
- u (L2), g (L5), Δ (L5 p10) → f ; u_F, f_|F (induit, L3) → f_F ; restriction f_|F.
- D (L4) → C ; bases (f_i), (g_j) de F et G (L2) → (e_1, …, e_p), (e_{p+1}, …, e_n) ; ε_3 (L3) → e'_3 ; (f_1, …, f_n) de la méthode L5 → (u_1, …, u_k).

## Erreurs (recopiées telles quelles)
ERREUR | R278 | exemples/V.tex | L3 p26 | « f(a,b,0) = (a−b, a+b, 0) = ae_1 + be_2 » | « = (a−b)e_1 + (a+b)e_2 » | calcul fait dans l'exemple précédent, même page
ERREUR | R278 | exemples/V.tex | L3 p26 | « ℝ^3 + F ⊕ Vect(e_3) » ; « Mat_B(e_1,e_2,e_3) = … » | « ℝ^3 = F ⊕ Vect(e_3) » ; « Mat_B(f) = … » | phrase précédente de l'exemple
ERREUR | R281 | exemples/V.tex | L3 p27 | « l'endomorphisme f ∈ ℝ_4[X] » ; « supplémentaires dans E » | « f ∈ L(ℝ_4[X]) » ; « dans ℝ^4 » | f est donné par sa matrice ; f ∈ L(ℝ^4) dans la question 1

## Exercices sans correction écartés
- R273 (L4 p.20) : sev stable et automorphisme induit.
- R281 (L3 p.27) : sev stables lus sur une matrice.
- R282 (L4 p.20) : sev stables par deux matrices.

## Ajouts de la source L6 (R386 à R399)

Énoncés complétés :
- R387 (L6:p15) : cadre écrit (f ∈ ℒ(E), F et G sous-espaces vectoriels de E stables par f) ; énoncé sur deux sous-espaces. Déduit de la définition 4 voisine. Sans preuve dans la source.
- R388 (L6:p15) : cadre écrit (f ∈ ℒ(E), F sous-espace vectoriel de E). Sans preuve dans la source.
- R395 (L6:p16) : p ∈ ⟦1, n−1⟧ ajouté, pour que les quatre blocs existent. La preuve du second point est seulement annoncée « analogue » dans la source.
- R398 (L6:p17) : f ∈ ℒ(E) écrit dans l'énoncé.

Exemples sans correction :
- R389 (L6:p15) : la réciproque (seules les homothéties stabilisent tous les sous-espaces) est affirmée sans preuve (exercice absent du PDF).
- R399 (L6:p18) : équivalence affirmée sans preuve.
- R394 (L6:p16) : stabilité et minimalité de E_x affirmées sans preuve.

Changements de notation : u → f, v → g, E_i → F_i ; blocs (A B ; D C) au lieu de (A C ; B D) ; r → p ; projection p → q ; famille génératrice indexée par ⟦1, k⟧ (R392).

## Partie VI

# Signalements de la partie VI

## Erreurs (recopiées telles quelles)

ERREUR | R288 | preuves/VI.tex | L3 p18 | « donc H est de dimension 1 » | « donc H est de dimension n² − 1 » | ligne précédente de la preuve et seconde méthode
ERREUR | R288 | preuves/VI.tex | L3 p19 | famille (E_{i,i} − E_{n,n}) pour 1 ≤ i ≤ n (et somme correspondante) | 1 ≤ i ≤ n − 1 | le cardinal compté est n − 1 et le terme i = n est nul
ERREUR | R292 | exemples/VI.tex | L2 p6 | second calcul : 2 en (1,2) de AB, −2 en (2,1) de BA, « tr(A) = 3 » | 4, −3 et « tr(AB) = 3 » | premier calcul de la même page
ERREUR | R292 | exemples/VI.tex | L2 p6 | second calcul de BA : matrice B, puis (L_2+L_3 ; L_3−L_1 ; L_1+L_2+L_3), puis (L_1 ; L_2 ; L_3) écrits comme un produit de trois facteurs | BA = B (L_1 ; L_2 ; L_3) = (L_2+L_3 ; L_3−L_1 ; L_1+L_2+L_3) | produit par lignes (page manuscrite)
ERREUR | R304 | exemples/VI.tex | L3 p25 | colonnes de Mat_ℬ(s) notées p(e_i) ; base « e_{p+1} » ; « Mat_ℬ(λI_n) » ; « p ∈ ℒ » | s(e_i) ; e_{d+1} ; Mat_ℬ(h_λ) ; p ∈ ℒ(E) | notations du début de la solution

## Énoncés complétés

- R285 (L2 p4, L3 p18) : énoncé mixte avec (λ, μ) ∈ 𝕂².
- R298 (L2 p5, L3 p21, L4 p19, L5 p6) : énoncé mixte, E de dimension finie.
- R302 (L3 p25, L4 p21) : ajout « E de dimension finie, p projecteur » (contexte de l'exercice et de la matrice en base adaptée).
- R303 (L3 p25, L4 p21-22) : ajout du cadre E = F ⊕ G, dim(E) = n, d = dim(F) (définition de la symétrie et base adaptée).

## Changements de notation

- Tr → tr ; endomorphisme u, g → f ; homothétie f → h_λ ; C_{i,j}, D_{i,j} → c_{i,j}, d_{i,j} ; E_ij → E_{i,j} ; A^T → A^⊤.
- R288 : l'exercice L3 p18 est énoncé dans ℳ_n(ℂ) ; preuves écrites dans ℳ_n(𝕂), cadre de l'énoncé.
- VI.B : p désigne un projecteur et d = dim(F).

## Autres

- R304 : les matrices en base adaptée de L3 p25, dessinées avec accolades et noms de colonnes, sont écrites avec diag(…).

## Exercices sans correction écartés
- R296 (L3 p.18) : traces de matrices semblables.
- R297 (L4 p.19) : matrices non semblables.

## Partie VII

# Signalements : partie VII

## Contradictions
- C2 (R305, L1 p7, L5 p3, L3 p27, L4 p10) : dimension minimale de E. Définition sans minimum (version du programme PT) ; remarque mentionnant dim(E) ≥ 1 et dim(E) ≥ 2.

## Énoncés complétés
- R332 (L1 p11) : ajout « les coefficients des inconnues de chaque équation sont réels et non tous nuls ; chaque équation est celle d'une droite ou d'un plan ». Justification : le texte parle d'intersections de droites et de plans de systèmes réels.
- R322 (L3 p28) : « sous-espace vectoriel » repris de L3, p ∈ ⟦1,n⟧ (D5).
- R328 (L4 p11) : « dans une base de E » explicité (R314).

## Erreurs
ERREUR | R312 | preuves/VII.tex | L1 p8 | « telle que Ker φ = 1 » | « telle que Ker φ = H » | énoncé démontré : H = Ker φ
ERREUR | R312 | preuves/VII.tex | L3 p28 | « = λφ(x) + φ(x') » ; second « ⟹ » | « = αφ(x) + φ(x') » ; « ⟸ » | calcul de φ(αx + x') ; seconde implication
ERREUR | R322 | preuves/VII.tex | L1 p10 | hérédité pour p ∈ ⟦1,n⟧ ; « dim(∩H_{p+1}) + H_{p+1} » ; « ≥ n−1 » sous dim(H_{p+1}) | p ∈ ⟦1,n−1⟧ ; dim((H_1 ∩ … ∩ H_p) + H_{p+1}) ; « = n−1 » | L3 p29
ERREUR | R327 | preuves/VII.tex | L1 p11 | « x = λ_1, …, x_{n−p} = λ_{n−p} » ; « ∃λ(λ_1,…) » ; hyperplans F_i ; « n équations » | « x_1 = λ_1 » ; « ∃(λ_1,…) » ; hyperplans H_i ; « n équations et n−p inconnues » à vérifier | identification des coordonnées
- E35 (R305, L1 p7, « espace » au lieu de « sous-espace ») et E38 (R314, L3 p28, « non tous nuls » absent) : absorbées par les énoncés mixtes.

## Passages incomplets
- R308 (L3 p28) : « non tous nuls » absent pour le plan ; repris de L4 et L5.
- R312 (L3 p28) : la réciproque de la deuxième preuve se réduit à « appliquer le théorème du rang ».
- R314 (L3 p28) : la deuxième preuve ne traite que le passage de φ à l'équation.

## Figures à extraire
FIGURE FAITE (TikZ) | corps/VII.tex | R306 | VII.A.1 | après la remarque qui suit la définition d'un hyperplan | L4 p10 | hyperplan de ℝ^3 : plan et droite supplémentaire
FIGURE FAITE (TikZ) | exemples/VII.tex | R326 | VII.C.1 | exemple « Intersections de droites et de plans », après les cas du a. | L1 p10 | deux droites sécantes ; droites confondues
FIGURE FAITE (TikZ) | exemples/VII.tex | R326 | VII.C.1 | même exemple, après les cas du b. | L1 p10 | deux plans sécants ; plans confondus
FIGURE FAITE (TikZ) | exemples/VII.tex | R326 | VII.C.1 | même exemple, après les cas du c. | L1 p10 | trois plans : point, droite, confondus

## Notations
- F (L4, L5) → H pour les hyperplans ; ϕ → φ ; u (L3, vecteur directeur de la droite) → x, puis x_0 dans la preuve de R312 ; x' conservé pour un second vecteur.
- Bases de L1 (h_i, f_i) → u_i ; u, v, w (L5) → u_1, u_2, u_3 ; u, v (L1 p13) → u_1, u.

## Exercices sans correction écartés
- R331 (L4 p.11) : F = Vect(P,Q), deux hyperplans.
- R333 (L1 p.11) : cinq systèmes.
- R334 (L1 p.11) : système à quatre inconnues.

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R321 (L4 p.10) : hyperplan de R^4.

## Partie VIII

# Signalements partie VIII (source L6)

## Erreurs de la source (recopiées telles quelles)
ERREUR | R416 | corps/VIII.tex | L6 p21 | « la linéarité de f ↦ P(f) » | « la linéarité de P ↦ P(f) » | preuve p30
ERREUR | R434 | exemples/VIII.tex | L6 p25 | « P(f_A)(e_k) = P(f_A^{k−1}(e_1)) » | « P(f_A)(f_A^{k−1}(e_1)) » | P(f_A) s'applique à un vecteur ; membre suivant du calcul
ERREUR | R435 | preuves/VIII.tex | L6 p25 | « f induit un isomorphisme de 𝕂_{d−1}[X] vers Im φ » | « φ induit » | φ est définie au début de la preuve
ERREUR | R438 | preuves/VIII.tex | L6 p31 | « P annule f, donc PU_2 aussi » | « P(f)(x) = 0_E, donc (PU_2)(f)(x) = 0_E » | on a seulement x ∈ Ker P(f)
ERREUR | R440 | exemples/VIII.tex | L6 p26 | « S = Ker P(T) » | « 𝒮 = Ker P(T) » | l'ensemble est noté 𝒮 dans la même phrase
ERREUR | R424 | exemples/VIII.tex | L6 p23 | « pas de polynôme annulateur de degré au plus n » | « pas de polynôme annulateur non nul de degré au plus n » | la phrase suivante conclut sur les polynômes annulateurs non nuls

## Énoncés complétés (cadre ajouté, sens inchangé)
- R411, R412 (L6 p20) : n ∈ ℕ* écrit dans l'énoncé (contexte de l'exemple 32).
- R413 (L6 p20) : A ∈ M_n(𝕂), définition mise sous la forme « on dit que … lorsque … ».
- R417 (L6 p21) : (P, Q) ∈ 𝕂[X]² quantifiés.
- R419 (L6 p22) : coefficients a_k rappelés dans la définition (preuve de l'exemple 33).
- R438 (L6 p26) : r ∈ ℕ* (récurrence p31).

## Exemples sans correction détaillée
- R403 (L6 p18) : indice de l'endomorphisme nul, affirmé sans justification.
- R430 (L6 p24) : polynôme minimal d'une homothétie, affirmé sans justification.

## Changements de notation
- u → f, Id_E → id_E, π_u → π_f ; polynôme A de L6 p22 → R ; générateur B d'un idéal (p24) → R.
- Vecteur a (exemple 32, p20) → x ; composantes x_1, x_2 (preuve p31) → u_1, u_2 ; fonction f de l'équation différentielle (p26) → y ; endomorphisme associé à A (p24) → f_A.
- Preuve p30 : indices p, q et degrés n, m → i, j et m, ℓ. Définition 7 : degré p → m.
- R431 : p désigne un projecteur (annoncé), et non l'indice de nilpotence.

## Écarts
- Renvois de L6 à ses exercices et à ses pages non repris (D11).
- R400, définition des itérés (III.A.1) et sous-espace cyclique (V.A.1) : renvois écrits en texte, sans \ref.

## Partie conversion

# Signalements de conversion

## Figures
- L1 : [FIGURE p.1 : page de couverture de couleur unie, sans texte]
- L1 : [FIGURE p.4 : trois droites vectorielles $D_1$, $D_2$, $D_3$ du plan, vecteur $x$ avec ses deux décompositions $u_1+u_2$ et $v_1+v_3$ (vecteurs $u_1,u_2,v_1,v_3$ et pointillés)]
- L1 : [FIGURE p.10 : cas 1, deux droites $D$ et $D'$ sécantes ; cas 2, une droite $D=D'$]
- L1 : [FIGURE p.10 : cas 1, deux plans $P$ et $P'$ sécants selon la droite $P\cap P'$ ; cas 2, un plan $P=P'$]
- L1 : [FIGURE p.10 : cas 1, trois plans $P$, $P'$, $P''$ d'intersection réduite à un point ; cas 2, trois plans contenant une même droite ; cas 3, un plan $P=P'=P''$]
- L1 : [FIGURE p.14 : page quadrillée vierge, sans contenu]
- L2 : [FIGURE p.1 : page de couverture de couleur unie, sans texte]
- L3 : [FIGURE p.1 : portrait de Carl Friedrich Gauss]
- L3 : [FIGURE p.1 : sceau (logo)]
- L3 : [FIGURE p.9 : photographie d'un astre et de sa trajectoire elliptique (exercice)]
- L3 : [FIGURE p.9 : graphique d'une ellipse avec un foyer (exercice)]
- L3 : [FIGURE p.24 : symétrie vectorielle : droites F et G, vecteurs u et s(u)]
- L4 : [FIGURE p.10 : hyperplan de R^3 : plan et droite supplémentaire]
- L4 : [FIGURE p.21 : projection sur F parallèlement à G]
- L4 : [FIGURE p.22 : symétrie par rapport à F parallèlement à G]

## Pages illisibles
Aucune.

## Remarques sur l'extraction
- L1 p.2-13 : la couche texte du PDF était inexploitable (mauvais OCR) ; pages retranscrites à partir des images.
- L2 p.2, 3, 4, 6 : réponses et démonstrations manuscrites ajoutées à partir des images.
- L3, L4 : texte extrait par script, non relu (formules et matrices parfois linéarisées). L4 comporte des zones à compléter laissées vides.

## Incohérences repérées dans les sources (recopiées telles quelles)
ERREUR | R1 | - | L1 p.2 | dim du produit = produit des dim F_i | somme des dim F_i | L5 p.1, proposition 1.2
ERREUR | R2 | - | L1 p.2 | le produit est un sous-espace vectoriel de E^m, puis « de E » dans la démonstration | de E^m | énoncé de la propriété
ERREUR | R3 | - | L1 p.8 | Ker φ = 1 | Im φ non nulle / φ non nulle | énoncé du sens réciproque
ERREUR | R4 | - | L1 p.10 | dim(∩H_i) - dim(∩_{i≤p}H_{p+1}) + H_{p+1} | formule de Grassmann avec dim(∩H_i + H_{p+1}) | théorème de Grassmann
ERREUR | R5 | - | L1 p.12 | f_1(x)+x+αe^x=0 | f_1(x)+λ+αe^x=0 | f_2 : x ↦ λ
ERREUR | R6 | - | L2 p.6 | AB calculé avec des valeurs différentes entre les deux méthodes (-1 4 6 / -1 2 6) | à vérifier | même exemple 2.2.2
ERREUR | R7 | - | L5 p.2 | « directe si et seulement le vecteur nul » | « si et seulement si » | phrase incomplète
ERREUR | R8 | - | L5 p.5 | « sous-espace vectoriel de E stable g » | « stable par g » | définition de la stabilité

## Partie conversion_L6

# Conversion L6 (complément .pdf)
- 31 pages, toutes relues en image (formules et matrices mises à plat par l'extraction). Aucune page illisible.
- Figure : p.2, pastille décorative « 2 » (aucun schéma ni graphique).
- Les exercices annoncés page 74 du sommaire ne sont pas dans le PDF (il s'arrête à la page imprimée 73).
- ERREUR | - | - | L6 p.25 | « u induit un isomorphisme de K_{d-1}[X] vers Im φ » | « φ induit » | φ est l'application définie juste avant.
- ERREUR | - | - | L6 p.26 | « S = Ker P(T) » (S en italique droit) après avoir noté l'ensemble 𝒮 | 𝒮 | même exemple 42.

