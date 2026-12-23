# Partie II : lignes du tableau

| R57 | Divisibilité : B divise A s'il existe Q dans K[X] tel que A = BQ ; diviseur, multiple | définition | L1:p5,L2:p9,L3:p1,L4:p5,L5:p8 | II.A.1 | contradiction C2 : L5 impose B non nul, les autres non ; sinon mixte |
| R58 | Cas B = 0 (alors A = 0, quotient quelconque) ; si B est non nul le quotient est unique | remarque + preuve | L5:p8 | II.A.1 | garder L5 ; lié à C2 |
| R59 | (X-1)(X-2) divise (X-1)^2 (X-2)(X^2+X+1) | exemple | L2:p9 | II.A.1 | garder L2 |
| R60 | Justifier que B divise A avec la définition (trouver le quotient) | méthode | L2:p9,L5:p4 | II.A.1 | mixte ; L5 ne donne que l'intitulé du savoir-faire, illustré par R59 |
| R61 | Si B divise A et A non nul, alors deg B au plus deg A ; contraposée : si B divise A et deg B > deg A alors A = 0 | propriété + preuve | L2:p9,L5:p9 | II.A.2 | mixte |
| R62 | Si D divise A et B, alors D divise AU + BV pour tous U, V | propriété | L1:p5,L2:p9 | II.A.2 | mixte ; sans preuve dans les sources |
| R63 | Si A divise B et C divise D, alors AC divise BD ; en particulier A^k divise B^k | propriété | L1:p5 | II.A.2 | garder L1 ; sans preuve dans la source |
| R64 | Si B divise A, alors λB divise A pour tout scalaire λ non nul | propriété | L5:p8 | II.A.2 | garder L5 |
| R65 | Réflexivité et transitivité de la divisibilité | propriété | L1:p5,L2:p9,L5:p9 | II.A.2 | mixte |
| R66 | La divisibilité est une relation d'ordre sur l'ensemble des polynômes unitaires ou nuls, pas sur K[X] | propriété | L1:p5 | II.A.2 | HP PTSI ; garder L1 |
| R67 | Polynômes associés : A = λB avec λ non nul | définition | L1:p5,L4:p5,L5:p9 | II.A.3 | HP PTSI (terme absent du programme) ; mixte |
| R68 | A et B sont associés si et seulement si A divise B et B divise A | théorème + preuve | L1:p5,L5:p9 | II.A.3 | HP PTSI ; mixte ; preuve L1 p.5 |
| R69 | Si A et B sont unitaires et se divisent mutuellement, alors A = B | remarque | L5:p9 | II.A.3 | HP PTSI ; garder L5 |
| R70 | Théorème de la division euclidienne : A et B dans K[X], B non nul ; existence et unicité de (Q,R) avec A = BQ + R et deg R < deg B ; quotient, reste, dividende, diviseur | théorème + preuve | L1:p5-6,L2:p10,29,L3:p2,L4:p5-6,L5:p9 | II.B.1 | mixte ; trois preuves (L1 p.6 par minimalité du degré, L2 p.29 par récurrence, L4 p.5-6 par récurrence) ; ERREUR L4 p.6 : X^(n-m), lire X^(n+1-m) (3 fois), et hypothèse de récurrence à prendre forte ; ERREUR L4 p.5 : R[X] au lieu de K[X] dans l'unicité |
| R71 | deg R < deg B signifie R = 0 ou deg R entre 0 et deg B - 1, c'est-à-dire R dans K_(b-1)[X] où b = deg B | remarque | L4:p5,L5:p9 | II.B.1 | mixte ; énoncé à compléter : b au moins 1 pour écrire K_(b-1)[X] |
| R72 | Algorithme de la division euclidienne : poser la division suivant les puissances décroissantes, laisser les espaces des puissances absentes | méthode | L2:p10,L3:p4,L4:p10,L5:p9 | II.B.2 | mixte ; figure L5 p.9 (disposition) à signaler |
| R73 | Division de 2X^5-3X^4+3X^3+5X+1 par X^2+2 | exemple + correction | L2:p10 | II.B.2 | garder L2 ; figure L2 p.10 (division posée) à signaler |
| R74 | Division de X^4-5X^3+6X-2 par X^2-2 | exemple + correction | L3:p4-5 | II.B.2 | garder L3 ; figure L3 p.5 (division posée) à signaler |
| R75 | Division de 2X^4+7X^3+11X^2+9X-2 par X^2+2X+3 | exemple + correction | L4:p10 | II.B.2 | garder L4 ; ERREUR L4 p.10 : quotient 2X^3+3X-1 (2 fois), lire 2X^2+3X-1 comme dans la division posée ; figure L4 p.10 à signaler |
| R76 | B (non nul) divise A si et seulement si le reste de la division euclidienne de A par B est nul | proposition + preuve | L2:p10,29,L3:p2,L4:p5,L5:p9 | II.B.3 | mixte ; preuve L2 p.29 |
| R77 | Montrer que B divise A en effectuant la division euclidienne et en vérifiant que le reste est nul | méthode | L3:p5,L5:p4,10 | II.B.3 | mixte ; premier point de la méthode 16.5 de L3, les autres points sont en R119 et R185 |
| R78 | Pour A et B dans R[X], A divise B dans C[X] si et seulement si A divise B dans R[X] | théorème + preuve | L1:p6 | II.B.4 | HP PTSI ; garder L1 ; énoncé à compléter : la preuve divise par A, donc cas A non nul (cas A = 0 immédiat) |

