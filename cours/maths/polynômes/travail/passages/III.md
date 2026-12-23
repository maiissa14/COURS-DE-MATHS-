# Partie III : lignes du tableau

| R79 | Évaluation de P en α ; somme finie | définition | L1:p3,L2:p8,L5:p6 | III.A.1 | mixte |
| R80 | L'évaluation respecte combinaisons linéaires et produits : (λP+μQ)(α) = λP(α)+μQ(α), (PQ)(α) = P(α)Q(α) | proposition + preuve | L1:p3,L2:p8,28-29 | III.A.1 | mixte ; preuve L2 p.28-29 |
| R81 | L'application d'évaluation est linéaire et est un morphisme d'anneaux de K[X] dans K ; P donne la fonction associée est un morphisme d'anneaux | remarque | L1:p3,L2:p8 | III.A.1 | HP PTSI (morphisme d'anneaux) ; mixte |
| R82 | Fonction polynomiale associée à un polynôme | définition | L1:p3,L2:p11,L3:p1,L4:p3,L5:p6 | III.A.2 | mixte ; notation avec tilde, souvent omise |
| R83 | Fonctions associées à P+Q, PQ et P∘Q : somme, produit et composée des fonctions associées | propriété | L1:p3-4,L4:p3 | III.A.2 | mixte |
| R84 | x donne x^4+5x+10 est la fonction polynomiale associée à X^4+5X+10 | exemple | L2:p11 | III.A.2 | garder L2 |
| R85 | Fonction polynomiale sur une partie de K | définition | L2:p11 | III.A.2 | garder L2 |
| R86 | (x^2-1)/(x-1) est polynomiale sur R privé de 1 | exemple | L2:p11 | III.A.2 | garder L2 |
| R87 | Méthode de Horner (ou de Ruffini) pour calculer P(α) : n multiplications et n additions, tableau de 3 lignes | méthode | L2:p8,L5:p6 | III.A.3 | mixte ; figures L5 p.6 (accolades, schéma de Horner) à signaler |
| R88 | Évaluer 3X^3-4X^2-7X+2 en 3 par Horner | exemple + correction | L2:p8 | III.A.3 | garder L2 |
| R89 | Racine (ou zéro) d'un polynôme : P(α) = 0 | définition | L1:p6,L2:p11,L3:p2,L4:p6,L5:p11 | III.B.1 | mixte ; L1 donne d'emblée les deux conditions équivalentes |
| R90 | Préciser « racine dans K » : X^2+1 n'a pas de racine dans R mais en a deux dans C | mise en garde | L1:p6 | III.B.1 | garder L1 |
| R91 | Le polynôme nul admet une infinité de racines | remarque | L5:p11 | III.B.1 | garder L5 |
| R92 | Le reste de la division euclidienne de P par X-α est P(α) | théorème + preuve | L1:p6,L4:p6,L5:p9 | III.B.2 | mixte ; preuves L1 p.6 et L4 p.6 (même raisonnement : garder la plus complète) |
| R93 | α est racine de P si et seulement si X-α divise P | théorème + preuve | L1:p6,L2:p11,L3:p2,L4:p6,L5:p11 | III.B.2 | mixte ; preuves L2 p.11 et L4 p.6 |
| R94 | Quotient de la division de P par X-α par l'algorithme de Horner : q_(n-1) = a_n, q_(k-1) = a_k + α q_k, reste P(α) | méthode + preuve | L5:p9-10 | III.B.2 | garder L5 (la justification par identification est une preuve, Annexe A) ; figures L5 p.10 (tableau, flèche) à signaler |
| R95 | Montrer que α est racine de P : P(α) = 0 ou X-α divise P | méthode | L3:p5 | III.B.2 | garder L3 |
| R96 | Si α_1,…,α_p sont des racines deux à deux distinctes de P, alors le produit des (X-α_i) divise P ; réciproque | proposition + preuve | L2:p11,30,L4:p6,L5:p11 | III.B.3 | mixte : équivalence (L5) ; preuve L2 p.30 pour le sens direct |
| R97 | Racines -1, 1, 2 : P = (X+1)(X-1)(X-2)Q avec deg Q = deg P - 3 ; réciproquement X(X+3)(X-4) divise P | exemple | L5:p11 | III.B.3 | garder L5 ; énoncé à compléter : P non nul pour la formule du degré |
| R98 | Si P est de degré n, de coefficient dominant a_n, et admet n racines deux à deux distinctes, alors P = a_n × produit des (X-α_i) | corollaire | L5:p12 | III.B.3 | garder L5 |
| R99 | Un polynôme non nul de degré n admet au plus n racines distinctes | corollaire + preuve | L2:p12,L4:p6,L5:p12 | III.B.4 | mixte ; preuve L2 p.12 |
| R100 | Un polynôme de K_n[X] ayant au moins n+1 racines distinctes est nul | corollaire | L2:p12,L4:p6,L5:p12 | III.B.4 | mixte |
| R101 | Un polynôme ayant une infinité de racines est nul (rigidité) | corollaire | L1:p8,L2:p12,L4:p6,11 | III.B.4 | mixte ; insister sur l'importance (L1, L5) |
| R102 | deg P au plus 4 et racines 0, -1, 6, 7, 12 : P = 0 | exemple | L5:p12 | III.B.4 | garder L5 |
| R103 | Montrer qu'un polynôme est nul, ou que deux polynômes sont égaux (appliquer à la différence) : coefficients nuls, degré, trop de racines, infinité de racines, coïncidence en n+1 points ou en une infinité de points | méthode | L2:p12,14,L3:p4,L4:p11 | III.B.4 | mixte ; trois lots de points à réunir sans en perdre ; variante avec multiplicités : Méthode 3 de L4, point méthode L2 p.14 |
| R104 | Principe de « dés-évaluation » : interpréter des valeurs de P comme racines d'un polynôme auxiliaire | remarque | L1:p9 | III.B.4 | garder L1 |
| R105 | P(n) = n^3-n^2+1 pour tout entier n : P = X^3-X^2+1 | exemple + correction | L1:p8 | III.B.4 | garder L1 |
| R106 | La fonction racine cubique de x^2+1 n'est pas polynomiale sur R | exemple + correction | L1:p9 | III.B.4 | garder L1 |
| R107 | P de degré n avec P(k) = 1/k pour k de 1 à n+1 : P(-1) = n+1 | exemple + correction | L1:p9 | III.B.4 | garder L1 |
| R108 | Unicité du polynôme A tel que A(cos x) = cos(nx) | exemple + correction | L2:p12 | III.B.4 | garder L2 |
| R109 | Polynômes P tels que l'intégrale de 0 à 1 de P(t)^2 e^(-t) est nulle | exemple + correction | L4:p12 | III.B.4 | garder L4 ; ERREUR L4 p.12 : énoncé dans K[X] mais la positivité de P(t)^2 exige P dans R[X] |
| R110 | Détermination d'un polynôme par sa fonction polynomiale : si les fonctions associées coïncident sur une partie infinie, alors P = Q | corollaire + preuve | L1:p9,L2:p12 | III.B.5 | mixte (L2 plus général : partie infinie) ; preuve L1 p.9 (injectivité) |
| R111 | Le morphisme P donne fonction associée est injectif de K[X] dans l'ensemble des fonctions de K dans K | théorème + preuve | L1:p9 | III.B.5 | HP PTSI (morphisme d'anneaux, noyau) ; garder L1 ; énoncé plus faible que R110, ligne séparée |
| R112 | Ordre de multiplicité d'une racine : plus grand entier m tel que (X-α)^m divise P ; existence de ce maximum | définition + preuve | L1:p7,L2:p12-13,L3:p2,L4:p7,L5:p12 | III.C.1 | mixte ; preuve d'existence L1 p.7 (et L2 p.12) ; énoncé à compléter : P non nul (absent de L3, L4, L5) |
| R113 | Racine d'ordre au moins m ; racine d'ordre exactement m : (X-α)^m divise P et (X-α)^(m+1) ne divise pas P | définition | L1:p7,L2:p13,L4:p7,L5:p12 | III.C.1 | mixte |
| R114 | Racine simple, double, triple, multiple ; multiplicité 0 si α n'est pas racine | définition | L1:p7,L2:p13,L4:p7 | III.C.1 | mixte ; L4 ne définit que m au moins 1 : simple différence de cadre |
| R115 | Polynôme nul : pas d'ordre de multiplicité, mais α est racine d'ordre au moins m pour tout m ; ordre au plus deg P si P non nul | remarque | L2:p13 | III.C.1 | garder L2 |
| R116 | α est racine d'ordre m de P si et seulement s'il existe Q avec P = (X-α)^m Q et Q(α) non nul ; ordre au moins m : sans la condition Q(α) non nul | proposition + preuve | L1:p7,L2:p13,30,L4:p7,L5:p12 | III.C.2 | mixte ; preuves L2 p.30 et L4 p.7 ((i) implique (ii)) |
| R117 | Racine simple : P = (X-α)Q avec Q(α) non nul | exemple | L2:p13 | III.C.2 | garder L2 |
| R118 | Déterminer ou prouver l'ordre d'une racine par factorisation : plus grande puissance de X-α en facteur, reste nul de la division par (X-α)^m, Q(α) non nul | méthode | L2:p19,L3:p5,L5:p4,12 | III.C.2 | mixte ; ERREUR de portée L5 p.12 : le reste nul prouve seulement « ordre au moins p » ; coquille L2 p.19 « non nul de et α » ; second volet (dérivées) en R168 |
| R119 | Montrer que B divise P à l'aide des racines : chaque racine de B est racine de P avec une multiplicité au moins égale (B scindé) | méthode | L3:p5,L4:p11,L5:p4,12 | III.C.3 | mixte ; ERREUR L5 p.12 : « chaque racine de B est racine de P » ne suffit que si B est scindé à racines simples (L3 p.5) ; remarque L4 : passer par les racines complexes d'un irréductible de R[X] |
| R120 | Si α_1,…,α_p sont des racines distinctes de P d'ordres (au moins) m_1,…,m_p, alors le produit des (X-α_i)^(m_i) divise P | théorème + preuve | L1:p8,L2:p13,31,L5:p12 | III.C.3 | mixte ; L2 le plus général (« au moins », P quelconque) ; preuves L1 p.8 et L2 p.31 ; coquille L2 p.31 « en tant de racine » |
| R121 | X^2+1 divise X^n+1 si et seulement si n est congru à 2 modulo 4 | exemple + correction | L1:p8 | III.C.3 | garder L1 |
| R122 | Un polynôme non nul de degré n possède au plus n racines comptées avec multiplicité ; s'il est dans K_n[X] et en a au moins n+1, il est nul | théorème / corollaire | L1:p8,L2:p14,L3:p2,L4:p11,L5:p12 | III.C.4 | mixte ; énoncé à compléter : polynôme non nul dans la première partie |
| R123 | Deux façons de compter les racines : distinctes, ou avec multiplicité | remarque | L2:p13 | III.C.4 | garder L2 |
| R124 | (X-1)^4 X^2 (X+2) : 3 racines distinctes, 7 avec multiplicité | exemple | L1:p8 | III.C.4 | garder L1 |
| R125 | (X-1)(X-2)^2 (X-3)^3 : 3 racines distinctes, 6 avec multiplicité | exemple | L2:p14 | III.C.4 | garder L2 |
| R126 | Un polynôme de degré n n'a pas forcément n racines : X^2+1 dans R[X] | mise en garde | L1:p8,L5:p12 | III.C.4 | mixte |
| R127 | A dans K_4[X] divisible par (X-2)^3 et (X-1)^2 : A = 0 | exemple + correction | L2:p14 | III.C.4 | garder L2 |
| R128 | Polynôme scindé sur K : produit d'un scalaire non nul et de polynômes X-α_i ; écriture avec racines distinctes et multiplicités | définition | L1:p9,L2:p14,L3:p2,L4:p8,L5:p14 | III.D.1 | contradiction C3 : L4 exige « non constant », L1 et L2 acceptent les constantes non nulles ; énoncé à compléter : scalaire non nul (L3, L4, L5) ; coquille L5 p.14 « qe Pest » |
| R129 | Forme scindée = 3 informations : racines, multiplicités, coefficient dominant | remarque | L1:p9,L2:p14 | III.D.1 | mixte |
| R130 | Préciser « scindé sur K » : X^2+1 = (X-i)(X+i) est scindé sur C, pas sur R | mise en garde | L1:p9,L5:p4,14 | III.D.1 | mixte ; savoir-faire L5 p.4 « justifier qu'un polynôme est scindé ou non sur R » |
| R131 | Un polynôme non nul est scindé si et seulement si la somme des multiplicités de ses racines égale son degré | proposition + preuve | L1:p9,L2:p14,31,L5:p14 | III.D.2 | mixte ; preuve L2 p.31 |
| R132 | Un polynôme non nul de K_n[X] ayant n racines distinctes est scindé | corollaire | L2:p15 | III.D.2 | garder L2 |
| R133 | Factorisation de X^n-1 dans C[X] : produit des X - e^(2ikπ/n), k de 0 à n-1 | exemple + correction | L1:p9,L2:p15,L3:p6 | III.D.2 | mixte ; cité par le programme ; rédaction en 4 étapes de L3 à garder |
| R134 | X^3+27 est scindé sur C : forme scindée | exemple + correction | L1:p9 | III.D.2 | garder L1 ; ERREUR L1 p.9 : facteur X-3, lire X+3 (la racine trouvée est -3) |
| R135 | Somme et produit des racines d'un polynôme scindé de degré n : -a_(n-1)/a_n et (-1)^n a_0/a_n | théorème + preuve | L2:p15,L3:p2,L4:p10,L5:p14 | III.D.3 | mixte ; énoncé à compléter : n au moins 1, P scindé, racines comptées avec multiplicité (L4 ne dit pas « scindé ») ; preuve L2 p.15 |
| R136 | Cas du degré 2 : α_1+α_2 = -a_1/a_2, α_1 α_2 = a_0/a_2 | propriété + preuve | L1:p10,L2:p15,L5:p14 | III.D.3 | mixte ; preuve par développement L1 p.10 |
| R137 | Système somme-produit : α_1+α_2 = S et α_1 α_2 = Π si et seulement si α_1 et α_2 sont les racines (comptées avec multiplicité) de X^2 - SX + Π | théorème | L2:p15,L3:p2,L5:p2,4,14 | III.D.3 | mixte ; énoncé à compléter : « racines comptées avec multiplicité » (« éventuellement confondues » dans L3), sinon l'équivalence de L5 est imprécise ; sans preuve |
| R138 | Somme (0) et produit ((-1)^(n-1)) des racines n-ièmes de l'unité, n au moins 2 | exemple + correction | L1:p11,L2:p15 | III.D.3 | mixte |
| R139 | Relations coefficients-racines en degré 3 | propriété + preuve | L1:p10,L5:p14 | III.D.4 | HP PTSI (L5 le dit ; fonctions symétriques élémentaires) ; mixte ; preuve par développement L1 p.10 |
| R140 | Relations coefficients-racines en degré n : σ_k = (-1)^k a_(n-k)/a_n | théorème + preuve | L1:p10-11,L5:p14 | III.D.4 | HP PTSI (fonctions symétriques élémentaires) ; mixte ; preuve L1 p.10 ; ERREUR L1 p.10 : la contribution (-1)^k σ_k est le coefficient de degré n-k, pas k ; ERREUR L5 p.14 : σ_2 = α1α2+α2α3+…+αnα1, lire somme sur tous les i<j |
| R141 | Fonctions symétriques élémentaires σ_1,…,σ_n ; cas n = 4 détaillé | définition | L1:p10-11,L5:p14 | III.D.4 | HP PTSI ; mixte ; énoncé à placer avant R140 |
| R142 | Les relations n'expriment pas les racines séparément ; réciproquement, à partir des σ_k, les α_i sont les racines de X^n - σ_1 X^(n-1) + … + (-1)^n σ_n | remarque | L1:p10,L5:p14 | III.D.4 | HP PTSI ; mixte |
| R143 | Polynôme unitaire de racines xy, xz, yz où x, y, z sont les racines de X^3-3X+4 | exemple + correction | L1:p11 | III.D.4 | HP PTSI ; garder L1 ; ERREUR L1 p.11 : la correction cite X^3-2X+5, lire X^3-3X+4 (σ_2 = -3 et σ_3 = -4 dans la même phrase) |
| R144 | Problème de l'interpolation | remarque | L1:p12 | III.E.1 | HP PTSI ; garder L1 |
| R145 | Polynômes de Lagrange L_1,…,L_n de points distincts x_1,…,x_n ; L_i(x_j) = 1 si i = j, 0 sinon ; écriture pour n = 3 | définition + propriété | L1:p12,L2:p35 | III.E.1 | HP PTSI ; mixte ; l'écriture n = 3 va en Annexe B |
| R146 | Polynôme d'interpolation : la somme des y_i L_i est l'unique P de K_(n-1)[X] tel que P(x_i) = y_i | théorème + preuve | L1:p12 | III.E.2 | HP PTSI ; garder L1 (existence et unicité) |
| R147 | Tout P de K_(n-1)[X] s'écrit de façon unique somme des P(x_i) L_i | théorème + preuve | L1:p12,L2:p35 | III.E.2 | HP PTSI ; garder L1 ; utilisé dans la preuve de R215 |
| R148 | Interpolation de sin(xπ/2) aux points 0, 1, 2, 3, 4 | exemple + correction | L1:p12 | III.E.2 | HP PTSI ; garder L1 ; trois figures L1 p.12 (courbes des L_i, de sin(xπ/2), de L_1-L_3) à signaler |

# Passages sources

## L1 p. 3
Christophe Bertault — Mathématiques en MPSI



**Démonstration** $\sum_{k=0}^{a+b}\binom{a+b}kX^k=(X+1)^{a+b}=(X+1)^a(X+1)^b=\sum_{i=0}^a\binom aiX^i\times\sum_{j=0}^b\binom bjX^j.$
Or que vaut le coefficient de degré $n$ des deux côtés de cette identité ?
Il vaut $\binom{a+b}n$ à gauche et $\sum_{i=0}^n\binom ai\binom b{n-i}$ à droite par définition du produit de deux polynômes.


   Théorème (Degré d’une somme et d’un produit) Soient P, Q ∈ K[X ].
      (i) Degré d’une somme :             deg(P + Q) ⩽ max {deg(P), deg(Q)}.
          Cette inégalité est une égalité notamment quand deg(P) > deg(Q) ou deg(Q) > deg(P).
      (ii) Degré d’un produit :        deg(PQ) = deg(P)+deg(Q).                           En particulier, deg(λP) = deg(P) pour tout λ ∈ K∗ .


             Démonstration      Le résultat est évident si P ou Q est nul. Supposons-les non nuls et notons m le degré de P et
$n$ celui de $Q$. Introduisons aussi leurs coefficients : $P=\sum_{k=0}^{+\infty}a_kX^k$, $Q=\sum_{k=0}^{+\infty}b_kX^k$ et $PQ=\sum_{k=0}^{+\infty}c_kX^k$.
(i) $a_k+b_k=0$ pour tout $k>\max\{m,n\}$, donc $\deg(P+Q)\leqslant\max\{m,n\}=\max\{\deg(P),\deg(Q)\}$.
(ii) Pour tout $k>m+n$ : $c_k=\sum_{i=0}^ka_ib_{k-i}=\sum_{i=0}^ma_i\underbrace{b_{k-i}}_{=0}+\sum_{i=m+1}^k\underbrace{a_i}_{=0}b_{k-i}=0$, donc $\deg(PQ)\leqslant m+n$.
Inversement : $c_{m+n}=\sum_{i=0}^{m-1}a_i\overbrace{b_{m+n-i}}^{=0}+a_mb_n+\sum_{i=m+1}^{m+n}\overbrace{a_i}^{=0}b_{m+n-i}=a_mb_n$ avec $a_m\neq0$ et $b_n\neq0$, donc $c_{m+n}\neq0$, donc $\deg(PQ)\geqslant m+n$.

**Théorème (Intégrité de $\mathbb K[X]$)** L'anneau $\mathbb K[X]$ est intègre : $\forall P,Q\in\mathbb K[X]$, $(PQ=0\implies P=0\text{ ou }Q=0)$.


             Démonstration Pour commencer, K[X ] est un anneau non nul. Ensuite, pour tous P, Q ∈ K[X ], si PQ = 0, alors
             deg(P) + deg(Q) = deg(PQ) = −∞, donc deg(P) ou deg(Q) vaut −∞, donc P ou Q est nul.

    Ce résultat serait nettement plus difficile à prouver si on travaillait avec des fonctions polynomiales et non avec des
polynômes. En effet, si P(x)Q(x) = 0 pour tout x ∈ R, alors en tout point l’une des fonctions P et Q s’annule, mais qui nous
dit que l’une des deux s’annule tout le temps ? Rien a priori.


       1.2 ÉVALUATION POLYNOMIALE

   Définition-théorème (Évaluation polynomiale, fonction polynomiale)
