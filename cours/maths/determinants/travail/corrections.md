# Corrections — Déterminants

35 corrections appliquées, 3 signalements non corrigés. La mention « (corrigé par rapport à la source) » figure dans le cours pour R58, R70, R279, R284, R400, R446 et R452.

## Corrigées

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| 1 | R58 | corps/I.tex | L4 p.5 | « l'aire orientée du parallélépipède » | « le volume orienté du parallélépipède » | phrase suivante (parallélépipède « aplati ») et notation du volume |
| 2 | R70 | corps/I.tex | L4 p.5 | base de ℝ³ si et seulement si det(u, v) ≠ 0 | det(u, v, w) ≠ 0 | première phrase du même théorème |
| 3 | R21 | preuves/I.tex | L5 p.3 | det(u, v') = det (a 0 ; b d−(b/a)c) | det (a 0 ; c d−(b/a)c) | colonnes u = (a, c) et v' = (0, d−(b/a)c) |
| 4 | R41 | preuves/I.tex | L1 p.12 | φ(λA+μB), où B ne diffère de A que par la première colonne | φ de la matrice de première colonne λ(a,c)+μ(a′,c′), la seconde restant (b,d) | λA+μB multiplie aussi la seconde colonne par λ+μ ; la conclusion porte sur la linéarité par colonne |
| 5 | R78 | preuves/I.tex | L1 p.12 | φ(λA+μB), même écriture à l'ordre 3 | en notant M la matrice de première colonne λC₁+μC₁′ (autres colonnes de A), φ(M) | le calcul développé ne change que la première colonne |
| 6 | R67 | exemples/I.tex | L8 p.3 | « volume du parallélogramme » | « volume du parallélépipède » | trois vecteurs AB, AC, AD et un volume |
| 7 | R121 | exemples/II.tex | L3 p.12 | d2 = (C1↔C3) det(I3) = −det(I3) = −1 (signe moins absent au premier membre après l'échange) | d2 = −det(I3) = −1 | la ligne d1 porte le signe moins après l'échange |
| 8 | R141 | preuves/II.tex | L3 p.5 | det(λA) = … = λ det(C1, λC2, …, λCn) = λλ (preuve tronquée) | … = λ^n det(A) | énoncé de la propriété |
| 9 | R145 | exemples/II.tex | L3 p.12 | det(C_n) = −1 si n impair, 1 si n pair | det(C_n) = (−1)^(n(n−1)/2), selon n modulo 4 | annotation de la même page (cas n modulo 4) |
| 10 | R154 | preuves/II.tex | L3 p.6 | (i*) somme de k=1 à n (k=j non exclu) puis « = det(A) = Σ λ_k × 0 = det(A) » | somme sur k≠j (premier et dernier membres), puis « = det A + Σ_{k≠j} λ_k × 0 = det A » | énoncé (i*) p.5 |
| 11 | R155 | preuves/II.tex | L4 p.7 | dernier membre det(C1, …, Cj+λCi, …, Cn) | det(C1, …, Cj, …, Cn) | énoncé de la transvection |
| 12 | R124 | preuves/II.tex | L5 p.8 | (−1)^(n+2) a_{n,2} det A_{1,2} | det A_{n,2} | formule de récurrence juste au-dessus |
| 13 | R124 | preuves/II.tex | L5 p.8 | det A = (−1)^(n+r) det A_{n,r} + (−1)^(n+s) det A_{n,s} (coefficients absents) | det A = (−1)^(n+r) a_{n,r} det A_{n,r} + (−1)^(n+s) a_{n,s} det A_{n,s} ; conclusion : facteur a_{n,r} (car a_{n,r} = a_{n,s}) | formule de récurrence |
| 15 | R279 | methodes/III.tex | L2 p.6 | « triangulaire (ou triangulaire par blocs) son déterminant est le produit des coefficients diagonaux » | triangulaire par blocs : produit des déterminants des blocs diagonaux | L6 p.8, L7 p.4, L8 p.4 |
| 16 | R220 | preuves/III.tex | L3 p.6 | « elle devient : (1,0,…,0)ᵀ = a₁,₁ » | factoriser a₁,₁ : la première colonne devient (1,0,…,0)ᵀ | phrase précédente |
| 17 | R220 | preuves/III.tex | L3 p.6 | « C_j ← C_j − a_{i,j} × C₁ » | C_j ← C_j − a_{1,j} × C₁ | preuve L5 p.7 |
| 18 | R220 | preuves/III.tex | L3 p.6 | « a₁,₁×a₂,₂×…×a_{n−1},a_{n−1} [I_{n−1} … a_{n,n}] = a₁,₁×…×a_{n,n} = I_n = ∏ a_{i,i} » | a₁,₁…a_{n−1,n−1} det[I_{n−1}, 0 ; 0, a_{n,n}] = a₁,₁…a_{n,n} det I_n = ∏ a_{i,i} | dimensions et det I_n = 1 |
| 19 | R233 | preuves/III.tex | L6 p.8 | « = a₁…a_n » | a_{1,1}…a_{n,n} | ligne précédente |
| 20 | R244 | exemples/III.tex | L3 p.12 | après C₃ ← 3C₃+2C₂ : diag(−1,3,3) | diag(−1,3,9) avec un facteur 1/3 devant (résultat −9 inchangé) | l'opération multiplie la colonne par 3 |
| 21 | R245 | exemples/III.tex | L3 p.13 | « C₁ ← −(c/d) C₂ » | C₁ ← C₁ − (c/d) C₂ (λ = −c/d) | opération précédente C₁ ← C₁ + λC₂ |
| 22 | R245 | exemples/III.tex | L3 p.7, 13 | énoncé avec (a,b,c,d) ∈ ℝ⁴, conclusion sur ℂ⁴ | ℝ⁴ dans la conclusion, comme dans l'énoncé | énoncé de l'exemple 1.3.3 |
| 23 | R246 | exemples/III.tex | L4 p.10 | « −2×3××21×2/7 » | −2×3×21×2/7 | signe × doublé |
| 24 | R270 | exemples/III.tex | L3 p.13 | développement suivant C₂ : matrices (5 2 4 ; 0 1 0 ; 3 −1 3) et (0 1 0 ; 0 5 0 ; 3 −1 3) | matrices (5 2 4 ; 0 5 0 ; 3 −1 3) et (5 2 4 ; 0 1 0 ; 3 −1 3), puis 5·(5 4 ; 3 3) + 3·(5 4 ; 3 3) en déterminants, = 24 | énoncé de D₂ |
| 25 | R284 | methodes/III.tex | L3 p.8 | « un + en haut à droite » | en haut à gauche | légende « toujours un + pour le 1er coefficient (−1)^{1+1} » |
| 26 | R298 | exemples/III.tex | L2 p.9 | « ce qui n'était a priori difficilement imaginable » | « ce qui était a priori difficilement imaginable » | sens de la phrase |
| 28 | R309 | exemples/IV.tex | L3 p.14 | « alors M est inversible » | « alors Mat_{B0}(B) est inversible » | M n'est défini nulle part |
| 29 | R324 | exemples/IV.tex | L3 p.14 | « w = 2u·v » | « w = 2u − v » | coordonnées de u, v, w |
| 30 | R341 | exemples/IV.tex | L3 p.14 | « Mat_{B'}(E_{1,1}) » | « Mat_{B0}(E_{1,1}) » | la base choisie est B0, B' n'est pas définie |
| 31 | R348 | preuves/IV.tex | L3 p.11 | « det(Mat_B(f) × det(Mat_B(g)) » | « det(Mat_B(f)) × det(Mat_B(g)) » | parenthèse mal placée |
| 33 | R390 | preuves/V.tex | L6 p.2 | « λ_{k+1}, …, λ ∈ K » | « λ_{k+1}, …, λ_n ∈ K » | la même liste est écrite avec λ_n au point (ii) |
| 34 | R390 | preuves/V.tex | L6 p.2 | « caractère alternée » | « caractère alterné » | accord ; « Caractère alterné » en L6 p.5 |
| 35 | R400 | corps/V.tex | L6 p.5 | « une forme n-alternée » | « une forme n-linéaire alternée » | titre et commentaire du même théorème |
| 36 | R446 | corps/VI.tex | L5 p.19 | « pour 1 ⩽ j ⩽ n » | « pour 1 ⩽ j ⩽ p » | les vecteurs sont v₁, …, v_p |
| 37 | R450 | preuves/VI.tex | L6 p.11 | « P ∈ GL_n(ℂ) » | « P ∈ GL_n(𝕂) » | A et B sont dans M_n(𝕂), semblables dans M_n(𝕂) |
| 38 | R452 | exemples/VI.tex | L6 p.12 | « sp(J) = {0, n} » sans condition sur n | ajouter « pour n ⩾ 2 » (si n = 1, sp(J) = {1}) | χ_J = X^{n−1}(X − n) |

## Signalées non corrigées

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| 14 | R118 | corps/II.tex | L3 p.4 | « linéarité par rapport à la première ligne » (non reprise : énoncé rédigé pour la colonne j, selon la décision) | « première colonne » | rien à corriger : la phrase de la source n'est pas reprise dans le cours |
| 27 | R256 | corps/III.tex (figure) | L3 p.8 | ligne i de la matrice : a_{i,1}, a_{i,j}, a_{i,1} | a_{i,1}, a_{i,j}, a_{i,n} | la figure n'est pas encore extraite (texte « Figure à extraire » seul) ; à corriger lors de l'extraction |
| 32 | R354 | corps/IV.tex | L4 p.11 | « f ∈ GL(E) est un automorphisme si et seulement si… » | « f ∈ L(E) » | rien à corriger : le cours écrit déjà « f ∈ L(E) » |
