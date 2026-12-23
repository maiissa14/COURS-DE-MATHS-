# Partie IV : lignes du tableau

| R149 | Polynôme dérivé P' : dérivée formelle, terme à terme ; réécriture somme de (k+1) a_(k+1) X^k | définition | L1:p4,L2:p16,L3:p1,L4:p3,L5:p10 | IV.A.1 | mixte |
| R150 | La dérivée formelle ne passe pas par une limite ; pour K = R, la fonction associée à P' est la dérivée de la fonction associée à P | remarque | L1:p4,L2:p16,L4:p3,L5:p10 | IV.A.1 | mixte ; énoncé à compléter : L1 et L4 ne précisent pas K = R (programme : « pour K = R ») |
| R151 | deg P' = deg P - 1 si P non constant ; P' = 0 si et seulement si P est constant ; deg P' au plus deg P - 1 | théorème + preuve | L1:p4,L2:p16,31,L3:p1,L4:p3,L5:p10 | IV.A.2 | mixte ; preuves L1 p.4 et L2 p.31 ; ERREUR L2 p.31 : « on en déduit que A non nul », lire A' |
| R152 | Linéarité de la dérivation, combinaisons linéaires de plusieurs polynômes | proposition + preuve | L1:p4,L2:p16,31,L4:p3,L5:p10 | IV.A.3 | mixte ; preuve L2 p.31 |
| R153 | Dérivée d'un produit : (PQ)' = P'Q + PQ' | proposition + preuve | L1:p4,L2:p16,32,L4:p3,L5:p10 | IV.A.3 | mixte ; preuves L1 p.4 (coefficients) et L2 p.32 (monômes puis linéarité) ; ERREUR L2 p.32 : « AB = (X^(p+q))' », lire (AB)' ; coquille L1 p.4 : preuve étiquetée (iii) au lieu de (ii) |
| R154 | Dérivée d'une composée : (P∘Q)' = Q' × (P'∘Q) ; cas (P(X+α))' = P'(X+α) | proposition + preuve | L1:p4,L4:p3 | IV.A.3 | HP PTSI (seuls combinaison linéaire et produit sont cités) ; mixte ; preuve L1 p.4 |
| R155 | Dérivées successives : P^(0) = P, P^(r+1) = (P^(r))' ; notations P', P'' | définition | L1:p4,L2:p17,L4:p3,L5:p10 | IV.B.1 | mixte |
| R156 | Linéarité de la dérivée d'ordre r | proposition + preuve | L2:p17,L3:p1 | IV.B.1 | mixte ; preuve L2 p.17 (récurrence) |
| R157 | Dérivées de X^n : n!/(n-r)! X^(n-r) si r au plus n, 0 sinon ; (X^n)^(n) = n! ; écriture r! C(n,r) X^(n-r) | proposition | L1:p4,L2:p17,L4:p4,L5:p10-11 | IV.B.2 | mixte ; écriture avec coefficient binomial et convention C(n,r) = 0 si r > n : L5 |
| R158 | Dérivée d'ordre r de P = somme des a_k X^k | proposition | L3:p1,L5:p11 | IV.B.2 | mixte |
| R159 | Si r au plus deg P, deg P^(r) = deg P - r ; sinon P^(r) = 0 ; P^(r) = 0 si et seulement si deg P < r ; deg P^(r) au plus deg P - r | proposition + preuve | L1:p4,L2:p17,32,L3:p1,L5:p11 | IV.B.3 | mixte ; preuve L2 p.32 (et L1 p.4) |
| R160 | Formule de Leibniz : (PQ)^(r) = somme de k=0 à r des C(r,k) P^(k) Q^(r-k) | théorème + preuve | L2:p17,L3:p1,L4:p4,L5:p11 | IV.B.4 | mixte ; preuve L2 p.17 (récurrence, simplement esquissée : à signaler) |
| R161 | Calculer les dérivées successives : formule, terme à terme, Leibniz, conjecture puis récurrence | méthode | L3:p4,L5:p4 | IV.B.4 | garder L3 |
| R162 | Formule de Taylor polynomiale : P = somme des P^(k)(α)/k! (X-α)^k ; somme finie ; forme P(X+α) | théorème + preuve | L1:p4-5,L2:p18,33,L3:p1,L4:p4,L5:p11 | IV.C.1 | contradiction C4 : L5 exclut le polynôme nul ; mixte ; deux types de preuves : L1 p.5 et L4 p.4 (cas 0 puis composition), L2 p.33 (monômes puis linéarité) |
| R163 | Cas α = 0 (Mac-Laurin) : a_k = P^(k)(0)/k! | corollaire | L1:p4-5,L4:p4,L5:p11 | IV.C.1 | mixte ; prouvé dans la première étape de R162 |
| R164 | On connaît tout d'un polynôme si l'on connaît toutes ses dérivées en un seul point | remarque | L1:p4 | IV.C.1 | garder L1 |
| R165 | Si α est racine d'ordre m (au moins 1) de P, alors α est racine d'ordre m-1 de P' | proposition + preuve | L1:p7,L2:p18,33 | IV.D.1 | mixte ; énoncé à compléter : P non nul ; preuve L2 p.33 |
| R166 | α est racine d'ordre au moins m de P si et seulement si P(α) = P'(α) = … = P^(m-1)(α) = 0 | théorème + preuve | L1:p7,L2:p18,33,L5:p13 | IV.D.2 | mixte ; énoncé à compléter : m au moins 1 (L5 écrit k dans N) ; preuves L1 p.7 et L2 p.33 |
| R167 | α est racine d'ordre exactement m de P si et seulement si P(α) = … = P^(m-1)(α) = 0 et P^(m)(α) non nul ; cas de la racine simple | théorème + preuve | L1:p7,L2:p18,L3:p2,L4:p7-8,L5:p13 | IV.D.2 | mixte ; preuves L1 p.7, L2 p.18 (déduite de R166), L4 p.7-8 ; ERREUR L4 p.7 : dernier terme de Q divisé par i!, lire n! |
| R168 | Déterminer l'ordre d'une racine par les dérivées successives (P développé) | méthode | L2:p19,L3:p5,L5:p4,13 | IV.D.2 | mixte ; premier volet (factorisation) en R118 |
| R169 | 1 est racine d'ordre 2 de X^4+3X^3-3X^2-7X+6 | exemple + correction | L1:p7 | IV.D.2 | garder L1 |
| R170 | Polynômes de K_n[X] tels que P(α) = P'(α) = … = P^(n)(α) = 0 | exemple + correction | L4:p11-12 | IV.D.2 | garder L4 ; ERREUR L4 p.11-12 : P^n(α) écrit pour la dérivée P^(n)(α) |
| R171 | Montrer que (X-α)^m (X-β) divise P : P(β) = 0 et P(α) = … = P^(m-1)(α) = 0 | méthode | L4:p11 | IV.D.3 | garder L4 ; énoncé à compléter : α et β distincts ; ne pas fusionner avec R119 |
| R172 | n X^(n+3) - (n+2) X^(n+2) + (n+2) X^2 - nX est divisible par X(X-1)^3 | exemple + correction | L4:p11 | IV.D.3 | garder L4 |
| R173 | Calculer le reste de la division de A par B sans la poser : évaluer A = BQ + R aux racines de B, dériver si B a des racines multiples | méthode | L1:p7,L3:p5,L5:p4 | IV.D.3 | mixte ; discussion L1 p.7 avec B = (X-2)^3 (X+3) |
| R174 | Reste de X^n par X^2-3X+2 | exemple + correction | L1:p6-7 | IV.D.3 | garder L1 ; racines simples : évaluation seule |
| R175 | Reste de X^n par X(X-1)^2, n au moins 1 | exemple + correction | L1:p7 | IV.D.3 | garder L1 |
| R176 | Reste de X^n+2X-2 par (X-1)^2 | exemple + correction | L3:p5 | IV.D.3 | garder L3 |

