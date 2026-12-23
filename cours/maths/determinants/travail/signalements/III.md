# Signalements — partie III

## Contradictions
- C1 (R254, R255) : sens du mot « mineur ». Les deux définitions sont gardées avec une mise en garde ; programme silencieux ; version majoritaire (déterminant extrait seul) utilisée partout.
- C2 (R230, R231, R279) : L2 p.6 donne pour une matrice triangulaire par blocs le produit des coefficients diagonaux. Phrase recopiée dans la méthode R279 (voir ERREUR), suivie d'un renvoi au théorème correct.

## Erreurs et incohérences des sources (recopiées telles quelles)
ERREUR | R279 | methodes/III.tex | L2 p.6 | « triangulaire (ou triangulaire par blocs) son déterminant est le produit des coefficients diagonaux » | triangulaire par blocs : produit des déterminants des blocs diagonaux | L6 p.8, L7 p.4, L8 p.4
ERREUR | R220 | preuves/III.tex | L3 p.6 | « elle devient : (1,0,…,0)ᵀ = a₁,₁ » | factoriser a₁,₁ : la première colonne devient (1,0,…,0)ᵀ | phrase précédente
ERREUR | R220 | preuves/III.tex | L3 p.6 | « C_j ← C_j − a_{i,j} × C₁ » | C_j ← C_j − a_{1,j} × C₁ | preuve L5 p.7
ERREUR | R220 | preuves/III.tex | L3 p.6 | « a₁,₁×a₂,₂×…×a_{n−1},a_{n−1} [I_{n−1} … a_{n,n}] = a₁,₁×…×a_{n,n} = I_n = ∏ a_{i,i} » | a₁,₁…a_{n−1,n−1} det[I_{n−1}, 0 ; 0, a_{n,n}] = a₁,₁…a_{n,n} det I_n = ∏ a_{i,i} | dimensions et det I_n = 1
ERREUR | R233 | preuves/III.tex | L6 p.8 | « = a₁…a_n » | a_{1,1}…a_{n,n} | ligne précédente
ERREUR | R244 | exemples/III.tex | L3 p.12 | après C₃ ← 3C₃+2C₂ : diag(−1,3,3) | diag(−1,3,9) avec un facteur 1/3 devant (résultat −9 inchangé) | l'opération multiplie la colonne par 3
ERREUR | R245 | exemples/III.tex | L3 p.13 | « C₁ ← −(c/d) C₂ » | C₁ ← C₁ − (c/d) C₂ (λ = −c/d) | opération précédente C₁ ← C₁ + λC₂
ERREUR | R245 | exemples/III.tex | L3 p.7, 13 | énoncé avec (a,b,c,d) ∈ ℝ⁴, conclusion sur ℂ⁴ | même ensemble dans les deux | énoncé de l'exemple 1.3.3
ERREUR | R246 | exemples/III.tex | L4 p.10 | « −2×3××21×2/7 » | −2×3×21×2/7 | signe × doublé
ERREUR | R270 | exemples/III.tex | L3 p.13 | développement suivant C₂ : matrices (5 2 4 ; 0 1 0 ; 3 −1 3) et (0 1 0 ; 0 5 0 ; 3 −1 3) | (5 2 4 ; 0 5 0 ; 3 −1 3) et (5 2 4 ; 0 1 0 ; 3 −1 3), et lignes suivantes à reprendre (résultat 24 inchangé) | énoncé de D₂
ERREUR | R284 | methodes/III.tex | L3 p.8 | « un + en haut à droite » | en haut à gauche | légende « toujours un + pour le 1er coefficient (−1)^{1+1} »
ERREUR | R298 | exemples/III.tex | L2 p.9 | « ce qui n'était a priori difficilement imaginable » | « ce qui était a priori difficilement imaginable » | sens de la phrase
ERREUR | R256 | corps/III.tex (figure) | L3 p.8 | ligne i de la matrice : a_{i,1}, a_{i,j}, a_{i,1} | a_{i,1}, a_{i,j}, a_{i,n} | lignes 1 et n ; à corriger lors de l'extraction de la figure

