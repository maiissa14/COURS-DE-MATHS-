# Signalements : polynômes

## I

EVITEE | R2 | - | L3 p.1 | L3 écrit les n+1 coefficients dans K^n ; le cours écrit K^{n+1} (L5 p.5)
COMPLETE | R16 | preuves/I.tex | L5 p.6 | aucune vérification des axiomes d'espace vectoriel | vérification des axiomes sur les coefficients
COMPLETE | R17 | preuves/I.tex | L2 p.3 | « s'obtiennent à partir de la définition » | vérification sur les coefficients
COMPLETE | R20 | preuves/I.tex | L2 p.4 | « démonstration similaire à celle faite dans le cas réel » | récurrence sur n avec la formule de Pascal
COMPLETE | R22 | preuves/I.tex | L5 p.7 | formule sans preuve, limitée à P et Q non nuls | preuve par télescopage, valable aussi pour les polynômes nuls
COMPLETE | R26 | preuves/I.tex | L1 p.2 | justification interrompue après « car » (b_{k-i} = 0) | k-i supérieur ou égal à 2N-(N-1), donc à N
COMPLETE | R27 | preuves/I.tex | L1 p.2 | « pas dur de montrer par récurrence » que X^k a son 1 au rang k | récurrence écrite
COMPLETE | R34 | corps/I.tex | L5 p.6 | hypothèse « polynôme non nul » omise | ajout de « non nul »
COMPLETE | R45 | preuves/I.tex | L2 p.7 | « résulte immédiatement des propriétés sur les degrés » | majorations de deg(λP), deg(μQ) et de la somme
COMPLETE | R50 | preuves/I.tex | L5 p.7 | formules sur la valuation sans preuve | preuve sur les coefficients, cas nul et convention +∞
COMPLETE | R53 | preuves/I.tex | L2 p.9 | « démonstration similaire » | preuve par les coefficients
COMPLETE | R54 | preuves/I.tex | L1 p.4 | cas P = 0 non traité | cas traité avec la convention (-∞)×d = -∞ pour d non nul
COMPLETE | R56 | preuves/I.tex | L1 p.5 | formules de conjugaison sans preuve | preuve par les coefficients
EVITEE | R33 | - | L5 p.5 | L5 écrit le (n+1)-uplet dans K^n ; le cours écrit K^{n+1}
EVITEE | R36 | - | L2 p.6 | principe « coefficients nuls à partir du rang n » ; le cours écrit « strictement au-delà du rang n »
EVITEE | R43 | - | L5 p.5 | « ensemble des coefficients constants » ; le cours écrit « polynômes constants » (L2 p.7)
ERREUR | R47 | corps/I.tex | L5 p.8 | L'ensemble des matrices carrées n'est pas intègre | L'ensemble des matrices carrées d'ordre n ≥ 2 n'est pas intègre | pour n = 1 on retrouve K, qui est intègre
EVITEE | R54 | - | L5 p.8 | degré de la composée pour P et Q non nuls (C1) : placé seulement dans l'encadré « Erreur à éviter »
QUESTION | - | attendus.tex | programme PTSI f) | l'extrait du programme s'arrête à « possède une racine mul- » : quelle est la fin de la phrase (et de la section) ?

## II