# Passages sources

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

## L1 p. 5
Christophe Bertault — Mathématiques en MPSI



(iv) **Cas où $\lambda=0$ :** En notant $P=\sum_{i=0}^{+\infty}a_iX^i$, dérivons $k$ fois pour tout $k\in\mathbb N$ : $P^{(k)}=\sum_{i=k}^{+\infty}a_i\dfrac{i!}{(i-k)!}X^{i-k}$, puis évaluons en 0 : $P^{(k)}(0)=\underbrace{a_kk!}_{i=k}$. Aussitôt, $a_k=\dfrac{P^{(k)}(0)}{k!}$ donc $P=\sum_{k=0}^{+\infty}\dfrac{P^{(k)}(0)}{k!}X^k$.
**Cas général :** Posons $Q=P(X+\lambda)$. Pour tout $k\in\mathbb N$ : $Q^{(k)}=P^{(k)}(X+\lambda)$, donc :
$$Q=\sum_{k=0}^{+\infty}\frac{Q^{(k)}(0)}{k!}X^k=\sum_{k=0}^{+\infty}\frac{P^{(k)}(\lambda)}{k!}X^k,\quad\text{et on compose à droite par }X-\lambda\text{ pour terminer.}$$

    Pour la conjugaison des polynômes, on suppose que K = C.


