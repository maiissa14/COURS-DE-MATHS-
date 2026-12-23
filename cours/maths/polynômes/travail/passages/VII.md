# Partie VII : lignes du tableau

| R237 | Un polynôme de degré n est déterminé par n+1 nombres : ses coefficients, ou son coefficient dominant et ses n racines complexes, ou n+1 valeurs | remarque | L1:p11 | VII.A.1 | HP PTSI (vue d'ensemble, s'appuie sur Lagrange) ; garder L1 |
| R238 | Passer des racines aux coefficients est facile, l'inverse non : pas de formule générale par radicaux à partir du degré 5 | remarque | L1:p11 | VII.A.1 | HP PTSI ; garder L1 ; résultat admis |
| R239 | Évaluation d'un polynôme en une matrice carrée : P(A), polynôme en A, ensemble K[A] | définition | L1:p13 | VII.B.1 | HP PTSI ; garder L1 |
| R240 | Le polynôme constant 1 évalué en A donne I_n : pour P = X^2+3, P(A) = A^2+3 I_n | mise en garde | L1:p13 | VII.B.1 | HP PTSI ; garder L1 |
| R241 | Polynôme annulateur d'une matrice carrée ; on ne dit pas que A est « racine » de P | définition | L1:p13 | VII.B.2 | HP PTSI ; garder L1 |
| R242 | X^3-2X^2-1 annule la matrice ((1,1,1),(1,1,0),(0,1,0)) | exemple | L1:p13 | VII.B.2 | HP PTSI ; garder L1 ; calcul non détaillé dans la source |
| R243 | Pour A de taille 2, X^2 - tr(A)X + det(A) annule A ; exemple X^2-6X-1 | exemple | L1:p13 | VII.B.2 | HP PTSI ; garder L1 ; vérification laissée au lecteur |
| R244 | Si A a un polynôme annulateur de degré d, tout polynôme en A est combinaison linéaire de I_n, A, …, A^(d-1) ; si son coefficient constant est non nul, A est inversible | théorème + preuve | L1:p13 | VII.B.3 | HP PTSI ; garder L1 ; ERREUR L1 p.13 : énoncé sur K, preuve sur C, lire K |
| R245 | Calculer l'inverse ou les puissances d'une matrice avec un polynôme annulateur : isoler I_n ; division euclidienne de X^k et évaluation aux racines | méthode | L1:p13 | VII.B.3 | HP PTSI ; garder L1 |
| R246 | Inverse de ((1,1,1),(1,1,0),(0,1,0)) | exemple + correction | L1:p13 | VII.B.3 | HP PTSI ; garder L1 |
| R247 | Puissances de ((1,1,1),(1,0,0),(1,0,0)) | exemple + correction | L1:p13 | VII.B.3 | HP PTSI ; garder L1 |
| R248 | Pour un corps K quelconque, K[X] est intègre ; division euclidienne, factorisation par les racines, rigidité et Lagrange restent vrais | remarque | L1:p14 | VII.C.1 | HP PTSI ; garder L1 |
| R249 | Calculs de (X+1)^2 et (X+1)^3 dans F_3[X] | exemple | L1:p14 | VII.C.1 | HP PTSI ; garder L1 |
| R250 | Dans F_p[X], la dérivation pose problème : (X^p)' = 0 ; Taylor et le lien multiplicité-dérivées tombent | mise en garde | L1:p14 | VII.C.1 | HP PTSI ; garder L1 |
| R251 | Dans F_p[X], l'identification polynôme / fonction tombe : X^p et X ont la même fonction associée | remarque | L1:p14 | VII.C.1 | HP PTSI ; garder L1 |
| R252 | X^p - X est le produit des X - x, x dans F_p ; X^p-X+1 n'a pas de racine dans F_p | exemple + correction | L1:p14 | VII.C.2 | HP PTSI ; garder L1 |
| R253 | Toute fonction de F_p dans F_p est polynomiale | théorème + preuve | L1:p14 | VII.C.2 | HP PTSI ; garder L1 ; preuve par les polynômes de Lagrange |

# Passages sources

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

## L1 p. 13
Christophe Bertault — Mathématiques en MPSI




       5      POLYNÔMES ANNULATEURS D’UNE MATRICE CARRÉE
Soit $A\in\mathcal M_n(\mathbb K)$. Pour tout $P=\sum_{k=0}^{+\infty}a_kX^k\in\mathbb K[X]$, on pose $P(A)=\sum_{k=0}^{+\infty}a_kA^k$. Le résultat de cette *évaluation en $A$* est une matrice carrée et non pas un polynôme, mais on dit que cette matrice carrée est un *polynôme en $A$*. L'ensemble des polynômes en $A$ est quant à lui noté $\mathbb K[A]$.