- **Évaluation :** On pose $P(\lambda)=\sum_{k=0}^{+\infty}a_k\lambda^k$ pour tous $P=\sum_{k=0}^{+\infty}a_kX^k\in\mathbb K[X]$ et $\lambda\in\mathbb K$. Le résultat $P(\lambda)$ obtenu est un élément de $\mathbb K$, et comme toujours, la somme est faussement infinie.
- **Fonction polynomiale :** Pour tout $P\in\mathbb K[X]$, la fonction $x\longmapsto P(x)$ de $\mathbb K$ dans $\mathbb K$ est appelée la *fonction polynomiale associée à $P$*. On la note souvent $P$ par abus et parfois $\widetilde P$ quand on veut la distinguer du polynôme $P$.
- **Deux morphismes d'anneaux importants :** Pour tout $x\in\mathbb K$, l'application d'évaluation $P\longmapsto P(x)$ est un morphisme d'anneaux de $\mathbb K[X]$ dans $\mathbb K$. Également, l'application $P\longmapsto\widetilde P$ est un morphisme d'anneaux de $\mathbb K[X]$ dans l'anneau $\mathbb K^{\mathbb K}$.


    Concrètement, dire que l’application P 7−→ P(x) est un morphisme d’anneaux, c’est dire qu’elle envoie le polynôme 1 sur
le nombre 1, et surtout que pour tous P, Q ∈ K[X ] : (P + Q)(x) = P(x) + Q(x) et (PQ)(x) = P(x) Q(x).

Même chose avec l'autre morphisme : $\widetilde{P+Q}=\widetilde P+\widetilde Q$ et $\widetilde{PQ}=\widetilde P\,\widetilde Q$.

✖ Attention ! **$X$ N'EST PAS UN NOMBRE !** On ne dit pas « Posons $X=1$ », mais « Évaluons en 1 ».



                                                                             3