**Définition-théorème (Conjugaison)** On pose $\overline P=\sum_{k=0}^{+\infty}\overline{a_k}X^k$ pour tout $P=\sum_{k=0}^{+\infty}a_kX^k\in\mathbb C[X]$.
Pour tous $P,Q\in\mathbb C[X]$ : $\overline{\lambda P+Q}=\overline\lambda\,\overline P+\overline Q$, $\overline{PQ}=\overline P\,\overline Q$ et $\overline{P\circ Q}=\overline P\circ\overline Q$.

Seuls les coefficients sont vraiment conjugués. En particulier, $\overline X=X$.




       2      DIVISIBILITÉ ET DIVISION EUCLIDIENNE DANS K[X ]
   Si on veut une définition simple et générale, l’arithmétique est la théorie de la divisibilité dans les anneaux. La notion
de divisibilité peut être définie dans n’importe quel anneau, et pas seulement dans Z, et les anneaux sont plus ou moins
semblables ou dissemblables selon les propriétés de leur relation de divisibilité. Nous nous contenterons quant à nous des
anneaux Z et K[X ] et verrons peu à peu qu’ils sont quasiment identiques d’un point de vue arithmétique. À quoi cela tient-il ?
Ces deux anneaux partagent un même théorème de la division euclidienne.


   Définition-théorème (Relation de divisibilité) Soient A, B ∈ K[X ]. On dit que A divise B, ce qu’on note A | B, si
  B = AP pour un certain P ∈ K[X ]. On dit aussi que A est un diviseur de B, que B est divisible par A ou que B est un
  multiple de A.
        • Relation d’ordre : La relation de divisibilité | est réflexive et transitive sur K[X ], mais pas antisymétrique car
          pour tous A, B ∈ K[X ] :
                A|B     et   B|A        ⇐⇒         ∃ λ ∈ K∗ ,   A = λB.           Le cas échéant, on dit que A et B sont associés.
           Cela dit, la relation | est une relation d’ordre sur l’ensemble des polynômes unitaires ou nuls de K[X ].
        • Combinaisons linéaires et produits : Soient A, B, C, D ∈ K[X ].
           — Si D | A et D | B, alors D | (AU + BV ) pour tous U, V ∈ K[X ].
           — Si A | B et C | D, alors AC | BD, et en particulier, Ak | B k pour tout k ∈ N.


                                                                                                            1
**Démonstration** Pour le défaut d'antisymétrie, si $A=\lambda B$ pour un certain $\lambda\in\mathbb K^*$, alors $B=\frac1\lambda A$, donc $A\mid B$ et
             B | A. Réciproquement, faisons l’hypothèse que A | B et B | A. Ainsi, A = BP et B = AQ pour certains P, Q ∈ K[X ],
             donc B = B (PQ).
               — Si B = 0, alors A = BP = 0, donc A = λB pour λ = 1.
               — Si B 6= 0, alors PQ = 1 par intégrité de K[X ], donc deg(P) + deg(Q) = 0, donc deg(P) = deg(Q) = 0 car
                 deg(P) et deg(Q) appartiennent à N ⊔ {−∞}. Ainsi, P est une constante non nulle λ et A = λB.

    Nous pratiquons la division euclidienne des polynômes depuis la fin du chapitre « Techniques élémentaires de calcul
