# Bilan : polynômes

262 notions, dont 28 hors programme ; 6 figures.

## Questions pour toi

- attendus.tex — programme PTSI f) — l'extrait du programme s'arrête à « possède une racine mul- » : quelle est la fin de la phrase (et de la section) ?
- R227 — preuves/VII.tex — L3 p.3 — L'unicité de E et des coefficients est énoncée mais aucune source ne la démontre : faut-il ajouter une preuve ?

Contrôle réussi.

## Erreurs de maths corrigées : 19

- R47, L5 p.8 : L'ensemble des matrices carrées n'est pas intègre → L'ensemble des matrices carrées d'ordre $n\geqslant2$ n'est pas intègre (pour n = 1 on retrouve K, qui est intègre)
- R74, L4 p.10 : $Q=2X^3+3X-1$ (conclusion et égalité finale) → $Q=2X^2+3X-1$ (quotient de la division posée ; le produit redonne A)
- R134, L1 p.9 : $(X-3)(X-3e^{i\pi/3})(X-3e^{-i\pi/3})$ → $(X+3)(X-3e^{i\pi/3})(X-3e^{-i\pi/3})$ (-3 est racine, 3 ne l'est pas)
- R140, L1 p.10 : degré $k$ : $k$ fois $X$ et $n-k$ coefficients $-\alpha_i$ → degré $n-k$ : $n-k$ fois $X$ et $k$ coefficients $-\alpha_i$ (le coefficient (-1)^k σ_k est celui de degré n-k)
- R144, L1 p.11 : $X^3-2X+5$ → $X^3-3X+4$ (polynôme de l'exemple, σ_2 = -3 et σ_3 = -4)
- R152, L2 p.32 : $PQ=(X^{p+q})'$ → $(PQ)'=(X^{p+q})'$ (PQ vaut X^{p+q} et non sa dérivée)
- R174, L3 p.5 : s'il en manque, c'est que B a des racines multiples → B n'est pas scindé sur $\K$ (évaluer aux racines complexes) ou a des racines multiples (contre-exemple : X^2+1 sur R)
- R174, L1 p.7 : $Q\in\R[X]$, $(a,b,c,d)\in\R^4$ → $Q\in\K[X]$, $(a,b,c,d)\in\K^4$ (A est à coefficients dans K)
- R187, L2 p.33 : Supposons $H_0,\dots,H_{n-1}$ → Supposons $H_1,\dots,H_{n-1}$ (H_n n'est définie que pour n ≥ 1)
- R198, L4 p.13 : $\Delta=-\sin^2(\alpha)$ → $\Delta=-4\sin^2(\alpha)$ (Δ = 4cos^2(α)-4)
- R199, L4 p.13 : somme des racines $-3+i$ → somme des racines $3-i$ (somme = -a_{n-1}/a_n)
- R208, L4 p.11 : $5+3\alpha+\alpha^2-2\alpha-4=\alpha^2+\alpha+1$ → $5+3j+j^2-2j-4=j^2+j+1$ (α écrit pour j)
- R215, L3 p.7 : facteurs $(X-e^{i\pi/3})(X-e^{2i\pi/3})$ et $(X+e^{i\pi/3})(X+e^{2i\pi/3})$ → $(X-e^{i\pi/3})(X+e^{2i\pi/3})$ et $(X+e^{i\pi/3})(X-e^{2i\pi/3})$ (le conjugué de $e^{i\pi/3}$ est $-e^{2i\pi/3}$)
- R231, L3 p.8 : $(x-a_k)$ → $(x-\alpha_k)$ (α_k est le pôle)
- R234, L3 p.9 : reste $5X+7$ → reste $5X+3$ (2+3 = 5)
- R246, L2 p.27 : $R_1,\ldots,R_r$ → $R_1,\ldots,R_q$ (le produit va de 1 à q)
- R247, L2 p.25 : intervalle $[-2,1[$ → intervalle $]-2,1[$ (f n'est pas définie en -2)
- R253, L1 p.13 : $a_i\in\C$, $a_d\in\C^*$ → $a_i\in\K$, $a_d\in\K^*$ (théorème énoncé sur K)
- R253, L1 p.13 : $P,Q\in\C[X]$, $R\in\C_{d-1}[X]$ → $P,Q\in\K[X]$, $R\in\K_{d-1}[X]$ (théorème énoncé sur K)

## Erreurs de maths laissées telles quelles : 0

## Erreurs signalées mais non traitées : 0

## Fautes d'écriture corrigées par le rédacteur : 2

- R134 — exemples/IV.tex — L1 p.9 — 3e^{1π/3} — 3e^{iπ/3}
- R238 — methodes/VII.tex — L3 p.9 — \dot{P}(X) — P(x)

## Erreurs des sources absentes du cours : 28

- R2 — L3 p.1 — L3 écrit les n+1 coefficients dans K^n ; le cours écrit K^{n+1} (L5 p.5)
- R33 — L5 p.5 — L5 écrit le (n+1)-uplet dans K^n ; le cours écrit K^{n+1}
- R36 — L2 p.6 — principe « coefficients nuls à partir du rang n » ; le cours écrit « strictement au-delà du rang n »
- R43 — L5 p.5 — « ensemble des coefficients constants » ; le cours écrit « polynômes constants » (L2 p.7)
- R54 — L5 p.8 — degré de la composée pour P et Q non nuls (C1) : placé seulement dans l'encadré « Erreur à éviter »
- R69 — L4 p.6 — exposant n-m dans A_1 et Q avec A de degré n+1 : preuve rédigée dans l'indexation de L2, où n-m est exact (D8)
- R69 — L4 p.6 — hypothèse de récurrence sur un seul degré : la version de L2 (tout degré au plus n-1) est utilisée (D8)
- R69 — L4 p.5 — B(Q1-Q2) = R1-R2 (signe inversé) : la preuve d'unicité utilise (Q1-Q2)B = R2-R1 de L2
- R69 — L4 p.5 — Q1, Q2, R1, R2 pris dans R[X] au lieu de K[X] : la preuve utilise K[X]
- R85 — L5 p.6 — tableau à 3 lignes : coefficient dominant placé en 2e ligne ; placé en 3e ligne comme dans le tableau de la même source
- R106 — L1 p.8 — produit écrit avec l'indice de départ k = 1, donné à la ligne suivante de la source
- R107 — L4 p.12 — énoncé écrit pour P dans R[X], le cas K = C est traité à part
- R128 — L5 p.12 — méthode complétée avec L3 : Q scindé et multiplicités comparées
- R133 — L3 p.6 — produit écrit avec la borne K au lieu de n-1 ; borne n-1 donnée par L1 et L2
- R140 — L5 p.14 — σ_2 écrit comme une somme cyclique ; définition générale de L1 retenue
- R147 — L2 p.31 — « A ≠ 0 » remplacé par A' ≠ 0 (décision D11)
- R154 — L5 p.10 — « la dérivée de P se note P (P seconde) » : primes perdues, écrit la dérivée de P' se note P''
- R163 — L5 p.11 — « la formule ne convient pas au polynôme nul » est faux, placé en « Erreur à éviter » (C2)
- R170 — L4 p.7 — dernier dénominateur i! dans Q remplacé par n! (décision D10)
- R172 — L5 p.12 — factoriser par (X-α)^m ne prouve que l'ordre au moins m ; énoncé ainsi, l'ordre exact exigeant Q(α) non nul (L3)
- R175 — L1 p.7 — « 1 est de multiplicité 2 dans X(X-1)^2 Q » écrit « au moins 2 »
- R179 — L4 p.11 — P^n(α) écrit P^{(n)}(α) (décision D13)
- R189 — L5 p.12 — « autant de racines que son degré » sans P non nul : énoncé de L4 avec degré au moins 1 retenu
- R193 — L2 p.20 — « tout polynôme s'écrit comme produit d'irréductibles » sans « non constant » : hypothèse du théorème 38 de L2 rétablie
- R193 — L5 p.13 — « tout polynôme à coefficients complexes est scindé » sans « non nul » : énoncé avec polynôme non nul
- R195 — L3 p.6 — exemple X^n-1 avec produit borné par K au lieu de n-1 : non repris, factorisation faite au IV.B.1
- R210 — L4 p.9 — X^2-2Re(z_i)+\lvert z_i\rvert^2 sans X : facteur corrigé selon la décision D12
- R210 — L5 p.13 — factorisation énoncée pour tout P de R[X] : P non nul selon la décision D14

## Contradictions entre sources : 2

- R54 — L1 p.4, L5 p.8 — Q non constant ; P et Q non nuls — L1 : contre-exemple P = X-1, Q = 1
- R163 — L1 p.4, L2 p.18, L5 p.11 — formule vraie pour tout P ; fausse pour le polynôme nul — L1 et L2 : les deux membres sont nuls si P = 0

## Étapes et hypothèses ajoutées par le rédacteur (à vérifier en premier) : 60

- R16 — preuves/I.tex — L5 p.6 — aucune vérification des axiomes d'espace vectoriel — vérification des axiomes sur les coefficients
- R17 — preuves/I.tex — L2 p.3 — « s'obtiennent à partir de la définition » — vérification sur les coefficients
- R20 — preuves/I.tex — L2 p.4 — « démonstration similaire à celle faite dans le cas réel » — récurrence sur n avec la formule de Pascal
- R22 — preuves/I.tex — L5 p.7 — formule sans preuve, limitée à P et Q non nuls — preuve par télescopage, valable aussi pour les polynômes nuls
- R26 — preuves/I.tex — L1 p.2 — justification interrompue après « car » (b_{k-i} = 0) — k-i supérieur ou égal à 2N-(N-1), donc à N
- R27 — preuves/I.tex — L1 p.2 — « pas dur de montrer par récurrence » que X^k a son 1 au rang k — récurrence écrite
- R34 — corps/I.tex — L5 p.6 — hypothèse « polynôme non nul » omise — ajout de « non nul »
- R45 — preuves/I.tex — L2 p.7 — « résulte immédiatement des propriétés sur les degrés » — majorations de deg(λP), deg(μQ) et de la somme
- R50 — preuves/I.tex — L5 p.7 — formules sur la valuation sans preuve — preuve sur les coefficients, cas nul et convention +∞
- R53 — preuves/I.tex — L2 p.9 — « démonstration similaire » — preuve par les coefficients
- R54 — preuves/I.tex — L1 p.4 — cas P = 0 non traité — cas traité avec la convention (-∞)×d = -∞ pour d non nul
- R56 — preuves/I.tex — L1 p.5 — formules de conjugaison sans preuve — preuve par les coefficients
- R62 — preuves/II.tex — L1 p.5, L2 p.9 — énoncé sans preuve (décision : à compléter) — factorisation AU+BV = D(CU+EV)
- R63 — preuves/II.tex — L1 p.5 — énoncé sans preuve (décision : à compléter) — AC = (BD)(Q1 Q2) et A^k = B^k Q1^k
- R64 — preuves/II.tex — L5 p.8 — énoncé sans preuve (décision : à compléter) — A = (λB)(λ^{-1}Q)
- R65 — preuves/II.tex — L1 p.5, L2 p.9, L5 p.9 — énoncé sans preuve (décision : à compléter) — A = A×1 et C = A(Q1 Q2)
- R67 — preuves/II.tex — L1 p.5, L5 p.9 — énoncé sans preuve (décision : à compléter) — antisymétrie par les polynômes associés et les coefficients dominants
- R72 — exemples/II.tex — L2 p.10 — disposition posée illisible — division refaite (D9), quotient 2X^3-3X^2-X+6, reste 7X-11
- R77 — preuves/II.tex — L1 p.6 — cas du diviseur nul non traité — si le diviseur est nul, les deux divisibilités équivalent à A = 0
- R79 — preuves/III.tex — L2 p.28 — combinaison linéaire déclarée immédiate — calcul sur les coefficients
- R84 — preuves/III.tex — L1 p.4 — aucune preuve du lien avec la composition des fonctions (décision du tableau) — preuve par évaluation en x
- R94 — preuves/III.tex — L5 p.11 — réciproque de l'équivalence non démontrée — chaque X-α_i divise P donc α_i est racine
- R97 — preuves/III.tex — L2 p.12 — preuve absente (décision du tableau) — preuve par contraposée
- R100 — preuves/III.tex — L5 p.11 — preuve absente (décision du tableau) — preuve par le degré du quotient
- R102 — preuves/III.tex — L2 p.12 — cas d'une partie infinie de K non démontré — P-Q a une infinité de racines
- R107 — exemples/III.tex — L4 p.12 — cas K = C non traité (décision du tableau) — contre-exemple P = 1+cX
- R109 — preuves/III.tex — L1 p.12 — preuve de L_i(x_j) = δ_ij et du degré n-1 absente (décision du tableau) — calcul du degré et des valeurs
- R124 — preuves/IV.tex — L2 p.14 — preuve remplacée par « de manière analogue » — le produit des (X-α_i)^{m_i} divise P, comparaison des degrés
- R125 — preuves/IV.tex — L2 p.14 — preuve remplacée par « de manière analogue » — par l'absurde à partir du théorème R124
- R131 — preuves/IV.tex — L2 p.15 — preuve absente, demandée par le dossier — degré égal à n, somme des multiplicités égale à n, puis R130
- R135 — preuves/IV.tex — L2 p.15 — calcul des coefficients après développement non fait — coefficients de X^{n-1} et de X^0, puis identification
- R137 — preuves/IV.tex — L3 p.2 — preuve absente, demandée par le dossier — développement de (X-α_1)(X-α_2) et réciproque par R120 et R136
- R142 — preuves/IV.tex — L5 p.14 — preuve absente, demandée par le dossier — le polynôme est le développement du produit des (X-α_i), par R140
- R146 — preuves/V.tex — L2 p.16 — résultat énoncé sans preuve, à compléter pour K = R — dérivation terme à terme de la fonction polynomiale
- R150 — preuves/V.tex — L2 p.16 — « une récurrence immédiate » non rédigée — récurrence sur n avec la linéarité
- R153 — preuves/V.tex — L1 p.4 — récurrence annoncée pour (Q^k)' = kQ'Q^{k-1} non rédigée — initialisation et hérédité avec la dérivée d'un produit
- R155 — preuves/V.tex — L2 p.17 — « par récurrence » non rédigé — récurrence sur k, puis nullité pour k > n
- R157 — preuves/V.tex — L2 p.17 — « par récurrence sur r » non rédigé — initialisation et hérédité
- R158 — preuves/V.tex — L5 p.11 — cas k > n non traité dans le calcul par linéarité — tous les termes sont nuls
- R159 — preuves/V.tex — L1 p.4 — « pour les dérivées suivantes, récurrence » non rédigé — récurrence sur k à partir du degré de la dérivée première
- R162 — preuves/V.tex — L2 p.17 — récurrence avec la relation de Pascal non rédigée — récurrence complète
- R167 — preuves/V.tex — L1 p.7 — « en découle directement » non rédigé — déduction à partir de la caractérisation par les dérivées
- R168 — preuves/V.tex — L2 p.33 — cas P = 0 non traité — toutes les dérivées sont nulles
- R168 — preuves/V.tex — L2 p.33 — « par une récurrence finie » non rédigé — hérédité détaillée, P^{(k)} non constant
- R176 — exemples/V.tex — L3 p.5 — équations donnant a et b non écrites — a + b = 1 et a = n + 2
- R177 — methodes/V.tex — L4 p.11 — hypothèse α ≠ β oubliée — ajout de α ≠ β
- R193 — preuves/VI.tex — L1 p.10 — récurrence annoncée par « en découle aisément » — récurrence sur le degré, en mettant en facteur une racine
- R200 — corps/VI.tex — L1 p.11 — points d'interpolation non supposés distincts — en des points x_1, …, x_{n+1} deux à deux distincts
- R201 — preuves/VI.tex — L1 p.10 — preuve renvoyée à l'analogue dans Z — preuve des deux sens par les factorisations dans C[X]
- R202 — preuves/VI.tex — L4 p.8 — proposition sans preuve (demandée par la décision) — preuve des deux sens
- R210 — preuves/VI.tex — L4 p.9 — z_i non précisées non réelles ni prises une par paire conjuguée — z_1, conj(z_1), …, z_s, conj(z_s) sont les racines non réelles, deux à deux distinctes
- R211 — preuves/VI.tex — L4 p.9 — corollaire sans preuve (demandée par la décision) — preuve par le degré de la factorisation dans R[X]
- R226 — preuves/VII.tex — L2 p.23 — aucune preuve du degré de la partie entière (preuve demandée par la décision) — preuve par les degrés : unicité du quotient si deg P < deg Q, sinon deg(EQ+R) = deg E + deg Q
- R236 — corps/VII.tex — L2 p.25 — énoncé renvoyé à un exercice absent (demandé par la décision) — Q'/Q = somme des m_k/(x-α_k)
- R236 — preuves/VII.tex — L2 p.25 — preuve absente (demandée par la décision) — dérivation de la forme factorisée de Q puis division par Q
- R241 — methodes/VII.tex — L3 p.10 — valeur de b_0+c_0α laissée en pointillés — b_0+c_0α = P(α)/Q_1(α)
- R251 — exemples/VIII.tex — L1 p.13 — « après calcul » : vérification de M^3-2M^2-I_3=0 non faite — calcul de M^2, de M^3 puis M^3-2M^2=I_3
- R252 — exemples/VIII.tex — L1 p.13 — « il n'est pas dur de vérifier coefficient par coefficient » : vérification non faite — calcul de M^2 et de tr(M)M-det(M)I_2 pour M générale d'ordre 2
- R256 — exemples/VIII.tex — L1 p.13 — « après calcul » : résolution du système en a, b, c non faite — c=0, a-b=(-1)^k, 2a+b=2^{k-1}, puis a et b
- R256 — exemples/VIII.tex — L1 p.13 — somme aM^2+bM non effectuée jusqu'à la matrice annoncée — calcul des coefficients 3a+b, a+b et a

## Passages illisibles ou incomplets : 0

## Exercices sans correction écartés : 2

- L2.1 — sommaire, sans contenu
- L5.1 — programme, sommaire et liste d'intitulés ; chaque énoncé est repris dans le cours de L5

## Figures sans image : 0

## Changements de notation : 0

## Figures sans image dans les .md (à fournir) : 0

## Images écartées car décoratives (à vérifier) : 13

- Cours-Polynomes-et-racines-p1-1.jpg : puce ou croix de couleur
- Cours-Polynomes-et-racines-p1-2.jpg : puce ou croix de couleur
- Cours-Polynomes-et-racines-p3-2.jpg : puce ou croix de couleur
- Cours-Polynomes-et-racines-p3-3.jpg : puce ou croix de couleur
- Cours-Polynomes-et-racines-p5-2.jpg : puce ou croix de couleur
- Cours-Polynomes-et-racines-p6-1.jpg : puce ou croix de couleur
- polynomes-1-p7-2.jpg : renvoi à une page, icône de livre
- polynomes-1-p8-4.jpg : renvoi à une page, icône de livre
- polynomes-1-p16-3.jpg : renvoi à une page, icône de livre
- polynomes-1-p21-1.jpg : renvois aux exercices 20.22 et 20.23
- polynomes-3-p10-1.jpg : icône d'ampoule
- polynomes-3-p11-1.jpg : icône d'ampoule
- polynomes-3-p11-2.jpg : icône d'ampoule

## Autres remarques des agents (hors format) : 0

## Publication

PDF publié : bibliotheque/Nouveaux cours/polynômes.pdf