COMPLETE | R62 | preuves/II.tex | L1 p.5, L2 p.9 | énoncé sans preuve (décision : à compléter) | factorisation AU+BV = D(CU+EV)
COMPLETE | R63 | preuves/II.tex | L1 p.5 | énoncé sans preuve (décision : à compléter) | AC = (BD)(Q1 Q2) et A^k = B^k Q1^k
COMPLETE | R64 | preuves/II.tex | L5 p.8 | énoncé sans preuve (décision : à compléter) | A = (λB)(λ^{-1}Q)
COMPLETE | R65 | preuves/II.tex | L1 p.5, L2 p.9, L5 p.9 | énoncé sans preuve (décision : à compléter) | A = A×1 et C = A(Q1 Q2)
COMPLETE | R67 | preuves/II.tex | L1 p.5, L5 p.9 | énoncé sans preuve (décision : à compléter) | antisymétrie par les polynômes associés et les coefficients dominants
COMPLETE | R72 | exemples/II.tex | L2 p.10 | disposition posée illisible | division refaite (D9), quotient 2X^3-3X^2-X+6, reste 7X-11
COMPLETE | R77 | preuves/II.tex | L1 p.6 | cas du diviseur nul non traité | si le diviseur est nul, les deux divisibilités équivalent à A = 0
ERREUR | R74 | exemples/II.tex | L4 p.10 | Q = 2X^3+3X-1 (conclusion et égalité finale) | Q = 2X^2+3X-1 | la division posée juste au-dessus donne 2X^2+3X-1
EVITEE | R69 | - | L4 p.6 | exposant n-m dans A_1 et Q avec A de degré n+1 : preuve rédigée dans l'indexation de L2, où n-m est exact (D8)
EVITEE | R69 | - | L4 p.6 | hypothèse de récurrence sur un seul degré : la version de L2 (tout degré au plus n-1) est utilisée (D8)
EVITEE | R69 | - | L4 p.5 | B(Q1-Q2) = R1-R2 (signe inversé) : la preuve d'unicité utilise (Q1-Q2)B = R2-R1 de L2
EVITEE | R69 | - | L4 p.5 | Q1, Q2, R1, R2 pris dans R[X] au lieu de K[X] : la preuve utilise K[X]

## III

COMPLETE | R79 | preuves/III.tex | L2 p.28 | combinaison linéaire déclarée immédiate | calcul sur les coefficients
COMPLETE | R84 | preuves/III.tex | L1 p.4 | aucune preuve du lien avec la composition des fonctions (décision du tableau) | preuve par évaluation en x
COMPLETE | R94 | preuves/III.tex | L5 p.11 | réciproque de l'équivalence non démontrée | chaque X-α_i divise P donc α_i est racine
COMPLETE | R97 | preuves/III.tex | L2 p.12 | preuve absente (décision du tableau) | preuve par contraposée
COMPLETE | R100 | preuves/III.tex | L5 p.11 | preuve absente (décision du tableau) | preuve par le degré du quotient
COMPLETE | R102 | preuves/III.tex | L2 p.12 | cas d'une partie infinie de K non démontré | P-Q a une infinité de racines
COMPLETE | R107 | exemples/III.tex | L4 p.12 | cas K = C non traité (décision du tableau) | contre-exemple P = 1+cX
COMPLETE | R109 | preuves/III.tex | L1 p.12 | preuve de L_i(x_j) = δ_ij et du degré n-1 absente (décision du tableau) | calcul du degré et des valeurs
EVITEE | R85 | - | L5 p.6 | tableau à 3 lignes : coefficient dominant placé en 2e ligne ; placé en 3e ligne comme dans le tableau de la même source
EVITEE | R106 | - | L1 p.8 | produit écrit avec l'indice de départ k = 1, donné à la ligne suivante de la source
EVITEE | R107 | - | L4 p.12 | énoncé écrit pour P dans R[X], le cas K = C est traité à part

## IV