# Passages sources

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

## L2 p. 9
II Divisibilité et division euclidienne

       5      Composition
       Définition 7
Soit $A=\sum_{k=0}^{+\infty}a_kX^k$ et $P$ deux polynômes de $\mathbb K[X]$. On pose :
$$A\circ P=\sum_{k=0}^{+\infty}a_kP^k\in\mathbb K[X].$$
(Exo 20.2)


       Notation     Le polynôme A ◦ P se note également A(P ).
       Remarques
        • La somme définissant A ◦ P est en fait finie. On a, en utilisant le fait que P 0 = 1 :
$$\forall n\in\mathbb N\quad n\geqslant\deg A\implies A\circ P=\sum_{k=0}^na_kP^k=a_0+a_1P+\dots+a_nP^n.$$

        • Dans le cas particulier où P = X , le polynôme A(P ) = A(X) est donc égal
          à A, c’est pourquoi on utilise aussi bien A que A(X) pour désigner ce dernier
          polynôme.
        • Comme dans la proposition 11 de la page ci-contre et avec une démonstration
          similaire, on a, pour (A, B, P ) ∈ IK[X]3 et (λ, µ) ∈ IK2 :
                     (λA + µB)(P ) = λA(P ) + µB(P ) et           (AB)(P ) = A(P ) B(P ).

       II      Divisibilité et division euclidienne
       1      Multiples, diviseurs
       Définition 8
        Soit A et B deux polynômes de IK[X]. On dit que B divise A ou que A est
        multiple de B , et l’on note B | A, s’il existe C ∈ IK[X] tel que A = BC .
            On dit aussi que B est un diviseur de A ou que A est un multiple de B .

       Ex. 3. Le polynôme B = (X − 1)(X − 2) divise A = (X − 1)2 (X − 2)(X 2 + X + 1) .
       En eﬀet, A = BC , où C = (X − 1)(X 2 + X + 1) .

       Remarques
        • Si B | A et si A est non nul, alors deg B ⩽ deg A.
             En eﬀet, il existe alors un polynôme C non nul tel que A = BC , et donc :
                                    deg A = deg B + deg C ⩾ deg B.

        • Étant donné trois polynômes A, B et D , on a :
                    ∀(P, Q) ∈ IK[X]2    D | A et D | B ⇒ D | P A + QB.

        • Transitivité de la divisibilité. Étant donné trois polynômes A, B et C , on a :
                                   A | B et B | C =⇒ A | C.

                                                                                                       709

## L2 p. 10
Chapitre 20. Polynômes

       2     Division euclidienne dans IK[X]
       Théorème 12 (Division euclidienne)
Soit $A$ et $B$ deux polynômes de $\mathbb K[X]$, avec $B\neq0$. Il existe un unique
         couple (Q, R) de polynômes de IK[X] vérifiant :
                                   A = BQ + R             et     deg R < deg B.
           On appelle Q le quotient et R le reste de la division euclidienne de A par B .
                                                                                   Démonstration page 729
       Principe de démonstration.
        • Pour l’unicité, on suppose que (Q1 , R1 ) et (Q2 , R2 ) sont deux couples vérifiant les conditions
          demandées, et l’on étudie deg(R2 − R1 ) .
        • L’existence se démontre par récurrence en « suivant » l’algorithme présenté ci-après.
       Proposition 13