✖ Attention ! Évalué en $A$, le polynôme constant 1 se change en $I_n$. Par exemple, si $P=X^2+3$, alors $P(A)=A^2+3I_n$.

**Définition-théorème (Polynômes annulateurs d'une matrice carrée)** Soit $A\in\mathcal M_n(\mathbb K)$. On appelle *polynôme annulateur de $A$* tout polynôme $P\in\mathbb K[X]$ pour lequel $P(A)=0$.

On dit aussi que $A$ *annule* $P$, mais jamais que $A$ est « racine de $P$ ». Les racines sont définitivement des éléments de $\mathbb K$.

**Exemple** Le polynôme $X^3-2X^2-1$ annule $A=\begin{pmatrix}1&1&1\\1&1&0\\0&1&0\end{pmatrix}$ car $A^3-2A^2-I_3=0$ après calcul.

**Exemple** Soit $A\in\mathcal M_2(\mathbb C)$. Il n'est pas dur de vérifier coefficient par coefficient que le polynôme $X^2-\mathrm{tr}(A)X+\det(A)$ annule $A$, i.e. que $A^2=\mathrm{tr}(A)A-\det(A)I_2$. Par exemple, $X^2-6X-1$ annule $\begin{pmatrix}1&3\\2&5\end{pmatrix}$.


**Théorème (Deux remarques sur les polynômes annulateurs)** Soit $A\in\mathcal M_n(\mathbb K)$.
(i) Si $A$ possède un polynôme annulateur de degré $d$, tout polynôme en $A$ est combinaison linéaire des puissances $I_n,A,A^2,\dots,A^{d-1}$.
(ii) Si $A$ possède un polynôme annulateur dont le coefficient constant est non nul, alors $A$ est inversible.

**Démonstration** Faisons l'hypothèse que $A$ possède un polynôme annulateur $\Pi=a_dX^d+\dots+a_1X+a_0$ avec $a_0,\dots,a_{d-1}\in\mathbb C$ et $a_d\in\mathbb C^*$.
(i) Soit $P\in\mathbb C[X]$. Par division euclidienne, $P=\Pi Q+R$ pour certains $Q\in\mathbb C[X]$ et $R\in\mathbb C_{d-1}[X]$, donc après évaluation en $A$ : $P(A)=\Pi(A)Q(A)+R(A)=R(A)$, donc $P(A)$ est combinaison linéaire de $I_n,A,\dots,A^{d-1}$.
(ii) Si $a_0\neq0$, alors : $-a_0I_n=\sum_{k=1}^da_kA^k=A\times\left(\sum_{k=1}^da_kA^{k-1}\right)=\left(\sum_{k=1}^da_kA^{k-1}\right)\times A$, donc $A$ est inversible d'inverse $-\dfrac1{a_0}\sum_{k=1}^da_kA^{k-1}$.

**Exemple** Revenons à la matrice $A=\begin{pmatrix}1&1&1\\1&1&0\\0&1&0\end{pmatrix}$ et à son polynôme annulateur $X^3-2X^2-1$. Comme $A^3-2A^2=I_3$, alors $A\times(A^2-2A)=(A^2-2A)\times A=I_3$, donc $A$ est inversible et $A^{-1}=A^2-2A=\begin{pmatrix}0&1&-1\\0&0&1\\1&-1&0\end{pmatrix}$.

Les polynômes annulateurs d'une matrice carrée servent aussi à calculer ses puissances. Deux mots d'ordre en la matière, division euclidienne et racines !

**Exemple** On pose $A=\begin{pmatrix}1&1&1\\1&0&0\\1&0&0\end{pmatrix}$. Pour tout $k\in\mathbb N^*$ : $A^k=\dfrac13\begin{pmatrix}2^{k+1}+(-1)^k&2^k-(-1)^k&2^k-(-1)^k\\2^k-(-1)^k&2^{k-1}+(-1)^k&2^{k-1}+(-1)^k\\2^k-(-1)^k&2^{k-1}+(-1)^k&2^{k-1}+(-1)^k\end{pmatrix}$.
**Démonstration** $A^2=\begin{pmatrix}3&1&1\\1&1&1\\1&1&1\end{pmatrix}$ et $A^3=\begin{pmatrix}5&3&3\\3&1&1\\3&1&1\end{pmatrix}=A^2+2A$, donc le polynôme $P=X^3-X^2-2X=(X+1)X(X-2)$ annule $A$.
À présent, soit $k\in\mathbb N^*$. La division euclidienne de $X^k$ par $P$ s'écrit $X^k=PQ+aX^2+bX+c$ pour certains $Q\in\mathbb R[X]$ et $a,b,c\in\mathbb R$. Évaluons en les racines de $P$ : $(-1)^k=a-b+c$, $0=c$ et $2^k=4a+2b+c$. Après calcul : $a=\dfrac{2^{k-1}+(-1)^k}3$, $b=\dfrac{2^{k-1}-2(-1)^k}3$ et $c=0$, donc :
$$A^k=\underbrace{P(A)}_{=0}Q(A)+aA^2+bA+cI_3=\frac{2^{k-1}+(-1)^k}3\begin{pmatrix}3&1&1\\1&1&1\\1&1&1\end{pmatrix}+\frac{2^{k-1}-2(-1)^k}3\begin{pmatrix}1&1&1\\1&0&0\\1&0&0\end{pmatrix}.$$




                                                                                           13

## L1 p. 14
Christophe Bertault — Mathématiques en MPSI




       6      QUELQUES REMARQUES SUR L’ANNEAU F p [X ]

    Dans ce paragraphe, p est un nombre premier fixé une fois pour toutes. Nous avons construit K[X ] pour K ∈ {R, C}, mais
n’importe quel corps aurait fait l’affaire en réalité. Pour tout corps K, l’anneau K[X ] est commutatif intègre et les résultats
suivants sont conservés :
               — le théorème de la division euclidienne,
               — le théorème de factorisation par les racines,
               — le théorème de rigidité,
               — le théorème d’interpolation de Lagrange.
Certains phénomènes dépendent tout de même de $\mathbb K$. Jusqu'où $\mathbb F_p[X]=(\mathbb Z/p\mathbb Z)[X]$ ressemble-t-il à $\mathbb R[X]$ et $\mathbb C[X]$ ?

**Exemple** Dans $\mathbb F_3[X]$ : $(X+\overline1)^2=X^2+\overline2X+\overline1=X^2-X+\overline1$ et $(X+\overline1)^3=X^3+\overline3X^2+\overline3X+\overline1=X^3+\overline1$.

✖ Attention ! La dérivation pose problème dans $\mathbb F_p[X]$. Par exemple, $(X^p)'=\overline pX^{p-1}=\overline0$ alors que $X^p$ n'est pas constant. Il n'est donc pas vrai que $\deg(P')=\deg(P)-1$ pour tout $P\in\mathbb F_p[X]$ non constant. La formule de Taylor tombe également, et avec elle la possibilité de calculer les multiplicités à partir des polynômes dérivés. En effet, $p$ divise $k!$ pour tout $k\geqslant p$, donc $\overline{k!}=\overline0$ et on ne peut pas diviser par $\overline0$.