ERREUR | R134 | exemples/IV.tex | L1 p.9 | X^3+27 = (X-3)(X-3e^{iπ/3})(X-3e^{-iπ/3}) | (X+3)(X-3e^{iπ/3})(X-3e^{-iπ/3}) | -3 est racine, 3 ne l'est pas
ERREUR | R140 | preuves/IV.tex | L1 p.10 | terme de degré k avec k fois X et n-k coefficients ; coefficient de degré k égal à (-1)^k σ_k | terme de degré n-k avec n-k fois X et k facteurs -α_i ; coefficient de degré n-k égal à (-1)^k σ_k | cas k = 1
ERREUR | R144 | exemples/IV.tex | L1 p.11 | relations du polynôme X^3-2X+5 | relations du polynôme X^3-3X+4 | σ_2 = -3 et σ_3 = -4
EVITEE | R128 | - | L5 p.12 | méthode complétée avec L3 : Q scindé et multiplicités comparées
EVITEE | R133 | - | L3 p.6 | produit écrit avec la borne K au lieu de n-1 ; borne n-1 donnée par L1 et L2
EVITEE | R140 | - | L5 p.14 | σ_2 écrit comme une somme cyclique ; définition générale de L1 retenue
COQUILLE | R134 | exemples/IV.tex | L1 p.9 | 3e^{1π/3} | 3e^{iπ/3}
COMPLETE | R124 | preuves/IV.tex | L2 p.14 | preuve remplacée par « de manière analogue » | le produit des (X-α_i)^{m_i} divise P, comparaison des degrés
COMPLETE | R125 | preuves/IV.tex | L2 p.14 | preuve remplacée par « de manière analogue » | par l'absurde à partir du théorème R124
COMPLETE | R131 | preuves/IV.tex | L2 p.15 | preuve absente, demandée par le dossier | degré égal à n, somme des multiplicités égale à n, puis R130
COMPLETE | R135 | preuves/IV.tex | L2 p.15 | calcul des coefficients après développement non fait | coefficients de X^{n-1} et de X^0, puis identification
COMPLETE | R137 | preuves/IV.tex | L3 p.2 | preuve absente, demandée par le dossier | développement de (X-α_1)(X-α_2) et réciproque par R120 et R136
COMPLETE | R142 | preuves/IV.tex | L5 p.14 | preuve absente, demandée par le dossier | le polynôme est le développement du produit des (X-α_i), par R140

## V

COMPLETE | R146 | preuves/V.tex | L2 p.16 | résultat énoncé sans preuve, à compléter pour K = R | dérivation terme à terme de la fonction polynomiale
COMPLETE | R150 | preuves/V.tex | L2 p.16 | « une récurrence immédiate » non rédigée | récurrence sur n avec la linéarité
COMPLETE | R153 | preuves/V.tex | L1 p.4 | récurrence annoncée pour (Q^k)' = kQ'Q^{k-1} non rédigée | initialisation et hérédité avec la dérivée d'un produit
COMPLETE | R155 | preuves/V.tex | L2 p.17 | « par récurrence » non rédigé | récurrence sur k, puis nullité pour k > n
COMPLETE | R157 | preuves/V.tex | L2 p.17 | « par récurrence sur r » non rédigé | initialisation et hérédité
COMPLETE | R158 | preuves/V.tex | L5 p.11 | cas k > n non traité dans le calcul par linéarité | tous les termes sont nuls
COMPLETE | R159 | preuves/V.tex | L1 p.4 | « pour les dérivées suivantes, récurrence » non rédigé | récurrence sur k à partir du degré de la dérivée première
COMPLETE | R162 | preuves/V.tex | L2 p.17 | récurrence avec la relation de Pascal non rédigée | récurrence complète
COMPLETE | R167 | preuves/V.tex | L1 p.7 | « en découle directement » non rédigé | déduction à partir de la caractérisation par les dérivées
COMPLETE | R168 | preuves/V.tex | L2 p.33 | cas P = 0 non traité | toutes les dérivées sont nulles
COMPLETE | R168 | preuves/V.tex | L2 p.33 | « par une récurrence finie » non rédigé | hérédité détaillée, P^{(k)} non constant
COMPLETE | R176 | exemples/V.tex | L3 p.5 | équations donnant a et b non écrites | a + b = 1 et a = n + 2
COMPLETE | R177 | methodes/V.tex | L4 p.11 | hypothèse α ≠ β oubliée | ajout de α ≠ β
ERREUR | R152 | preuves/V.tex | L2 p.32 | PQ = (X^{p+q})' = (p+q)X^{p+q-1} | (PQ)' = (X^{p+q})' = (p+q)X^{p+q-1} | PQ vaut X^{p+q} et non sa dérivée
ERREUR | R174 | methodes/V.tex | L3 p.5 | s'il en manque, c'est que B a des racines multiples | ou bien que B n'est pas scindé sur K (évaluer alors aux racines complexes) | B = X^2+1 sur R n'a ni racine réelle ni racine multiple
ERREUR | R174 | methodes/V.tex | L1 p.7 | A, B dans K[X] puis Q dans R[X] et a, b, c, d dans R | Q dans K[X] et a, b, c, d dans K (ou A dans R[X]) | faux si A a des coefficients non réels
EVITEE | R147 | - | L2 p.31 | « A ≠ 0 » remplacé par A' ≠ 0 (décision D11)
EVITEE | R154 | - | L5 p.10 | « la dérivée de P se note P (P seconde) » : primes perdues, écrit la dérivée de P' se note P''
EVITEE | R163 | - | L5 p.11 | « la formule ne convient pas au polynôme nul » est faux, placé en « Erreur à éviter » (C2)
EVITEE | R170 | - | L4 p.7 | dernier dénominateur i! dans Q remplacé par n! (décision D10)
EVITEE | R172 | - | L5 p.12 | factoriser par (X-α)^m ne prouve que l'ordre au moins m ; énoncé ainsi, l'ordre exact exigeant Q(α) non nul (L3)
EVITEE | R175 | - | L1 p.7 | « 1 est de multiplicité 2 dans X(X-1)^2 Q » écrit « au moins 2 »
EVITEE | R179 | - | L4 p.11 | P^n(α) écrit P^{(n)}(α) (décision D13)