Soit $A$ et $B$ deux polynômes de $\mathbb K[X]$ avec $B\neq0$. Le polynôme $B$ divise $A$ si,
         et seulement si, le reste de la division de A par B est nul.
                                                                                  Démonstration page 729
       Algorithme de la division euclidienne
       On peut eﬀectuer une division euclidienne en la « posant », comme pour une division
       d’entiers. Comme dans le cas des entiers, l’idée est de trouver les termes du quotient
       un à un (c’est-à-dire, monôme par monôme), en partant des termes les plus importants
       (c’est-à-dire de plus haut degré).
       Pour commencer, on choisit le monôme cX i de telle sorte que cX i B et A aient
       le même degré et le même coeﬃcient dominant. On se ramène ainsi à la division
       euclidienne de A − cX i B (qui est de degré strictement inférieur à celui de A) par B ,
       et ainsi de suite jusqu’à aboutir à un polynôme de degré strictement inférieur à celui
       de B .
       Par exemple, dans le calcul suivant, le monôme 2X 3 du quotient a été choisi pour
       que le produit 2X 3 (X 2 + 2) = 2X 5 + 4X 3 ait précisément le même degré et le même
       coeﬃcient dominant que 2X 5 − 3X 4 + 3X 3 + 5X + 1 ; on recommence alors le procédé
       avec la diﬀérence de ces deux polynômes, qui est maintenant de degré 4 , etc.

$$\begin{array}{r|l}2X^5-3X^4+3X^3+5X+1&X^2+2\\ -(2X^5+4X^3)&2X^3-3X^2-X+6\\ \hline -3X^4-X^3+5X+1&\\ -(-3X^4-6X^2)&\\ \hline -X^3+6X^2+5X+1&\\ -(-X^3-2X)&\\ \hline 6X^2+7X+1&\\ -(6X^2+12)&\\ \hline 7X-11&\end{array}$$
[FIGURE p.10 : division euclidienne posée de $2X^5-3X^4+3X^3+5X+1$ par $X^2+2$]
(Exo 20.3) On a alors :
$$2X^5-3X^4+3X^3+5X+1=(X^2+2)(\underbrace{2X^3-3X^2-X+6}_{\text{quotient}})+(\underbrace{7X-11}_{\text{reste}}).$$



       710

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

## L4 p. 5
## 3 Division euclidienne - Racine d'un polynôme
**Définition 17.7** (Divisibilité).
Soient $A,B\in\mathbf K[X]$, on dit que $B$ **divise** $A$ (ou que $A$ est **divisible** par $B$) s'il existe $Q\in\mathbf K[X]$ tel que $A=BQ$. On note alors $B|A$.

*Remarque.* On dit aussi que $A$ est **multiple** de $B$.

**Définition 17.8** (Polynôme irréductible).
On dit qu'un polynôme $P$ de $\mathbf K[X]$ est **irréductible** dans $\mathbf K[X]$ s'il est de degré supérieur ou égal à 1 et s'il est divisible seulement par les polynômes constants et les polynômes de la forme $\lambda P$ avec $\lambda\in\mathbf K^*$ (c'est-à-dire les polynômes constants non nuls et les polynômes associés à $P$).

*Remarque.* Les polynômes de degré 1 sont par définition irréductibles.

**Théorème 17.2** (Division euclidienne des polynômes).
Soient $A,B\in\mathbf K[X]$, avec $B\neq0$, alors il existe un unique polynôme $Q\in\mathbf K[X]$ et il existe un unique polynôme $R\in\mathbf K[X]$ tels que :
$$A=BQ+R\quad\text{et}\quad\deg(R)<\deg(B).$$
$Q$ et $R$ sont respectivement appelés **quotient** et **reste** de la division euclidienne de $A$ par $B$.

*Remarques.*
- La condition $\deg(R)<\deg(B)$ signifie $R=0$ ou $0\leqslant\deg(R)<\deg(B)$.
- $A$ est divisible par $B$ si, et seulement si, $R=0$.

PREUVE.
**Non multiplicité**
Supposons qu'il existe des polynômes $Q_1,Q_2,R_1$ et $R_2$ de $\mathbf R[X]$ tels que : $\begin{cases}A=BQ_1+R_1\\\deg(R_1)<\deg(B)\end{cases}$ et $\begin{cases}A=BQ_2+R_2\\\deg(R_2)<\deg(B)\end{cases}$, alors on a $B(Q_1-Q_2)=R_1-R_2$ ce qui entraîne que $\deg(R_1-R_2)\geqslant\deg(B)$. Or, par hypothèse, $\deg(R_1-R_2)<\deg(B)$, donc $Q_1-Q_2=0$ c'est-à-dire $Q_1=Q_2$ et par suite $R_1=R_2$.

