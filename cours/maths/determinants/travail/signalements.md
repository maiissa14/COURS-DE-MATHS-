# Signalements : determinants

## Partie I

# Signalements — partie I

## Contradictions
Aucune contradiction Cn dans la partie I.

## Erreurs de source (recopiées telles quelles dans le cours)
ERREUR | R58 | corps/I.tex | L4 p.5 | « l'aire orientée du parallélépipède » | « le volume orienté du parallélépipède » | phrase suivante (parallélépipède « aplati ») et notation du volume
ERREUR | R70 | corps/I.tex | L4 p.5 | base de ℝ³ si et seulement si det(u, v) ≠ 0 | det(u, v, w) ≠ 0 | première phrase du même théorème
ERREUR | R21 | preuves/I.tex | L5 p.3 | det(u, v') = det (a 0 ; b d−(b/a)c) | det (a 0 ; c d−(b/a)c) | colonnes u = (a, c) et v' = (0, d−(b/a)c)
ERREUR | R41 | preuves/I.tex | L1 p.12 | φ(λA+μB), où B ne diffère de A que par la première colonne | φ de la matrice de première colonne λ(a,c)+μ(a′,c′), la seconde restant (b,d) | λA+μB multiplie aussi la seconde colonne par λ+μ ; la conclusion porte sur la linéarité par colonne
ERREUR | R78 | preuves/I.tex | L1 p.12 | φ(λA+μB), même écriture à l'ordre 3 | φ de la matrice de première colonne λC₁+μC₁′, les autres colonnes inchangées | le calcul développé ne change que la première colonne
ERREUR | R67 | exemples/I.tex | L8 p.3 | « volume du parallélogramme » | « volume du parallélépipède » | trois vecteurs AB, AC, AD et un volume

## Points à vérifier
- R21 (L5 p.3) : la preuve ne traite que le cas a ≠ 0 (le cas a = 0 manque) ; dimension 3 « de façon analogue ». Recopiée telle quelle.
- R86 (L1 p.4) : le renvoi interne « formule de la proposition 3 » est remplacé par la référence à la formule à six termes.
- R58 : la source note le volume algébrique par une lettre surlignée ; le cours l'écrit en toutes lettres.

## Énoncés complétés
- R17 | L4 p.2, L7 p.1 | ajout : « Soient u et v deux vecteurs du plan » | cadre de la définition du déterminant.
- R59 | L4 p.5, L7 p.2 | ajout : « Soient u, v, w trois vecteurs de l'espace » ; lien explicite entre volume nul et det nul | phrases voisines des deux sources.
- R69 | L4 p.5, L7 p.2 | ajout : application (u,v,w) ↦ det(u,v,w) sur les vecteurs de l'espace | contexte.
- R44 | L4 p.4 | ajout : a, b, c, d ∈ 𝕂 | définition de la matrice d'ordre 2.
- R98 | L6 p.1 | ajout : B base du plan (resp. de l'espace), quantification des vecteurs | construction de L6.
- R100, R101 | L6 p.1 | ajout : B base du plan (resp. de l'espace) | idem.
- R102 | L6 p.1 | ajout : B base directe | les unités d'aire et de volume de L6 sont des bases directes.
- R35, R70 | L2 p.4 | ajout : B base canonique et quantification des vecteurs | L2 p.4.
- R52 | L3 p.13 | la correction cite « exemple 1.3.3 » : seule la conclusion est reprise.

## Changements de notation
- Vecteurs v₁, v₂, v₃ (L5), x₁, x₂, x₃ (L2), u, v, w (L4, L6) : u⃗, v⃗, w⃗.
- Disposition (a c ; b d) de L1 ramenée à (a b ; c d).
- Base (i, j, k) notée (ı⃗, ȷ⃗, k⃗) ; angle φ de L4 noté α ; application f de L1 notée φ ; matrice A′ notée B.
- Lettres a…i de L8 (ordre 3) remplacées par a_{i,j}.

## Figures à extraire
FIGURE | corps/I.tex | R2 | I.A.1 | encadré « Un peu d'histoire » | L2 p.1 | Portrait d'Alexandre Vandermonde (non faite : portrait, impossible en TikZ)
FIGURE | corps/I.tex | R4 | I.A.1 | encadré « Note historique » | L4 p.1 | Portrait de Jérôme Cardan (non faite : portrait, impossible en TikZ)
FIGURE FAITE (TikZ) | corps/I.tex | R22 | I.B.2 | énoncé « Aire algébrique du parallélogramme » | L4 p.2 | Parallélogramme et hauteur $h$, avec $\sin\theta=h/\|\vec u\|$
FIGURE FAITE (TikZ) | corps/I.tex | R23 | I.B.2 | énoncé « Aire algébrique du parallélogramme » | L2 p.4 | Parallélogrammes d'aires algébriques $+\mathcal A$ et $-\mathcal A$
FIGURE FAITE (TikZ) | corps/I.tex | R24 | I.B.2 | énoncé « Aire algébrique du parallélogramme » | L7 p.1 | Parallélogramme engendré par $\vec u$ et $\vec v$
FIGURE FAITE (TikZ) | corps/I.tex | R25 | I.B.2 | énoncé « Aire géométrique du parallélogramme » | L8 p.2 | Aire du parallélogramme dans un repère : valeur absolue du déterminant
FIGURE FAITE (TikZ) | corps/I.tex | R26 | I.B.2 | énoncé « Aire géométrique du parallélogramme » | L5 p.2 | Parallélogramme engendré par deux vecteurs dans un repère
FIGURE FAITE (TikZ) | corps/I.tex | R42 | I.B.5 | énoncé « Déterminant d'une matrice d'ordre 2 » | L5 p.1 | Diagonales d'une matrice d'ordre 2
FIGURE FAITE (TikZ) | corps/I.tex | R64 | I.C.2 | énoncé « Parallélépipède défini par trois vecteurs » | L5 p.3 | Parallélépipède engendré par $\vec u,\vec v,\vec w$
FIGURE FAITE (TikZ) | corps/I.tex | R62 | I.C.2 | énoncé « Volume algébrique du parallélépipède » | L4 p.5 | Parallélépipède avec normale $\vec n$, hauteur $h$ et angle $\alpha$, $\cos\alpha=h/\|\vec w\|$
FIGURE FAITE (TikZ) | corps/I.tex | R63 | I.C.2 | énoncé « Volume algébrique du parallélépipède » | L2 p.4 | Parallélépipède de volume algébrique positif
FIGURE FAITE (TikZ) | corps/I.tex | R65 | I.C.2 | énoncé « Volume algébrique du parallélépipède » | L7 p.2 | Parallélépipède engendré par $\vec u,\vec v,\vec w$
FIGURE FAITE (TikZ) | corps/I.tex | R66 | I.C.2 | énoncé « Volume géométrique du parallélépipède » | L8 p.3 | Volume du parallélépipède : valeur absolue du déterminant
FIGURE FAITE (TikZ) | corps/I.tex | R92 | I.D.1 | énoncé « Unité d'aire orientée, unité de volume orienté » | L6 p.1 | Unités d'aire et de volume orientés
FIGURE FAITE (TikZ) | preuves/I.tex | R27 | Annexe A, partie I | preuve de la propriété « Aire géométrique » (R20), après la phrase « …la matrice $\begin{pmatrix}a&0\\0&d\end{pmatrix}$ vaut $ad$. » | L5 p.3 | Rectangle de côtés $a$ et $d$ dans un repère
FIGURE FAITE (TikZ) | preuves/I.tex | R28 | Annexe A, partie I | preuve de la propriété « Aire géométrique » (R20), après la phrase « …ngle et qu'on l'avait collé à la place d'un autre triangle). » | L5 p.3 | Transformation d'un parallélogramme en un parallélogramme de même aire
FIGURE FAITE (TikZ) | preuves/I.tex | R29 | Annexe A, partie I | preuve de la propriété « Aire géométrique » (R20), après la phrase « …a&0\\0&d-\frac bac\end{pmatrix}=ad-bc=\det(\vec u,\vec v).\] » | L5 p.4 | Parallélogramme ramené à un rectangle
FIGURE FAITE (TikZ) | exemples/I.tex | R83 | Annexe B, partie I | exemple « Calcul par la règle de Sarrus » | L5 p.2 | Règle de Sarrus appliquée à l'exemple, diagonales tracées
FIGURE FAITE (TikZ) | exemples/I.tex | R96 | Annexe B, partie I | exemple « Aires orientées de quatre parallélogrammes » | L6 p.6 | Quatre parallélogrammes quadrillés et leurs déterminants
FIGURE FAITE (TikZ) | exemples/I.tex | R103 | Annexe B, partie I | exemple « Calculs d'aires et de volumes orientés » | L6 p.1 | Trois dessins illustrant la multilinéarité
FIGURE FAITE (TikZ) | methodes/I.tex | R81 | I.C.5 (Annexe C) | méthode « règle de Sarrus » | L1 p.4 | Schéma de la règle de Sarrus, lignes recopiées
FIGURE FAITE (TikZ) | methodes/I.tex | R82 | I.C.5 (Annexe C) | méthode « règle de Sarrus » | L5 p.2 | Schéma de la règle de Sarrus, colonnes recopiées

## Exercices sans correction écartés
- R31 (L8 p.2) : aire et angle orienté.
- R32 (L5 p.4) : aire du parallélogramme (7,3), (1,4).
- R53 (L5 p.4) : déterminants, matrices numériques 2×2.
- R67 (L8 p.3) : volume et distance d'un point à un plan.
- R68 (L5 p.4) : volume d'un parallélépipède.
- R89 (L5 p.4) : déterminants, matrices d'ordre 3.

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R54 (L5 p.4) : déterminants, matrices littérales 2×2.

## Hors programme
- Notions marquées (exclues noir sur blanc par un programme, ou qui en découlent) : R99.

## Partie II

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

## Partie III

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

## Partie IV

# Signalements — partie IV

## Erreurs et incohérences (recopiées telles quelles)
ERREUR | R309 | exemples/IV.tex | L3 p.14 | « alors M est inversible » | « alors Mat_{B0}(B) est inversible » | M n'est défini nulle part
ERREUR | R324 | exemples/IV.tex | L3 p.14 | « w = 2u·v » | « w = 2u − v » | coordonnées de u, v, w
ERREUR | R341 | exemples/IV.tex | L3 p.14 | « Mat_{B'}(E_{1,1}) » | « Mat_{B0}(E_{1,1}) » | la base choisie est B0, B' n'est pas définie
ERREUR | R348 | preuves/IV.tex | L3 p.11 | « det(Mat_B(f) × det(Mat_B(g)) » | « det(Mat_B(f)) × det(Mat_B(g)) » | parenthèse mal placée
ERREUR | R354 | corps/IV.tex | L4 p.11 | « f ∈ GL(E) est un automorphisme si et seulement si… » | « f ∈ L(E) » | la fusion reprend déjà « f ∈ L(E) » (L1, L3, L7) : rien à corriger dans le cours

## Énoncés complétés
- R311 (L1 p.9, L3 p.9) : ajout de « (u1,…,un) ∈ E^n, i ∈ ⟦1,n⟧, scalaires λj, j ≠ i » et de la formule de remplacement. Justification : cadre de la définition du déterminant d'une famille.
- R312 (L3 p.9) : ajout de E^n et « les autres vecteurs étant fixés ». Justification : sens de la linéarité par rapport à chaque vecteur.
- R313 (L3 p.9) : ajout de « i ≠ j ». Justification : « deux vecteurs » distincts par leur rang.
- R314 (L3 p.9) : ajout de « i ≠ j » et du cadre. Justification : échange de deux vecteurs.
- R315, R354, R355 (L2 p.5) : la matrice A, non introduite dans L2, n'est pas reprise ici ; l'énoncé porte sur la famille ou sur f, avec leur cadre.
- R360 (L7 p.6) : mise sous la forme « les assertions suivantes sont équivalentes ».

## Figures
FIGURE FAITE (TikZ) | exemples/IV.tex | R365 | IV.B.4 | Annexe B, sous le titre « Un parallélogramme et son image », avant l'exemple R366 | L6 p.12 | quadrillages montrant le parallélogramme engendré par deux vecteurs et son image par un endomorphisme

## Changements de notation
- Base canonique notée B0 (B2 dans L6).
- Endomorphismes notés f, g (φ, ψ dans L3 ; u, v dans L6) ; seconde matrice B (A' dans L3).
- R366 : les deux vecteurs x, y de L6 sont notés u1, u2.
- R327 : la famille H de L8 est notée F.
- R328, R362, R363 : P désigne un polynôme (ailleurs, matrice de passage).
- R362 : le déterminant d'ordre n+1 noté Δ dans L2 est noté D.

## Autres remarques
- Les renvois des sources vers leurs propres pages ou chapitres (L1 p.15, L5 p.18) sont remplacés par le nom du résultat.
- R364 : la phrase sur le facteur det(f) résume le texte de L6 p.12.
- À vérifier au contrôle : la preuve de la caractérisation des bases de L6 p.6 (par la formule de changement de base) ne figure dans aucune ligne de la partie IV. Elle doit se trouver dans les lignes de la partie V.
- Passages illisibles : aucun. Aucune page hors du passage n'a été ouverte.

## Exercices sans correction écartés
- R310 (L8 p.6) : base de R² et déterminant.
- R326 (L5 p.21) : base selon a, b.
- R327 (L8 p.4) : engendrer R³ selon m.
- R328 (L8 p.7) : compléter une base de R_2[X].
- R363 (L8 p.7) : automorphisme de R_3[X].

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R325 (L5 p.17-18) : base selon a, b : « exercice » final non corrigé.

## Hors programme
- Notions marquées (exclues noir sur blanc par un programme, ou qui en découlent) : R359.

## Partie V

# Signalements — partie V

## Vérifications
- Preuve de la caractérisation des bases (L6 p.6) : présente dans les passages de la partie V, rédigée dans preuves/V.tex (R415). Aucune page ouverte dans les sources.

## Erreurs de source (recopiées telles quelles)
ERREUR | R390 | preuves/V.tex | L6 p.2 | « λ_{k+1}, …, λ ∈ K » | « λ_{k+1}, …, λ_n ∈ K » | la même liste est écrite avec λ_n au point (ii)
ERREUR | R390 | preuves/V.tex | L6 p.2 | « caractère alternée » | « caractère alterné » | accord ; « Caractère alterné » en L6 p.5
ERREUR | R400 | corps/V.tex | L6 p.5 | « une forme n-alternée » | « une forme n-linéaire alternée » | titre et commentaire du même théorème

## Énoncés complétés
- R369 (L6 p.3) : définition isolée avec « n ∈ ℕ* » ; notation tirée du texte de la même page.
- R370, R376 (L6 p.3, L7 p.2) : ajout de « Soit n ∈ ℕ* » et « pour tout σ » (cadre implicite).
- R375 (L7 p.2) : « pour tout σ ∈ 𝔖_n » ajouté.
- R383 (L6 p.2) : cadre « φ application n-linéaire » repris de la définition précédente.
- R387 à R389 (L6 p.2) : un théorème en trois points séparé en trois propriétés, hypothèses répétées.
- R394 (L6 p.3-4) : énoncé formé à partir de la formule finale du calcul, hypothèses reprises du début du calcul.
- R397, R398 (L6 p.5, L7 p.3) : définition et propriété séparées ; unicité reprise de L7.
- R407 (L6 p.7, L8 p.6) : ajout de la dépendance en la base (remarque de L8).
- R413, R414 (L6 p.6, L7 p.3) : hypothèses réparties entre le théorème et le corollaire ; « det_B(F) ≠ 0 » déduit de la preuve.

## Autres points
- R399 : la multilinéarité n'est pas démontrée dans la source (laissée au lecteur) ; corps supposé de caractéristique différente de 2.
- R415 : la preuve couvre aussi la caractérisation des bases, dont l'énoncé n'est pas une ligne de la partie V (pas de renvoi depuis le corps de V pour ce point).
- R400, R401 : « f » renommée φ ; R401 renvoie à la propriété R394.
- L6 p.6, figure des quatre parallélogrammes et paragraphe sur l'aire orientée avec la base canonique de ℝ² : aucune ligne de la partie V ne les couvre ; non insérés. À vérifier par l'agent de contrôle.
- L6 p.11, phrase sur le polynôme caractéristique (MPSI) et théorème qui suit : hors des lignes de la partie V (voir partie VI).

## Changements de notation
- S_n → 𝔖_n ; forme f → φ ; vecteurs x_i → u_i ; familles 𝒳 → ℱ ; vecteurs x, y, z et coordonnées (R403, R404) → u_1, u_2, u_3 et a_{i,j}.
- Éléments d'un cycle x_i → c_i ; ensemble des paires 𝒫 → 𝔓 ; application μ_σ → m_σ ; indices {u,v} → {r,s} ; permutation θ → ρ ; b_{i,j} → δ_{i,j} ; algèbre A → 𝔄.

## Figures
Aucune figure insérée.

## Hors programme
- Notions marquées (exclues noir sur blanc par un programme, ou qui en découlent) : R369, R370, R371, R372, R373, R374, R375, R376, R377, R378, R379, R380, R381, R382, R383, R384, R385, R386, R387, R388, R389, R390, R391, R392, R393, R394, R395, R396, R397, R398, R399, R400, R401, R402, R404, R405, R406, R408, R409, R410, R412, R413, R414, R415, R416, R419.

## Partie VI

# Signalements — partie VI

Lignes traitées : R421 à R456 (36). Aucune figure à extraire.

## Erreurs de source (recopiées telles quelles)
ERREUR | R446 | corps/VI.tex | L5 p.19 | « pour 1 ⩽ j ⩽ n » | « pour 1 ⩽ j ⩽ p » | les vecteurs sont v₁, …, v_p
ERREUR | R450 | preuves/VI.tex | L6 p.11 | « P ∈ GL_n(ℂ) » | « P ∈ GL_n(𝕂) » | A et B sont dans M_n(𝕂), semblables dans M_n(𝕂)
ERREUR | R452 | exemples/VI.tex | L6 p.12 | « sp(J) = {0, n} » sans condition sur n | ajouter « pour n ⩾ 2 » (si n = 1, sp(J) = {1}) | χ_J = X^{n−1}(X − n)

## Énoncés complétés
- R421 (L5 p.15, L6 p.10, L7 p.5) : cadre n ∈ ℕ*, rappel du cofacteur et du mineur. Contexte des trois sources.
- R432, R433 (L5 p.16) : n ∈ ℕ*, b_i ∈ 𝕂 ; existence et unicité de la solution écrites dans la conclusion. La preuve les donne.
- R438 (L5 p.18) : 1 ⩽ k ⩽ min(n, p) au lieu de « k inférieur à n et à p ».
- R440 (L5 p.18) : ajout de « matrice non nulle » (sinon aucun mineur non nul n'existe).
- R446 (L5 p.19) : ajout de 1 ⩽ p.
- R455 (L6 p.13) : ajout de n ⩾ 1 (dimension non nulle, comme dans la définition du déterminant d'un endomorphisme sur la même page).

## Exemples sans correction détaillée
- R422 (L6 p.10) : résultat seul.

## Démonstrations
- R440 : la source annonce la preuve dans sa section 5.6, qui ne traite explicitement que l'indépendance de p vecteurs (R446). La déduction du théorème sur le rang n'est pas rédigée. Renvoi vers R447.
- R449 et R455 : pour R455, la source ne démontre que l'indépendance de la base (point (i)).

## Changements de notation et adaptations
- com(A), γ_{i,j}, Δ_{i,j} à la place de C, C_{ij}, Δ_{ij}(A), Ã ; B à la place de A′ (R427).
- VI.B : Y et A^(j) ; VI.C : matrice M ; VI.D : colonne V ; endomorphisme f au lieu de u.
- R431 : disposition (a b ; c d) (formule de L7 p.6) au lieu de (a c ; b d) de L6 p.11.
- R448 : « pas au programme de MPSI » écrit « pas au programme de première année ».
- R447 : « conséquence du théorème 7 » remplacé par « caractérisation des bases par le déterminant » (partie IV).

## Exercices sans correction écartés
- R437 (L5 p.20) : système à paramètre t.
- R445 (L5 p.21) : rang selon a, b.

## Exercices dont le corrigé a été trouvé (ajouté en Annexe B)
- R454 (L7 p.6) : polynôme caractéristique de la matrice compagnon. Corrigé trouvé : L4 p.8-9 du chapitre réduction des endomorphismes.

## Hors programme
- Notions marquées (exclues noir sur blanc par un programme, ou qui en découlent) : R421, R422, R423, R424, R425, R426, R427, R428, R429, R430, R431, R432, R433, R434, R435, R436.

## Partie conversion

# Signalements de conversion — Déterminants

## Pages illisibles
Aucune. Aucune balise de page manquante (98 pages sur 98).

## Pages relues en image
Les 98 pages (L1 à L8) ont été relues et transcrites à partir de l'image.

## Incohérences des sources (recopiées telles quelles, non corrigées)
- L3 p.12, ex. 1.1.3 : « det(C_n) = 1 si n = 2K, −1 si n = 2K+1 », incompatible avec det(C_2) = −1 et avec l'annotation det(D_n) de la même page.
- L3 p.13 : un déterminant 4×4 sans numéro d'exemple, dont le calcul est laissé inachevé ; « Exemple 1.3.2 » traite en fait l'exemple 1.3.3.
- L3 p.6 : dans la démonstration du déterminant triangulaire, « = I_n = produit des a_ii ».
- L2 p.9 : « ce qui n'était a priori difficilement imaginable ».
- L4 p.2 : « La plan euclidien » ; L4 p.3 : « taile ».
- L4 p.5, théorème 6 : « (u,v,w) base ssi det(u,v) ≠ 0 » (w manque).
- L4 p.10 : produit final écrit « −2 × 3 × ×21 × 2/7 = −36 ».
- L5 p.5 et p.9 : position (j,i) indiquée dans le texte pour la matrice de transvection.
- L5 p.8 : « det A_{1,2} » là où A_{n,2} est attendu.
- L5 p.19 : « 1 ≤ j ≤ n » pour p vecteurs.
- L8 p.3, exercice 2 : « volume du parallélogramme » (au lieu de parallélépipède).

## Figures (28)
- L1 p.4 : schéma de la règle de Sarrus : deux premières lignes recopiées sous la matrice, diagonales tracées avec signes + et −
- L2 p.1 : portrait d'Alexandre Vandermonde
- L2 p.4 : deux parallélogrammes engendrés par x1 et x2, d'angle θ, d'aires algébriques +A et −A
- L2 p.4 : parallélépipède engendré par x1, x2, x3, de volume algébrique +V
- L3 p.1 : page de couverture unie rose avec une bande verticale plus foncée, sans texte
- L3 p.8 : déterminant des coefficients de A dans lequel la ligne i et la colonne j sont barrées par des flèches légendées « Ligne i enlevée » et « Colonne j enlevée »
- L3 p.8 : flèche vers le premier signe du tableau, légendée « Toujours un + pour le 1er coefficient : $(-1)^{1+1}$ »
- L3 p.15 : page de papier quadrillé vierge, sans texte
- L4 p.1 : portrait gravé de Jérôme Cardan
- L4 p.1 : tampon rond « PTSI - PT … CAEN » avec un navire
- L4 p.2 : deux parallélogrammes engendrés par u et v, angle θ et hauteur h, avec sin θ = h/‖u‖ et [u,v] = ‖u‖h = A
- L4 p.5 : parallélépipède engendré par u, v, w, avec hauteur h, angle φ et cos φ = h/‖w‖
- L5 p.1 : diagonales colorées sur une matrice 2×2 (diagonale + en bleu, − en orange)
- L5 p.2 : règle de Sarrus, matrice complétée avec diagonales colorées (deux schémas, termes + et −)
- L5 p.2 : règle de Sarrus appliquée à l'exemple 1, diagonales colorées
- L5 p.2 : parallélogramme engendré par v1 et v2 dans un repère
- L5 p.3 : parallélépipède engendré par v1, v2, v3
- L5 p.3 : rectangle de côtés a et d dans un repère
- L5 p.3 : transformation d'un parallélogramme en parallélogramme de même aire (v2 remplacé par v2', triangles bleu et vert)
- L5 p.4 : parallélogramme ramené à un rectangle (v1 remplacé par v1')
- L6 p.1 : unités d'aire et de volume orientés : parallélogramme (e1,e2) et parallélépipède (e1,e2,e3)
- L6 p.1 : trois dessins illustrant det(2e2, 3e1/2), det(2u,2v,2w) et det(u+u',v)
- L6 p.6 : quatre parallélogrammes quadrillés avec leurs déterminants (−3, 2, 4, 15/4)
- L6 p.12 : quadrillages montrant le parallélogramme (x,y) et son image (u(x),u(y)) par l'endomorphisme u
- L7 p.1 : parallélogramme engendré par deux vecteurs u et v
- L7 p.2 : parallélépipède engendré par trois vecteurs u, v, w
- L8 p.2 : aire géométrique (positive) |det(A)| du parallélogramme engendré par u et v dans un repère
- L8 p.3 : volume géométrique (positif) |det(A)| du parallélépipède engendré par u, v, w