## L1 p. 4
[FIGURE p.4 : flèche d'annotation « Inégalité STRICTE ! » pointant le signe < dans la démonstration de la composition]
Christophe Bertault — Mathématiques en MPSI



         1.3 COMPOSITION, DÉRIVATION, CONJUGAISON

      Dans ce paragraphe, on apprend à composer les polynômes et à les dériver, mais les polynômes ne sont pas des fonctions !


**Définition-théorème (Composition)** On pose $P\circ Q=\sum_{k=0}^{+\infty}a_kQ^k$ pour tous $P=\sum_{k=0}^{+\infty}a_kX^k\in\mathbb K[X]$ et $Q\in\mathbb K[X]$.
(i) **Degré :** Si $Q$ n'est pas constant, alors $\deg(P\circ Q)=\deg(P)\times\deg(Q)$.
(ii) **Lien avec la composition des fonctions :** $\widetilde{P\circ Q}=\widetilde P\circ\widetilde Q$. Le symbole $\circ$ a deux sens très différents ici !


**Démonstration** Pour (i), supposons $Q$ non constant et posons $m=\deg(P)$. Par produit, $\deg(Q^k)=k\deg(Q)$ pour tout $k\in\mathbb N$, donc comme $\deg(Q)\geqslant1$ et $a_m\neq0$ (annotation : « Inégalité STRICTE ! » sur le signe $<$) :
$$\deg(a_{m-1}Q^{m-1}+\dots+a_1Q+a_0)\leqslant(m-1)\deg(Q)<m\deg(Q)=\deg(a_mQ^m).$$
donc : $\deg(P\circ Q)=\deg(a_mQ^m+\dots+a_1Q+a_0)=\max\{\deg(a_mQ^m),\deg(a_{m-1}Q^{m-1}+\dots+a_1Q+a_0)\}$, et enfin $\deg(P\circ Q)=\deg(P)\times\deg(Q)$.


**Définition-théorème (Dérivation)** On pose $P'=\sum_{k=0}^{+\infty}ka_kX^{k-1}$ pour tout $P=\sum_{k=0}^{+\infty}a_kX^k\in\mathbb K[X]$.
Attention, on convient ici que $0.X^{-1}=0$ pour $k=0$ — fausse apparition de $X^{-1}$, donc.
À partir de là, on définit les polynômes dérivés successifs de $P$ en posant $P^{(0)}=P$ et $P^{(n+1)}=(P^{(n)})'$ pour tout $n\in\mathbb N$.
Soient $P,Q\in\mathbb K[X]$, $\lambda\in\mathbb K$ et $n\in\mathbb N$.
(i) **Degré :** Si $n\leqslant\deg(P)$, alors $\deg(P^{(n)})=\deg(P)-n$, et si au contraire $n>\deg(P)$, alors $P^{(n)}=0$.
(ii) **Opérations usuelles :** $(\lambda P+Q)'=\lambda P'+Q'$, $(PQ)'=P'Q+PQ'$ et $(P\circ Q)'=Q'\times P'\circ Q$.
(iii) **Lien avec la dérivation des fonctions :** $\widetilde{P'}=\widetilde P'$. Le symbole $'$ a deux sens très différents ici !
(iv) **Formule de Taylor polynomiale :** Pour tous $P\in\mathbb K[X]$ et $\lambda\in\mathbb K$ : $P=\sum_{k=0}^{+\infty}\dfrac{P^{(k)}(\lambda)}{k!}(X-\lambda)^k$. En particulier, le coefficient de degré $k$ de $P$ vaut $\dfrac{P^{(k)}(0)}{k!}$ pour tout $k\in\mathbb N$.

Le seuil $n=\deg(P)$ de l'assertion (i) doit être bien compris. Sur l'exemple du polynôme $P=X^n$, voilà ce que ça donne : $P'=nX^{n-1}$, $P''=n(n-1)X^{n-2}$, …, $P^{(n)}=n!$, puis $P^{(n+1)}=0$.


   La formule de Taylor montre qu’on connaît tout d’un polynôme quand on le connaît « profondément » en un point, i.e. si
on connaît la valeur de toutes ses dérivées en ce seul point.
**Démonstration** Introduisons les coefficients de $P$ et $Q$ : $P=\sum_{k=0}^{+\infty}a_kX^k$ et $Q=\sum_{k=0}^{+\infty}b_kX^k$.
(i) Posons $d=\deg(P)$. Si $d\leqslant0$, alors $P'=0$. Si au contraire $d\geqslant1$, alors $P'=\sum_{k=0}^dka_kX^{k-1}$ avec $da_d\neq0$, donc $\deg(P')=d-1$. Pour les dérivées suivantes, récurrence !
(iii) Montrons que $(PQ)'=P'Q+PQ'$. Soit $k\in\mathbb N$. Le coefficient de degré $k$ de $(PQ)'$ vaut $(k+1)\sum_{i=0}^{k+1}a_ib_{k+1-i}$ et celui de $P'Q+PQ'$ vaut $\sum_{j=0}^k(j+1)a_{j+1}b_{k-j}+\sum_{i=0}^ka_i(k-i+1)b_{k-i+1}$. Ces coefficients sont égaux car :
$$\begin{aligned}\sum_{j=0}^k(j+1)a_{j+1}b_{k-j}+\sum_{i=0}^ka_i(k-i+1)b_{k-i+1}&\overset{i=j+1}{=}\sum_{i=1}^{k+1}ia_ib_{k+1-i}+\sum_{i=0}^ka_i(k-i+1)b_{k-i+1}\\&=\sum_{i=0}^{k+1}ia_ib_{k+1-i}+\sum_{i=0}^{k+1}a_i(k-i+1)b_{k-i+1}=\sum_{i=0}^{k+1}\big(ia_ib_{k+1-i}+a_i(k-i+1)b_{k+1-i}\big)=(k+1)\sum_{i=0}^{k+1}a_ib_{k+1-i}.\end{aligned}$$
Montrons que $(P\circ Q)'=Q'\times P'\circ Q$. Par récurrence à partir de la relation précédente, $(Q^k)'=kQ'Q^{k-1}$ pour tout $k\in\mathbb N$, donc $(P\circ Q)'=\sum_{k=0}^{+\infty}a_k(Q^k)'=Q'\sum_{k=0}^{+\infty}ka_kQ^{k-1}=Q'\times P'\circ Q$.




                                                                                           4

## L1 p. 6
Christophe Bertault — Mathématiques en MPSI



             Démonstration
- **Existence :** Êtes-vous d'accord que toute partie non vide de $\mathbb N\cup\{-\infty\}$ possède un plus petit élément ? Tant mieux. Notons $b$ le degré de $B$ et $\beta$ son coefficient dominant. L'ensemble $\mathcal D=\{\deg(A-BK)\mid K\in\mathbb K[X]\}$ est une partie non vide de $\mathbb N\cup\{-\infty\}$, donc possède un plus petit élément $r$. Notons $Q\in\mathbb K[X]$ un polynôme pour lequel $\deg(A-BQ)=r$, puis posons $R=A-BQ$. Est-il vrai que $\deg(R)<\deg(B)$ ?
Par l'absurde, supposons $r\geqslant b$ et notons $\rho$ le coefficient dominant de $R$. Alors $\deg\left(R-\dfrac\rho\beta X^{r-b}B\right)<r$ car la soustraction de $\dfrac\rho\beta X^{r-b}B$ tue le terme dominant $\rho X^r$ de $R$. Pourtant, $\deg\left(R-\dfrac\rho\beta X^{r-b}B\right)=\deg(A-BK)\in\mathcal D$ pour $K=Q+\dfrac\rho\beta X^{r-b}$, donc la minimalité de $r$ est contredite et $r<b$ comme voulu.
                • Unicité : Soient (Q 1 , R1 ) et (Q 2 , R2 ) deux couples de division euclidienne de A par B. Si Q 1 6= Q 2 , alors
                  deg(Q 1 − Q 2 ) ⩾ 0, donc :
$$\deg(B)\leqslant\deg(B)+\deg(Q_1-Q_2)\leqslant\deg\big(B(Q_1-Q_2)\big)=\deg(R_1-R_2)\leqslant\max\{\deg(R_1),\deg(R_2)\}<\deg(B)$$
— contradiction. Ainsi $Q_1=Q_2$, donc $R_1=A-BQ_1=A-BQ_2=R_2$.

    Telle qu’elle est définie, la notion de divisibilité aurait pu dépendre du corps K, mais en fait non.


   Théorème (Divisibilité dans C[X ] de polynômes réels) Soient A, B ∈ R[X ] — à coefficients réels, donc.
                                   A divise B dans C[X ] si et seulement si A divise B dans R[X ].


             Démonstration On peut effectuer a priori deux divisions euclidiennes de B par A, une dans R[X ] et une dans
             C[X ]. Cela dit, la division euclidienne dans R[X ] est aussi une division euclidienne dans C[X ], donc par unicité
             de la division euclidienne dans C[X ], les deux divisions euclidiennes coïncident et le résultat en découle.

    À partir de ce théorème dans K[X ] identique à celui que nous avons démontré dans Z, deux chemins naturels d’étude de
K[X ] se présentent à nous. Nous pourrions suivre la piste arithmétique des PGCD, relations de Bézout, lemme d’Euclide et
prouver que les polynômes possèdent une et une seule factorisation irréductible, cet analogue polynomial de la factorisation
première dans Z. Le long de ce chemin, les preuves sont essentiellement les mêmes que dans Z, mais nous verrons cela plus
tard au chapitre « Arithmétique des polynômes et fractions rationnelles ». L’autre chemin que nous suivons à présent, c’est
celui des racines, très spécifique aux polynômes et qui nous permet de contourner l’arithmétique encore quelques temps.




       3      RACINES

       3.1 RACINES ET MULTIPLICITÉS

   Théorème (Division euclidienne par X − λ) Soient λ ∈ K et P ∈ K[X ]. Le reste de la division euclidienne de P par
   X − λ est P(λ).


             Démonstration La division de P par X −λ s’écrit P = (X −λ)Q+a pour certains Q ∈ K[X ] et a ∈ K. L’application
             d’évaluation T 7−→ T (λ) étant un morphisme d’anneaux : P(λ) = (λ − λ) Q(λ) + a = a.

    De ce résultat découle la double définition suivante.


    Définition (Racine) Soient P ∈ K[X ] et λ ∈ K. On dit que λ est une racine de P (dans K) si l’une des deux assertions
   équivalentes suivantes est vraie : P(λ) = 0      ou bien :       P est divisible par X − λ.


✖ Attention ! La précision « racine DANS $\mathbb K$ » n'est pas superflue. Le polynôme $X^2+1$ n'a pas de racine dans $\mathbb R$, mais il en a deux dans $\mathbb C$, à savoir $i$ et $-i$.

    Via la notion de racine, on ramène souvent les problèmes de divisibilité à des problèmes d’évaluation — et vice versa.

**Exemple** Pour tout $n\in\mathbb N$, le reste de la division euclidienne de $X^n$ par $X^2-3X+2$ vaut $(2^n-1)X-(2^n-2)$.


                                                                  6

## L1 p. 7
Christophe Bertault — Mathématiques en MPSI



**Démonstration** Soit $n\in\mathbb N$. La division euclidienne de $X^n$ par $X^2-3X+2$ s'écrit $X^n=(X-1)(X-2)Q+aX+b$ pour certains $Q\in\mathbb R[X]$ et $a,b\in\mathbb R$. Après évaluation en 1 et 2, $1=a+b$ et $2^n=2a+b$, donc $a=2^n-1$ et $b=2-2^n$.

**Définition-théorème (Multiplicité)** Soient $P\in\mathbb K[X]$ non nul et $\lambda\in\mathbb K$.
- **Définition :** L'ensemble $\{k\in\mathbb N\mid(X-\lambda)^k\text{ divise }P\}$ possède un plus grand élément $m$ appelé la *multiplicité de $\lambda$ dans $P$*. Pour résumer, on dit souvent que $m$ est la plus grande puissance de $X-\lambda$ qui divise $P$. En particulier, dire que $\lambda$ est de multiplicité 0 dans $P$, c'est dire que $\lambda$ n'est pas racine de $P$. Une racine est dite *simple* si elle est de multiplicité 1, *double* si elle est de multiplicité 2, etc.
Plus concrètement, $m$ est caractérisé par les deux propositions équivalentes suivantes :
— $P$ est divisible par $(X-\lambda)^m$ mais pas par $(X-\lambda)^{m+1}$.
— Il existe $Q\in\mathbb K[X]$ pour lequel $P=(X-\lambda)^mQ$ et $Q(\lambda)\neq0$.
(ii) **Caractérisation de la multiplicité par les dérivées successives :** Soit $m\in\mathbb N$. $\lambda$ est de multiplicité $m$ dans $P$ si et seulement si $P^{(i)}(\lambda)=0$ pour tout $i\in[\![0,m-1]\!]$ mais $P^{(m)}(\lambda)\neq0$. Il en découle que si $\lambda$ est de multiplicité $m\geqslant1$ dans $P$, $\lambda$ est de multiplicité $m-1$ dans $P'$.

**Démonstration**
(i) Pour montrer que l'ensemble $\mathcal M=\{k\in\mathbb N\mid(X-\lambda)^k\text{ divise }P\}$ possède un plus grand élément, montrons que c'est une partie non vide majorée de $\mathbb N$. Or déjà, $\mathcal M$ contient 0. Montrons maintenant que $\deg(P)$ majore $\mathcal M$. Pour tout $k\in\mathcal M$, $P=(X-\lambda)^kQ$ pour un certain $Q\in\mathbb K[X]$, or $Q\neq0$ car $P\neq0$, donc $\deg(Q)\geqslant0$, et enfin $k\leqslant\deg(Q)+k=\deg((X-\lambda)^kQ)=\deg(P)$.
(ii) Montrons seulement l'équivalence, le résultat sur la dérivation en découle directement. L'air de rien, la formule de Taylor nous fournit facilement la division euclidienne de $P$ par $(X-\lambda)^m$ :
$$P\overset{\text{Taylor}}=\sum_{i=0}^{+\infty}\frac{P^{(i)}(\lambda)}{i!}(X-\lambda)^i=(X-\lambda)^m\sum_{i=m}^{+\infty}\frac{P^{(i)}(\lambda)}{i!}(X-\lambda)^{i-m}+\underbrace{\sum_{i=0}^{m-1}\frac{P^{(i)}(\lambda)}{i!}(X-\lambda)^i}_{\text{Degré strictement inférieur à }m}.$$
On en tire les équivalences suivantes :
$$\begin{aligned}\lambda\text{ est de multiplicité au moins }m\text{ dans }P&\iff(X-\lambda)^m\text{ divise }P\iff\sum_{i=0}^{m-1}\frac{P^{(i)}(\lambda)}{i!}(X-\lambda)^i=0\\&\iff\sum_{i=0}^{m-1}\frac{P^{(i)}(\lambda)}{i!}X^i=0\quad\text{après composition à droite par }X+\lambda\\&\iff\forall i\in[\![0,m-1]\!],\ P^{(i)}(\lambda)=0.\end{aligned}$$
A fortiori : $\lambda$ est de multiplicité au moins $m+1$ dans $P\iff\forall i\in[\![0,m]\!]$, $P^{(i)}(\lambda)=0$, donc $\lambda$ est de multiplicité exactement $m$ si et seulement si $P^{(i)}(\lambda)=0$ pour tout $i\in[\![0,m-1]\!]$ mais $P^{(m)}(\lambda)\neq0$.
Exemple 1 est de multiplicité 2 dans le polynôme P = X 4 + 3X 3 − 3X 2 − 7X + 6, car d’abord P(1) = 1 + 3 − 3 − 7 + 6 = 0,
ensuite P ′ = 4X 3 + 9X 2 − 6X − 7 donc P ′ (1) = 0, et enfin P ′′ = 12X 2 + 18X − 6 donc P ′′ (1) = 24 6= 0.

    Soient A, B ∈ K[X ] avec B 6= 0. On l’a vu, le reste de la division euclidienne de A par B peut être calculé à partir des
racines de B. Pour B = (X − 2)3 (X + 3), cette division s’écrit A = (X − 2)3 (X + 3) Q + aX 3 + bX 2 + cX + d pour certains
Q ∈ R[X ] et a, b, c, d ∈ R. On n’obtient que deux équations linéaires en évaluant en 2 et −3 alors qu’il nous en faut quatre
pour calculer a, b, c et d, mais la multiplicité de 2 dans B cache deux équations supplémentaires. Pour les faire surgir, on
dérive ! Le réel 2 est de multiplicité au moins 3 dans BQ = (X − 2)3 (X + 3) Q, donc au moins 2 dans (BQ)′ et au moins 1
dans (BQ)′′ . Deux nouvelles équations en découlent : A′ (2) = 12a + 4b + c et A′′ (2) = 12a + 2b, et on conclut en
résolvant un système linéaire 4 × 4.

Exemple      Pour tout n ∈ N∗ , le reste de la division euclidienne de X n par X (X − 1)2 vaut (n − 1) X 2 − (n − 2) X .
             Démonstration La division euclidienne étudiée s’écrit X n = X (X − 1)2 Q + aX 2 + bX + c pour certains Q ∈ R[X ]
             et a, b, c ∈ R. Évaluons en 0 : c = 0, puis en 1 : a+ b+c = 1. Ainsi a+ b = 1 et c = 0, mais il nous manque
             une équation. Dérivons puis évaluons en 1, sachant que 1 est de multiplicité 2 dans X (X − 1)2 Q : 2a + b = n.
             Après calcul : a = n − 1, b = 2 − n et c = 0.


**Théorème (Racines complexes d'un polynôme réel)** Soient $P\in\mathbb R[X]$ — à coefficients réels, donc — et $\lambda\in\mathbb C$. Alors $\lambda$ et $\overline\lambda$ ont la même multiplicité dans $P$.



                                                                 7

## L1 p. 8
Christophe Bertault — Mathématiques en MPSI



**Démonstration** L'application $T\longmapsto\overline T$ est un automorphisme d'anneau de $\mathbb C[X]$, donc pour tout $k\in\mathbb N$ :
$$\begin{aligned}(X-\lambda)^k\text{ divise }P&\iff\exists Q\in\mathbb C[X],\ P=(X-\lambda)^kQ\iff\exists Q\in\mathbb C[X],\ \overline P=\overline{(X-\lambda)^kQ}\\&\iff\exists Q\in\mathbb C[X],\ \overline P=(X-\overline\lambda)^k\overline Q\iff(X-\overline\lambda)^k\text{ divise }\overline P,\end{aligned}$$
donc en effet, $\lambda$ et $\overline\lambda$ ont la même multiplicité dans $P$.


       3.2 NOMBRE MAXIMAL DE RACINES

    On dit souvent qu’on factorise par les racines, mais en réalité, ce ne sont pas les racines λ qu’on met en facteur, ce sont
les polynômes X − λ.


**Théorème (Factorisation par les racines)** Soient $P\in\mathbb K[X]$ non nul et $\lambda_1,\dots,\lambda_r$ des racines distinctes de $P$ de multiplicités respectives $m_1,\dots,m_r$. Alors $(X-\lambda_1)^{m_1}\dots(X-\lambda_r)^{m_r}$ divise $P$. En particulier, $m_1+\dots+m_r\leqslant\deg(P)$.

**Démonstration** Montrons par récurrence que pour tout $k\in[\![1,r]\!]$, $(X-\lambda_1)^{m_1}\dots(X-\lambda_k)^{m_k}$ divise $P$.
**Initialisation :** $\lambda_1$ est racine de $P$ de multiplicité $m_1$, donc $(X-\lambda_1)^{m_1}$ divise $P$.
**Hérédité :** Soit $k\in[\![1,r-1]\!]$. Faisons l'hypothèse que $(X-\lambda_1)^{m_1}\dots(X-\lambda_k)^{m_k}$ divise $P$.
— Dans ces conditions, $P=(X-\lambda_1)^{m_1}\dots(X-\lambda_k)^{m_k}A$ pour un certain $A\in\mathbb K[X]$.
— Ensuite, si on note $\alpha$ la multiplicité de $\lambda_{k+1}$ dans $A$, $A=(X-\lambda_{k+1})^\alpha B$ pour un certain $B\in\mathbb K[X]$ avec $B(\lambda_{k+1})\neq0$. Et comme $(X-\lambda_{k+1})^\alpha$ divise $A$, il divise aussi $P$, donc $\alpha\leqslant m_{k+1}$.
— Enfin, $P=(X-\lambda_{k+1})^{m_{k+1}}C$ pour un certain $C\in\mathbb K[X]$ avec $C(\lambda_{k+1})\neq0$.
Il découle de ces trois points que : $(X-\lambda_1)^{m_1}\dots(X-\lambda_k)^{m_k}(X-\lambda_{k+1})^\alpha B=(X-\lambda_{k+1})^{m_{k+1}}C$. Divisons par $(X-\lambda_{k+1})^\alpha$ grâce à l'intégrité de $\mathbb K[X]$ : $(X-\lambda_1)^{m_1}\dots(X-\lambda_k)^{m_k}B=(X-\lambda_{k+1})^{m_{k+1}-\alpha}C$. Or le polynôme de gauche n'admet pas $\lambda_{k+1}$ pour racine, donc celui de droite non plus, donc $\alpha=m_{k+1}$. Conclusion : $(X-\lambda_{k+1})^{m_{k+1}}$ divise $A$, donc $(X-\lambda_1)^{m_1}\dots(X-\lambda_{k+1})^{m_{k+1}}$ divise $P$.

**Exemple** À quelle condition nécessaire et suffisante sur $n\in\mathbb N$ le polynôme $X^2+1$ divise-t-il $X^n+1$ ? Réponse : $n\equiv2\ [4]$.
**Démonstration**
$$\begin{aligned}X^2+1\text{ divise }X^n+1&\iff i\text{ et }-i\text{ sont racines de }X^n+1\\&\iff i\text{ est racine de }X^n+1\text{ car }X^n+1\text{ est à coefficients réels}\iff i^n+1=0\\&\iff e^{\frac{in\pi}2}=e^{i\pi}\iff\frac{n\pi}2\equiv\pi\ [2\pi]\iff n\equiv2\ [4].\end{aligned}$$
Dans cette chaîne d'équivalences, le théorème de factorisation par les racines justifie l'implication : $i$ et $-i$ sont racines de $X^n+1\implies X^2+1$ divise $X^n+1$.


Exemple Le polynôme (X − 1)4 X 2 (X + 2) possède en tout trois racines distinctes, à savoir 1 de multiplicité 4, 0 qui est
double et −2 qui est simple. On dit en revanche qu’il possède 7 = 4 + 2 + 1 racines comptées avec multiplicité.


  Théorème (Rigidité de K[X ]) Un polynôme NON NUL P ∈ K[X ] possède au plus deg(P) racines comptées avec
  multiplicité. En particulier, seul le polynôme nul possède une infinité de racines.



✖ Attention ! **En dépit des apparences, ce théorème est l'un des plus importants du chapitre !**

Un polynôme de degré n ne possède pas forcément n racines comptées avec multiplicité. Nous verrons que c’est le cas si
K = C, mais pas si K = R. Par exemple, le polynôme réel X 2 + 1 est de degré 2 mais n’a pas de racine réelle.

Exemple Soit P ∈ C[X ]. On suppose que P(n) = n3 − n2 + 1 pour tout n ∈ N. Alors P = X 3 − X 2 + 1, donc après coup,
P(z) = z 3 − z 2 + 1 pour tout z ∈ C !
             Démonstration On connaît les valeurs et même une expression polynomiale de P sur N, mais un polynôme
             n’est pas une fonction. Les coefficients de l’expression de P sur N sont-ils les coefficients de P tout court ? La
             réponse est oui par rigidité. Par hypothèse, le polynôme P − X 3 + X 2 − 1 admet tout entier naturel pour racine,
             il possède donc une infinité de racines, donc il est nul par rigidité. En d’autres termes, P = X 3 − X 2 + 1.


                                                                    8

## L1 p. 9
Christophe Bertault — Mathématiques en MPSI



     On le voit bien sur cet exemple, la rigidité de K[X ] est un principe de « dés-évaluation » — le terme n’existe pas,
je l’invente. Évaluer, c’est passer d’une égalité polynomiale à une égalité de nombres. Dés-évaluer, c’est faire le contraire
et remonter d’une collection d’égalités de nombres à une égalité polynomiale. Concrètement, quand on connaît certaines
valeurs d’un polynôme P, il est souvent fructueux de les interpréter en termes de racines d’un autre polynôme Q. Si Q a trop
de racines, il est nul par rigidité et on en tire des informations sur P.
**Exemple** La fonction $x\longmapsto\sqrt[3]{x^2+1}$ n'est pas polynomiale sur $\mathbb R$.
**Démonstration** Supposons par l'absurde qu'il existe un polynôme $P\in\mathbb R[X]$ pour lequel $P(x)=\sqrt[3]{x^2+1}$ pour tout $x\in\mathbb R$. Le polynôme $P^3-X^2-1$ possède alors une infinité de racines, en l'occurrence tous les réels, il est donc nul par rigidité, et ainsi $P^3=X^2+1$. En particulier, $3\deg(P)=2$ donc $\deg(P)=\frac23$ — contradiction.

**Exemple** Soit $P\in\mathbb R[X]$. On suppose que $P$ est de degré $n$ entier et que $P(k)=\dfrac1k$ pour tout $k\in[\![1,n+1]\!]$. Dans ces conditions : $P(-1)=n+1$.
**Démonstration**
- **Analyse des hypothèses :** Le polynôme $XP(X)-1$ admet $1,2,\dots,n+1$ pour racines, soit déjà $n+1$ racines distinctes. Cela dit, il est justement de degré $n+1$, donc $XP(X)-1=\lambda\prod_{k=1}^{n+1}(X-k)$ pour un certain $\lambda\in\mathbb R^*$. Évaluons en 0 : $-1=\lambda\prod_{k=1}^{n+1}(-k)$, i.e. $\lambda=\dfrac{(-1)^n}{(n+1)!}$. Conclusion : $XP(X)=1+\dfrac{(-1)^n}{(n+1)!}\prod_{k=1}^{n+1}(X-k)$.
- **Calcul de $P(-1)$ :** Évaluons ce résultat en $-1$ :
$$-P(-1)=1+\frac{(-1)^n}{(n+1)!}\prod_{k=1}^{n+1}(-(k+1))=1+\frac{(-1)^n}{(n+1)!}\times(-1)^{n+1}(n+2)!=1-(n+2),\quad\text{donc }P(-1)=n+1.$$


**Théorème (Identification polynôme/fonction polynomiale)** Le morphisme d'anneaux $P\longmapsto\widetilde P$ est injectif de $\mathbb K[X]$ dans $\mathbb K^{\mathbb K}$. En d'autres termes, pour tous $P,Q\in\mathbb K[X]$, si les fonctions polynomiales $\widetilde P$ et $\widetilde Q$ sont égales, les polynômes $P$ et $Q$ eux-mêmes le sont, i.e. ont les mêmes coefficients.

**Démonstration** Montrons que $\mathrm{Ker}\,f=\{0\}$. Soit $P\in\mathrm{Ker}\,f$. La fonction $f(P)=\widetilde P$ est identiquement nulle sur $\mathbb K$, donc $P$ possède une infinité de racines car ici $\mathbb K\in\{\mathbb R,\mathbb C\}$, donc $P=0$ par rigidité.


       3.3 POLYNÔMES SCINDÉS ET THÉORÈME DE D’ALEMBERT-GAUSS

   Définition (Polynôme scindé) Soit P ∈ K[X ]. On dit que P est scindé (sur K) s’il est non nul et possède exactement
   deg(P) racines (dans K) comptées avec multiplicité.
   Il est équivalent d’exiger que P puisse être écrit sous la forme P = a(X −λ1 )m1 . . . (X −λ r )mr avec a le coefficient dominant
   de P, λ1 , . . . , λ r ses racines distinctes dans K — éventuellement aucune — et m1 , . . . , m r leurs multiplicités respectives.



                      Forme scindée      =     3 INFORMATIONS (racines, multiplicités, coefficient dominant)


✖ Attention ! La précision « scindé SUR $\mathbb K$ » n'est pas superflue car un polynôme peut avoir des racines complexes mais aucune réelle. Par exemple, $X^2+1=(X+i)(X-i)$ est scindé sur $\mathbb C$, mais pas sur $\mathbb R$.

**Exemple** Le polynôme $X^n-1$ est scindé sur $\mathbb C$ pour tout $n\in\mathbb N^*$ : $X^n-1=\prod_{\omega\in\mathbb U_n}(X-\omega)=\prod_{k=0}^{n-1}\left(X-e^{\frac{2ik\pi}n}\right)$.
**Démonstration** $X^n-1$ est non nul et admet les $n$ éléments de $\mathbb U_n$ pour racines distinctes. Cela dit, $X^n-1$ possède au plus $n$ racines comptées avec multiplicité pour une raison de degré, donc forcément, il en possède exactement $n$, donc est scindé sur $\mathbb C$.

**Exemple** Le polynôme $X^3+27$ est scindé sur $\mathbb C$ et sa forme scindée est $X^3+27=(X-3)\left(X-3e^{\frac{i\pi}3}\right)\left(X-3e^{-\frac{i\pi}3}\right)$.
**Démonstration** Pour tout $r\in\mathbb C$ : $r^3+27=0\iff r^3=-27=\left(3e^{\frac{i\pi}3}\right)^3\iff\exists k\in[\![0,2]\!],\ r=3e^{\frac{i\pi}3+\frac{2ik\pi}3}$.
Les racines complexes de $X^3+27$ sont ainsi $3e^{\frac{i\pi}3}$ pour $k=0$, $-3$ pour $k=1$ et $3e^{-\frac{i\pi}3}$ pour $k=2$. Ces trois racines sont distinctes et $X^3+27$ est de degré 3, donc scindé sur $\mathbb C$ à racines simples, et par ailleurs unitaire.


                                                                   9

## L1 p. 10
Christophe Bertault — Mathématiques en MPSI



    Mais finalement, tout polynôme possède-t-il une racine ? Question essentielle à laquelle nous n’avons pas encore répondu.
La réponse affirmative suivante est un théorème majeur de l’algèbre.


  Théorème (Théorème de d’Alembert-Gauss) Tout polynôme non constant de C[X ] possède une racine COMPLEXE.
  A fortiori, tout polynôme non nul de C[X ] est scindé sur C.


             Démonstration Nous démontrerons la première partie du théorème au chapitre « Topologie de R et C ». Le
             caractère scindé de tout polynôme non nul de C[X ] en découle aisément par récurrence.

✖ Attention ! Le théorème est faux sur $\mathbb R$ — un polynôme non nul de $\mathbb R[X]$ peut ne pas avoir de racine RÉELLE, par exemple le polynôme $X^2+1$.


   Les multiplicités sont aux polynômes ce que les valuations p-adiques sont aux entiers. Le critère de divisibilité qui suit se
démontre ainsi dans C[X ] comme son analogue dans Z.


   Théorème (Divisibilité dans C[X ] et racines) Soient A, B ∈ C[X ] non nuls. Alors A divise B si et seulement si pour
  tout λ ∈ C, la multiplicité de λ dans A est inférieure à sa multiplicité dans B.


    Ce théorème ramène toute question de divisibilité à une comparaison de multiplicités, mais une telle réduction n’est
possible que dans C[X ] car grâce au théorème de d’Alembert-Gauss, on connaît tout d’un polynôme complexe quand on
connaît son coefficient dominant, ses racines et leurs multiplicités. Ici, les coefficients dominants ne servent à rien car la
relation de divisibilité n’y est pas sensible.


       3.4 RELATIONS COEFFICIENTS-RACINES

   Le théorème de d’Alembert-Gauss nous permet d’explorer dans ce paragraphe quelques relations universelles liant les
coefficients d’un polynôme de C[X ] à ses racines.
- **Polynômes de degré 2 :** Soit $P=a_2X^2+a_1X+a_0\in\mathbb C[X]$ de racines $\lambda_1$ et $\lambda_2$ comptées avec multiplicité. Alors : $P=a_2(X-\lambda_1)(X-\lambda_2)=a_2X^2-a_2(\lambda_1+\lambda_2)X+a_2\lambda_1\lambda_2$, donc après identification : $\lambda_1+\lambda_2=-\dfrac{a_1}{a_2}$ et $\lambda_1\lambda_2=\dfrac{a_0}{a_2}$.
- **Polynômes de degré 3 :** Soit $P=a_3X^3+a_2X^2+a_1X+a_0\in\mathbb C[X]$ de racines $\lambda_1,\lambda_2,\lambda_3$ comptées avec multiplicité. Alors : $P=a_3(X-\lambda_1)(X-\lambda_2)(X-\lambda_3)=a_3X^3-a_3(\lambda_1+\lambda_2+\lambda_3)X^2+a_3(\lambda_1\lambda_2+\lambda_1\lambda_3+\lambda_2\lambda_3)X-a_3\lambda_1\lambda_2\lambda_3$, donc après identification : $\lambda_1+\lambda_2+\lambda_3=-\dfrac{a_2}{a_3}$, $\lambda_1\lambda_2\lambda_3=-\dfrac{a_0}{a_3}$ et $\lambda_1\lambda_2+\lambda_1\lambda_3+\lambda_2\lambda_3=\dfrac{a_1}{a_3}$.
    Le résultat qui suit généralise les calculs précédents par « simple » développement du produit (X − λ1 ) . . . (X − λn ).


**Théorème (Relations coefficients-racines)** Soit $P=a_nX^n+\dots+a_1X+a_0\in\mathbb C[X]$ de degré $n\geqslant1$ et de racines $\lambda_1,\dots,\lambda_n$ comptées avec multiplicité. Si on pose $\sigma_k=\sum_{1\leqslant i_1<\dots<i_k\leqslant n}\lambda_{i_1}\dots\lambda_{i_k}$ pour tout $k\in[\![1,n]\!]$, alors :
$$P=a_n\prod_{i=1}^n(X-\lambda_i)=a_n\left(X^n-\sigma_1X^{n-1}+\sigma_2X^{n-2}-\sigma_3X^{n-3}+\dots+(-1)^n\sigma_n\right).$$

**Démonstration** En développant $(X-\lambda_1)\dots(X-\lambda_n)$, on obtient $2^n$ termes dont chacun repose sur un choix de $X$ ou $-\lambda_1$, puis $X$ ou $-\lambda_2$, …, et enfin $X$ ou $-\lambda_n$. Un terme de degré $k\in[\![1,n]\!]$ apparaît chaque fois qu'on choisit $k$ fois l'indéterminée $X$ et $n-k$ coefficients $-\lambda_i$, donc le coefficient de degré $k$ de $(X-\lambda_1)\dots(X-\lambda_n)$ est la somme des mini-contributions $(-1)^k\sum_{1\leqslant i_1<\dots<i_k\leqslant n}\lambda_{i_1}\dots\lambda_{i_k}$. Le résultat en découle.

La relation obtenue n'exprime pas les racines $\lambda_1,\dots,\lambda_n$ de $P$ en fonction de ses coefficients $a_0,\dots,a_n$, mais par identification, nous pouvons en tirer $\sigma_k$ en fonction de $a_0,\dots,a_n$ pour tout $k\in[\![1,n]\!]$ : $\sigma_k=(-1)^k\dfrac{a_{n-k}}{a_n}$. Vues comme fonctions de $\lambda_1,\dots,\lambda_n$, les expressions $\sigma_1,\dots,\sigma_n$ sont appelées les *fonctions symétriques élémentaires de $\lambda_1,\dots,\lambda_n$* — symétriques parce qu'elles ne dépendent pas de l'ordre dans lequel on a rangé $\lambda_1,\dots,\lambda_n$. Deux d'entre elles sont particulièrement naturelles :
$$\sigma_1=\sum_{k=1}^n\lambda_k\ \text{(somme des racines)}\quad\text{et}\quad\sigma_n=\prod_{k=1}^n\lambda_k\ \text{(produit des racines)}.$$


                                                                           10

## L1 p. 11
Christophe Bertault — Mathématiques en MPSI



Mais pour que tout soit bien clair, détaillons $\sigma_1,\sigma_2,\sigma_3$ et $\sigma_4$ dans le cas où $n=4$ : $\sigma_1=\lambda_1+\lambda_2+\lambda_3+\lambda_4$, $\sigma_2=\lambda_1\lambda_2+\lambda_1\lambda_3+\lambda_1\lambda_4+\lambda_2\lambda_3+\lambda_2\lambda_4+\lambda_3\lambda_4$, $\sigma_3=\lambda_1\lambda_2\lambda_3+\lambda_1\lambda_2\lambda_4+\lambda_1\lambda_3\lambda_4+\lambda_2\lambda_3\lambda_4$ et $\sigma_4=\lambda_1\lambda_2\lambda_3\lambda_4$.

**Exemple** Pour tout $n\geqslant2$ : $\sum_{k=0}^{n-1}e^{\frac{2ik\pi}n}=\sum_{\omega\in\mathbb U_n}\omega=0$ et $\prod_{k=0}^{n-1}e^{\frac{2ik\pi}n}=\prod_{\omega\in\mathbb U_n}\omega=(-1)^{n+1}$.
**Démonstration** Nous avons déjà calculé ces deux quantités à la main, mais notre but est différent ici. Dans le contexte du polynôme scindé $X^n-1$ : $\sigma_1=\sum_{\omega\in\mathbb U_n}\omega$ et $\sigma_n=\prod_{\omega\in\mathbb U_n}\omega$ et les relations coefficients-racines s'écrivent : $X^n-1=X^n-\sigma_1X^{n-1}+\dots+(-1)^n\sigma_n$, donc $\sigma_1=0$ et $\sigma_n=(-1)^{n+1}$.

**Exemple** Le polynôme $X^3-3X+4$ est scindé sur $\mathbb C$ d'après le théorème de d'Alembert-Gauss — mais pas forcément sur $\mathbb R$ — et nous pouvons noter $x$, $y$ et $z$ ses trois racines complexes comptées avec multiplicité. L'unique polynôme unitaire de degré 3 dont les racines sont $xy$, $xz$ et $yz$ est alors le polynôme $X^3+3X^2-16$.
Vous verrez ci-dessous qu'on arrive au résultat sans jamais avoir eu la moindre idée de ce que valent $x$, $y$ et $z$.
**Démonstration** Il s'agit de calculer explicitement les coefficients du polynôme $(X-xy)(X-xz)(X-yz)$. Posons pour cela $\sigma_1=x+y+z$, $\sigma_2=xy+yz+zx$ et $\sigma_3=xyz$. Les relations coefficients-racines du polynôme $X^3-2X+5$ s'écrivent : $\sigma_1=0$, $\sigma_2=-3$ et $\sigma_3=-4$, donc :
$$\begin{aligned}(X-xy)(X-xz)(X-yz)&=X^3-(xy+xz+yz)X^2+(x^2yz+xy^2z+xyz^2)X-x^2y^2z^2\\&=X^3-\sigma_2X^2+\sigma_1\sigma_3X-\sigma_3^2=X^3+3X^2-16.\end{aligned}$$




       4      UN POLYNÔME, C ’EST COMBIEN D’INFORMATIONS ?

       4.1 RÉSUMÉ DU CHAPITRE ET PERSPECTIVES

   Donnons-nous un polynôme P ∈ C[X ] non nul de degré n. Que suffit-il de connaître pour connaître P entièrement ? On
peut répondre de trois manières à cette question.
    — Par définition, P est entièrement déterminé par ses coefficients :              P = a n X n + . . . + a1 X + a0 .
    — D’après le théorème de d’Alembert-Gauss, P est entièrement déterminé par son coefficient dominant et de ses racines
      complexes comptées avec multiplicité : P = an (X − λ1 ) . . . (X − λn ).
    — D’après la théorie des polynômes d’interpolation de Lagrange du prochain paragraphe, P est entièrement déterminé
      par la donnée de n + 1 valeurs P(x 1 ), . . . , P(x n+1 ).
   Dans les trois cas, P est entièrement déterminé par une collection de n + 1 nombres — soit n + 1 coefficients, soit le
coefficient dominant et les n racines complexes comptées avec multiplicité, soit n + 1 valeurs. À mes yeux, cette trinité de
points de vue est très importante, car manipuler des polynômes, c’est jongler avec les points de vue.
    Si on creuse un peu, pourtant, il est très curieux que les deux premiers points de vue soient équivalents. Pour la clarté du
propos, supposons P unitaire, i.e. que an = 1. Connaître P revient alors connaître au choix soit ses coefficients a0 , . . . , an−1 ,
soit ses racines λ1 , . . . , λn . La bizarrerie de l’affaire, c’est qu’on modifie P = X n + an−1 X n−1 + . . . + a0 = (X − λ1 ) . . . (X − λn )
quand on modifie l’ordre des coefficients mais pas quand on modifie l’ordre des racines, indiscernables par commutativité
de K[X ]. Il y a ainsi autant d’information dans la collection ordonnée des coefficients que dans la collection non ordonnée
des racines alors qu’on manipule n nombres dans les deux cas.
    Le point intéressant, c’est que a0 , . . . , an−1 et λ1 , . . . , λn ont beau déterminer entièrement P, on ne connaît pas P de la
même manière selon qu’on connaît les uns ou les autres. Quand on connaît λ1 , . . . , λn , on n’a qu’à développer le produit
P = (X − λ1 ) . . . (X − λn ) pour calculer a0 , . . . , an−1 . Le résultat, ce sont les relations coefficients-racines, mais à défaut
d’exprimer chaque racine individuellement en fonction des coefficients, ces relations donnent à toutes les racines le même
rôle. En sens inverse, on ne sait pas faire, on ne sait pas calculer les racines à partir des coefficients et cette affirmation
est fortement liée à l’indiscernabilité des racines. On aurait bien aimé pouvoir exprimer les racines à partir des coefficients
à l'aide des symboles $+$, $\times$, $\div$ et $\sqrt[k]{\cdot}$ comme on sait le faire avec les polynômes de degré 2. Des formules sont disponibles
jusqu’au degré n = 4, mais à partir de n = 5, un théorème profond énonce qu’aucune formule ne saurait convenir.




                                                                       11

## L1 p. 12
Christophe Bertault — Mathématiques en MPSI



         4.2 INTERPOLATION DE LAGRANGE

Étant donnés des réels $x_1,\dots,x_n$ pour lesquels $x_1<\dots<x_n$ et des réels $y_1,\dots,y_n$ quelconques, le problème de l'*interpolation* consiste à construire des fonctions $f:[x_1,x_n]\longrightarrow\mathbb R$ pour lesquelles $f(x_i)=y_i$ pour tout $i\in[\![1,n]\!]$. Il existe bien sûr beaucoup de fonctions de ce genre, on peut par exemple en construire une en reliant linéairement les points de coordonnées $(x_1,y_1),\dots,(x_n,y_n)$. La méthode d'*interpolation de Lagrange* de ce paragraphe propose une autre approche.

**Définition (Polynômes de Lagrange d'une famille de points distincts)** Soient $x_1,\dots,x_n\in\mathbb K$ distincts. Pour tout $i\in[\![1,n]\!]$, on pose $L_i=\prod_{1\leqslant k\leqslant n,\,k\neq i}\dfrac{X-x_k}{x_i-x_k}$. Les polynômes $L_1,\dots,L_n$ sont appelés les *polynômes de Lagrange de $x_1,\dots,x_n$*.
**Propriété fondamentale :** Pour tous $i,j\in[\![1,n]\!]$ : $L_i(x_j)=\delta_{ij}$. En particulier, $L_i$ admet $x_1,\dots,x_{i-1},x_{i+1},\dots,x_n$ pour racines.

Pour $n=3$ : $L_1=\dfrac{(X-x_2)(X-x_3)}{(x_1-x_2)(x_1-x_3)}$, $L_2=\dfrac{(X-x_1)(X-x_3)}{(x_2-x_1)(x_2-x_3)}$ et $L_3=\dfrac{(X-x_1)(X-x_2)}{(x_3-x_1)(x_3-x_2)}$.

**Théorème (Polynôme d'interpolation de Lagrange de degré minimal)** Soient $x_1,\dots,x_n\in\mathbb K$ distincts. On note $L_1,\dots,L_n$ leurs polynômes de Lagrange. Pour tous $y_1,\dots,y_n\in\mathbb K$, $y_1L_1+\dots+y_nL_n$ est le seul polynôme $P\in\mathbb K_{n-1}[X]$ pour lequel $P(x_i)=y_i$ pour tout $i\in[\![1,n]\!]$.


On rappelle que $\mathbb K_{n-1}[X]$ est l'ensemble des polynômes de degré AU PLUS $n-1$ de $\mathbb K[X]$.

**Démonstration** Fixons $y_1,\dots,y_n\in\mathbb K$ quelconques.
- **Existence :** Posons $P=y_1L_1+\dots+y_nL_n$. Les polynômes $L_1,\dots,L_n$ sont de degré au plus $n-1$, donc $P$ aussi. Ensuite, pour tout $j\in[\![1,n]\!]$ : $P(x_j)=y_1L_1(x_j)+\dots+y_nL_n(x_j)=y_j$.
- **Unicité :** Soient $P,Q\in\mathbb K_{n-1}[X]$ deux polynômes pour lesquels $P(x_i)=Q(x_i)=y_i$ pour tout $i\in[\![1,n]\!]$. Le polynôme $P-Q$ est lui aussi de degré au plus $n-1$ et admet $x_1,\dots,x_n$ pour racines distinctes, il est donc nul par rigidité, autrement dit $P=Q$.

**Exemple** Notons $f$ la fonction $x\longmapsto\sin\dfrac{x\pi}2$ sur $[0,4]$, pour laquelle : $f(0)=f(2)=f(4)=0$, $f(1)=1$ et $f(3)=-1$. Notons ensuite $L_0,\dots,L_4$ les polynômes de Lagrange de $0,\dots,4$. Le polynôme d'interpolation de Lagrange de $f$ aux points $0,\dots,4$ vaut alors $f(0)L_0+\dots+f(4)L_4=L_1-L_3$. Or :
$$L_1=-\frac16X(X-2)(X-3)(X-4)\quad\text{et}\quad L_3=-\frac16X(X-1)(X-2)(X-4),$$
donc $L_1-L_3=-\frac16X(X-2)(X-3)(X-4)+\frac16X(X-1)(X-2)(X-4)=\frac13X(X-2)(X-4)$.
[FIGURE p.12 : cinq courbes des polynômes de Lagrange $y=L_0(x)$, $y=L_1(x)$, $y=L_2(x)$, $y=L_3(x)$, $y=L_4(x)$ avec les points d'interpolation]
[FIGURE p.12 : courbe de $y=\sin\frac{x\pi}2$ (pointillés) avec les points d'interpolation]
[FIGURE p.12 : courbe de $y=L_1(x)-L_3(x)$ avec les points d'interpolation]

**Théorème (Détermination d'un polynôme par ses valeurs)** Soient $x_1,\dots,x_n\in\mathbb K$ distincts. On note $L_1,\dots,L_n$ leurs polynômes de Lagrange. Pour tout $P\in\mathbb K_{n-1}[X]$ : $P=\sum_{i=1}^nP(x_i)L_i$, et aucun autre polynôme de la forme $\sum_{i=1}^ny_iL_i$ ne coïncide avec $P$.



**Démonstration** Pour tout $P\in\mathbb K_{n-1}[X]$, $P$ envoie $x_i$ sur $P(x_i)$ pour tout $i\in[\![1,n]\!]$, donc d'après le théorème précédent, $P=P(x_1)L_1+\dots+P(x_n)L_n$.


                                                                                                  12

## L2 p. 8
Chapitre 20. Polynômes

      4     Évaluation en un point

      Définition 6
Soit $A=\sum_{k=0}^{+\infty}a_kX^k\in\mathbb K[X]$ et $\alpha\in\mathbb K$.
On appelle **évaluation** de $A$ en $\alpha$ le scalaire $A(\alpha)=\sum_{k=0}^{+\infty}a_k\alpha^k$.



      Remarques
       • Malgré les apparences, la somme définissant A(α) est finie : pour tout entier
naturel $n$ supérieur ou égal à $\deg A$, on a $A(\alpha)=\sum_{k=0}^na_k\alpha^k$.
• Soit $n\in\mathbb N$. L'évaluation en $\alpha\in\mathbb K$ d'un polynôme $A=\sum_{k=0}^na_kX^k$ de degré au plus $n$ peut s'effectuer à l'aide de $n$ multiplications et $n$ additions (ou soustractions) dans $\mathbb K$, grâce à la **méthode de Horner** :
$$A(\alpha)=\Big(\Big(\cdots\big((a_n\times\alpha+a_{n-1})\times\alpha+a_{n-2}\big)\times\alpha+\cdots\Big)\times\alpha+a_1\Big)\times\alpha+a_0.$$

      Ex. 2. Si A = 3X 3 − 4X 2 − 7X + 2 et α = 3 , on calcule :
$$A(\alpha)=\big((3\times3-4)\times3-7\big)\times3+2=26$$


      en 3 additions et 3 multiplications, au lieu des 3 additions et 5 multiplications demandées par
      la méthode la plus naïve (deux multiplications pour calculer les puissances α2 et α3 , puis trois
      multiplications par les coeﬃcients).




      Proposition 11
          Soit A et B deux polynômes de IK[X] ainsi que (α, λ, µ) ∈ IK3 . On a :
                  (λA + µB)(α) = λA(α) + µB(α)               et      (AB)(α) = A(α)B(α).
                                                                                 Démonstration page 728

      Principe de démonstration.            C’est une vérification directe à partir de la définition des
      opérations sur les polynômes.

782
Remarque : Le premier point de la proposition indique que, pour tout $\alpha\in\mathbb K$ l'application $\mathbb K[X]\longrightarrow\mathbb K$, $A\longmapsto A(\alpha)$ est linéaire.


      708

## L2 p. 11
III Fonctions polynomiales et racines


       III     Fonctions polynomiales et racines
       1     Fonction polynomiale
       Définition 9
Soit $A$ un polynôme de $\mathbb K[X]$. La fonction $\widetilde A:\mathbb K\longrightarrow\mathbb K$, $x\longmapsto A(x)$ est appelée
           fonction polynomiale associée au polynôme A.

Ex. 4. La fonction définie sur IK par $x\mapsto x^4+5x+10$ est la fonction polynomiale associée au
       polynôme X 4 + 5X + 10 .

       Définition 10
Soit $\mathcal I$ une partie de $\mathbb K$ et $f\in\mathbb K^{\mathcal I}$. La fonction $f$ est dite **polynomiale** s'il existe un polynôme $P\in\mathbb K[X]$ tel que $\forall x\in\mathcal I\ f(x)=P(x)$.

Ex. 5. La fonction $f$ définie sur $\mathbb R\setminus\{1\}$ par $f(x)=\dfrac{x^2-1}{x-1}$ est polynomiale. En effet, en posant
                                                               x−1
       P = X + 1 , on a ∀x ∈ IR \ {1}     f (x) = P (x) .


       2     Racines
       Définition 11
        Soit A ∈ IK[X]. Un élément α de IK est dit racine de A si A(α) = 0 .

       Proposition 14
         Soit A ∈ IK[X]. Un élément α de IK est racine de A si, et seulement si, (X − α)
         divise A.

       Démonstration. On sait (cf. proposition 13 de la page précédente) que X − α divise A si, et
       seulement si, le reste de la division euclidienne de A par X − α est nul. Cette division euclidienne
       s’écrit :
                             A = (X − α)Q + R avec deg R < deg(X − α) = 1.
       Le polynôme R est donc constant, et, en évaluant en α , on obtient R(α) = A(α) . Ainsi, le
       reste R est le polynôme constant A(α) . Ce reste est donc le polynôme nul si, et seulement si, α
       est racine de A . D’où le résultat.

       Remarque     Ce résultat avait déjà été obtenu dans le chapitre sur les nombres com-
       plexes (cf. proposition 22 de la page 168).

       Proposition 15
         Soit A ∈ IK[X] et p ∈ IN∗ . Si α1 , . . . , αp sont p racines distinctes de A, alors A
est divisible par $\prod_{i=1}^p(X-\alpha_i)$. (Exo 20.7)
                                                                                  Démonstration page 730
       Principe de démonstration.          Par récurrence sur p .


                                                                                                      711

## L2 p. 12
Chapitre 20. Polynômes
       Corollaire 16
         Soit n ∈ IN. Un polynôme de degré n admet au plus n racines distinctes.

       Démonstration.        Si A ∈ IK[X] non nul admet p racines distinctes α1 , . . . , αp , la pro-
position 15 de la page précédente montre qu'il est divisible par le produit $\prod_{i=1}^p(X-\alpha_i)$,
       d’où p ⩽ deg A .


       Corollaire 17
         • Pour n ∈ IN, un polynôme de IKn [X] admettant au moins n + 1 racines est nul.
           • Un polynôme de IK[X] admettant une infinité de racines est nul.

           Point méthode On applique souvent ce corollaire à la diﬀérence A − B pour
           montrer que deux polynômes A et B sont égaux :
Exo
20.8       • soit, si l’on sait que A et B appartiennent à IKn [X], en montrant que A et B
             coïncident en n + 1 points ;
Exo
20.9       • soit en montrant que A et B coïncident en une infinité de points.


       Ex. 6. Soit n ∈ IN . On peut montrer (cf. exercice 5.16 de la page 183), qu’il existe un poly-
       nôme A ∈ IR[X] tel que :
                                     ∀x ∈ IR A(cos x) = cos(nx).
       Montrons son unicité. S’il existe deux tels polynômes A et B , on a alors :

                                       ∀x ∈ IR   A(cos x) = B(cos x)

       donc, comme la fonction cosinus a pour image [−1, 1] :

                                        ∀u ∈ [−1, 1]   A(u) = B(u).

       Ainsi, les polynômes A et B coïncident sur une infinité de points, donc A = B .



       Corollaire 18 (Détermination d’un polynôme par sa fonction polynomiale)
         Si A et B sont deux polynômes de IK[X] dont les fonctions polynomiales associées
         coïncident sur une partie infinie de IK , alors A = B .

       Conséquence      Un polynôme de IK[X] est entièrement déterminé par la donnée de
       la fonction polynomiale associée.

       3     Ordre de multiplicité d’une racine
       Soit A ∈ IK[X] un polynôme non nul et α ∈ IK une racine de A.
L'ensemble $\{k\in\mathbb N^*:(X-\alpha)^k\mid A\}$ est une partie de $\mathbb N$ non vide (elle contient 1)
       et majorée par deg A d’après la remarque de la page 709. Cet ensemble admet donc
       un plus grand élément, ce qui justifie les définitions suivantes.

       712

## L2 p. 13
III Fonctions polynomiales et racines
Définition 12
 Soit A ∈ IK[X] un polynôme non nul et α ∈ IK une racine de A. L’ordre de
 multiplicité de α est le plus grand entier p tel que (X − α)p divise A.
 On dit alors que α est racine d’ordre p de A.

Remarques    Soit A ∈ IK[X] non nul.
 • Un scalaire α est racine d’ordre p de A si, et seulement si, (X − α)p divise A
   et (X − α)p+1 ne divise pas A.
 • Par extension, si α n’est pas racine de A, on dit qu’un scalaire α est racine
   d’ordre 0 de A.
 • L’ordre de multiplicité d’une racine de A est inférieur ou égal à deg A.
Terminologie       On dit qu’une racine est simple (respectivement double, triple,
etc.) si son ordre de multiplicité est 1 (respectivement 2 , 3 , etc.). Elle est dite mul-
tiple si elle est d’ordre au moins 2 .

Proposition 19
  Soit A ∈ IK[X] un polynôme non nul, α ∈ IK et p ∈ IN∗ .
   • α est racine d’ordre au moins p de A si, et seulement s’il existe B ∈ IK[X] tel
     que A = (X − α)p B .
   • α est racine d’ordre p de A si, et seulement s’il existe B ∈ IK[X] tel
que $A=(X-\alpha)^pB$ et $B(\alpha)\neq0$.
                                                                          Démonstration page 730
Principe de démonstration.           Le premier point est une reformulation de la définition. Pour
le deuxième, le fait crucial est qu’un polynôme (X − α)p B est divisible par (X − α)p+1 si, et
seulement si, B(α) = 0 .

Ex. 7. Un élément α ∈ IK est racine simple (racine d’ordre 1 ) de A si, et seulement si :
$$\exists B\in\mathbb K[X]\quad A=(X-\alpha)B\quad\text{et}\quad B(\alpha)\neq0.$$


Cas du polynôme nul    Soit α ∈ IK . Pour tout p ∈ IN, le polynôme (X − α)p divise le
polynôme nul. Le scalaire α ne possède donc pas d’ordre de multiplicité en tant que
racine du polynôme nul. En revanche, nous pouvons dire, pour tout p ∈ IN, que α
est racine d’ordre au moins p du polynôme nul.

Proposition 20
  Soit A ∈ IK[X] un polynôme. Si α1 , . . . , αp sont des racines distinctes de A
  d’ordres de multiplicité respectivement au moins r1 , . . . , rp , alors A est divisible
par $\prod_{i=1}^p(X-\alpha_i)^{r_i}$.
                                                                              Démonstration page 731
Principe de démonstration.         Par récurrence sur p .
Lorsque l’on dénombre les racines d’un polynôme non nul, on peut :
 • soit compter le nombre de racines distinctes ;
 • soit compter chaque racine avec son ordre de multiplicité ; dans ce cas, une racine
   d’ordre r compte comme r racines.

                                                                                               713

## L2 p. 14
Chapitre 20. Polynômes

Ex. 8. Le polynôme (X − 1)(X − 2)2 (X − 3)3 possède :
 ∗ 3 racines distinctes : 1, 2, 3 ;
 ∗ 6 racines comptées avec leur ordre de multiplicité : 1, 2, 2, 3, 3, 3 .

De même que pour les racines distinctes, on a les deux résultats suivants, qui se
démontrent de manière analogue.
Corollaire 21
  Soit n ∈ IN. Un polynôme de degré n possède au plus n racines comptées avec leur
  ordre de multiplicité.

    Point méthode Un polynôme de IKn [X] admettant au moins n+1 racines comptées
    avec leur ordre de multiplicité est le polynôme nul.

Ex. 9. Soit A ∈ IK4 [X] tel que les polynômes (X − 2)3 et (X − 1)2 divisent A . On en déduit
que 2 est racine d’ordre au moins 3 de A , et que 1 est racine d’ordre au moins 2 de A . La
somme des ordres de multiplicité des racines de A vaut donc au moins 5 . Comme deg A ⩽ 4 ,
on en déduit que A est nul.


4     Polynômes scindés
Définition 13
 Un polynôme A de IK[X] est dit scindé sur IK s’il existe un entier naturel n, un
 élément λ ∈ IK non nul et des éléments α1 , . . . , αn de IK tels que :
$$A=\lambda\prod_{i=1}^n(X-\alpha_i).$$

Reformulation   Un polynôme scindé est donc soit un polynôme constant non nul,
soit un polynôme s’écrivant sous forme de produit de polynômes de degré 1 .

Remarque    Soit A un polynôme scindé, de coeﬃcient dominant λ.
Remarque : Soit $A$ un polynôme scindé, de coefficient dominant $\lambda$.
• Dans l'écriture de $A$ sous la forme $A=\lambda\prod_{i=1}^n(X-\alpha_i)$, les scalaires $\alpha_1,\dots,\alpha_n$ sont les racines de $A$, comptées avec multiplicité.
• Plutôt que de considérer les racines de $A$ comptées avec multiplicité, on préfère parfois considérer ses racines distinctes. Si $\beta_1,\dots,\beta_p$ sont les racines distinctes de $A$, et $r_1,\dots,r_p$ les ordres de multiplicité associés, alors on a :
$$A=\lambda\prod_{k=1}^p(X-\beta_k)^{r_k}.$$
Proposition 22
  Un polynôme non nul est scindé si, et seulement si, la somme des ordres de multi-
  plicité de ses racines est égale à son degré.
                                                                             Démonstration page 731



714

## L2 p. 15
III Fonctions polynomiales et racines

 Exo
        Corollaire 23
20.10     Si un polynôme non nul de IKn [X] admet n racines distinctes, alors il est scindé.

        Ex. 10. Pour n ∈ IN∗ , les racines complexes du polynôme X n − 1 sont les racines n -ièmes de
        l’unité, qui sont au nombre de n . Comme X n − 1 est de degré n et unitaire, on en déduit :

$$X^n-1=\prod_{k=0}^{n-1}\left(X-e^{\frac{2ik\pi}n}\right).$$


        Somme et produit des racines d’un polynôme scindé
        Proposition 24
          Soit A un polynôme scindé de degré n, que l’on écrit sous forme développée et sous
          forme factorisée :
$$A=\sum_{k=0}^na_kX^k=a_n\prod_{i=1}^n(X-\alpha_i),$$
où $\alpha_1,\dots,\alpha_n$ sont les racines de $A$ comptées avec multiplicité. Alors :
$$\sum_{i=1}^n\alpha_i=-\frac{a_{n-1}}{a_n}\quad\text{et}\quad\prod_{i=1}^n\alpha_i=(-1)^n\frac{a_0}{a_n}.$$
(Exo 20.11)
**Démonstration.** On développe l'expression $a_n\prod_{i=1}^n(X-\alpha_i)$, puis on identifie les coefficients de $A$ devant $X^{n-1}$ et devant $X^0$.


        Ex. 11. Pour n = 2 , avec les notations précédentes, si :

                               A = a2 X 2 + a1 X + a0 = a2 (X − α1 )(X − α2 ),

        alors on a :
                                                    a1                                a0
                                      α1 + α2 = −               et    α1 α2 =            ·
                                                    a2                                a2
        On retrouve en particulier que le polynôme unitaire ayant α1 et α2 comme racines (non néces-
        sairement distinctes) est X 2 − sX + p , avec s = α1 + α2 et p = α1 α2 .
        Ex. 12. Produit et somme des racines n -ièmes de l’unité
        Soit n ⩾ 2 . Le polynôme X n − 1 étant unitaire, de degré n , et ayant comme racines les n
        racines n -ièmes de l’unité, on a la factorisation :
$$X^n-1=\prod_{\omega\in\mathbb U_n}(X-\omega).$$

Les expressions de la somme et du produit des racines en fonction des coefficients donnent alors :
$$\prod_{\omega\in\mathbb U_n}\omega=(-1)^{n-1}\quad\text{et}\quad\sum_{\omega\in\mathbb U_n}\omega=0.$$




                                                                                                                715

## L2 p. 19
V Factorisation dans C[X] et IR[X]


            Point méthode Soit A ∈ IK[X] un polynôme non nul de et α ∈ IK une racine
            de A. Pour déterminer l’ordre de cette racine :

 Exo        • si A est écrit sous forme factorisée, on cherche la plus grande puissance
20.17         de (X − α) qui divise le polynôme A ;
 Exo        • si A est écrit sous forme développée, il est plus naturel de s’intéresser aux
20.18         évaluations en α des polynômes dérivés successifs de A.

        Étant donné un polynôme A ∈ IR[X], on peut s’intéresser à ses racines dans C .
        Celles-ci possèdent une propriété de symétrie fondamentale.
        Proposition 37
          Soit A ∈ IR[X], α ∈ C et r ∈ IN. Alors α est racine de A d’ordre r si, et seulement
si, $\overline\alpha$ est racine de $A$ d'ordre $r$.
                                                                              Démonstration page 734
        Principe de démonstration.       On utilise la proposition précédente, en remarquant qu’un
nombre complexe $\alpha$ est racine d'un certain polynôme réel si, et seulement si, $\overline\alpha$ l'est.


        V      Factorisation dans C[X] et IR[X]
        1     Polynômes irréductibles
        Définition 16
         Un polynôme P ∈ IK[X] est dit irréductible s’il est non constant et si :
                    ∀(A, B) ∈ IK[X]2     P = AB =⇒ (deg A = 0           ou   deg B = 0).

        Remarque   On remarquera l’analogie de cette notion avec celle concernant les
        nombres premiers dans IN : un entier p est premier si p ⩾ 2 et si :
                               ∀(a, b) ∈ IN2   p = ab ⇒ (a = 1 ou b = 1).
        Reformulations   Un polynôme non constant P est :
         • non irréductible si, et seulement s’il peut s’écrire comme produit de deux poly-
           nômes non constants ;
         • irréductible si, et seulement s’il ne possède aucun diviseur non constant Q tel
           que deg Q < deg P .

        Ex. 13. Tout polynôme de degré 1 est irréductible.
        En eﬀet, si A est un polynôme de degré 1 , considérons des polynômes B et C tels que A = BC .
        On a alors deg B + deg C = deg A = 1 . Comme deg B et deg C sont des entiers positifs, on
        en déduit deg B = 0 ou deg C = 0 , autrement dit au moins l’un des deux polynômes B et C
        est constant. Cela prouve que A est irréductible.


        Remarque      À l’exception des polynômes de degré 1 , irréductibles d’après l’exemple
        précédent, les polynômes irréductibles ne peuvent pas avoir de racines.
        En eﬀet, si deg P ⩾ 2 et si P possède une racine α , alors on peut trouver Q ∈ IK[X]
        tel que P = (X − α) Q et deg Q = deg P − 1 ⩾ 1 , ce qui montre que P n’est pas
        irréductible.

                                                                                                719

## L2 p. 28
Chapitre 20. Polynômes


                                        Démonstrations
**Proposition 1** Les suites $A=(a_k)_{k\in\mathbb N}$ et $B=(b_k)_{k\in\mathbb N}$ étant nulles à partir d'un certain rang, on peut trouver $(n,m)\in\mathbb N^2$ tel que : $\forall k>n\ a_k=0$ et $\forall k>m\ b_k=0$.
• $S$ est un polynôme, car on a : $\forall k>\max(n,m)\ s_k=a_k+b_k=0$.
• On prouve que $P$ est un polynôme en montrant : $\forall k>n+m\ p_k=0$. Soit en effet $k>n+m$. Pour tout $i\in[\![0,k]\!]$, puisque $i+(k-i)=k>n+m$, on a $i>n$ ou $k-i>m$ ; l'un au moins des scalaires $a_i$ et $b_{k-i}$ est donc nul, donc le produit $a_ib_{k-i}$ est nul. Tous les termes de la somme $\sum_{i=0}^ka_ib_{k-i}$ étant nuls, on en déduit $p_k=0$.
• $Q$ est un polynôme, car on a : $\forall k>n\ q_k=\lambda a_k=0$.
**Proposition 7**
• Si $A=B=0$, alors $A+B=0$ et le résultat est évident car : $\deg(A+B)=-\infty=\max(\deg A,\deg B)$.
Sinon, posons $n=\max(\deg A,\deg B)\in\mathbb N$ ; on peut alors écrire : $A=\sum_{k=0}^na_kX^k$ et $B=\sum_{k=0}^nb_kX^k$.
Cela donne $A+B=\sum_{k=0}^n(a_k+b_k)X^k$ et prouve que $\deg(A+B)\leqslant n$.
De plus, le coefficient en $X^n$ de $A+B$ est $a_n+b_n$.
Si $\deg A\neq\deg B$, alors l'un des scalaires $a_n$ et $b_n$ est nul mais pas l'autre, donc leur somme $a_n+b_n$ est non nulle ; dans ce cas, $A+B$ est de degré $n=\max(\deg A,\deg B)$.
• Si $A=0$ ou $B=0$, alors $AB=0$ et : $\deg(AB)=\deg(0)=-\infty=\deg A+\deg B$, car, avec l'extension des opérations arithmétiques sur $\overline{\mathbb R}$ (cf. page 310), on a : $\forall n\in\mathbb N\cup\{-\infty\}\ n+(-\infty)=-\infty+n=-\infty$.
Sinon, posons $n=\deg A$ et $m=\deg B$ et écrivons $A=\sum_{k=0}^na_kX^k$ et $B=\sum_{k=0}^mb_kX^k$.
∗ Les calculs faits dans la démonstration de la proposition 1 prouvent que les coefficients de $AB$ de rang strictement supérieur à $n+m$ sont nuls, ce qui donne déjà $\deg(AB)\leqslant n+m$.
∗ Le coefficient de $AB$ en $X^{n+m}$ vaut $\sum_{(i,j)\in[\![0,n]\!]\times[\![0,m]\!],\ i+j=n+m}a_ib_j$, donc est égal à $a_nb_m$ car le seul couple $(i,j)\in[\![0,n]\!]\times[\![0,m]\!]$ tel que $i+j=n+m$ est $(n,m)$. Il est donc non nul en tant que produit de deux éléments non nuls de $\mathbb K$. Ainsi, $\deg(AB)=n+m$.
**Proposition 11** La première propriété est immédiate, via les règles de calcul dans $\mathbb K[X]$ et dans $\mathbb K$.
Pour le produit, si $A=\sum_{k=0}^na_kX^k$ et $B=\sum_{\ell=0}^mb_\ell X^\ell$, alors :
$$AB=\sum_{k=0}^n\sum_{\ell=0}^ma_kb_\ell X^{k+\ell}$$

   728

## L2 p. 29
Démonstrations

et, d'après les règles de calcul dans $\mathbb K$ :
$$(AB)(\alpha)=\sum_{k=0}^n\sum_{\ell=0}^ma_kb_\ell\alpha^{k+\ell}=\sum_{k=0}^n\sum_{\ell=0}^ma_k\alpha^kb_\ell\alpha^\ell=\left(\sum_{k=0}^na_k\alpha^k\right)\left(\sum_{\ell=0}^mb_\ell\alpha^\ell\right)=A(\alpha)B(\alpha).$$

Théorème 12
**Unicité.** Soit $(Q_1,R_1)\in\mathbb K[X]^2$ et $(Q_2,R_2)\in\mathbb K[X]^2$ tels que :
• $A=BQ_1+R_1$ avec $\deg R_1<\deg B$,
• $A=BQ_2+R_2$ avec $\deg R_2<\deg B$.
On a alors : $(Q_1-Q_2)B=R_2-R_1$.
Les hypothèses sur $R_1$ et $R_2$ entraînent $\deg(R_2-R_1)<\deg B$. Par ailleurs, on a :
$$\deg(R_2-R_1)=\deg\big((Q_1-Q_2)B\big)=\deg(Q_1-Q_2)+\deg B.$$
En retranchant $\deg B$ (qui est un entier car $B\neq0$), on obtient $\deg(Q_1-Q_2)<0$, donc $Q_1-Q_2=0$, d'où l'on tire $Q_1=Q_2$, puis $R_1=R_2$.
**Existence.** Notons $m=\deg B$. On peut donc écrire $B=\sum_{k=0}^mb_kX^k$, avec $b_m\neq0$.
Si $m=0$, le polynôme $B$ est constant non nul, donc il suffit de poser $Q=b_m^{-1}A$ et $R=0$.
Dans la suite, on suppose donc $m\in\mathbb N^*$ et l'on démontre par récurrence sur $n\in\mathbb N^*$ la propriété $H_n$ : « Pour tout polynôme $A$ de $\mathbb K_{n-1}[X]$, il existe un couple $(Q,R)\in\mathbb K[X]^2$ tel que $A=BQ+R$ et $\deg R<m$. »
• La propriété $H_n$ est vraie pour tout entier $n\leqslant m$, car si $\deg A<m$, il suffit de prendre $R=A$ et $Q=0$.
• Supposons $H_n$ pour un certain $n\geqslant m$, et démontrons $H_{n+1}$.
Soit $A\in\mathbb K_n[X]$. On peut écrire $A=\sum_{k=0}^na_kX^k$ et alors le polynôme :
$$A_1=A-a_n\,b_m^{-1}X^{n-m}\,B\qquad(a)$$
appartient à $\mathbb K_{n-1}[X]$. On peut donc lui appliquer l'hypothèse de récurrence : il existe un couple $(Q_1,R)$ tel que :
$$A_1=BQ_1+R\quad\text{avec}\quad\deg R<m.\qquad(b)$$
En posant : $Q=Q_1+a_nb_m^{-1}X^{n-m}$ et en utilisant $(a)$ et $(b)$, on obtient : $A=BQ+R$.
**Proposition 13** Soit $A$ et $B$ deux polynômes de $\mathbb K[X]$ avec $B\neq0$.
• Si le reste de la division euclidienne de $A$ par $B$ est nul, il existe $Q\in\mathbb K[X]$ tel que $A=BQ$ donc $B$ divise $A$.
• Réciproquement, si $B$ divise $A$, il existe un polynôme $Q$ tel que $A=BQ$ et l'unicité de la division euclidienne prouve que $Q$ et 0 sont respectivement les quotient et reste de la division euclidienne de $A$ par $B$, puisque $\deg0=-\infty<\deg B\in\mathbb N$.

                                                                                                          729

## L2 p. 30
Chapitre 20. Polynômes

**Proposition 15** Démontrons par récurrence sur $p\in\mathbb N^*$ qu'un polynôme admettant $p$ racines distinctes, notées $\alpha_1,\dots,\alpha_p$, est divisible par $\prod_{i=1}^p(X-\alpha_i)$.
• C'est vrai pour $p=1$ d'après la proposition 14 de la page 711.
• Supposons le résultat vrai pour $p\in\mathbb N^*$ et démontrons-le pour $p+1$. Soit $A$ un polynôme admettant $p+1$ racines distinctes ; notons-les $\alpha_0,\alpha_1,\dots,\alpha_p$.
D'après l'hypothèse de récurrence, il existe un polynôme $B_1\in\mathbb K[X]$ tel que : $A=B_1\prod_{i=1}^p(X-\alpha_i)$.
Comme $\alpha_0$ est racine de $A$, on a $B_1(\alpha_0)\prod_{i=1}^p(\alpha_0-\alpha_i)=0$, ce qui prouve $B_1(\alpha_0)=0$ puisque $\prod_{i=1}^p(\alpha_0-\alpha_i)$ est un élément non nul de $\mathbb K$.
Par suite, $B_1$ est divisible par $(X-\alpha_0)$ : en écrivant $B_1=(X-\alpha_0)B_2$ avec $B_2\in\mathbb K[X]$, on obtient alors : $A=B_2\prod_{i=0}^p(X-\alpha_i)$, ce qui termine la récurrence.
**Proposition 19**
• Le premier point est immédiat à partir de la définition.
• Avant de montrer le second point, fixons $B\in\mathbb K[X]$ et montrons que $\alpha$ est racine d'ordre au moins $p+1$ du polynôme $(X-\alpha)^pB$ si, et seulement si, $B(\alpha)=0$.
∗ Supposons que $\alpha$ soit racine d'ordre au moins $p+1$ de $(X-\alpha)^pB$. On peut alors trouver un polynôme $B_1\in\mathbb K[X]$ tel que $(X-\alpha)^pB=(X-\alpha)^{p+1}B_1$. Le polynôme $(X-\alpha)^p$ n'étant pas nul, en utilisant l'intégrité de $\mathbb K[X]$ (corollaire 10 de la page 707), on en déduit que $(X-\alpha)B_1=B$ et donc $B(\alpha)=0$.
∗ Réciproquement, si $B(\alpha)=0$, on peut trouver $B_1\in\mathbb K[X]$ tel que $B=(X-\alpha)B_1$, et alors $(X-\alpha)^pB=(X-\alpha)^{p+1}B_1$, ce qui montre que $\alpha$ est racine d'ordre au moins $p+1$ de $(X-\alpha)^pB$.
• Montrons alors le second point. Supposons que $\alpha$ soit racine d'ordre $p$ de $A$. D'après le premier point, on peut trouver $B\in\mathbb K[X]$ tel que $A=(X-\alpha)^pB$, et ce qui précède donne alors $B(\alpha)\neq0$.
Réciproquement, s'il existe $B\in\mathbb K[X]$ tel que $A=(X-\alpha)^pB$ et $B(\alpha)\neq0$, la racine $\alpha$ est d'ordre au moins $p$, mais pas d'ordre au moins $p+1$, donc elle est d'ordre $p$.




   730

## L2 p. 31
Démonstrations

**Proposition 20** La propriété est vraie si $A$ est le polynôme nul, car alors $A$ est divisible par tout polynôme. Supposons $A\neq0$. Procédons par récurrence sur $p$.
• Si $p=1$, la propriété est vraie par définition de l'ordre d'une racine.
• Supposons la propriété vraie au rang $p\in\mathbb N^*$ et considérons $\alpha_0,\alpha_1,\dots,\alpha_p$ des racines distinctes de $A$, d'ordre de multiplicité respectivement au moins égaux à $r_0,r_1,\dots,r_p$.
D'après l'hypothèse de récurrence, il existe un polynôme $B_1\in\mathbb K[X]$ tel que : $A=B_1\prod_{i=1}^p(X-\alpha_i)^{r_i}$.
Comme $A\neq0$, on a $B_1\neq0$. Notons $r$ l'ordre de multiplicité (éventuellement nul) de $\alpha_0$ en tant de racine de $B_1$ ; il existe alors $B\in\mathbb K[X]$ vérifiant : $B_1=(X-\alpha_0)^rB$ et $B(\alpha_0)\neq0$.
En posant $B_2=B\prod_{i=1}^p(X-\alpha_i)^{r_i}$, on a : $A=(X-\alpha_0)^rB_2$ avec $B_2(\alpha_0)\neq0$ car les $\alpha_i$ sont distincts.
Donc $\alpha_0$ est racine de $A$ d'ordre $r$. Cela prouve $r\geqslant r_0$. Par suite, le polynôme $\prod_{i=0}^p(X-\alpha_i)^{r_i}$ divise $(X-\alpha_0)^r\prod_{i=1}^p(X-\alpha_i)^{r_i}$ et donc aussi $A$. On a ainsi montré la propriété au rang $p+1$, ce qui achève la récurrence.
**Proposition 22** Soit $A\in\mathbb K[X]$ non nul. Notons $n=\deg A$, $\lambda$ le coefficient dominant de $A$, ainsi que $\alpha_1,\dots,\alpha_p$ ses racines distinctes et $r_1,\dots,r_p$ les ordres de multiplicité respectifs.
• Si $A$ est scindé, alors on a $A=\lambda\prod_{k=1}^p(X-\alpha_k)^{r_k}$, et donc immédiatement $\sum_{k=1}^pr_k=n$.
• Réciproquement, supposons que $\sum_{k=1}^pr_k=n$. D'après la proposition 20 de la page 713, $A$ est divisible par $\prod_{k=1}^p(X-\alpha_k)^{r_k}$. Il existe donc $Q\in\mathbb K[X]$ tel que $A=\left(\prod_{k=1}^p(X-\alpha_k)^{r_k}\right)Q$.
Puisque $\sum_{i=1}^pr_i=n$, le degré du polynôme $\prod_{k=1}^p(X-\alpha_k)^{r_k}$ vaut $n$, et donc $\deg Q=0$. Par suite, $Q$ est constant non nul, et $A$ est scindé.
**Proposition 25**
• Supposons $\deg A=n$, avec $n\geqslant1$. On écrit alors $A=\sum_{k=0}^na_kX^k$ avec $a_n\neq0$.
Comme $A'=\sum_{k=1}^nka_kX^{k-1}$ avec $na_n\neq0$, on en déduit que $A\neq0$ et $\deg A'=n-1$.
• Si $A$ est un polynôme constant, alors il est immédiat par définition que $A'=0$.
**Proposition 27** On note $A=\sum_{k=0}^{+\infty}a_kX^k$ et $B=\sum_{k=0}^{+\infty}b_kX^k$. On a alors :
• $\lambda A+\mu B=\sum_{k=0}^{+\infty}(\lambda a_k+\mu b_k)X^k$ donc $(\lambda A+\mu B)'=\sum_{k=1}^{+\infty}k(\lambda a_k+\mu b_k)X^{k-1}$ ;
• $A'=\sum_{k=1}^{+\infty}ka_kX^{k-1}$ et $B'=\sum_{k=1}^{+\infty}kb_kX^{k-1}$, d'où $\lambda A'+\mu B'=\sum_{k=1}^{+\infty}k(\lambda a_k+\mu b_k)X^{k-1}$.
                                                                                                                          731

## L2 p. 35
Démonstrations

**Proposition 44** *Cette démonstration utilise les résultats de l'exercice 20.24 de la page 737 sur les polynômes de Lagrange.*
Effectuons la division euclidienne de $P$ par $Q$ : $P=EQ+R$ avec $\deg R<\deg Q$. En notant $A=\mathbb K\setminus\{\alpha_1,\dots,\alpha_p\}$, on a alors :
$$\forall x\in A\quad\frac{P(x)}{Q(x)}=E(x)+\frac{R(x)}{Q(x)}.$$
Notons $L_1,\dots,L_p$ les polynômes de Lagrange associés à la famille $(\alpha_1,\dots,\alpha_p)$. Puisque $\deg R<\deg Q$, on a $R\in\mathbb K_{p-1}[X]$ et donc (cf. exercice 20.24) : $R=\sum_{k=1}^pR(\alpha_k)L_k$.
On peut écrire :
$$\forall x\in A\quad\frac{P(x)}{Q(x)}=E(x)+\sum_{k=1}^pR(\alpha_k)\frac{L_k(x)}{Q(x)}.\qquad(\star)$$
Or, pour tout $k\in[\![1,p]\!]$, on a, en notant $\mu$ le coefficient dominant de $Q$ :
$$L_k=\prod_{1\leqslant j\leqslant p,\,j\neq k}\left(\frac{X-\alpha_j}{\alpha_k-\alpha_j}\right)\quad\text{et}\quad Q=\mu\prod_{j=1}^p(X-\alpha_j),$$
donc pour tout $x\in A$ :
$$\frac{L_k(x)}{Q(x)}=\frac{\gamma_k}{\mu(x-\alpha_k)}\quad\text{avec}\quad\gamma_k=\prod_{1\leqslant j\leqslant p,\,j\neq k}\left(\frac1{\alpha_k-\alpha_j}\right).$$
La relation $(\star)$ donne alors :
$$\forall x\in A\quad\frac{P(x)}{Q(x)}=E(x)+\sum_{k=1}^p\frac{\lambda_k}{x-\alpha_k}\quad\text{avec}\quad\lambda_k=\frac{R(\alpha_k)\gamma_k}\mu.$$
Cela montre l'existence de la décomposition annoncée. Il reste à voir que, pour tout $k\in[\![1,p]\!]$, on a $\lambda_k=\frac{P(\alpha_k)}{Q'(\alpha_k)}$. Pour cela, il suffit de montrer que, pour tout $k\in[\![1,p]\!]$ :
$$R(\alpha_k)=P(\alpha_k)\quad\text{et}\quad\gamma_k=\frac\mu{Q'(\alpha_k)}.$$
• Tout d'abord, le fait que $R(\alpha_k)=P(\alpha_k)$ vient de la division euclidienne $P=EQ+R$, et du fait que $\alpha_k$ est racine de $Q$.
• D'autre part, on a :
$$Q=\mu\prod_{j=1}^p(X-\alpha_j)\quad\text{donc}\quad Q'=\mu\sum_{i=1}^p\prod_{1\leqslant j\leqslant p,\,j\neq i}(X-\alpha_j).$$
En évaluant en $\alpha_k$, il vient alors $Q'(\alpha_k)=\mu\prod_{1\leqslant j\leqslant p,\,j\neq k}(\alpha_k-\alpha_j)$, c'est-à-dire $Q'(\alpha_k)=\frac\mu{\gamma_k}$.
D'où le résultat.



                                                                                                                   735

## L3 p. 1
# Résumé de cours

## Ensemble des polynômes à coefficients dans $\mathbb K$
Dans ce chapitre, $\mathbb K$ désigne le corps de base, $\mathbb R$ ou $\mathbb C$.

### Opérations dans $\mathbb K[X]$ et degré des polynômes
**Définition :** Un polynôme est une expression de la forme $P=a_0+a_1X+a_2X^2+\cdots+a_nX^n$, où $n$ est un entier naturel, $(a_0,a_1,\dots,a_n)\in\mathbb K^n$ sont les **coefficients de $P$** et $X$ est l'**indéterminée**.

Le **degré** d'un polynôme non nul $P$ est le plus grand entier $k$ tel que $a_k\neq0$. On note $d^\circ P$ cet entier. On convient que le polynôme nul a pour degré $-\infty$.

**Notation :** On note également $P$ la fonction polynomiale associée.

**Définition :** Soit $P=\sum_{k=0}^n a_kX^k$, $Q=\sum_{k=0}^m b_kX^k$ deux polynômes et $\lambda\in\mathbb K$, on définit :
- $P+Q=\sum_{k=0}^{\max\{n,m\}}(a_k+b_k)X^k$
- $\lambda\cdot P=\sum_{k=0}^n\lambda a_kX^k$
- $P'=\sum_{k=1}^n k.a_kX^{k-1}=\sum_{k=0}^{n-1}(k+1)a_{k+1}X^k$
- $P\times Q=\sum_{k=0}^{n+m}c_kX^k$, où $c_k=\sum_{i=0}^k a_i\times b_{k-i}$

**Proposition 16.1.** — Soit $(P,Q)\in\mathbb K[X]^2$ et $\lambda\in\mathbb K^\star$. Alors
- $d^\circ(P+Q)\leqslant\max\{d^\circ P,d^\circ Q\}$ avec égalité si $d^\circ P\neq d^\circ Q$
- $d^\circ P'=d^\circ P-1$ si $P$ est non constant, $d^\circ P'=-\infty$ sinon
- $d^\circ(\lambda P)=d^\circ P$
- $d^\circ(P\times Q)=d^\circ P+d^\circ Q$

### Dérivées successives et formule de Taylor
**Proposition 16.2.** — Soit $P\in\mathbb K[X]$, $P=\sum_{k=0}^na_kX^k$. Alors $P^{(p)}$ est nul si $p>n$ et si $p\in[\![0,n]\!]$,
$$P^{(p)}=\sum_{k=p}^n a_k\,k(k-1)\dots(k-p+1)\,X^{k-p}=\sum_{k=p}^n a_k\,\tfrac{k!}{(k-p)!}\,X^{k-p}$$

**Proposition 16.3.** — Soit $(P,Q)\in\mathbb K[X]^2$, $n\in\mathbb N$. Alors :
- $(P+Q)^{(n)}=P^{(n)}+Q^{(n)}$
- $(P\times Q)^{(n)}=\sum_{k=0}^n\binom nk P^{(k)}\times Q^{(n-k)}$

**Théorème 16.4.** — Soit $P\in\mathbb K[X]$ un polynôme de degré inférieur ou égal à $n$ et $\alpha\in\mathbb K$. Alors :
$$P=P(\alpha)+\tfrac{P'(\alpha)}{1!}(X-\alpha)+\tfrac{P''(\alpha)}{2!}(X-\alpha)^2+\dots+\tfrac{P^{(n)}(\alpha)}{n!}(X-\alpha)^n=\sum_{k=0}^n\tfrac{P^{(k)}(\alpha)}{k!}(X-\alpha)^k$$

### Divisibilité dans $\mathbb K[X]$
**Définition :** Soit $(A,B)\in\mathbb K[X]^2$ deux polynômes. $B$ **divise** $A$ s'il existe un polynôme $Q\in\mathbb K[X]$ tel que $A=B\times Q$. On note $B\mid A$ cette relation.

## L3 p. 2
**Théorème 16.5.** — **Division euclidienne.** Soit $(A,B)\in\mathbb K[X]\times(\mathbb K[X]\setminus\{0\})$.

Il existe un couple $(Q,R)\in\mathbb K[X]^2$, unique tel que $\begin{cases}A=B\times Q+R\\ d^\circ R<d^\circ B\end{cases}$

**Remarque :** si $B\neq0$, alors $B\mid A$ ssi le reste de la division euclidienne de $A$ par $B$ est nul.

## Racines d'un polynôme
**Définition :** Soit $P\in\mathbb K[X]$ et $\alpha\in\mathbb K$. $\alpha$ est **racine** de $P$ si $P(\alpha)=0$.

**Théorème 16.6.** — **Caractérisation des racines.** Soit $P\in\mathbb K[X]$ et $\alpha\in\mathbb K$.
$\alpha$ est racine de $P$ si et seulement si $(X-\alpha)$ divise $P$.

**Définition :** Soit $P\in\mathbb K[X]$, $\alpha\in\mathbb K$. L'**ordre de multiplicité** de $\alpha$ comme racine de $P$ est le plus grand entier $k\in\mathbb N$ tel que $(X-\alpha)^k$ divise $P$.

**Théorème 16.7.** — **Caractérisation des racines multiples.** Soit $P\in\mathbb K[X]$, $\alpha\in\mathbb K$ et $k\in\mathbb N^\star$.
$\alpha$ est racine d'ordre $k$ de $P$ ssi $\begin{cases}\bullet\ P(\alpha)=P'(\alpha)=\dots=P^{(k-1)}(\alpha)=0\\ \bullet\ P^{(k)}(\alpha)\neq0\end{cases}$

**Corollaire 16.8.** — **Nombre de racines et degré.** Soit $P\in\mathbb K_n[X]$.
- Si $d^\circ P=n$, alors $P$ admet au plus $n$ racines comptées avec multiplicité.
- Si le nombre de racines de $P$ comptées avec multiplicité est supérieur à $n+1$ alors $P=0$.

### Polynôme scindé
**Définition :** Un polynôme $P\in\mathbb K[X]$ est **scindé** s'il peut s'écrire sous la forme d'un produit de polynômes de degré 1 : $P=\lambda(X-x_1)\times\dots\times(X-x_n)$.

**Théorème 16.9.** — Soit $P=a_nX^n+\dots+a_1X+a_0=a_n(X-x_1)\times\dots\times(X-x_n)$ un polynôme scindé de degré $n\in\mathbb N^\star$ $(a_n\neq0)$. Alors
- La somme des racines de $P$ est donnée par $x_1+\dots+x_n=-\dfrac{a_{n-1}}{a_n}$ ;
- Le produit des racines de $P$ est donné par $x_1\times\dots\times x_n=(-1)^n\dfrac{a_0}{a_n}$.

**Proposition 16.10.** — **Système somme-produit.** Soit $(s,p)\in\mathbb K^2$.
Les solutions du système $\begin{cases}x_1+x_2=s\\ x_1\times x_2=p\end{cases}$ sont les couples $(x_1,x_2)\in\mathbb K^2$, où $x_1$ et $x_2$ sont les solutions –éventuellement confondues– de l'équation du deuxième degré
$$x^2-sx+p=0.$$

## L3 p. 4
# Méthodes

## Opérations et degré
### Calculs dans $\mathbb K[X]$
Les règles de calcul dans $\mathbb K[X]$ sont les mêmes que dans $\mathbb Z$ : commutativité et associativité des opérations, distributivité (donc mise en facteur commun, etc...), ainsi que **formule du binôme de Newton** et autres identités remarquables …

**Méthode 16.1. — Comment déterminer le degré d'un polynôme**
- La **proposition 16.1** permet de conclure la plupart du temps.
- Parfois, il est nécessaire de revenir à la définition. On peut alors expliciter le monôme dominant de $P$ pour en déduire son degré.

**Méthode 16.2. — Comment calculer les dérivées successives d'un polynôme**
Vous pouvez suivant les cas :
- appliquer la formule pour la dérivée $p$-ième de $P$ ;
- dériver *terme à terme* ;
- utiliser la **formule de Leibniz** si $P$ est présenté sous la forme d'un produit ;
- conjecturer une expression pour la dérivée $n$-ième et la démontrer par récurrence.

**Méthode 16.3. — Comment montrer qu'un polynôme $P$ est nul**
Vous pouvez utiliser l'une des caractérisations suivantes :
- les coefficients de $P$ sont tous nuls ;
- $P$ est de degré strictement négatif ;
- $P$ est de degré inférieur à $n$ et a (au moins) $n+1$ racines comptées avec multiplicité ;
- $P$ possède une infinité de racines.

**Remarque :** cette méthode s'applique aussi pour démontrer que deux polynômes $P_1$ et $P_2$ sont égaux : il suffit d'appliquer les méthodes ci-dessus à $P=P_1-P_2$.

## Divisibilité
### Division euclidienne de $A$ par $B$ dans $\mathbb K[X]$
Lorsque $A$ et $B$ sont déterminés explicitement, vous obtenez la division euclidienne de $A$ par $B$, en posant la division suivant les puissances décroissantes :

**Exemple :** posons la division euclidienne de $A=X^4-5X^3+6X-2$ par $B=X^2-2$.

## L3 p. 5
[FIGURE p.5 : disposition de la division euclidienne posée de $A$ par $B$ ($A\rightsquigarrow$ à gauche, $\rightsquigarrow B$ à droite)]
$$\begin{array}{rrrrr|l}
X^4 & -5X^3 & & +6X & -2 & X^2-2\\ \hline
 & -5X^3 & +2X^2 & +6X & -2 & X^2-5X+2\\
 & & +2X^2 & -4X & -2 & \\
 & & & -4X & +2 &
\end{array}$$
Lorsque les coefficients ne sont pas explicites, on peut obtenir le reste en procédant comme suit :

**Méthode 16.4. — Comment calculer le reste de la d.e. de $A$ par $B$**
Si $d^\circ B=p$, vous savez que $d^\circ R\leqslant p-1$. Vous devez donc déterminer les $p$ coefficients de $R$, pour cela, il faut $p$ équations.
- Pour obtenir ces équations, évaluez la relation $A=B\times Q+R$, aux points $\alpha$ qui annulent $B$.
- S'il vous en manque, c'est que $B$ a des racines multiples. Vous pouvez alors dériver la relation $A=B\times Q+R$ et évaluer en $\alpha$ pour obtenir plus d'équations.

**Exemple :** calculons le reste de la division euclidienne de $A=X^n+2X-2$ par $B=(X-1)^2$. D'après le **théorème 16.5**, $A$ s'écrit $A=B\times Q+R$, où $R=aX+b$ est un polynôme de degré inférieur à 1. En évaluant cette égalité polynomiale ainsi que sa dérivée en $\alpha=1$, on obtient que $a=n+2$ et $b=-n-1$. Finalement, $R(X)=(n+2)X-(n+1)$.

**Méthode 16.5. — Comment montrer que $Q$ divise $P$**
- À l'aide de la **division euclidienne** de $P$ par $Q$ : si le reste est nul, alors $Q$ divise $P$.
- Lorsque $Q$ est scindé $Q=\prod_{k=1}^p(X-\alpha_k)^{r_k}$, les $\alpha_k$ étant deux à deux distincts, il suffit de vérifier que les $\alpha_1,\dots,\alpha_p$ sont racines de $P$ de multiplicités supérieures à $r_1,\dots r_p$ respectivement. Le **théorème 16.7** permet alors de conclure que $Q\mid P$.
- Si les décompositions primaires de $P$ et $Q$ sont connues, il suffit de vérifier que tout facteur irréductible de $Q$ apparaît dans la décomposition de $P$ avec un exposant supérieur.

## Racines d'un polynôme
**Méthode 16.6. — Comment montrer que $\alpha$ est racine de $P$**
- Par définition : $\alpha$ est racine de $P$ ssi $P(\alpha)=0$.
- D'après la caractérisation : $\alpha$ est racine de $P$ ssi $(X-\alpha)$ divise $P$.

**Méthode 16.7. — Comment calculer l'ordre de multiplicité d'une racine $\alpha$ de $P$**
Pour établir que $\alpha$ est racine d'ordre $k$ de $P$, vous utilisez définition ou caractérisation :
- s'il existe $Q\in\mathbb K[X]$ tel que $P=Q\times(X-\alpha)^k$ et $Q(\alpha)\neq0$ ;
- si $P(\alpha)=P'(\alpha)=\dots=P^{(k-1)}(\alpha)=0$ et $P^{(k)}(\alpha)\neq0$.

## L3 p. 6
## Décomposition primaire
**Méthode 16.8. — Comment obtenir la décomposition primaire dans $\mathbb C[X]$**
D'après le **théorème fondamental de l'algèbre** ceci revient à déterminer les racines de $P$. Donc :
1. Déterminez les racines complexes $\alpha_i$ de $P$, ce qui revient à résoudre dans $\mathbb C$ l'équation $P(z)=0$
2. Calculez les ordres de multiplicités $p_i$ de chacune de ces racines ;
3. D'après le **théorème 16.12**, $P$ s'écrit $P=a(X-\alpha_1)^{p_1}\times\dots\times(X-\alpha_n)^{p_n}$, où $a\in\mathbb C$
4. Par identification des coefficients, $a$ est le coefficient dominant de $P$.

**Exemple :** soit $n\in\mathbb N^\star$, déterminons la décomposition primaire de $P(X)=X^n-1$ dans $\mathbb C[X]$.
$$X^n-1=\prod_{k=0}^{n-1}(X-\omega^k)$$
1. Les racines de $P$ sont les nombres complexes qui vérifient l'équation polynomiale $P(z)=0$, soit : $z^n=1$. Ainsi, les racines de $P$ sont les racines $n$-ièmes de 1. D'après le **théorème 4.13**, il s'agit de $1,\omega,\omega^2,\dots,\omega^{n-1}$, où on a noté $\omega=e^{\frac{2i\pi}{n}}$.
2. Nous avons donc obtenu $n$ racines distinctes. Comme $P$ est visiblement de degré $n$, on a toutes les racines et elles sont toutes simples.
3. En conséquence, $P(X)=a_n\prod_{k=0}^{n-1}(X-\omega^k)$.
4. Enfin, un simple examen des coefficients dominants des deux polynômes permet de conclure que $a_n=1$. Ainsi : $X^n-1=\prod_{k=0}^{n-1}(X-\omega^k)$

Lorsque le polynôme est à coefficients réels, on souhaite obtenir sa décomposition en produits de polynômes irréductibles de $\mathbb R[X]$. Pour cela, la démarche générale est la suivante :

**Méthode 16.9. — Comment obtenir la décomposition primaire dans $\mathbb R[X]$**
Vous savez que $\mathbb R[X]\subset\mathbb C[X]$, vous pouvez donc considérer $P\in\mathbb R[X]$ comme un polynôme à coefficients complexes.
1. Décomposez $P$ en produit de facteurs $(X-\zeta_i)^{p_i}$, où les $\zeta_i$ sont les racines réelles ou complexes de $P$ dans $\mathbb C[X]$.
2. Pour les racines complexes de $P$, comme elles sont deux à deux conjuguées, regroupez les facteurs $(X-\zeta_j)^{q_j}(X-\overline{\zeta}_j)^{q_j}=\left(X^2-2\,\mathfrak{Re}\,\zeta_j\,X+|\zeta_j|^2\right)^{q_j}$.
3. Déterminez le coefficient $a_n$ par identification.

## L4 p. 3
## 2 Dérivation
**Définition 17.4** (Fonction polynomiale).
Soit $P=\sum_{k=0}^na_kX^k$ un élément de $\mathbf K[X]$, on appelle **fonction polynomiale** associée au polynôme $P$ la fonction que l'on note encore $P$ et définie par :
$$P:\ \mathbf K\longrightarrow\mathbf K,\quad x\longmapsto\sum_{k=0}^na_kx^k.$$
*Remarque.* Dans la pratique, on confond polynôme et fonction polynomiale. On peut ainsi parler de la composition de deux polynômes, le polynôme $P\circ Q$ étant le polynôme correspondant à la composée des deux fonctions polynomiales associées à $P$ et $Q$.

**Définition 17.5** (Dérivée formelle).
Soit $P=\sum_{k=0}^na_kX^k$, on appelle **polynôme dérivé** de $P$ et on note $P'$ le polynôme défini par :
$$P'=\begin{cases}\sum_{k=1}^nka_kX^{k-1}=a_1+2a_2X+\dots+na_nX^{n-1}&\text{si $P$ n'est pas constant}\\0&\text{sinon}\end{cases}$$
*Remarques.*
- On retrouve la formule analogue de la dérivée usuelle de la fonction : $f:\mathbf K\to\mathbf K$, $x\mapsto a_0+a_1x+\dots+a_nx^n$.
- $\deg(P')=\begin{cases}\deg(P)-1&\text{si $P$ n'est pas un polynôme constant}\\-\infty&\text{sinon}\end{cases}$

**Proposition 17.3** (Propriétés de la dérivée).
Pour $P,Q\in\mathbf K[X]$ et $\lambda\in\mathbf K$, on a :
- (i) $(P+Q)'=P'+Q'$ ;
- (ii) $(\lambda P)'=\lambda P'$.
- (iii) $(P\times Q)'=P'\times Q+P\times Q'$.
- (iv) $(P\circ Q)'=Q'\times(P'\circ Q)$.

*Remarque.* En particulier, pour $\alpha\in\mathbf K$, $(P(X+\alpha))'=P'(X+\alpha)$.

**Définition 17.6** (Dérivée d'ordre supérieur).
Soient $n\in\mathbf N$ et $P$ un polynôme de $\mathbf K[X]$. On définit par récurrence les dérivées successives de $P$, ainsi la dérivée $(n+1)$-ième de $P$ est la dérivée de la dérivée $n$-ième :
$$P^{(n+1)}=\left(P^{(n)}\right)'\quad\text{et par convention}\quad P^{(0)}=P.$$

## L4 p. 6
- Hypothèse de récurrence : supposons que pour un entier donné $n\geqslant m$, la propriété $\mathcal P(n)$ est vraie.
- Hérédité : Soit $A=a_{n+1}X^{n+1}+a_nX^n+\dots+a_0$ avec $a_{n+1}\neq0$. Posons $A_1=A-B\dfrac{a_{n+1}}{b_m}X^{n-m}$ (c'est-à-dire que l'on a éliminé le monôme $a_{n+1}X^{n+1}$ de $A$). Sachant que $\deg(A_1)\leqslant n$, alors d'après l'hypothèse de récurrence appliquée à $A_1$, il existe $Q_1,R_1$ des polynômes de $\mathbf K[X]$ tels que $A_1=BQ_1+R_1$ et $\deg(R_1)<\deg(B)$. Il vient donc :
$$A=B\left(\frac{a_{n+1}}{b_m}X^{n-m}+Q_1\right)+R_1.$$
Ainsi $Q=\dfrac{a_{n+1}}{b_m}X^{n-m}+Q_1$ et $R=R_1$ avec $\deg(R)<\deg(B)$ conviennent.
- Conclusion, d'après le principe de récurrence, la propriété $\mathcal P(n)$ est vraie pour tout $n\in\mathbf N$. $\square$

**Proposition 17.6** (Division par $(X-\alpha)$).
Soit $\alpha\in\mathbf K$, le reste de la division euclidienne de $P\in\mathbf K[X]$ par $X-\alpha$ est $P(\alpha)$.

PREUVE. La division euclidienne de $P$ par $X-\alpha$ donne un unique $(Q,R)\in\mathbf K[X]^2$ tel que $P=(X-\alpha)Q+R$ où $R$ est une constante car $\deg(R)<\deg(X-\alpha)=1$. Ainsi $P(\alpha)=R$. $\square$

**Définition 17.9** (Racine d'un polynôme).
Soient $P\in\mathbf K[X]$ et $\alpha\in\mathbf K$. On dit que $\alpha$ est une **racine** (ou un **zéro**) de $P$ si $P(\alpha)=0$.

**Proposition 17.7** (C.N.S de divisibilité par $X-\alpha$).
Soient $P\in\mathbf K[X]$ et $\alpha\in\mathbf K$. Les assertions suivantes sont équivalentes :
- (i) $P(\alpha)=0$.
- (ii) $(X-\alpha)|P$, autrement dit on peut factoriser $P$ par $X-\alpha$.

PREUVE. D'après la proposition 17.6, la division euclidienne de $P$ par $X-\alpha$ donne $P=(X-\alpha)Q+P(\alpha)$. Ainsi $P(\alpha)=0$ équivaut à $(X-\alpha)|P$. $\square$

**Proposition 17.8** (Nombre de racines d'un polynôme).
Soit $P$ un polynôme de $\mathbf K[X]$.
- (i) Si $\alpha_1,\dots,\alpha_n$ sont $n$ racines distinctes de $P$, alors : $(X-\alpha_1)\cdots(X-\alpha_n)|P$.
- (ii) Si $P$ est de degré $n$, alors il admet au plus $n$ racines distinctes. Autrement dit, si le nombre des racines distinctes de $P$ est supérieur à son degré alors $P=0$.

*Remarque.* En particulier, si un polynôme possède une infinité de racines distinctes, alors il est nul.

## L4 p. 7
**Définition 17.10** (Racine multiple).
Soient $P\in\mathbf K[X]$, $\alpha\in\mathbf K$ et $k\in\mathbf N^*$.
- On dit que $\alpha$ est une **racine de multiplicité** $k$ (ou **racine d'ordre** $k$) de $P$ si $(X-\alpha)^k$ divise $P$ et $(X-\alpha)^{k+1}$ ne divise pas $P$.
- Lorsque $k=1$, on dit que $\alpha$ est une **racine simple** de $P$.
- Si $k\geqslant2$, on dit que $\alpha$ est une **racine multiple** de $P$.

**Proposition 17.9** (Multiplicité d'une racine et dérivées successives).
Soient $P$ un polynôme de $\mathbf K[X]$ et $\alpha\in\mathbf K$. Il y a équivalence entre :
- (i) $\alpha$ est une racine multiple de $P$ d'ordre $k$.
- (ii) Il existe $Q\in\mathbf K[X]$ tel que $P=(X-\alpha)^kQ$, avec $Q(\alpha)\neq0$.
- (iii) $P(\alpha)=P'(\alpha)=\dots=P^{(k-1)}(\alpha)=0$ et $P^{(k)}(\alpha)\neq0$.

PREUVE.
(i) $\Longrightarrow$ (ii) Par définition, $(X-\alpha)^k$ divise $P$ cela signifie qu'il existe $Q\in\mathbf K[X]$ tel que $P=(X-\alpha)^kQ$. Si $Q(\alpha)=0$, cela entraînerait d'après la proposition 17.7 que $(X-\alpha)|Q$ et par suite $(X-\alpha)^{k+1}$ divise $P$ ce qui est contraire à notre hypothèse. Donc $Q(\alpha)\neq0$.

(ii) $\Longrightarrow$ (iii) D'après le théorème de la division euclidienne de $P$ par $(X-\alpha)^k$, il existe un unique couple de polynômes $(Q,R)\in\mathbf K[X]^2$ tel que $P=(X-\alpha)^kQ+R$ et $\deg(R)<k$. D'autre part, la formule de Taylor appliquée à $P$ en $\alpha$ donne :
$$P=P(\alpha)+\dots+\frac{P^{(k-1)}(\alpha)}{(k-1)!}(X-\alpha)^{k-1}+(X-\alpha)^k\sum_{i=k}^{\deg(P)}\frac{P^{(i)}(\alpha)}{i!}(X-\alpha)^{i-k}.$$
En invoquant l'unicité de $Q$ et $R$ dans la division euclidienne de $P$ par $(X-\alpha)^k$, on en déduit que :
$$R=P(\alpha)+P'(\alpha)(X-\alpha)+\dots+\frac{P^{(k-1)}(\alpha)}{(k-1)!}(X-\alpha)^{k-1}$$
$$Q=\frac{P^{(k)}(\alpha)}{k!}+\frac{P^{(k+1)}(\alpha)}{(k+1)!}(X-\alpha)+\dots+\frac{P^{(n)}(\alpha)}{i!}(X-\alpha)^{n-k},$$
avec $\deg(P)=n$. Par hypothèse, $P=(X-\alpha)^kQ$, donc $R=0$ et par conséquent :
$$P(\alpha)=0,P'(\alpha)=0,\dots,P^{(k-1)}(\alpha)=0.$$
Toujours par hypothèse, $Q(\alpha)\neq0$ d'où $P^{(k)}(\alpha)\neq0$.

## L4 p. 8
(iii) $\Longrightarrow$ (i) La formule de Taylor appliquée à $P$ en $\alpha$ donne :
$$P=(X-\alpha)^k\sum_{i=k}^{\deg(P)}\frac{P^{(i)}(\alpha)}{i!}(X-\alpha)^{i-k}=(X-\alpha)^kQ,$$
avec $Q=\dfrac{P^{(k)}(\alpha)}{k!}+\dfrac{P^{(k+1)}(\alpha)}{(k+1)!}(X-\alpha)+\dots+\dfrac{P^{(n)}(\alpha)}{n!}(X-\alpha)^{n-k}$ et $n=\deg(P)$. Donc $(X-\alpha)^k$ divise $P$. Sachant que $P^{(k)}(\alpha)\neq0$, alors $Q(\alpha)\neq0$ ce qui signifie que $Q$ n'est pas divisible par $X-\alpha$. On conclut donc que $(X-\alpha)^{k+1}$ ne divise pas $P$. $\square$

**Théorème 17.3** (Théorème de d'Alembert-Gauss).
Tout polynôme de $\mathbf C[X]$ de degré $n\geqslant1$ (c'est-à-dire non constant) possède au moins une racine dans $\mathbf C$. Il admet exactement $n$ racines si l'on compte chaque racine avec sa multiplicité.

**Définition 17.11** (Polynôme scindé).
Un polynôme non constant $P$ de $\mathbf K[X]$ est dit **scindé** sur $\mathbf K$ si on peut l'écrire sous la forme :
$$P=\lambda(X-\alpha_1)^{k_1}(X-\alpha_2)^{k_2}\cdots(X-\alpha_r)^{k_r},$$
où $\lambda\in\mathbf K$, $\alpha_1,\dots,\alpha_r$ sont les racines distinctes de $P$ et $k_1,\dots,k_r$ leurs multiplicités respectives.

**Théorème 17.4** (Factorisation dans $\mathbf C[X]$).
Tout polynôme non constant de $\mathbf C[X]$ est scindé sur $\mathbf C$. Cela signifie que si $P\in\mathbf C[X]$ est de degré $n\geqslant1$, alors :
$$P=\lambda(X-\alpha_1)^{k_1}(X-\alpha_2)^{k_2}\cdots(X-\alpha_r)^{k_r},$$
où $\lambda\in\mathbf K$ est le coefficient dominant de $P$, $\alpha_1,\dots,\alpha_r$ sont les racines distinctes de $P$, $k_1,\dots,k_r$ leurs multiplicités respectives telles que $k_1+\dots+k_r=n$.

*Remarque.* Les seuls polynômes irréductibles de $\mathbf C[X]$ sont les polynômes de degré 1.

**Proposition 17.10.**
Soit $P$ un polynôme de $\mathbf C[X]$. Alors :
$$\forall z\in\mathbf C,\ P(\overline z)=\overline{P(z)}\iff P\in\mathbf R[X].$$
*Remarque.* Si $P\in\mathbf R[X]$, alors ses racines sont soit réelles soit des nombres complexes conjugués deux à deux.

**Proposition 17.11** (Racine conjuguée).
Soient $P$ un polynôme de $\mathbf R[X]$, $\alpha\in\mathbf C$ et $k\in\mathbf N^*$. Alors :
$$\alpha\text{ racine d'ordre }k\text{ de }P\iff\overline\alpha\text{ racine d'ordre }k\text{ de }P.$$

## L4 p. 10
**Théorème 17.6** (Relations entre coefficients et somme et produit des racines).
Soit un polynôme $P=a_nX^n+a_{n-1}X^{n-1}+\dots+a_2X^2+a_1X+a_0\in\mathbf K[X]$ de degré $n\geqslant1$. Si $\alpha_1,\alpha_2,\dots,\alpha_n$ sont les racines distinctes ou non de $P$, alors :
$$\alpha_1+\alpha_2+\dots+\alpha_n=-\frac{a_{n-1}}{a_n}\quad\text{et}\quad\alpha_1\times\alpha_2\times\dots\times\alpha_n=(-1)^n\frac{a_0}{a_n}.$$

## Méthodes
**Méthode 1 : Savoir effectuer une division euclidienne**
Pour faire la division euclidienne de $A\in\mathbf K[X]$ par $B\in\mathbf K[X]\setminus\{0\}$, on applique l'algorithme qui a permis de prouver l'existence de $Q$ et $R$ tels que $A=BQ+R$ et $\deg(R)<\deg(B)$ voir théorème 17.2. Le principe de cet algorithme est la construction progressive des monômes $c_rX^r$ de $Q$ tels que le monôme de plus haut degré de $c_rX^r\times B$ soit égal au monôme de plus haut degré du dividende.

**Exemple 17.1**
Déterminer le quotient et le reste de la division euclidienne du polynôme : $A=2X^4+7X^3+11X^2+9X-2$ par $B=X^2+2X+3$.

**Solution :** On pose :
[FIGURE p.10 : division euclidienne posée de $A$ par $B$ (dividende à gauche, diviseur et quotient à droite)]
- $2X^4+7X^3+11X^2+9X-2$ | diviseur $X^2+2X+3$, quotient $2X^2+3X-1$
- $-\,(2X^4+4X^3+6X^2)$
- $3X^3+5X^2+9X-2$
- $-\,(3X^3+6X^2+9X)$
- $-X^2\quad-2$
- $-\,(-X^2-2X-3)$
- $2X+1$

On obtient donc $Q=2X^3+3X-1$ et $R=2X+1$. On peut ainsi écrire :
$$2X^4+7X^3+11X^2+9X-2=(X^2+2X+3)(2X^3+3X-1)+(2X+1).$$

## L4 p. 11
**Méthode 2 : Savoir montrer que $(X-\alpha)^k(X-\beta)|P$ où $k\in\mathbf N^*$**
Pour cela, il suffit de prouver que : $P(\beta)=0$ et $P(\alpha)=P'(\alpha)=\dots=P^{(k-1)}(\alpha)=0$.

*Remarque.* En particulier, pour établir qu'un polynôme irréductible dans $\mathbf R[X]$ divise $P$, on montre que les racines complexes de ce polynôme irréductible sont aussi racines de $P$.

**Exemple 17.2**
Soit $n\in\mathbf N^*$, montrer que $P=nX^{n+3}-(n+2)X^{n+2}+(n+2)X^2-nX$ est divisible par $X(X-1)^3$.

**Solution :** On vérifie rapidement que $P(0)=0$. On calcule $P(1)=n-(n+2)+(n+2)-n=0$, puis, $P'=n(n+3)X^{n+2}-(n+2)^2X^{n+1}+2(n+2)X-n$ entraîne $P'(1)=0$. Enfin, $P''=n(n+3)(n+2)X^{n+1}-(n+1)(n+2)^2X^n+2(n+2)$ donne $P''(1)=0$ et ainsi $P$ est divisible par $X(X-1)^3$.

**Exemple 17.3**
Montrer que $P=5X^6+3X^4+X^2-2X-4$ est divisible par $X^2+X+1$.

**Solution :** Le polynôme $X^2+X+1$ est irréductible dans $\mathbf R[X]$ car son discriminant est négatif. Les racines de $X^2+X+1$ dans $\mathbf C$ sont $j=\mathrm e^{\mathrm i\frac{2\pi}3}$ et $\overline j$ (car $X^2+X+1\in\mathbf R[X]$). On calcule :
$$\begin{aligned}P(j)&=5\,\mathrm e^{\mathrm i4\pi}+3\,\mathrm e^{\mathrm i\frac{8\pi}3}+\mathrm e^{\mathrm i\frac{4\pi}3}-2\,\mathrm e^{\mathrm i\frac{2\pi}3}-4\\&=5+3\alpha+\alpha^2-2\alpha-4=\alpha^2+\alpha+1=0.\end{aligned}$$
On en déduit d'après la propriété 17.11 page 526 que l'on a aussi $P(\overline j)=0$ et donc $(X^2+X+1)|P$.

**Méthode 3 : Savoir montrer qu'un polynôme est nul**
Pour cela, il suffit d'établir que le nombre de ses racines comptées avec leurs multiplicités dépasse le degré de $P$.

*Remarque.* En particulier, tout polynôme qui admet une infinité de racines est nul.

**Exemple 17.4**
Soit $\alpha\in\mathbf K$. Trouver tous les polynômes $P\in\mathbf K_n[X]$ qui vérifient : $P(\alpha)=P'(\alpha)=\dots=P^n(\alpha)=0$.

## L4 p. 12
**Solution :** L'hypothèse $P(\alpha)=P'(\alpha)=\dots=P^n(\alpha)=0$ implique que $\alpha$ est racine de $P$ de multiplicité au moins égale à $n+1$. Or, le polynôme $P$ étant de degré inférieur ou égal à $n$, il admet au plus $n$ racines (distinctes ou non), donc $P$ est le polynôme nul.

**Exemple 17.5**
Déterminer tous les polynômes $P\in\mathbf K[X]$ qui vérifient : $\displaystyle\int_0^1(P(t))^2e^{-t}dt=0$.

**Solution :** La fonction $t\mapsto(P(t))^2e^{-t}$ étant continue et positive sur $[0,1]$, on en déduit qu'elle est nulle sur $[0,1]$. Comme $e^{-t}$ ne s'annule jamais, on en déduit que $P$ admet une infinité de racines, donc que c'est le polynôme nul.

**Méthode 4 : Savoir factoriser un polynôme de $\mathbf R[X]$ dans $\mathbf C[X]$**
Soit $P$ un polynôme de $\mathbf R[X]$ de degré $n$ que l'on veut factoriser dans $\mathbf C[X]$. Pour cela, on peut suivre la démarche suivante :
1. commencer par chercher les racines complexes de $P$, sachant que pour chaque racine complexe $\alpha$ trouvée, $\overline\alpha$ est aussi racine de $P$ ;
2. chercher la multiplicité de chacune des racines trouvées ;
3. utiliser éventuellement les relations entre les coefficients de $P$ et la somme et le produit des racines afin de déterminer des racines ;
4. dès que le nombre des racines comptées avec leur multiplicité vaut $n$, écrire $P$ comme le produit de son coefficient dominant et des facteurs de la forme $(x-\alpha)^m$ où $\alpha$ est une racine de $P$ et $m$ sa multiplicité.

**Exemple 17.6**
Factoriser dans $\mathbf C[X]$ les polynômes suivants :
1/ $P_1=X^4+1$ ; 2/ $P_2=X^3-1$ ; 3/ $P_3=X^2-2X\cos\alpha+1$ ; 4/ $P_4=X^3+(-3+\mathrm i)X^2+(3-2\mathrm i)X-1+\mathrm i$.

**Solution :**
1/ Pour $P_1=X^4+1$, on cherche $z\in\mathbf C$ qui vérifie $z^4=-1$. On pose $z=r\,\mathrm e^{\mathrm i\theta}$, et on obtient $r=1$ et $4\theta=\pi+2k\pi$ avec $k\in\mathbf Z$. Les racines de $X^4+1$ sont donc :
$$z_0=\mathrm e^{\mathrm i\frac\pi4},\ \overline{z_0}=\mathrm e^{-\mathrm i\frac\pi4},\ z_1=\mathrm e^{\mathrm i\frac{3\pi}4},\ \overline{z_1}=\mathrm e^{-\mathrm i\frac{3\pi}4}.$$
Ainsi $P_1$ se factorise dans $\mathbf C[X]$ :
$$X^4+1=(X-\mathrm e^{\mathrm i\frac\pi4})(X-\mathrm e^{-\mathrm i\frac\pi4})(X-\mathrm e^{\mathrm i\frac{3\pi}4})(X-\mathrm e^{-\mathrm i\frac{3\pi}4}).$$

## L5 p. 2
Révisions 1 PTSI − POLYNÔMES À UNE INDÉTERMINÉE
Programme

                    CONTENUS                                            CAPACITES & COMMENTAIRES
 a) Ensemble des polynômes à une indéterminée
 Ensemble K[X].                                            La construction de K[X] est hors programme.
 Combinaison linéaire et produit de polynômes,
 formule du binôme.
 Degré, coefficient dominant, polynôme unitaire.           Ensemble Kn[X] des polynômes de degré au plus n.
 Degré d'une somme, d'un produit.
 Composition.                                              Le produit de deux polynômes non nuls est non nul.
 b) Divisibilité et division euclidienne
 Divisibilité dans K[X], diviseurs multiples.
 Théorème de la division euclidienne.                      Algorithme de la division euclidienne.
 c) Fonctions polynomiales et racines
 Fonction polynomiale associée à un polynôme.              Lien avec l'introduction aux équations algébriques de la section
 Racines (ou zéros) d'un polynôme. Caractérisation en      « Nombres complexes ».
 termes de divisibilité.                                   Méthode de Horner pour l'évaluation polynomiale.
 Le nombre de racines d'un polynôme P non nul est          Détermination d'un polynôme par la fonction polynomiale
 majoré par son degré.                                     associée.
 Multiplicité d'une racine.
 Polynôme scindé.
 Expression de la somme et du produit des racines d'un     Les fonctions symétriques élémentaires sont hors programme.
 polynôme scindé en fonction de ses coefficients.
 d) Dérivation
 Dérivée formelle d'un élément de K[X].                    Pour K = ℝ, lien avec la dérivée de la fonction polynomiale
                                                           associée.
 Opérations sur les polynômes dérivés : combinaison
 linéaire, produit. Formule de Leibniz.
 Formule de Taylor polynomiale.
 Caractérisation de la multiplicité d'une racine par les
 polynômes dérivés successifs.
 e) Polynômes irréductibles de ℂ[X] et ℝ[X]
 Théorème de d'Alembert-Gauss.                             La démonstration est hors programme.
 Polynômes irréductibles de ℂ[X]. Théorème de              Factorisation de X n −1 dans ℂ[X].
 décomposition en facteurs irréductibles dans ℂ[X].
 Polynômes irréductibles de ℝ[X]. Théorème de              Deux racines complexes conjuguées d’un polynôme de ℝ[X]
 décomposition en facteurs irréductibles dans ℝ[X].        ont même multiplicité.
 f) Décomposition en éléments simples de certaines fonctions rationnelles
 Expression de la décomposition en éléments simples        Calcul de deux nombres connaissant leur somme et leur
 sur C et R des fonctions rationnelles à pôles simples.    produit.
                                                           La démonstration est hors programme.
                                                           Dans le cas où le dénominateur possède une racine multiple ou
                                                           un facteur irréductible de degré 2, la forme cherchée doit être
                                                           fournie.
                                                           Application au calcul de primitives, de dérivées k-ièmes.




                                                                                                                         2

## L5 p. 4
En résumé
CONNAÎTRE
− Déf : Polynôme, degré, coefficient dominant, égalité de deux polynômes, fonction polynomiale associée, polynôme unitaire.
− Déf : Somme de polynômes, produit d'un polynôme par un scalaire, combinaison linéaire de deux polynômes.
− Prop : commutativité de l'addition, associativité, élément neutre, opposé.
− Prop : Degré d'une somme de polynômes.
− Déf : Produit de deux polynômes.
− Prop : Degré d'un produit de polynômes.
− Prop : commutativité du produit, associativité, élément neutre.
− Th : Théorème du produit de facteurs nul (intégrité de K[X]).
− Déf : Composée de polynômes.
− Déf : Diviseur d'un polynôme.
− Déf : Polynômes associés.
− Déf : Polynôme irréductible dans K[X].
− Th : Division euclidienne.
− Prop : Le reste de la division euclidienne de P par X − a est 𝑃̃ (a).
− Déf : Polynôme dérivé, dérivées successives.
− Th : Dérivée d'une combinaison linéaire, dérivée d'un produit de polynômes.
− Th : Formule de Taylor.
− Th : Formule de Leibniz.
− Déf : Racine d'un polynôme. Racines multiples.
− Th : α1, α2, …, αk sont des racines de P ssi ∏𝑘𝑖=1(𝑋 − 𝛼𝑖 ) divise P.
− Prop : Le nombre de racines d'un polynôme ne peut excéder son degré.
− Th : α est une racine d'ordre exactement p de P ssi il existe un polynôme Q tel que P = (X − α)p Q et 𝑄̃ (α) ≠ 0.
− Th : Si α1, α2, …, αk sont des racines d'ordres p1, p2, …, pk de P avec αi ≠ αj si i ≠ j, alors ∏𝑘𝑖=1(𝑋 − 𝛼𝑖 )𝑝𝑖 divise P.
− Th : Théorème fondamental de l'algèbre (ou théorème de d'Alembert-Gauss).
− Th : Théorème de factorisation dans ℂ[X].
− Th : Caractérisation des racines multiples par les polynômes dérivés.
− Th : Racines d'un polynôme de ℝ[X] (réelles et/ou complexes et leurs conjugués).
− Th : Factorisation dans ℝ[X].
− Déf : Polynôme scindé sur K.
− Th : Tout polynôme à coefficients complexes est scindé sur ℂ.
− Prop : Lien entre racines et coefficients d'un polynôme de degré 2.
− Th : Calcul de deux nombres connaissant leur somme et leur produit.
SAVOIR-FAIRE
• Déterminer le degré d'un polynôme, son coefficient dominant.
• Justifier qu'un polynôme B est un diviseur d'un polynôme A avec la définition.
• Effectuer la division euclidienne de deux polynômes.
• Déterminer le reste de la division euclidienne de deux polynômes.
• Justifier qu'un polynôme B est un diviseur d'un polynôme A en montrant que le reste de la division euclidienne est nul.
• Calculer la dérivée et les dérivées successives d'un polynôme.
• Justifier qu'un polynôme Q divise un polynôme P en montrant que les racines de Q sont des racines de P.
• Déterminer l'ordre de multiplicité d'une racine d'un polynôme par la division euclidienne.
• Déterminer l'ordre de multiplicité d'une racine d'un polynôme par le calcul des dérivées successives.
• Factoriser un polynôme dans ℂ[X] en résolvant l'équation 𝑃̃ (z) = 0.
• Factoriser un polynôme dans ℝ[X], en le décomposant dans ℂ[X], puis en regroupant les facteurs (X − α)(X − 𝛼̄ ).
• Utiliser le fait qu'on trouve une racine complexe d'un polynôme de ℝ[X] pour en déduire que son conjugué est racine.
• Justifier qu'un polynôme est scindé ou non sur ℝ.
• Utiliser le lien entre coefficients et racines d'un polynôme du second degré.




                                                                                                                        4

## L5 p. 6
Utilité : Identification de coefficients
En calculant un polynôme de deux façons différentes, et en identifiant les coefficients, on peut en déduire des formules
(souvent des égalités contenant des coefficients binomiaux. Voir § 1.3. Produits)

Remarque : Deux polynômes égaux ont le même degré.

Définition : Fonction polynomiale associée
Soit P = ∑𝑛𝑘=0 𝑎𝑘 𝑋 𝑘 ∈ K[X].
            ~
On définit P la fonction polynomiale associée à P la fonction de K dans K telle que ∀ x ∈ K, 𝑃̃ (x) = ∑𝑛𝑘=0 𝑎𝑘 𝑥 𝑘 .
Dans la pratique, on écrit souvent 𝑃̃ = P.
Pour calculer 𝑃̃ (a) avec a ∈ K, on dit qu'on substitue a à X.

Astuce : Méthode de Horner ou de Ruffini
Soit $P=a_nX^n+a_{n-1}X^{n-1}+\dots+a_1X+a_0=((((a_nX+a_{n-1})X+a_{n-2})X+\dots)X+a_1)X+a_0$.
Ainsi pour calculer $\widetilde P(x_0)$, on calcule $((((a_nx_0+a_{n-1})x_0+a_{n-2})x_0+\dots)x_0+a_1)x_0+a_0$.
[FIGURE p.6 : accolades sous l'expression précédente : $a_nx_0+a_{n-1}$ est noté $b_{n-1}$, puis $(\dots)x_0+a_{n-2}$ est noté $b_{n-2}$]
On peut présenter les calculs dans le tableau suivant :

| $a_n$ | $a_{n-1}$ | $a_{n-2}$ | … | $a_1$ | $a_0$ |
|---|---|---|---|---|---|
| $a_n$ | $b_{n-1}=a_nx_0+a_{n-1}$ | $b_{n-2}=b_{n-1}x_0+a_{n-2}$ | … | $b_1=b_2x_0+a_1$ | $b_1x_0+a_0$ |

Méthode de Horner
Soit n ∈ ℕ*. On écrit le polynôme P de degré n dans l’ordre des puissances décroissantes.
Soit x0 ∈ K. Pour calculer 𝑃̃ (x0), on dresse un tableau de 3 lignes :
          • Dans la 1ère ligne : on écrit les n+1 coefficients des termes.
          • Dans la 2ème ligne : on écrit le coefficient dominant dans la 1ère colonne.
                              puis le coefficient de la 3ème ligne de la colonne précédente multiplié par x0.
• Dans la 3ème ligne : on calcule la somme des cellules des lignes 1 et 2.
Alors $\widetilde P(x_0)$ est le dernier nombre de la 3ème ligne.

[FIGURE p.6 : schéma de Horner en tableau de 3 lignes avec flèches et cercles : ligne 1 $a_n, a_{n-1}, a_{n-2},\dots,a_1,a_0$ ; ligne 2 « $\times x_0$ » reportés en oblique ; ligne 3 $a_n$, puis des sommes « + », jusqu'à $=\widetilde P(x_0)$]

         1. 2.        Combinaison linéaire
                      1. 2. 1. Somme
Définition : Somme de deux polynômes
Soit P = ∑𝑛𝑘=0 𝑎𝑘 𝑋 𝑘 et Q = ∑𝑛𝑘=0 𝑏𝑘 𝑋 𝑘 deux polynômes de Kn[X].
On définit la somme de P et Q et on note P + Q, le polynôme : ∑𝑛𝑘=0(𝑎𝑘 + 𝑏𝑘 )𝑋 𝑘 .
Autrement dit, on ajoute deux polynômes comme on ajoute deux fonctions polynomiales, ou deux expressions
algébriques polynomiales.
On retrouve la propriété de linéarité de la somme : ∑𝑛𝑘=0(𝑎𝑘 + 𝑏𝑘 )𝑋 𝑘 = ∑𝑛𝑘=0 𝑎𝑘 𝑋 𝑘 + ∑𝑛𝑘=0 𝑏𝑘 𝑋 𝑘 .

Propriétés
• La somme est commutative.
Autrement dit, ∀ (P ; Q) ∈ (K[X])2, P + Q = Q + P.
• La somme est associative.
Autrement dit, ∀ (P ; Q ; R) ∈ (K[X])3, (P + Q) + R = P + (Q + R).
• L'élément neutre est le polynôme nul.
Autrement dit, ∀ P ∈ K[X], P + 0 = 0 + P = P.
• L'opposé de P = ∑𝑛𝑘=0 𝑎𝑘 𝑋 𝑘 est le polynôme noté −P et égal à ∑𝑛𝑘=0(−𝑎𝑘 )𝑋 𝑘 .
C'est le polynôme Q tel que P + Q = Q + P = 0.




                                                                                                                            6

## L5 p. 9
Propriétés
Soit A et B dans K[X] tels que B divise A.
• Si A ≠ 0, alors deg(B) ≤ deg(A).
• Contraposée : Si deg(B) > deg(A), alors A = 0.

Définition
Deux polynômes A et B de K[X] sont associés s'il existe λ ∈ K* tel que A = λB.

Théorème
A et B ∈ K[X] sont associés ssi A | B et B | A.

Remarque : Si les polynômes A et B sont unitaires, alors A | B et B | A ⇒ A = B.

Propriétés
• Réflexivité : Soit A ∈ K[X]. A | A.
• Transitivité : Soit (A ; B ; C) ∈ K[X]3. A | B et B | C ⇒ A | C.

Définition : Polynôme irréductible
Un polynôme de K[X] est irréductible si :
         • Il est non constant.
         • Ses seuls diviseurs sont les polynômes constants non nuls et ses polynômes associés.

Propriété
Un polynôme de degré 1 est irréductible dans K[X].

À noter que certains polynômes peuvent être irréductibles dans ℝ[X] et pas irréductibles dans ℂ[X].
Il est donc impératif de préciser : « irréductible dans… ».

         2. 2.    Division euclidienne
Théorème : Division euclidienne dans K[X]
Soit A et B ∈ K[X] avec B ≠ 0.
Alors il existe un unique couple (Q ; R) dans K[X] tel que A = BQ + R et deg(R) < deg(B).
Autrement dit, si on note deg(B) = b ∈ ℕ, alors R ∈ Kb−1[X].

Conséquence immédiate
B divise A ssi R = 0.

Propriété : Reste de la division euclidienne par un polynôme affine unitaire
Soit a ∈ K et P ∈ K[X]. Le reste de la division euclidienne de P par X − a est 𝑃̃ (a).

Méthode pour déterminer la division euclidienne dans K[X]
On écrit les polynômes A et B dans l'ordre des puissances décroissantes.
On pose la division sous la forme :
[FIGURE p.9 : disposition de la division euclidienne posée : $A$ à gauche, $B$ à droite, $Q$ sous $B$, $R$ en bas à gauche]



Remarque : On fera bien attention à laisser des espaces lorsqu'une puissance de X manquera dans le dividende.

Astuce : Méthode de Horner ou de Ruffini
Pour effectuer la division euclidienne d’un polynôme P par un polynôme X − x0, on utilise l’algorithme de Horner.
                                ~
On a déjà vu que le reste vaut P (x0). Cherchons à calculer le quotient.
                                                         ~
Soit P = anX n + an−1X n−1 + … + a1X + a0 = (X −x0)Q + P (x0) avec deg(Q) = n − 1.
                               n−1         n−2
Ainsi pour calculer Q = qn−1X      + qn−2X     + … + q1X + q0, on identifie les coefficients de même degré dans les deux membres.
         anX n + an−1X n−1 + … + a1X + a0 = (X −x0)(qn−1X n−1 + qn−2X n−2 + … + q1X + q0) + 𝑃̃ (x0).
         anX n + an−1X n−1 + … + a1X + a0 = qn−1X n + (qn−2 − x0qn−1)X n−1 + … + (q0 − x0q1)X + 𝑃̃ (x0) − q0x0.
                                                                                                                         9

## L5 p. 10
Par identification :
         qn−1 = an                              ce qui donne       qn−1 = an
         …                                                         …
         qk−1 − qkx0 = ak pour 0 < k < n                           qk−1 = ak + qkx0
         …                                                         …
         𝑃̃ (x0) − q0x0 = a0.                                      𝑃̃ (x0) = a0 + q0x0
Ainsi les n valeurs de la suite (qk)0≤k≤n−1 sont les n valeurs calculées par l'algorithme de Horner.


[FIGURE p.10 : tableau de Horner avec flèches obliques « $\times x_0$ »]

| Coefficients de $P$ | $a_n$ | $a_{n-1}$ | … | $a_2$ | $a_1$ | $a_0$ |
|---|---|---|---|---|---|---|
| Coefficients de $Q$ | $q_{n-1}$ | $q_{n-2}=a_{n-1}+q_{n-1}x_0$ | … | $q_1=a_2+q_2x_0$ | $q_0=a_1+q_1x_0$ | Reste : $\widetilde P(x_0)=a_0+q_0x_0$ |

La flèche [FIGURE p.10 : flèche oblique] signifie $\times x_0$.

Méthode
Pour démontrer qu'un polynôme A est divisible par un polynôme B, on peut effectuer la division euclidienne de A par B
et montrer que le reste est nul.

3. Polynôme dérivé
On ne peut pas utiliser la notion de dérivée usuelle pour les polynômes formels car elle nécessite d'utiliser des propriétés de
ℝ, en particulier des calculs de limite. On va alors donner une définition de la dérivée formelle d'un polynôme. Celle-ci
s'obtient en dérivant terme à terme. On reconnaît bien sûr la dérivée de la fonction polynôme correspondante de ℝ dans ℝ.

         3. 1.     Dérivation dans K[X]
Définition : Dérivée d'un polynôme
Soit P = a0 + a1X + a2X 2 + … + anX n = ∑𝑛𝑘=0 𝑎𝑘 𝑋 𝑘 ∈ K[X].
On appelle polynôme dérivé de P le polynôme : P ʼ = a1 + 2a2X + … + nanX n−1 = ∑𝑛𝑘=1 𝑘𝑎𝑘 𝑋 𝑘−1 .

Remarques : • P ʼ se lit « P prime » et se note aussi parfois P(1).
            • En dérivant, on fera attention aux indices. Forcément, on perd un terme !
            • En changeant l'indice, on a aussi P ʼ = ∑𝑛−1               𝑘
                                                         𝑘=0(𝑘 + 1)𝑎𝑘+1 𝑋 , ce qui permet de mieux visualiser le degré de P ʼ.

Théorème
Soit P ∈ K[X].
• P ʼ = 0 ⇔ P est constant.
• Si P n'est pas constant, deg(P ʼ) = deg(P) − 1.

         3. 2.     Opérations
Théorème
(i) Linéarité de la dérivation : ∀ (P ; Q) ∈ K[X]2, ∀ (λ ; µ) ∈ K 2, (λP + µQ)ʼ = λP ʼ + µQ ʼ.
(ii) ∀ (P ; Q) ∈ K[X]2, (PQ)ʼ = P ʼQ + PQ ʼ.

Remarque : Même si la démonstration du calcul de la dérivée de PQ n'a rien à voir avec la démonstration de la dérivée
du produit de deux fonctions fg, en définitive, on retrouve la même façon de dériver.

         3. 3.     Dérivées successives
Définition
• La dérivée de P ʼ se note P ʼʼ (et se lit « P seconde ») ou P(2).
• Pour k ∈ ℕ*, la dérivée k-ième de P, notée P (k) est définie par P (k) = (P (k−1))ʼ.
• Par convention P (0) = P.

Déterminons la dérivée de n’importe quel ordre du polynôme X n pour tout entier naturel n. Nous allons voir que
plusieurs expressions sont possibles. Mais pour des valeurs de k et de n différentes.
On a évidemment :          pour n ∈ ℕ, (X n)(0) = X n.
                           pour n ∈ ℕ*, (X n)(1) = (X n)ʼ = nX n−1.
                           pour n ∈ ℕ et n ≥ 2, (X n)(2) = (X n)ʼʼ = n(n − 1)X n−2.
                                                                                                                             10

## L5 p. 11
Propriétés à retenir
Soit n ∈ ℕ*.
                                                                                                              𝑛!
(i) ∀ k ∈ ⟦1; 𝑛⟧, (X n)(k) = n(n − 1)(n − 2) … (n − k + 1)X n−k = ∏𝑘−1
                                                                   𝑗=0 (𝑛 − 𝑗)X
                                                                                n−k
                                                                                    = ∏𝑛𝑝=𝑛−𝑘+1 𝑝X n−k =           X n−k.
                                                                                                            (𝑛−𝑘)!
Soit n ∈ ℕ.
                                  𝑛!
(i*) ∀ k ∈ ⟦0; 𝑛⟧, (X n)(k) =          X n−k.
                                (𝑛−𝑘)!
(ii) En particulier, (X n)(n) = n ! et (X n)(n+1) = 0.
(iii) ∀ k ∈ ℕ, k ≥ n + 1, (X n)(k) = 0.
(iv) Si P est de degré au plus n, alors P (n+1) = 0.

                                                                                          𝑛
Remarque : C’est vrai qu’on peut aussi écrire : ∀ n ∈ ℕ*, ∀ k ∈ ⟦0; 𝑛⟧, (X n)(k) =k !( )X n−k.
                                                                                          𝑘
                                          𝑛
MAIS si on prend la convention ( ) = 0 pour k > n.
                                          𝑘
                                                                                                           𝑛
Alors les cas (i), (i*), (ii) et (iii) peuvent se résumer en un seul cas : ∀ n ∈ ℕ, ∀ k ∈ ℕ, (X n)(k) =k !( )X n−k.
                                                                                                           𝑘

Conséquence
                                                                                          𝑗!
Si P ∈ Kn[X] tel que P = ∑𝑛𝑗=0 𝑎𝑗 𝑋𝑗 , alors P(k) = ∑𝑛𝑗=𝑘 𝑎𝑗 (𝑋𝑗 )(𝑘) = ∑𝑛𝑗=𝑘 𝑎𝑗                 𝑋𝑗−𝑘 .
                                                                                        (𝑗−𝑘)!



          3. 4.     Formule de Taylor
Théorème : Formule de Taylor
                                                              𝑃̃(𝑘) (𝑎)
Soit n ∈ ℕ et P ∈ Kn[X]. Soit a ∈ K. Alors P = ∑𝑛𝑘=0 (                    (𝑋 − 𝑎)𝑘 ).
                                                                 𝑘!
On notera que la formule ne convient pas pour le seul polynôme nul.

Et le cas particulier où a = 0 donne :

Conséquence : Formule de Mac-Laurin
                                         𝑃̃(𝑘) (0)
Soit P ∈ Kn[X]. Alors P = ∑𝑛𝑘=0 (                    𝑋 𝑘 ).
                                            𝑘!


          3. 5.     Formule de Leibniz
Théorème : Formule de Leibniz
                                                     𝑛
Soit n ∈ ℕ et (P, Q) ∈ K[X]2, alors (PQ)(n) = ∑𝑛𝑘=0 ( ) 𝑃 (𝑘) 𝑄(𝑛−𝑘) .
                                                     𝑘

4. Racines d'un polynôme
       4. 1. Racine d'un polynôme
Définition : Racine d'un polynôme
Soit P ∈ K[X] et α ∈ K.
On dit que α est une racine de P si 𝑃̃ (α) = 0.

Théorème : Factorisation d'un polynôme
Soit P ∈ K[X] et α ∈ K.
α est racine de P ssi (X − α) divise P.
ie ssi ∃ Q ∈ K[X], P = (X − α)Q.

Autrement dit, si −1, 1 et 2 sont racines de P, alors il existe un polynôme Q ∈ K[X] tel que P = (X + 1)(X − 1)(X − 2)Q.
De plus deg(Q) = deg(P) − 3.
Et réciproquement, si X(X + 3)(X − 4) |P, alors 0, −3 et 4 sont des racines de P.

Conséquence immédiate
Le polynôme nul admet une infinité de racines.

Théorème
Soit P ∈ K[X] et α1, α2, …, αk des éléments de K, distincts deux à deux.
α1, α2, …, αk sont des racines de P ssi ∏𝑘𝑖=1(𝑋 − 𝛼𝑖 ) divise P.

                                                                                                                            11

## L5 p. 12
Méthode
Pour démontrer qu'un polynôme P est divisible par un polynôme B, on peut vérifier que chaque racine de B est aussi
une racine de P.

Conséquence
Soit n ∈ ℕ et P ∈ K[X] \ {0} avec deg(P) = n. Soit an le coefficient dominant de P.
Si P admet n racines deux à deux distinctes α1, α2, …, αn alors P = an∏𝑛𝑖=1(𝑋 − 𝛼𝑖 ).
Autrement dit, si on connaît les n racines deux à deux distinctes d'un polynôme de degré n et son coefficient dominant,
alors on connaît le polynôme entièrement.

Conséquence
Le nombre de racines d'un polynôme ne peut excéder son degré.

Conséquence
Si deg(P) ≤ n et P admet au moins n + 1 racines distinctes, alors P = 0.

Attention ! Cette propriété n’a l’air de rien, mais elle peut être très utile dans des exercices un peu théoriques, voire des
démonstrations de théorèmes.
Elle exprime le fait que : si on a un polynôme P de degré n et qu’on trouve n + 1 racines (ou davantage),
alors P est le polynôme nul.

Ainsi, par exemple, si P est un polynôme tel que deg(P) ≤ 4 et si P admet pour racines 0, −1, 6, 7 et 12.
Alors on peut conclure que P = 0.

         4. 2.    Racines multiples
Définition : Racine multiple
Soit P ∈ K[X], α ∈ K et p ∈ ℕ*.
• On dit que α est racine d'ordre au moins p de P si (X − α)p divise P.
• On dit que α est racine d'ordre exactement p de P si (X − α)p divise P et (X − α)p+1 ne divise pas P.
On dit que l'ordre de multiplicité de α est p.

Autrement dit, si α est racine d'ordre p de P, alors il existe un polynôme Q tel que P = (X − α)pQ.
Et si α est d'ordre exactement p, alors • on ne peut plus mettre (X − α) en facteur dans Q, ie
                                        • (X − α) ne divise pas Q.
                                        • α n'est pas racine de Q.

Théorème
Soit P ∈ K[X], α ∈ K et p ∈ ℕ*.
α est une racine d'ordre exactement p de P ssi il existe un polynôme Q tel que P = (X − α)pQ et 𝑄̃ (α) ≠ 0.

Méthode
Pour démontrer qu'un scalaire α est racine d'ordre p d'un polynôme P, on peut factoriser par (X − α)p, par exemple en
montrant que le reste de la division euclidienne de P par (X − α)p est nul.

Théorème
Si α1, α2, …, αk sont des racines d'ordres p1, p2, …, pk de P avec αi ≠ αj si i ≠ j, alors ∏𝑘𝑖=1(𝑋 − 𝛼𝑖 )𝑝𝑖 divise P.

Remarque : Un polynôme ne peut donc pas avoir plus de racines, comptées avec leur ordre de multiplicité, que son degré.
ie deg(P) ≥ ∑𝑘𝑖=1 𝑝𝑖 .

         4. 3.    Théorème fondamental de l'algèbre
La question qu'on peut se poser est alors :
                                 Un polynôme admet-il autant de racines que son degré ?
ou encore
                                       Un polynôme admet-il toujours des racines ?
Sur ℝ, ce n'est pas vrai. Par exemple, X 2 + 1 n'a pas de racines. En revanche, sur ℂ, c'est différent. C'est vrai.
Le résultat est connu sous le nom de :


                                                                                                                           12

## L5 p. 14
6. Relation entre coefficients et racines
       6. 1. Polynôme scindé
Définition : Polynôme scindé
Un polynôme P est scindé sur K s'il peut s'écrire comme un produit de polynômes de degré 1 dans K[X].

Un polynôme scindé sur K peut s'écrire P = a∏𝑛𝑖=1(𝑋 − 𝛼𝑖 ) où a et les αi sont dans K (mais pas forcément distincts).
Si un polynôme peut s’écrire sous la forme P = a∏𝑛𝑖=1(𝑋 − 𝛼𝑖 ) où a et les αi sont dans K (mais pas forcément distincts),
alors on dit qe Pest scindé sur K.

Conséquence immédiate
Un polynôme est scindé si et seulement si il a autant de racines que son degré (en comptant l'ordre de multiplicité).

Théorème
Tout polynôme à coefficients complexes est scindé sur ℂ.

Attention : Ce n'est pas vrai sur ℝ.
Par exemple, P = X 2 + 1 n'est pas scindé sur ℝ, mais il est scindé sur ℂ car P = (X − i)(X + i).

         6. 2.    Polynôme de degré 2
Propriété
Soit un polynôme P du second degré P = aX 2 + bX + c admettant deux racines α1 et α2 dans K.
                 𝑏         𝑐
Alors α1 + α2 = − et α1α2 = .
                  𝑎            𝑎


Théorème
Soit (P ; S) ∈ K 2 et (α1 ; α2) ∈ K 2.
α1 + α2 = S et α1α2 = P si et seulement si α1 et α2 sont racines du polynôme X 2 − SX + P.

         6. 3.    Polynôme de degré 3 (hors programme)
Propriété
Si un polynôme P du troisième degré P = aX 3 + bX 2 + cX + d admet trois racines α1, α2 et α3 dans K,
                      𝑏                       𝑐               𝑑
Alors α1 + α2 + α3 = − , α1α2 + α2α3 + α3α1 = et α1α2α3 = − .
                        𝑎                         𝑎               𝑎


         6. 4.    Polynôme de degré n (Hors programme)

De façon plus général, si $P=a_nX^n+a_{n-1}X^{n-1}+\dots+a_1x+a_0$ est un polynôme de degré $n$, scindé sur $K$, de racines $\alpha_1,\alpha_2,\dots,\alpha_n$, alors on a les formules suivantes :
$$\begin{cases}\sigma_1=\alpha_1+\alpha_2+\dots+\alpha_n=-\dfrac{a_{n-1}}{a_n}.\\ \sigma_2=\alpha_1\alpha_2+\alpha_2\alpha_3+\dots+\alpha_n\alpha_1=\dfrac{a_{n-2}}{a_n}.\\ \dots\\ \sigma_n=\alpha_1\alpha_2\dots\alpha_n=(-1)^n\dfrac{a_0}{a_n}.\end{cases}$$


On remarque l'alternance des signes.
On constate que les racines d'un polynôme scindé sont liées aux coefficients.
Cependant ces relations font intervenir des expressions symétriques en les racines et non pas directement une racine.
Rien ne permet de privilégier une racine à une autre.

Réciproquement, si l'on connaît les σ1, …, σn, alors α1, α2, …, αn sont racines du polynôme :
                          X n − σ1X n−1 + σ2X n−2 + … + (−1)nσn.




                                                                                                                        14