## VI

ERREUR | R187 | preuves/VI.tex | L2 p.33 | Supposons H_0, …, H_{n-1} | Supposons H_1, …, H_{n-1} | la propriété H_n n'est définie que pour n ≥ 1
ERREUR | R198 | exemples/VI.tex | L4 p.13 | Δ = -sin^2(α) | Δ = -4sin^2(α) | Δ = 4cos^2(α)-4
ERREUR | R199 | exemples/VI.tex | L4 p.13 | la somme des racines vaut -3+i | la somme des racines vaut 3-i | somme = -a_{n-1}/a_n, d'où 1+1+(1-i)
ERREUR | R208 | exemples/VI.tex | L4 p.11 | P(j) = 5+3α+α^2-2α-4 = α^2+α+1 = 0 | P(j) = 5+3j+j^2-2j-4 = j^2+j+1 = 0 | α mis pour j
ERREUR | R215 | exemples/VI.tex | L3 p.7 | (X-e^{iπ/3})(X-e^{2iπ/3}) = X^2-X+1 et (X+e^{iπ/3})(X+e^{2iπ/3}) = X^2+X+1 | (X-e^{iπ/3})(X+e^{2iπ/3}) = X^2-X+1 et (X+e^{iπ/3})(X-e^{2iπ/3}) = X^2+X+1 | le conjugué de e^{iπ/3} est -e^{2iπ/3}
COMPLETE | R193 | preuves/VI.tex | L1 p.10 | récurrence annoncée par « en découle aisément » | récurrence sur le degré, en mettant en facteur une racine
COMPLETE | R200 | corps/VI.tex | L1 p.11 | points d'interpolation non supposés distincts | en des points x_1, …, x_{n+1} deux à deux distincts
COMPLETE | R201 | preuves/VI.tex | L1 p.10 | preuve renvoyée à l'analogue dans Z | preuve des deux sens par les factorisations dans C[X]
COMPLETE | R202 | preuves/VI.tex | L4 p.8 | proposition sans preuve (demandée par la décision) | preuve des deux sens
COMPLETE | R210 | preuves/VI.tex | L4 p.9 | z_i non précisées non réelles ni prises une par paire conjuguée | z_1, conj(z_1), …, z_s, conj(z_s) sont les racines non réelles, deux à deux distinctes
COMPLETE | R211 | preuves/VI.tex | L4 p.9 | corollaire sans preuve (demandée par la décision) | preuve par le degré de la factorisation dans R[X]
EVITEE | R189 | - | L5 p.12 | « autant de racines que son degré » sans P non nul : énoncé de L4 avec degré au moins 1 retenu
EVITEE | R193 | - | L2 p.20 | « tout polynôme s'écrit comme produit d'irréductibles » sans « non constant » : hypothèse du théorème 38 de L2 rétablie
EVITEE | R193 | - | L5 p.13 | « tout polynôme à coefficients complexes est scindé » sans « non nul » : énoncé avec polynôme non nul
EVITEE | R195 | - | L3 p.6 | exemple X^n-1 avec produit borné par K au lieu de n-1 : non repris, factorisation faite au IV.B.1
EVITEE | R210 | - | L4 p.9 | X^2-2Re(z_i)+\lvert z_i\rvert^2 sans X : facteur corrigé selon la décision D12
EVITEE | R210 | - | L5 p.13 | factorisation énoncée pour tout P de R[X] : P non nul selon la décision D14

