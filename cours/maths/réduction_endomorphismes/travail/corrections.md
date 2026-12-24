# Corrections tracées : Réduction des endomorphismes (agent 3b)

Les lignes en double (partie, conversion, lecteur) sont traitées une seule fois. Les numéros R de `conversion_L3.md` sont ceux de la conversion : les numéros ci-dessous sont ceux du tableau.
`\corrsource` est ajouté aux énoncés modifiés ou complétés et aux exemples dont le résultat change, pas aux coquilles dans les preuves.

## Corrections appliquées

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| 1 | R10 | exemples/I.tex | L1 p.4 | matrice de `f` | matrice de `r_θ` | aucun f n'est défini |
| 2 | R23 | exemples/II.tex | L7 p.4 | nous avions un seul vecteur propre ε_n | nous avions trouvé un vecteur propre ε_n | tout multiple non nul est propre (L7 p.1) |
| 3 | R26 | exemples/II.tex | L3 p.20 | E_λ(φ)=1 | dim E_λ(φ)=1 | E_λ est la droite Vect(e^(λt)) |
| 4 | R28 | preuves/II.tex | L3 p.6 | u = id_E ∈ L(E) | u − λ id_E ∈ L(E) | ligne précédente |
| 5 | R28 | preuves/II.tex | L3 p.6 | x·(αx+βx') | λ·(αx+βx') | ligne précédente |
| 6 | R32 | preuves/II.tex | L3 p.7 | E_λ(u) = (0_E) | E_λ(u) ≠ {0_E} | énoncé démontré |
| 7 | R43 | corps/II.tex | L3 p.8 | O_(n−k) ; A ∈ M_(n−k,k) | O_(n−k,k) ; A ∈ M_(k,n−k) (+ mention) | tailles des blocs, L3 p.11 |
| 8 | R44 | preuves/II.tex | L3 p.19 | Sp(u) ⊂ {λ} | Sp(h_λ) ⊂ {λ} | endomorphisme étudié |
| 9 | R45 | preuves/II.tex | L3 p.19 | Sp(u) (deux fois) | Sp(p) | la conclusion écrit Sp(p) |
| 10 | R45 | preuves/II.tex | L3 p.19 | λx = λx × λx | λx = λ × λx | ligne suivante (λ−λ²)x = 0 |
| 11 | R45 | preuves/II.tex | L3 p.19 | ∀x∈F, p(x) = λx | p(x) = x | même page |
| 12 | R47 | preuves/II.tex | L3 p.20 | preuve arrêtée à x = λλx | ajout : (λ²−1)x = 0_E, λ = ±1, Sp(s) ⊂ {−1,1} (+ mention) | conclusion de la source : Sp(s) = {−1,1} |
| 13 | R48 | exemples/III.tex | L7 p.8 | « une symétrie, c'est-à-dire » u² = −u | « un endomorphisme qui vérifie » u² = −u (+ mention) | une symétrie vérifie s² = id |
| 14 | R55 | corps/II.tex | L3 p.12 | l'ensemble des vecteurs propres … est le sous-espace propre | … réuni avec la colonne nulle (+ mention) | formule E_λ(A) = Ker qui suit |
| 15 | R65 | exemples/V.tex | L3 p.24 | (I_3−A)Y = 0 | (−I_3−A)Y = 0 | matrice calculée ensuite |
| 16 | R65 | exemples/V.tex | L3 p.24 | −1 n'est pas valeur propre | −1 est valeur propre (+ mention) | dim E_(−1)(A) = 1 ensuite |
| 17 | R66 | corps/III.tex | L3 p.12 | λ id_E − u)(x) | (λ id_E − u)(x) (+ mention) | parenthèse manquante |
| 18 | R69 | preuves/III.tex | L4 p.4 | a_(n,n−1) | −a_(n,n−1) | matrice XI_n − A |
| 19 | R95 | preuves/III.tex | L4 p.5 | χ_u (quatre fois) | χ_A | l'énoncé porte sur la matrice |
| 20 | R96 | preuves/III.tex | L3 p.10 | + Σ (−1)^(i+n) a_(i,n) Δ_(i,n) | − Σ (…) | la colonne n de la matrice écrite par la source est −a_(i,n) |
| 21 | R97 | corps/III.tex | L6 p.7-8 | « admet n valeurs propres » (énoncé complété à la rédaction) | mention ajoutée après « comptées avec multiplicité » | exemple 12, p.8 |
| 22 | R100 | corps/III.tex | L4 p.5 | Q(α) ≠ 0 et P^(p)(α) ≠ 0 absents (complétés à la rédaction) | mention ajoutée | L5 p.3, L7 p.12 |
| 23 | R108 | preuves/III.tex | L3 p.11 | bloc X−λ | (X−λ)I_p | taille du bloc |
| 24 | R108 | preuves/III.tex | L3 p.11 | aux P premières colonnes | aux p premières colonnes | p = dim E_λ(u) |
| 25 | R110 | exemples/III.tex | L3 p.23 | m_(−1)=2, m_1=1 | m_1=2, m_(−1)=1 (+ mention) | χ = (X−1)²(X+1) |
| 26 | R131 | preuves/IV.tex | L3 p.23 | F et G sev de G | sev de E | F ⊕ G = E |
| 27 | R131 | preuves/IV.tex | L3 p.23 | x_G ∈ F | x_G ∈ G | définition de x_G |
| 28 | R131 | preuves/IV.tex | L3 p.23 | B_G = (…, g_(dim F)) | (…, g_n) | dim G = n − dim F |
| 29 | R143 | exemples/IV.tex | L3 p.25 | étape sans opération indiquée | C_2 ← C_2 + C_3 indiquée | colonnes de la matrice précédente |
| 30 | R153 | preuves/V.tex | L4 p.9 | P'^(−1)AP' | P'^(−1)A'P' | T = P'^(−1)A'P' |
| 31 | R157 | corps/V.tex | L3 p.17 | si χ_u est scindé (version matricielle) | χ_A (+ mention) | formule qui suit |
| 32 | R160 | corps/V.tex | L4 p.11 | racine triple : diagonale λ_1, λ_2, λ_2 | λ, λ, λ (+ mention) | la racine triple est λ |
| 33 | R164 | exemples/V.tex | L3 p.25 | base de ℝ³ | base de ℝ² | A est de taille 2 |
| 34 | R165 | corps/V.tex | L4 p.11 | plus petit entier p après une variable k (complété à la rédaction) | mention ajoutée | k/p incohérents dans la source |
| 35 | R174 | exemples/VI.tex | L3 p.26 | C1−2C2+C3=0, E_5=Vect(1,−2,1), P avec −2 | C1+2C2+C3=0, Vect(1,2,1), P avec 2 | colonnes de 5I_3−A |
| 36 | R174 | exemples/VI.tex | L3 p.26 | P^(−1) = ½(2,−1,1 ; −2,0,2 ; 1,1,−1) (trois fois), matrice intermédiaire fausse | ½(1,−1,1 ; −2,0,2 ; 1,1,−1) ; intermédiaire (−1,1,−1 ; 2,0,−2 ; −1,−1,1) avec 1/(−2) | inverse de P |
| 37 | R174 | exemples/VI.tex | L3 p.26 | 3e ligne de PD^k : 5^k,3^k,5^k | 3^k,3^k,5^k | 3e ligne de P : 1,1,1 |
| 38 | R174 | exemples/VI.tex | L3 p.26 | A^k : (1,1) 2×3+5^k ; (3,1) −3+5^k | 3^k+5^k ; 5^k−3^k (+ mention) | produit de P par D^k et P^(−1) ; A^0 = I_3, A^1 = A |
| 39 | R176 | exemples/VI.tex | L3 p.27 | dernière matrice inachevée, (3,3)=0 | matrice supprimée (+ mention) | la matrice précédente est complète |
| 40 | R177 | corps/VI.tex | L4 p.13 | « l'équation » non écrite (ajoutée à la rédaction) | mention ajoutée | relation de récurrence |
| 41 | R177 | preuves/VI.tex | L4 p.13 | A admet deux racines / une racine double | χ_A admet … | une matrice n'a pas de racines |
| 42 | R180 | preuves/VI.tex | L4 p.14 | λ_1,…,λ_n | λ_1,…,λ_p | matrice de taille p |
| 43 | R182 | preuves/VI.tex | L4 p.15 | P ∈ GL_n(𝕂), C_i ∈ ℝ | GL_n(ℂ), C_i ∈ ℂ | A ∈ M_n(ℂ) |
| 44 | R185 | corps/VI.tex | L4 p.16 | Y = (y, y', …) | (x, x', …) (+ mention) | l'inconnue est x |
| 45 | R186 | preuves/VI.tex | L4 p.17 | z(t) = (c_1t+c_2)e^(λt) | z_1(t) | équation en z_1 |
| 46 | R204 | preuves/VII.tex | L2 p.3 | (U,V) ∈ 𝕂[X] | 𝕂[X]² | couple |
| 47 | R205 | preuves/VII.tex | L1 p.8 | Soit x est vecteur propre | Soit x un vecteur propre | rédaction |
| 48 | R211 | preuves/VII.tex | L2 p.3 | (Q,R) ∈ 𝕂[X] | 𝕂[X]² | couple |
| 49 | R217 | preuves/VII.tex | L2 p.4 | (Q,R) ∈ 𝕂[X] | 𝕂[X]² | couple |
| 50 | R251 | corps/VIII.tex | L2 p.13 | ε_(i,1) | ε_(1,1) (+ mention) | légende de la même matrice |
| 51 | R170, R171 | preuves/V.tex, corps/V.tex | — | preuve de R170 (Annexe A, partie V) recopiée à l'identique dans la preuve de R171 (partie VII) | copie de la partie V retirée ; le renvoi de R170 pointe vers la preuve de R171 (`pr:R171`) | doublon (demande explicite ; pas une erreur de la source) |
| 52 | R65 | exemples/V.tex | L3 p.24 | 4 triple ⇒ A semblable à 4I_3 (« ou bien u = 4 id_E ») | 4 seule valeur propre ⇒ tr(A) = 12, or tr(A) = 7 (+ mention) | argument faux ; demande approuvée (relecture comparative) |
| 53 | R168 | corps/V.tex | — | « elle n'est pas diagonalisable » | « si n ⩾ 2, elle n'est pas diagonalisable » (+ mention) | faux pour n = 1 |
| 54 | R134 | corps/IV.tex | — | A ∈ M_n(𝕂) | avec n ⩾ 2 (+ mention) | faux pour n = 1 |
| 55 | R46, R241 | corps/II.tex, corps/VIII.tex | — | texte « Figure à extraire » imprimé | commentaire LaTeX au même endroit | rédaction (signalements FIGURE conservés) |
| 56 | R176 | exemples/VI.tex | — | « piste pas menée à son terme dans la source » | « On ne poursuit pas cette piste… » | mention de fabrication |
| 57 | R27, R45, R47 | corps/II.tex | — | « Certaines sources… » (contradictions non tranchées par le programme) | mêmes contenus sans mention des sources | mention de fabrication |
| 58 | R44 | corps/II.tex | — | χ, multiplicité, diagonalisable utilisés avant leur définition | annonce avec renvoi aux définitions R72, R104, R111 | lisibilité |
| 59 | R291 | preuves/III.tex | L9 p.12 | α = … − c_2 λ^(n−2) − c_(n−1) λ^(n−1) − λ^n | … − c_(n−2) λ^(n−2) − … | suite des indices et dernière colonne de la matrice |
| 60 | R293 | preuves/III.tex | L9 p.6 | A^⊤ = (matrice par blocs) | A^⊤ − λI_n = (…) | la phrase précédente annonce la forme de A^⊤ − λI_n |
| 61 | R333 | preuves/VII.tex | L9 p.34 | ((u−λ_1 id_E)∘⋯∘(u−λ_n id_E))(u) = 0 | (u−λ_1 id_E)∘⋯∘(u−λ_n id_E) = 0 | la composée est déjà un endomorphisme ; la ligne conclut χ_u(u) = 0 |
| 62 | R353 | corps/IX.tex | L10 p.2 | l'endomorphisme canoniquement | l'endomorphisme canoniquement associé (+ mention) | fin de la même remarque |
| 63 | R373 | corps/IX.tex | L10 p.19 | morphisme de (O_n(ℝ),×) sur (ℝ*,×) | de (O_n(ℝ),×) dans (ℝ*,×) (+ mention) | det vaut ±1 sur O_n(ℝ) (L10 p.4) |
| 64 | R411 | preuves/IX.tex | L10 p.22 | ce qui prouve (x ∣ (u*∘u)(y) − y) = 0, puis (u*∘u)(y) = y | ce qui, ceci valant pour tout x ∈ E, prouve (u*∘u)(y) = y | égalité écrite deux fois |
| 65 | R422 | preuves/IX.tex | L10 p.23 | Soit M = (a c ; b d) | Soit A = (a c ; b d) | la suite et l'énoncé nomment la matrice A |
| 66 | R436 | preuves/IX.tex | L10 p.25 | Mat_𝓑(u) (deux fois) | Mat_𝓑(u_Π) | 𝓑 est une base du plan Π, u_Π l'endomorphisme induit |
| 67 | R438 | preuves/IX.tex | L10 p.25 | (p,q,ℓ) = 1,2,0) | (p,q,ℓ) = (1,2,0) | parenthèse manquante |