intégral », mais nous n’avions rien démontré à ce moment-là.


   Théorème (Théorème de la division euclidienne) Soient A, B ∈ K[X ] avec B 6= 0. Il existe un et un seul couple
  (Q, R) ∈ K[X ] × K[X ] pour lequel A = BQ + R et deg(R) < deg(B). On appelle A le dividende de la division euclidienne
  de A par B, B son diviseur, Q son quotient et R son reste.



                                                                       5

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

## L2 p. 16
Chapitre 20. Polynômes


      IV      Dérivation
      1     Polynôme dérivé
      Définition 14
Soit $A=\sum_{k=0}^{+\infty}a_kX^k\in\mathbb K[X]$. On définit le **polynôme dérivé** de $A$, noté $A'$, par :
$$A'=\sum_{k=1}^{+\infty}k\,a_kX^{k-1}$$

Remarque : Si $A\in\mathbb R[X]$, la fonction polynomiale associée à $A'$ est la dérivée de la fonction polynomiale associée à $A$.

Proposition 25
Soit $A$ un polynôme de $\mathbb K[X]$. Alors :
• si $\deg A\geqslant1$, alors $\deg(A')=\deg(A)-1$ ;
• si $\deg A\leqslant0$, alors $A'=0$.
                                                                        Démonstration page 731

      Conséquence
      Un polynôme est constant si, et seulement si, son polynôme dérivé est nul.

      Corollaire 26
Pour tout polynôme $A$ de $\mathbb K[X]$, on a $\deg(A')\leqslant\deg A-1$.

      Proposition 27 (Linéarité de la dérivation)
        Soit A et B deux polynômes de IK[X], λ et µ des éléments de IK . Alors, on a :
$$(\lambda A+\mu B)'=\lambda A'+\mu B'.$$
                                                                        Démonstration page 731

      Remarques
782
       • La dérivation des polynômes définit donc une application linéaire.
       • Une récurrence immédiate permet d’obtenir que si A1 , . . . , An sont des polynômes,
         et λ1 , . . . , λn des scalaires, alors :
$$\left(\sum_{k=1}^n\lambda_kA_k\right)'=\sum_{k=1}^n\lambda_kA_k'.$$


      Proposition 28
          Étant donné deux polynômes A et B de IK[X], on a :
$$(AB)'=A'B+AB'.$$
                                                                        Démonstration page 732
      Principe de démonstration. On vérifie d’abord la formule dans le cas A = X p et B = X q ,
      puis on utilise la linéarité de la dérivation pour conclure.


      716

## L2 p. 17
IV Dérivation

2     Dérivées successives, formule de Taylor
Définition 15
    Étant donné un polynôme A de IK[X], on définit par récurrence les dérivées
    successives de A par :
$$A^{(0)}=A\quad\text{et}\quad\forall r\in\mathbb N\ A^{(r+1)}=\left(A^{(r)}\right)'.$$

    Pour r ∈ IN, le polynôme A(r) est appelé polynôme dérivé d’ordre r de A.


Proposition 29
  Soit A et B deux polynômes de IK[X], λ et µ des éléments de IK . Alors :
                          ∀r ∈ IN (λA + µB)(r) = λA(r) + µB (r) .

Démonstration.       Par récurrence sur r en utilisant la proposition 27 de la page ci-contre.


Remarque     Pour tout (n, r) ∈ IN2 , on obtient, par récurrence, le résultat suivant :
$$(X^n)^{(r)}=\begin{cases}n(n-1)\cdots(n-r+1)X^{n-r}=\frac{n!}{(n-r)!}X^{n-r}&\text{si }r\in[\![0,n]\!]\\0&\text{si }r>n.\end{cases}$$


Proposition 30
  Soit A un polynôme de IK[X] et r ∈ IN. On a :
• si $\deg A\geqslant r$, alors $\deg\left(A^{(r)}\right)=\deg(A)-r$ ;
• si $\deg A<r$, alors $A^{(r)}=0$.
                                                                         Démonstration page 732
Principe de démonstration.         C’est un calcul direct à partir de la remarque précédente.


Conséquence       On a A(r) = 0 si, et seulement si, deg A < r .

Corollaire 31
    Soit A un polynôme de IK[X] et r ∈ IN. Alors deg(A(r) ) ⩽ deg A − r .


Proposition 32 (Formule de Leibniz)
  Si A et B sont deux polynômes de IK[X], alors on a, pour tout r ∈ IN :
$$(AB)^{(r)}=\sum_{k=0}^r\binom rkA^{(k)}B^{(r-k)}.$$


**Démonstration.** Par récurrence sur $r$, à partir de $(PQ)'=P'Q+PQ'$ et de la relation de Pascal, comme dans la démonstration de la formule de Leibniz pour les fonctions de classe $\mathcal C^n$.

                                                                                             717

## L2 p. 18
Chapitre 20. Polynômes
        Proposition 33 (Formule de Taylor)
          Soit A un polynôme de IK[X] et α un élément de IK . On a :
$$A=\sum_{k=0}^{+\infty}\frac{A^{(k)}(\alpha)}{k!}(X-\alpha)^k.$$
(Exo 20.16)
                                                                                 Démonstration page 733
        Principe de démonstration.         On vérifie d’abord la formule pour A = X p .

        Remarques
• Malgré les apparences, la somme $\sum_{k=0}^{+\infty}\dfrac{A^{(k)}(\alpha)}{k!}(X-\alpha)^k$ est finie car le polynôme $A^{(k)}$ est nul dès que $k>\deg A$.
• On peut également écrire la formule sous la forme $A(\alpha+X)=\sum_{k=0}^{+\infty}\dfrac{A^{(k)}(\alpha)}{k!}X^k$.

        3     Caractérisation de l’ordre d’une racine
        Proposition 34
          Soit r ∈ IN∗ et A ∈ IK[X] un polynôme non constant. Si α ∈ IK est racine d’ordre r
de $A$, alors $\alpha$ est racine d'ordre $r-1$ du polynôme dérivé $A'$.
                                                                                 Démonstration page 733
Principe de démonstration. Dériver la relation $A=(X-\alpha)^rB$.

        Proposition 35
          Soit A un polynôme de IK[X]. Pour α ∈ IK et r ∈ IN∗ , il est équivalent de dire :
            (i) α est racine d’ordre au moins r de A ;
(ii) $A(\alpha)=A'(\alpha)=\dots=A^{(r-1)}(\alpha)=0$.
                                                                                 Démonstration page 733
        Principe de démonstration.
         (i) ⇒ (ii) On applique la proposition 34.
         (ii) ⇒ (i) On utilise la formule de Taylor.



        Corollaire 36
          Soit A un polynôme de IK[X]. Pour α ∈ IK et r ∈ IN∗ , il est équivalent de dire :
            (i) α est racine d’ordre r de A ;
(ii) $A(\alpha)=A'(\alpha)=\dots=A^{(r-1)}(\alpha)=0$ et $A^{(r)}(\alpha)\neq0$.

        Démonstration.        On utilise la proposition 35, en sachant que α est racine de A d’ordre r
        signifie que α est racine d’ordre au moins r , mais pas d’ordre au moins r + 1 .

        Remarque
En particulier, $\alpha$ est racine simple de $A$ si, et seulement si, $A(\alpha)=0$ et $A'(\alpha)\neq0$.

        718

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

## L2 p. 32
Chapitre 20. Polynômes

Proposition 28
• Soit $(p,q)\in\mathbb N^2$. Vérifions la formule dans le cas $A=X^p$ et $B=X^q$.
∗ Si $p=0$, on a $(AB)'=B'$ et $A'B+AB'=0\,B+1\,B'=B'$, donc la formule est correcte. Il en va de même si $q=0$.
∗ Supposons $(p,q)\in(\mathbb N^*)^2$. On a alors $AB=(X^{p+q})'=(p+q)X^{p+q-1}$ et : $A'B+AB'=pX^{p-1}X^q+X^pqX^{q-1}=(p+q)X^{p+q-1}$.
• Notons $A=\sum_{k=0}^na_kX^k$ et $B=\sum_{\ell=0}^mb_\ell X^\ell$, avec $(n,m)\in\mathbb N^2$.
On a, par linéarité de la dérivation (proposition 27 de la page 716) :
$$(AB)'=\left(\sum_{k=0}^n\sum_{\ell=0}^ma_kb_\ell X^kX^\ell\right)'=\sum_{k=0}^n\sum_{\ell=0}^ma_kb_\ell\left(X^kX^\ell\right)'.$$
En appliquant le premier point de la démonstration, il vient :
$$\begin{aligned}(AB)'&=\sum_{k=0}^n\sum_{\ell=0}^ma_kb_\ell\left((X^k)'X^\ell+X^k(X^\ell)'\right)\\&=\left(\sum_{k=0}^na_k(X^k)'\right)\left(\sum_{\ell=0}^mb_\ell X^\ell\right)+\left(\sum_{k=0}^na_kX^k\right)\left(\sum_{\ell=0}^mb_\ell(X^\ell)'\right)\\&=\left(\sum_{k=0}^na_kX^k\right)'\left(\sum_{\ell=0}^mb_\ell X^\ell\right)+\left(\sum_{k=0}^na_kX^k\right)\left(\sum_{\ell=0}^mb_\ell X^\ell\right)'=A'B+AB'.\end{aligned}$$
**Proposition 30**
• Supposons $A=\sum_{k=0}^na_kX^k$ avec $\deg A=n\geqslant r$. On a donc $a_n\neq0$.
La proposition 29 de la page 717 et le calcul de $(X^k)^{(r)}$ montrent qu'alors :
$$A^{(r)}=\sum_{k=r}^nk(k-1)\cdots(k-r+1)a_kX^{k-r},$$
avec $n(n-1)\cdots(n-r+1)a_n\neq0$, d'où l'on déduit $A^{(r)}\neq0$ et $\deg A^{(r)}=n-r$.
• Si $\deg A<r$, tous les $X^k$ apparaissant dans la somme définissant $A$ ont un polynôme dérivé d'ordre $r$ nul donc, d'après la proposition 29 de la page 717, $A^{(r)}=0$.




   732

## L2 p. 33
Démonstrations

Proposition 33

• Soit $p\in\mathbb N$. Montrons la formule de Taylor pour $X^p$. On a, notamment grâce à la formule du binôme :
$$\sum_{k=0}^{+\infty}\frac{(X^p)^{(k)}(\alpha)}{k!}(X-\alpha)^k=\sum_{k=0}^p\frac{p(p-1)\cdots(p-k+1)\alpha^{p-k}}{k!}(X-\alpha)^k=\sum_{k=0}^p\binom pk(X-\alpha)^k\alpha^{p-k}=((X-\alpha)+\alpha)^p=X^p.$$
• Soit maintenant $A\in\mathbb K[X]$, que l'on écrit $A=\sum_{p=0}^na_pX^p$, avec $n\in\mathbb N$. On a alors :
$$\sum_{k=0}^{+\infty}\frac{A^{(k)}(\alpha)}{k!}(X-\alpha)^k=\sum_{k=0}^{+\infty}\sum_{p=0}^na_p\frac{(X^p)^{(k)}(\alpha)}{k!}(X-\alpha)^k=\sum_{p=0}^na_p\sum_{k=0}^{+\infty}\frac{(X^p)^{(k)}(\alpha)}{k!}(X-\alpha)^k=\sum_{p=0}^na_pX^p=A,$$
en utilisant le premier point, et en n'oubliant pas que la somme portant sur $k$ est, malgré les apparences, une somme finie.
**Proposition 34** Soit $\alpha$ une racine d'ordre $r$ du polynôme non constant $A$. On peut écrire : $A=(X-\alpha)^rB$ avec $B(\alpha)\neq0$.
Alors, en dérivant la relation précédente, on obtient :
$$A'=(X-\alpha)^{r-1}\big(rB+(X-\alpha)B'\big)=(X-\alpha)^{r-1}B_1,$$
avec $B_1(\alpha)=rB(\alpha)\neq0$ puisque $r\geqslant1$ et $B(\alpha)\neq0$. Cela prouve le résultat.
**Proposition 35**
$(i)\Rightarrow(ii)$ Soit $\alpha$ une racine d'ordre au moins $r$ de $A$. À l'aide de la proposition 34 de la page 718 et par une récurrence finie, on obtient que, pour tout $k\in[\![0,r]\!]$, le scalaire $\alpha$ est racine d'ordre au moins $r-k$ de $A^{(k)}$. Donc $\alpha$ est racine des polynômes $A,A',\dots,A^{(r-1)}$.
$(ii)\Rightarrow(i)$ Supposons $(ii)$. La formule de Taylor permet d'écrire : $A=\sum_{k=0}^{+\infty}\dfrac{A^{(k)}(\alpha)}{k!}(X-\alpha)^k$.
Puisque $\forall k\in[\![0,r-1]\!]\ A^{(k)}(\alpha)=0$, on a :
$$A=\sum_{k=r}^{+\infty}\frac{A^{(k)}(\alpha)}{k!}(X-\alpha)^k=(X-\alpha)^r\sum_{k=r}^{+\infty}\frac{A^{(k)}(\alpha)}{k!}(X-\alpha)^{k-r}.$$
Par suite, $A$ est divisible par $(X-\alpha)^r$, donc $\alpha$ est racine d'ordre au moins $r$ de $A$.

                                                                                                                        733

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

## L4 p. 4
**Proposition 17.4** (Résultat à connaître).
$\forall n,p\in\mathbf N$, si $p\leqslant n$ : $(X^n)^{(p)}=\dfrac{n!}{(n-p)!}X^{n-p}$ ; si $p>n$ : $(X^n)^{(p)}=0$.

**Proposition 17.5** (Formule de Leibniz).
Soient $P$ et $Q$ deux polynômes de $\mathbf K[X]$ et $n\in\mathbf N$. Alors :
$$(P\times Q)^{(n)}=\sum_{k=0}^n\binom nkP^{(k)}\times Q^{(n-k)}.$$

**Théorème 17.1** (Formule de Taylor).
Soient $P$ un polynôme de $\mathbf K[X]$ de degré $n$ et $\alpha\in\mathbf K$. Alors :
$$P=P(\alpha)+P'(\alpha)(X-\alpha)+\frac{P''(\alpha)}{2!}(X-\alpha)^2+\dots+\frac{P^{(n)}(\alpha)}{n!}(X-\alpha)^n.$$

PREUVE.
• Soit $P=\sum_{i=0}^na_iX^i$. Pour tout $k\in[\![0,n]\!]$, on a :
$$P^{(k)}=\sum_{i=0}^na_i\left(X^i\right)^{(k)}=\sum_{i=k}^na_i\frac{i!}{(i-k)!}X^{i-k},$$
car $(X^i)^{(k)}=0$ si $i<k$. En écrivant $P^{(k)}=a_kk!+X\sum_{i=k+1}^na_i\dfrac{i!}{(i-k)!}X^{i-k-1}$ puis en évaluant ce polynôme en 0, on obtient $a_k=\dfrac{P^{(k)}(0)}{k!}$. On vient donc de démontrer la formule de Taylor en 0 :
$$P=\sum_{k=0}^n\frac{P^{(k)}(0)}{k!}X^k.$$
• Démontrons maintenant cette même formule de Taylor en $\alpha$. Considérons le polynôme $Q=P(X+\alpha)$ qui a le même degré que le polynôme $P$, d'après ce qui précède $Q=\sum_{k=0}^{\deg(Q)}\dfrac{Q^{(k)}(0)}{k!}X^k$. Or $Q^{(k)}(0)=P^{(k)}(\alpha)$, alors $P(X+\alpha)=\sum_{k=0}^{\deg(P)}\dfrac{P^{(k)}(\alpha)}{k!}X^k$ et en remplaçant l'indéterminée $X$ par $X-\alpha$, il vient :
$$P=\sum_{k=0}^{\deg(P)}\frac{P^{(k)}(\alpha)}{k!}(X-\alpha)^k.\qquad\square$$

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

## L5 p. 13
Théorème de d'Alembert-Gauss ou Théorème fondamental de l'algèbre
Soit P ∈ ℂ[X] un polynôme à coefficients dans ℂ.
Alors P admet autant de racines (comptées avec leur ordre de multiplicité) que son degré.

Remarque : Jean Le Rond d'Alembert (1717-1783) en a donné une première démonstration malheureusement incomplète.
La première démonstration rigoureuse est due à Carl-Friedrich Gauss (1777-1855).
Ce théorème est admis car il nécessite pour sa démonstration, malgré son nom, des outils d'analyse, en dehors de l'algèbre.

Théorème : Théorème de factorisation dans ℂ[X]
Soit P ∈ ℂ[X] et α1, α2, …, αk sont des racines d'ordres p1, p2, …, pk de P avec αi ≠ αj si i ≠ j
et an le coefficient dominant de P avec n = ∑𝑘𝑖=1 𝑝𝑖 , alors P = an∏𝑘𝑖=1(𝑋 − 𝛼𝑖 )𝑝𝑖 .
On dit qu'on a factorisé P sur le corps ℂ.

Méthode
Pour factoriser un polynôme P dans ℂ[X], on peut résoudre l’équation P(z) = 0 dans ℂ.
Si n est le degré de P, an son coefficient dominant et αi (avec i ∈ ⟦1; 𝑛⟧ ses n racines),
alors P = an ∏𝑛𝑖=1(𝑋 − 𝛼𝑖 ).

         4. 4.    Caractérisation des racines multiples
Une autre façon, plus pratique, plus rapide de déterminer si un nombre est une racine multiple d'un polynôme (c'est-à-dire une
autre caractérisation des racines multiples) :