## Énoncés complétés
- R212 (L3 p.4, L5 p.6) : ajout de n ≥ 1 et λ_k ∈ 𝕂 ; cadre des sources.
- R214, R216 (L1 p.7) : ajout de A ∈ M_n(𝕂), bloc d'ordre n−1, coefficients * quelconques, n ≥ 2 (hypothèse de la section).
- R218 : ajout de n ≥ 1 et A ∈ M_n(𝕂) (D2).
- R230 (L6 p.8, L7 p.4) : ajout de r ≥ 1, p_i ≥ 1, blocs quelconques hors diagonale.
- R231 (L8 p.4) : n, p ≥ 1 ; cadre de la source.
- R254, R255, R263, R264 : ajout de n ≥ 2 (hypothèse de L1 p.7).
- R301 (L6 p.12, présenté en exemple) : énoncé en propriété avec la formule produit et la condition d'inversibilité ; corps ℂ de la source écrit 𝕂.

## Exemples sans correction (ou sans détail)
- Réponse seule : R250, R276.
- R294 (L3 p.13) : calcul sans énoncé, inachevé, avec seulement le résultat annoté −abc(a+b+c).
- R290 (L3 p.14) : le 2e déterminant est en partie vide dans la source ; complété tel que transcrit dans le passage.

## Figures à extraire
FIGURE FAITE (TikZ) | corps/III.tex | R256 | III.B.1 | après la notation Δ_{i,j} (R253) | L3 p.8 | ligne i et colonne j barrées
FIGURE FAITE (TikZ) | corps/III.tex | R257 | III.B.1 | après la figure R256 | L5 p.13 | matrice avec ligne i et colonne j grisées
FIGURE FAITE (TikZ) | corps/III.tex | R259 | III.B.1 | après le renvoi à la méthode des signes (R258) | L3 p.8 | tableau des signes avec « toujours un + »

## Changements de notation
- Mineurs et cofacteurs : Δ_{i,j} (déterminant extrait), γ_{i,j} (cofacteur, au lieu de C_{ij} de L5) ; formules de L2 réécrites avec ces notations.
- Blocs : A₁, A₂ et bloc hors diagonale U (au lieu de A, B, C, X et M des sources) ; applications φ₁, φ₂ (au lieu de φ, ψ de L6). La mise en garde R235 garde les blocs A, B, C, D de L7.
- Déterminant nommé D ou D_n (au lieu de Δ, Δ_n, u_n) ; D' pour le second déterminant de R270.
- Preuves : base canonique e_i (au lieu de E_i), δ_{i,j} (au lieu de D_{i,j} de L1), coefficients μ_k du polynôme de R303 (au lieu de a_k).
- Matrices élémentaires Q_i (au lieu de E_i de L5), annoncé dans la méthode R240.
- Ordre 2 de L1 (a c ; b d) ramené à (a b ; c d) dans R282.

## Remarques pour le contrôle
- Aucune page manquante : aucune source hors du passage n'a été ouverte.
- Renvois vers d'autres parties écrits en texte (II.A.2, II.A.4, II.C.1, partie V).
- R241 : précision « avec λ ≠ 0 » ajoutée pour la multiplication par λ (D4).

## Exercices sans correction écartés
- R251 (L8 p.4) : déterminant numérique d'ordre 4.
- R262 (L5 p.15) : mineurs, cofacteurs, inverse de A et B.
- R277 (L5 p.16) : deux déterminants par développement.
- R278 (L8 p.5) : ordre 4 et antidiagonal (a_1…a_n).
- R293 (L8 p.5) : ordre 5, a sur la diagonale, b ailleurs.

## Exercices dont le corrigé a été trouvé (ajouté en Annexe B)
- R229 (L5 p.16) : déterminant triangulaire par développement. Corrigé trouvé : L4 p.9-10.

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R248 (L5 p.12) : quatre déterminants par triangulation.

## Hors programme
- Notions marquées (exclues noir sur blanc par un programme, ou qui en découlent) : R223, R233.
