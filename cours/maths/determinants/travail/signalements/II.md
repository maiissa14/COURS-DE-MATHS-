# Signalements — partie II

## Erreurs de source (recopiées telles quelles)
ERREUR | R121 | exemples/II.tex | L3 p.12 | d2 = (C1↔C3) det(I3) = −det(I3) = −1 (signe moins absent au premier membre après l'échange) | d2 = −det(I3) = −1 | la ligne d1 porte le signe moins après l'échange
ERREUR | R141 | preuves/II.tex | L3 p.5 | det(λA) = … = λ det(C1, λC2, …, λCn) = λλ (preuve tronquée) | … = λ^n det(A) | énoncé de la propriété
ERREUR | R145 | exemples/II.tex | L3 p.12 | det(C_n) = −1 si n impair, 1 si n pair | det(C_n) = (−1)^(n(n−1)/2), selon n modulo 4 | annotation de la même page (cas n modulo 4)
ERREUR | R154 | preuves/II.tex | L3 p.6 | (i*) somme de k=1 à n (k=j non exclu) puis « = det(A) = Σ λ_k × 0 = det(A) » | somme sur k≠j, puis « = det(A) + Σ λ_k × 0 = det(A) » | énoncé (i*) p.5
ERREUR | R155 | preuves/II.tex | L4 p.7 | dernier membre det(C1, …, Cj+λCi, …, Cn) | det(C1, …, Cj, …, Cn) | énoncé de la transvection
ERREUR | R124 | preuves/II.tex | L5 p.8 | (−1)^(n+2) a_{n,2} det A_{1,2} | det A_{n,2} | formule de récurrence juste au-dessus
ERREUR | R124 | preuves/II.tex | L5 p.8 | det A = (−1)^(n+r) det A_{n,r} + (−1)^(n+s) det A_{n,s} (coefficients absents) | det A = (−1)^(n+r) a_{n,r} det A_{n,r} + (−1)^(n+s) a_{n,s} det A_{n,s}, avec a_{n,r} = a_{n,s} en facteur | formule de récurrence
ERREUR | R118 | corps/II.tex | L3 p.4 | « linéarité par rapport à la première ligne » (non reprise : énoncé rédigé pour la colonne j, selon la décision) | « première colonne » | les formules portent sur la première colonne

## Passages incomplets
- R175 : inverse, similitude et transposée complétés d'après la page 8 de L6 (ouverte en plus du passage). La preuve de transposée s'appuie sur la formule par permutations (partie V) ; φ = σ⁻¹ de la source renommé σ'.
- R121 : la correction traite aussi un déterminant d'ordre 4 (d4) absent de l'énoncé ; il est conservé.

## Énoncés complétés
- R161 (L3 p.7) : ajout de « A, B ∈ M_n(K) » et de la définition « équivalentes par colonnes » (suite finie d'opérations élémentaires) ; contexte de la section.
- R167 (L5 p.9) : ajout de A ∈ M_n(K), i ≠ j, λ ∈ K (λ ≠ 0 pour la dilatation) ; définition des matrices juste avant.
- R187 (L8 p.4) : ajout de A ∈ M_n(K) de colonnes C1, …, Cn et de l'équivalence quantifiée ; section « déterminant d'ordre n ».
- R192 (L4 p.8, L8 p.5) : A, B introduites et définition de « semblables » écrite ; contexte L1, L3.
- R198 (L8 p.5) : « réciproque fausse » développé en « même déterminant n'implique pas semblables ».
- R203 à R208 (L1 p.6, L3 p.8, L8 p.5) : ajout de A ∈ M_n(K) (et λ ∈ K, B la matrice obtenue) ; contexte.
- R112 : n ≥ 1 et det(a) = a pour n = 1 (décision D2, L5 p.7).
- R117, R118 : quantificateurs sur C'_j, λ, μ.
- R169 (L1 p.3) : la matrice de transvection T_{i,j,λ} est décrite en toutes lettres (coefficient (i,j) égal à λ), la notation n'étant pas définie dans le passage.

## Ajouts de rédaction
- R191 : la valeur det A = −9 vient du calcul de L3 p.12 (exemple 1.3.2). Dans ce calcul, l'étape C3 ← 3C3 + 2C2 multiplie le déterminant par 3 alors que la source écrit diag(−1, 3, 3) ; la valeur finale −9 est juste. À traiter si l'exemple 1.3.2 est repris ailleurs.
- R174 : « vecteur colonne non nul X » (la source omet « non nul »).
- R201 : « substitution » de L5 rendu par « transvection ».

## Changements de notation
Det → det (L2) ; A^T → A^⊤ ; f → φ ; matrices élémentaires E → Q (annoncé en II.C.2) ; matrice obtenue A' → B (L5) ; dans R124, matrices A', A'' → B, M ; colonnes de B et variables de R175 → C'_j et U_k ; base canonique B_n → B.

## Figures à extraire
FIGURE FAITE (TikZ) | latex/corps/II.tex | R166 | II.C.2 Matrices élémentaires | après la définition « Matrices des opérations élémentaires sur les colonnes » | L5 p.9 | Représentation des matrices élémentaires de transvection et d'échange

## Exercices sans correction écartés
- R211 (L5 p.12) : A, B, inverses, transposées, produits.

## Exercices dont le corrigé a été trouvé (ajouté en Annexe B)
- R147 (L5 p.9) : det(−I_n). Corrigé trouvé : L1 p.11.
- R148 (L5 p.9) : det(λA). Corrigé trouvé : L4 p.7.
- R164 (L5 p.9) : invariance par ajout d'une combinaison linéaire. Corrigé trouvé : L3 p.6.

## Hors programme
- Notions marquées (exclues noir sur blanc par un programme, ou qui en découlent) : R108, R114, R122, R124, R133, R171, R172, R173, R174, R175, R189, R200, R201.