Théorème : Racines multiples et dérivées
Soit P ∈ K[X], α ∈ K et k ∈ ℕ.
Alors la racine α est une racine d'ordre au moins k ssi 𝑃̃ (α) = 𝑃̃ ʼ(α) = … = 𝑃̃ (k−1)(α) = 0.

Méthode
Pour démontrer qu'un scalaire α est racine d'ordre (au moins) k d'un polynôme P, on peut montrer que les dérivées
successives de P évaluées en α sont toutes nulles jusqu'à la (k −1)−ième.

Théorème : Racines multiples et dérivées
Soit P ∈ K[X], α ∈ K et k ∈ ℕ.
Alors la racine α est une racine d'ordre exactement k ssi 𝑃̃ (α) = 𝑃̃ ʼ(α) = … = 𝑃̃ (k−1)(α) = 0 et 𝑃̃ (k)(α) ≠ 0.

5. Décomposition dans ℝ[X]
       5. 1. Racines conjuguées
Théorème : Racines d'un polynôme de ℝ[X]
Soit P ∈ ℝ[X].
• Si α est une racine complexe d'ordre k de P, alors son conjugué α est aussi une racine complexe d'ordre k de P.
• Les racines de P se regroupent ainsi en deux classes : les racines réelles et les paires de racines complexes, non
réelles, conjuguées deux à deux.

         5. 2.    Factorisation dans ℝ[X]
Théorème : Factorisation dans ℝ[X]
Tout polynôme P ∈ ℝ[X] se factorise dans ℝ[X] sous la forme d'un produit de polynômes réels de degré 1 et/ou de
polynômes réels de degré 2 sans racines réelles.

Méthode
• Pour décomposer un polynôme P dans ℂ[X], on cherche ses racines αk (par exemple en résolvant l'équation 𝑃̃ (z) = 0)
puis on factorise avec le théorème de factorisation. On peut aussi tester des racines simples (0, 1, −1, i, −i).
• Pour décomposer un polynôme dans ℝ[X], on le décompose dans ℂ[X], puis on regroupe les facteurs (X − α)(X − 𝛼̄ )
avec α racine complexe non réelle.




                                                                                                                       13