## VII

COMPLETE | R226 | preuves/VII.tex | L2 p.23 | aucune preuve du degré de la partie entière (preuve demandée par la décision) | preuve par les degrés : unicité du quotient si deg P < deg Q, sinon deg(EQ+R) = deg E + deg Q
COMPLETE | R236 | corps/VII.tex | L2 p.25 | énoncé renvoyé à un exercice absent (demandé par la décision) | Q'/Q = somme des m_k/(x-α_k)
COMPLETE | R236 | preuves/VII.tex | L2 p.25 | preuve absente (demandée par la décision) | dérivation de la forme factorisée de Q puis division par Q
COMPLETE | R241 | methodes/VII.tex | L3 p.10 | valeur de b_0+c_0α laissée en pointillés | b_0+c_0α = P(α)/Q_1(α)
ERREUR | R231 | methodes/VII.tex | L3 p.8 | (x-a_k)P(x)/Q(x) | (x-α_k)P(x)/Q(x) | α_k est le pôle
ERREUR | R234 | exemples/VII.tex | L3 p.9 | X^2+2X+5 = 1×(X^2-3X+2)+5X+7 | X^2+2X+5 = 1×(X^2-3X+2)+5X+3 | 2+3 = 5
ERREUR | R246 | corps/VII.tex | L2 p.27 | R_1,…,R_r irréductibles de degré 2 | R_1,…,R_q | le produit va de 1 à q
ERREUR | R247 | exemples/VII.tex | L2 p.25 | intervalle [-2,1[ | intervalle ]-2,1[ | f n'est pas définie en -2
COQUILLE | R238 | methodes/VII.tex | L3 p.9 | \dot{P}(X) | P(x)
QUESTION | R227 | preuves/VII.tex | L3 p.3 | L'unicité de E et des coefficients est énoncée mais aucune source ne la démontre : faut-il ajouter une preuve ?

## VIII

COMPLETE | R251 | exemples/VIII.tex | L1 p.13 | « après calcul » : vérification de M^3-2M^2-I_3=0 non faite | calcul de M^2, de M^3 puis M^3-2M^2=I_3
COMPLETE | R252 | exemples/VIII.tex | L1 p.13 | « il n'est pas dur de vérifier coefficient par coefficient » : vérification non faite | calcul de M^2 et de tr(M)M-det(M)I_2 pour M générale d'ordre 2
ERREUR | R253 | preuves/VIII.tex | L1 p.13 | a_0,…,a_{d-1} ∈ C et a_d ∈ C^* | a_0,…,a_{d-1} ∈ K et a_d ∈ K^* | le théorème est énoncé sur K = R ou C
ERREUR | R253 | preuves/VIII.tex | L1 p.13 | P ∈ C[X], Q ∈ C[X], R ∈ C_{d-1}[X] | P ∈ K[X], Q ∈ K[X], R ∈ K_{d-1}[X] | le théorème est énoncé sur K = R ou C
COMPLETE | R256 | exemples/VIII.tex | L1 p.13 | « après calcul » : résolution du système en a, b, c non faite | c=0, a-b=(-1)^k, 2a+b=2^{k-1}, puis a et b
COMPLETE | R256 | exemples/VIII.tex | L1 p.13 | somme aM^2+bM non effectuée jusqu'à la matrice annoncée | calcul des coefficients 3a+b, a+b et a

## lecteur

CONTRADICTION | R54 | - | L1 p.4, L5 p.8 | Q non constant ; P et Q non nuls | L1 : contre-exemple P = X-1, Q = 1
CONTRADICTION | R163 | - | L1 p.4, L2 p.18, L5 p.11 | formule vraie pour tout P ; fausse pour le polynôme nul | L1 et L2 : les deux membres sont nuls si P = 0
ERREUR | R134 | - | L1 p.9 | X^3+27 = (X-3)(X-3e^{iπ/3})(X-3e^{-iπ/3}) | (X+3)(X-3e^{iπ/3})(X-3e^{-iπ/3}) | -3 est racine, 3 ne l'est pas
ERREUR | R144 | - | L1 p.11 | relations du polynôme X^3-2X+5 | relations du polynôme X^3-3X+4 | σ_2 = -3 et σ_3 = -4
ERREUR | R140 | - | L1 p.10 | terme de degré k avec k fois X et n-k coefficients ; coefficient de degré k égal à (-1)^k σ_k | terme de degré n-k avec n-k fois X et k facteurs -λ_i ; coefficient de degré n-k égal à (-1)^k σ_k | cas k = 1
ERREUR | R106 | - | L1 p.8 | produit sans indice de départ | produit pour k de 1 à n+1 des X-k | racines 1,…,n+1
ERREUR | R215 | - | L3 p.7 | (X-e^{iπ/3})(X-e^{2iπ/3}) = X^2-X+1 et (X+e^{iπ/3})(X+e^{2iπ/3}) = X^2+X+1 | (X-e^{iπ/3})(X+e^{2iπ/3}) = X^2-X+1 et (X+e^{iπ/3})(X-e^{2iπ/3}) = X^2+X+1 | le conjugué de e^{iπ/3} est -e^{2iπ/3}
ERREUR | R234 | - | L3 p.9 | X^2+2X+5 = (X^2-3X+2)+5X+7 | X^2+2X+5 = (X^2-3X+2)+5X+3 | 2+3 = 5
ERREUR | R231 | - | L3 p.8 | (X-a_i)P(X)/Q(X) | (X-α_i)P(X)/Q(X) | α_i est le pôle
ERREUR | R74 | - | L4 p.10 | Q = 2X^3+3X-1 | Q = 2X^2+3X-1 | la division posée donne 2X^2+3X-1
ERREUR | R198 | - | L4 p.13 | Δ = -sin^2(α) | Δ = -4sin^2(α) | Δ = 4cos^2(α)-4
ERREUR | R199 | - | L4 p.13 | la somme des racines vaut -3+i | la somme des racines vaut 3-i | somme = -a_{n-1}/a_n, d'où 1+1+(1-i)
ERREUR | R208 | - | L4 p.11 | P(j) = 5+3α+α^2-2α-4 | P(j) = 5+3j+j^2-2j-4 = j^2+j+1 = 0 | α mis pour j
ERREUR | R107 | - | L4 p.12 | P dans K[X], (P(t))^2 positif | P dans R[X] | si K = C, P = 1+ct non nul convient pour c racine complexe de m_0+2c m_1+c^2 m_2 = 0, m_k intégrale de t^k e^{-t}
ERREUR | R128 | - | L5 p.12 | chaque racine de B est racine de P suffit | B scindé, et chaque racine de B a dans P une multiplicité au moins égale | B = (X-1)^2 et P = X-1
ERREUR | R247 | - | L2 p.25 | intervalle [-2,1[ | intervalle ]-2,1[ | f n'est pas définie en -2
ERREUR | R246 | - | L2 p.27 | R_1,…,R_p irréductibles de degré 2 | R_1,…,R_q | le produit va de 1 à q

ECARTE | L2.1 | sommaire, sans contenu
ECARTE | L5.1 | programme, sommaire et liste d'intitulés ; chaque énoncé est repris dans le cours de L5