**Existence**
Posons $B=b_0+\dots+b_mX^m$ un polynôme de degré $m\in\mathbf N$. On remarque que si $m=0$, alors il suffit de choisir $Q=A/b_0\in\mathbf K[X]$ et $R=0$ pour avoir $A=BQ+R$ et $\deg(R)<\deg(B)$. Supposons pour toute la suite que $m\in\mathbf N^*$. Soit $n\in\mathbf N$, notons $\mathcal P(n)$ la propriété : Pour tout polynôme $A\in\mathbf K[X]$ de degré $n$, il existe $Q,R\in\mathbf K[X]$ tel que : $A=BQ+R$ et $\deg(R)<\deg(B)$.
- Initialisation : si $\deg(A)=0$, alors $A$ est une constante, on pose $Q=0$ et $R=A$. On a bien $A=BQ+R$ et $\deg(R)=\deg(A)<\deg(B)=m$. Ce qui nous assure que $\mathcal P(0)$ est vraie.
  ✓ On a aussi $\mathcal P(1),\dots,\mathcal P(m-1)$ vraies, car $\deg(R)=\deg(A)<\deg(B)$.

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

## L5 p. 8
Propriété : Degré d'un produit
Soit P et Q deux polynômes de K[X].
deg(PQ) = deg(P) + deg(Q).

Convention
Si P = 0, alors deg(P) = −∞.
On admet que ∀ n ∈ ℕ, −∞ + n = −∞ et (−∞) + (−∞) = −∞.

Remarque : val(PQ) = val(P) + val(Q).

Théorème : Produit de facteurs nul
Soit P et Q dans K[X].
PQ = 0 ⇔ P = 0 ou Q = 0.

Vocabulaire
On dit que K[X] est intègre.

Rappel : Un ensemble intègre est un ensemble dans lequel le théorème du produit de facteurs nul s'applique.
L'ensemble des matrices carrées n'est pas intègre, ni l'ensemble des fonctions de ℝ dans ℝ.
                                                         0, si 𝑥 < 0                       𝑥 2 , si 𝑥 < 0
Prenons par exemple les fonctions f : ℝ → ℝ : x α { 2                 et g : ℝ → ℝ : x α {                .
                                                         𝑥 , si 𝑥 ≥ 0                      0, si 𝑥 ≥ 0
Ni f, ni g n'est pas fonction nulle, mais fg est la fonction nulle.
En revanche ℝ et ℂ sont intègres.

         1. 4.    Composée
Définition : Composée de deux polynômes
Soit P = ∑𝑛𝑘=0 𝑎𝑘 𝑋 𝑘 et Q = ∑𝑚       𝑘
                              𝑘=0 𝑏𝑘 𝑋 deux polynômes non nuls de K[X].
On définit la composée de P par Q et on note P o Q, le polynôme : ∑𝑛𝑘=0 𝑎𝑘 (∑𝑚       𝑖 𝑘
                                                                             𝑖=0 𝑏𝑖 𝑋 ) .
ie on remplace X par Q(X) dans P.
On dit qu’on compose P à droite par Q ou bien qu’on compose Q à gauche par P.

Propriété : Degré d'une composée
Soit P et Q deux polynômes non nuls de K[X].
deg(P o Q) = deg(P) × deg(Q).

Remarque : On peut avoir des problèmes de confusions et d'ambiguïtés dus aux notations :
Il ne faut pas confondre P(X + 1), la composée de P par X + 1, avec P(X + 1), le produit de P par X + 1.
Pour éviter cette ambiguïté, on écrira plutôt (X + 1)P dans le cas d'un produit. On peut aussi écrire P o (X + 1).

2. Divisibilité dans K[X]
Le fait de pouvoir factoriser des expressions polynomiales permet d'introduire un vocabulaire similaire à celui des entiers
naturels (diviseurs, multiple, quotient, reste, division euclidienne, algorithme d'Euclide, PGCD, …) avec quelques nuances.

         2. 1.    Diviseurs
Définition : Diviseur d'un polynôme
Soit A et B dans K[X] avec B non nul.
B divise A (ou B est un diviseur de A) s'il existe Q ∈ K[X] tel que A = BQ.
On note B | A.
On dit aussi que A est un multiple de B.

Remarque : • Si B = 0, alors A = 0 et Q est quelconque. Mais on ne dira pas que 0 est un diviseur de 0…
           • Si B ≠ 0, alors Q est unique.
       En effet, en supposant que A = BQ1 = BQ2, alors (Q1 − Q2)B = 0 et par intégrité de K[X], Q1 − Q2 = 0, donc Q1 = Q2.

Propriété
Soit A et B dans K[X].
Si B divise A, alors ∀ λ ∈ K*, λB divise A.

                                                                                                                      8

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