## Signalées non corrigées

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| N1 | R114 | preuves/IV.tex | L7 p.11 | réciproque traitée pour le seul endomorphisme canoniquement associé à A | inchangé | la source ne donne pas l'argument général ; proposition : pour u de matrice A dans une base B, prendre pour Y_i les coordonnées dans B des vecteurs propres |

## Lignes sans modification à faire

- Passage non repris ou objet renommé dans le cours : R20 (Vect(x)), R26 (ψ, L4 p.3), R50 (n−1 vecteurs), R78, R79 (χ_u), R104 (virgule), R172 (GL_p), L7 p.12 (réflexion), L8 p.14 (théorème 3.15).
- Déjà juste dans le cours : R38 (« On établit »), R107 (χ_u, L4 p.6), R108 (proposition citée, L4 p.6), R182 (énoncé : C_i ∈ ℂ), R211 (énoncé : polynôme annulateur), R220 (hypothèse « χ_u scindé » dans le titre de la preuve).
- Relance L9/L10, déjà juste dans le cours : L9 p.11 (« ils n'ont pas », corps/III.tex), L9 p.35 (« tel que » absent), L10 p.6 (« canoniquement associé », corps/IX.tex).

## Retrait de la partie IX

La partie IX (« endo euclidien ») a été retirée pour un futur chapitre `isométries_espace_euclidien` : les lignes ci-dessus sur `IX.tex` ne concernent plus ce cours. R346 est passée en partie V.