**Exemple** $X^p-X=\prod_{x\in\mathbb F_p}(X-x)$. A fortiori, le polynôme $X^p-X+1$ n'a pas de racine dans $\mathbb F_p$.
**Démonstration** De degré $p$, $X^p-X$ possède au plus $p$ racines comptées avec multiplicité. Cela dit, tout élément de $\mathbb F_p$ en est racine d'après le petit théorème de Fermat, donc $X^p-X$ est scindé sur $\mathbb F_p$ et le résultat proposé est sa forme scindée.

    Nous l’avons vu, les fonctions de R dans R ne sont pas toutes polynomiales, mais au moins, tout polynôme peut être
identifié à la fonction polynomiale qui lui est associée. Sur F p , c’est l’inverse ! Toute fonction est polynomiale, mais le théorème
d’identification tombe. Par exemple, les polynômes X p et X sont distincts, mais x p = x pour tout x ∈ F p d’après le petit
théorème de Fermat.

**Théorème (Toute fonction est polynomiale)** Le morphisme d'anneaux $P\longmapsto\widetilde P$ est surjectif de $\mathbb F_p[X]$ sur $\mathbb F_p^{\mathbb F_p}$. En d'autres termes, toute fonction de $\mathbb F_p$ dans $\mathbb F_p$ est polynomiale.

**Démonstration** Notons $L_0,\dots,L_{p-1}$ les polynômes de Lagrange de $\overline0,\dots,\overline{p-1}$. Toute fonction $f:\mathbb F_p\longrightarrow\mathbb F_p$ coïncide avec la fonction polynomiale $\widetilde P$ si on note $P$ le polynôme $f(\overline0)L_0+\dots+f(\overline{p-1})L_{p-1}$.




                                                                   14
