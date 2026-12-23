# Partie VIII : lignes du tableau

| R400 | Rappel : puissances d'une matrice carrée, règles f^k ∘ f^l = f^{k+l} | remarque | L6:p18 | VIII.A.1 | AJOUT L6 ; première ligne de la partie ; la définition de f^k est déjà en III.A.1 (R150) : renvoi, ne pas la réécrire |  |
| R401 | Endomorphisme nilpotent, matrice nilpotente, indice de nilpotence | définition | L6:p18 | VIII.A.1 | AJOUT L6 ; sans mention : le programme PTSI cite les éléments nilpotents |  |
| R402 | Un endomorphisme nilpotent n'est ni injectif ni surjectif (E non nul) ; indice ≥ 1 ; f^k = 0 pour k ≥ p ; lien matrice et endomorphisme associé | remarque | L6:p18 | VIII.A.1 | AJOUT L6 ; après la définition ; quatre points |  |
| R403 | Indice de nilpotence de l'endomorphisme nul | exemple | L6:p18 | VIII.A.1 | AJOUT L6 ; renvoi |  |
| R404 | Matrices élémentaires E_{i,j}, i ≠ j : nilpotentes d'indice 2 | exemple | L6:p18 | VIII.A.1 | AJOUT L6 ; renvoi |  |
| R405 | Deux matrices 3×3 nilpotentes d'indice 3 | exemple | L6:p19 | VIII.A.1 | AJOUT L6 ; renvoi ; corrigé |  |
| R406 | Matrice 4×4 nilpotente d'indice 2 | exemple | L6:p19 | VIII.A.1 | AJOUT L6 ; renvoi ; corrigé |  |
| R407 | Pas de lien immédiat entre le rang et l'indice de nilpotence | mise en garde | L6:p19 | VIII.A.1 | AJOUT L6 ; après les deux exemples précédents, qu'elle cite |  |
| R408 | Dérivation sur 𝕂_n[X] : nilpotente d'indice n+1 | exemple | L6:p19 | VIII.A.1 | AJOUT L6 ; renvoi ; corrigé |  |
| R409 | Dérivation sur 𝕂[X] : non nilpotente, bien que chaque polynôme soit annulé par une puissance | mise en garde | L6:p19 | VIII.A.1 | AJOUT L6 ; après la mise en garde précédente |  |
| R410 | Si f^p = 0, alors id_E − f est bijectif, d'inverse ∑_{k=0}^{p−1} f^k | propriété | L6:p19 | VIII.A.1 | AJOUT L6 ; énoncé + preuve (Annexe A), présentés en remarque ; note 1 de la source incluse |  |
| R411 | En dimension n, l'indice de nilpotence est au plus n ; A nilpotente ⟹ A^n = 0 | théorème | L6:p20 | VIII.A.2 | AJOUT L6 ; résultat d'exemple général et réutilisé (D8) : énoncé dans le corps, preuve (famille (a, f(a), …, f^{p−1}(a)) libre) en Annexe A |  |
| R412 | Endomorphisme nilpotent d'indice maximal ; base (x, f(x), …, f^{n−1}(x)) et matrice | propriété | L6:p20 | VIII.A.2 | AJOUT L6 ; définition, énoncé et justification (Annexe A) |  |
| R413 | Matrice triangulaire stricte | définition | L6:p20 | VIII.A.2 | AJOUT L6 ; après la ligne précédente |  |
| R414 | Toute matrice triangulaire stricte est nilpotente | remarque | L6:p20 | VIII.A.2 | AJOUT L6 ; annoncé, démontré au chapitre de réduction selon la source ; renvoi à l'exercice retiré |  |
| R415 | Polynôme d'endomorphisme P(f), polynôme de matrice P(A) ; ensembles 𝕂[f] et 𝕂[A] | définition | L6:p21 | VIII.B.1 | AJOUT L6 ; HP PT |  |
| R416 | P ↦ P(f) et P ↦ P(A) sont des morphismes d'algèbres | théorème | L6:p21,30 | VIII.B.1 | AJOUT L6 ; énoncé + preuve p30 (Annexe A) + principe ; HP PT ; ERREUR E43 |  |
| R417 | Deux polynômes en f (en A) commutent | corollaire | L6:p21 | VIII.B.1 | AJOUT L6 ; après le théorème ; HP PT |  |
| R418 | Base (x, f(x), …, f^{d−1}(x)) du sous-espace cyclique E_x | théorème | L6:p22 | VIII.B.2 | AJOUT L6 ; résultat d'exemple général et réutilisé (D8) : énoncé dans le corps, preuve en Annexe A ; HP PT |  |
| R419 | E_x = {R(f)(x), R ∈ 𝕂_{d−1}[X]} ; matrice compagnon | définition | L6:p22 | VIII.B.2 | AJOUT L6 ; après la ligne précédente ; A (polynôme) renommé R ; HP PT |  |
| R420 | Polynôme annulateur | définition | L6:p22 | VIII.C.1 | AJOUT L6 ; valable aussi pour une matrice ; HP PT |  |
| R421 | Les polynômes annulateurs de f forment un idéal de 𝕂[X] (idéal annulateur) | propriété | L6:p23 | VIII.C.1 | AJOUT L6 ; énoncé + preuve (Annexe A) ; HP PT |  |
| R422 | Idéal annulateur distinct de 𝕂[X] si E ≠ {0_E} ; non nul en dimension finie (degré ≤ n²) | remarque | L6:p23 | VIII.C.1 | AJOUT L6 ; note 2 de la source (Cayley-Hamilton) incluse ; HP PT |  |
| R423 | En dimension infinie, un polynôme annulateur non nul peut ne pas exister | mise en garde | L6:p23 | VIII.C.1 | AJOUT L6 ; HP PT |  |
| R424 | P ↦ XP sur 𝕂[X] : aucun polynôme annulateur non nul | exemple | L6:p23 | VIII.C.1 | AJOUT L6 ; renvoi ; corrigé ; HP PT |  |
| R425 | Méthode : montrer qu'un endomorphisme est bijectif et calculer son inverse avec un polynôme annulateur de terme constant non nul | méthode | L6:p23 | VIII.C.1 | AJOUT L6 ; Annexe C, avec renvoi ; HP PT |  |
| R426 | f³ − 2f² + 4f − 5id_E = 0 : f bijectif, inverse | exemple | L6:p23 | VIII.C.1 | AJOUT L6 ; renvoi ; corrigé ; HP PT |  |
| R427 | Polynôme minimal π_f | définition | L6:p24 | VIII.C.2 | AJOUT L6 ; rappel sur les idéaux de 𝕂[X] inclus ; HP PT |  |
| R428 | Tout polynôme annulateur est un multiple du polynôme minimal | propriété | L6:p24 | VIII.C.2 | AJOUT L6 ; sans preuve dans la source ; HP PT |  |
| R429 | π_A = π_f si A représente f dans une base | remarque | L6:p24 | VIII.C.2 | AJOUT L6 ; HP PT |  |
| R430 | Polynôme minimal d'une homothétie | exemple | L6:p24 | VIII.C.2 | AJOUT L6 ; renvoi ; HP PT |  |
| R431 | Polynôme minimal d'un projecteur | exemple | L6:p24 | VIII.C.2 | AJOUT L6 ; renvoi ; HP PT |  |
| R432 | Polynôme minimal d'une symétrie | exemple | L6:p24 | VIII.C.2 | AJOUT L6 ; renvoi ; HP PT |  |
| R433 | Polynôme minimal d'un endomorphisme nilpotent | exemple | L6:p24 | VIII.C.2 | AJOUT L6 ; renvoi ; HP PT |  |
| R434 | Polynôme minimal d'une matrice compagnon | exemple | L6:p24-25 | VIII.C.2 | AJOUT L6 ; renvoi ; corrigé ; HP PT ; ERREUR E44 |  |
| R435 | (id_E, f, …, f^{d−1}) est une base de 𝕂[f], d = deg π_f | théorème | L6:p25 | VIII.C.3 | AJOUT L6 ; énoncé + preuve (Annexe A) ; HP PT ; ERREUR E45 |  |
| R436 | Méthode : exprimer P(f) avec la division euclidienne de P par π_f ; cas d'un polynôme annulateur quelconque | méthode | L6:p25 | VIII.C.3 | AJOUT L6 ; Annexe C, avec renvoi ; la remarque finale de p25 fait partie de la méthode ; HP PT |  |
| R437 | π_f = X² − 3X + 2 : expression de f^n | exemple | L6:p25 | VIII.C.3 | AJOUT L6 ; renvoi ; corrigé ; HP PT |  |
| R438 | Lemme de décomposition des noyaux | théorème | L6:p26,30-31 | VIII.D.1 | AJOUT L6 ; énoncé + preuve p30-31 (Annexe A) + principe ; HP PT ; ERREUR E46 |  |
| R439 | Si P = P_1…P_r annule f, alors E = ⊕ Ker P_k(f) | corollaire | L6:p26 | VIII.D.1 | AJOUT L6 ; après le lemme ; HP PT |  |
| R440 | Suites u_{n+2} = au_{n+1} + bu_n par le lemme des noyaux | exemple | L6:p26 | VIII.D.2 | AJOUT L6 ; renvoi ; corrigé ; HP PT ; ERREUR E47 |  |
| R441 | Équation différentielle y'' + ay' + by = 0 par le lemme des noyaux | exemple | L6:p26 | VIII.D.2 | AJOUT L6 ; renvoi ; corrigé ; HP PT |  |

# Passages sources

## L6 p. 18
**Démonstration.** Pour $i\in[\![1,p]\!]$, notons $\mathcal B_i$ la base de $E_i$ extraite de $\mathcal B$ ; le sous-espace $E_i$ est alors stable par $u$ si, et seulement si, les vecteurs de $\mathcal B_i$ ont pour image par $u$ un vecteur de $E_i$, c'est-à-dire une combinaison linéaire de vecteurs de $\mathcal B_i$. D'où l'équivalence annoncée et l'interprétation des blocs diagonaux $A_i$. $\square$

**Ex. 26.** Soit $\mathcal B=(e_1,\dots,e_n)$ une base de $E$, et $u\in\mathcal L(E)$. La matrice de $u$ dans la base $\mathcal B$ est diagonale si, et seulement si, $u$ stabilise chaque droite $\mathrm{Vect}(e_i)$ pour $i\in[\![1,n]\!]$.

## IV Polynômes d'endomorphismes / de matrices carrées
### 1 Endomorphismes / matrices nilpotent(e)s
**Rappel : itérés d'un endomorphisme, puissances d'une matrice carrée.** Étant donné $u\in\mathcal L(E)$ et $k\in\mathbb N$, on définit l'itéré $k$-ième de $u$, noté $u^k$, par récurrence : $u^0=\mathrm{Id}_E$ et $\forall k\in\mathbb N\;\;u^{k+1}=u\circ u^k$. On dispose des règles de compatibilité suivantes : $\forall(k,\ell)\in\mathbb N^2\;\;u^k\circ u^\ell=u^\ell\circ u^k=u^{k+\ell}$. Tout cela s'adapte à une matrice $A\in\mathcal M_n(\mathbb K)$ en remplaçant la composition par le produit matriciel (avec, bien sûr, $A^0=I_n$).

**Définition 6.** Un endomorphisme $u\in\mathcal L(E)$ est dit **nilpotent** s'il existe $k\in\mathbb N$ tel que $u^k=0$. Le plus petit de ces entiers est alors appelé **indice de nilpotence** de $u$. On a la même définition pour une matrice carrée $A\in\mathcal M_n(\mathbb K)$. (Renvoi : Exo 2.18.)

**Remarques**
- Si $u$ est injectif, alors, comme composée d'injections, chaque itéré de $u$ l'est aussi. De même, si $u$ est surjectif, chaque itéré de $u$ l'est aussi. Par conséquent, si $E$ n'est pas l'espace nul, un endomorphisme nilpotent n'est ni injectif ni surjectif.
- Rappelons que $u^0=\mathrm{Id}_E$. Par conséquent, sauf si $E$ est l'espace nul, un indice de nilpotence vaut au moins $1$.
- Si $u$ est nilpotent d'indice $p$, alors par linéarité de $u$, on a $\forall k\ge p\;\;u^k=0$.
- Étudier la nilpotence d'une matrice $A\in\mathcal M_n(\mathbb K)$ revient à étudier la nilpotence de son endomorphisme canoniquement associé.

**Ex. 27.** L'endomorphisme nul est nilpotent. Si $E$ n'est pas l'espace nul, son indice de nilpotence vaut $1$.

**Ex. 28.** Pour tout $(i,j)\in[\![1,n]\!]^2$ tel que $i\ne j$, la matrice élémentaire $E_{i,j}$ est non nulle et vérifie $E_{i,j}^2=0$, elle est donc nilpotente d'indice $2$.

## L6 p. 19
**Ex. 29.** Les matrices $A=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$ et $B=\begin{pmatrix}2&-1&2\\-1&1&-1\\-3&2&-3\end{pmatrix}$ vérifient :
$$A^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}\quad\text{et}\quad B^2=\begin{pmatrix}-1&1&-1\\0&0&0\\1&-1&1\end{pmatrix}\quad\text{puis}\quad A^3=B^3=0.$$
Elles sont donc nilpotentes d'indice $3$.

**Ex. 30.** La matrice $A=\begin{pmatrix}0&0&1&0\\0&0&0&1\\0&0&0&0\\0&0&0&0\end{pmatrix}$ est non nulle et vérifie $A^2=0$. Elle est donc nilpotente d'indice $2$.

**Attention.** Les matrices $A$ des exemples 29 et 30 sont toutes les deux de rang $2$, mais n'ont pas le même indice de nilpotence. Cela montre qu'il n'y a pas de lien immédiat entre le rang et l'indice de nilpotence.

**Ex. 31.** Dans $\mathbb K_n[X]$, considérons la dérivation $D:P\mapsto P'$. Alors on a : $\forall P\in\mathbb K_n[X]\;\;D^{n+1}(P)=P^{(n+1)}=0$ et $D^n(X^n)=n!\ne0$. Par conséquent, on a $D^{n+1}=0$ et $D^n\ne0$, donc $D$ est nilpotent d'indice $n+1$.

**Attention.** En revanche, la dérivation, en tant qu'endomorphisme de $\mathbb K[X]$, vérifie : $\forall P\in\mathbb K[X]\;\;\exists n\in\mathbb N\;\;D^n(P)=0$, mais n'est pas nilpotente, car pour tout $n\in\mathbb N$, on a $D^n\ne0$ (car, par exemple, $D^n(X^n)\ne0$).

**Remarque.** Pour $u\in\mathcal L(E)$ et $p\in\mathbb N$, on a la relation $(\mathrm{Id}_E-u)\circ\sum_{k=0}^{p-1}u^k=\mathrm{Id}_E-u^p$. En particulier, si $u$ est nilpotent, et si $p$ est tel que $u^p=0$, alors on a : $(\mathrm{Id}_E-u)\circ\sum_{k=0}^{p-1}u^k=\mathrm{Id}_E.$ Comme les endomorphismes $\mathrm{Id}_E-u$ et $\sum_{k=0}^{p-1}u^k$ commutent [note 1], il en résulte que l'endomorphisme $\mathrm{Id}_E-u$ est bijectif et son inverse est : $(\mathrm{Id}_E-u)^{-1}=\sum_{k=0}^{p-1}u^k.$
[Note 1 : Le fait que $\mathrm{Id}_E-u$ et $\sum_{k=0}^{p-1}u^k$ commutent se vérifie à la main, mais nous verrons, plus généralement, que deux polynômes en $u$ commutent (cf. page 63).]

## L6 p. 20
**Ex. 32. Majoration de l'indice de nilpotente par la dimension de l'espace**
Supposons $E$ de dimension finie $n\in\mathbb N^*$. Montrons que si $u\in\mathcal L(E)$ est un endomorphisme nilpotent d'indice $p$, alors on a $p\le n$. Par définition de $p$, on a $u^{p-1}\ne0$ ; on peut donc considérer un vecteur $a\in E\setminus\mathrm{Ker}\,u^{p-1}$. Montrons qu'alors la famille $(a,u(a),\dots,u^{p-1}(a))$ est libre ; comme elle est de cardinal $p$, cela prouvera que $p\le n$.
Soit $(\lambda_0,\dots,\lambda_{p-1})\in\mathbb K^p$ tel que : $\sum_{k=0}^{p-1}\lambda_ku^k(a)=0.\quad(\star)$
Montrons que $\forall k\in[\![0,p-1]\!]\;\lambda_k=0$. Par l'absurde : supposons que l'ensemble : $\{k\in[\![0,p-1]\!]:\lambda_k\ne0\}$ soit non vide ; notons $k_0$ son plus petit élément. La relation $(\star)$ s'écrit alors $\sum_{k=k_0}^{p-1}\lambda_ku^k(a)=0$, et en lui appliquant $u^{p-k_0-1}$, on obtient :
$$\lambda_{k_0}u^{p-1}(a)+\sum_{k=k_0+1}^{p-1}\lambda_ku^{k-k_0+p-1}(a)=0.\quad(\diamond)$$
Or, pour tout $k\in[\![k_0+1,p-1]\!]$, on a : $k-k_0+p-1\ge p$ donc $u^{k-k_0+p-1}=0$ puis $u^{k-k_0+p-1}(a)=0$. La relation $(\diamond)$ donne donc $\lambda_{k_0}u^{p-1}(a)=0$. Comme $u^{p-1}(a)\ne0$, on en déduit $\lambda_{k_0}=0$, ce qui contredit la définition de $k_0$.
**Conséquence.** D'un point de vue matriciel, si $A\in\mathcal M_n(\mathbb K)$ est nilpotente, alors son indice de nilpotence vaut au plus $n$, et donc $A^n=0$.

#### Endomorphisme nilpotent d'indice maximal
**Terminologie.** Supposons $E$ de dimension $n$. Un endomorphisme nilpotent est dit d'**indice maximal** si son indice de nilpotence vaut $n$.
Si $u\in\mathcal L(E)$ est un tel endomorphisme, alors on a $u^{n-1}\ne0$, donc on peut considérer un vecteur $x\in E\setminus\mathrm{Ker}\,u^{n-1}$. D'après l'exemple 32, la famille $(x,u(x),\dots,u^{n-1}(x))$ est libre ; comme son cardinal est la dimension de $E$, c'en est une base. La matrice de $u$ dans cette base est la matrice ci-contre :
$$\begin{pmatrix}0&\cdots&\cdots&0\\1&\ddots&&\vdots\\&\ddots&\ddots&\vdots\\(0)&&1&0\end{pmatrix}$$
**Terminologie.** La matrice ci-dessus est triangulaire, et tous ses coefficients diagonaux sont nuls. Une telle matrice est dite **triangulaire inférieure stricte**. De même, une matrice est **triangulaire supérieure stricte** si elle est triangulaire supérieure à coefficients diagonaux tous nul.

**Remarque.** Il sera vu dans le chapitre de réduction (cf. page 120) que toute matrice triangulaire supérieure stricte ou inférieure stricte est nilpotente. L'exercice 2.10 propose également une preuve de ce résultat.

## L6 p. 21
### 2 Substitution polynomiale
Le principe de substitution polynomiale a déjà été présenté dans le contexte général d'une $\mathbb K$-algèbre (cf. exemple 38 de la page 19). Nous le présentons ici dans le cadre plus restreint des $\mathbb K$-algèbres $\mathcal L(E)$ et $\mathcal M_n(\mathbb K)$.

**Définition 7.** Soit $P=\sum_{k=0}^pa_kX^k\in\mathbb K[X]$. Étant donné $u\in\mathcal L(E)$ et $A\in\mathcal M_n(\mathbb K)$ :
- on note $P(u)$ l'endomorphisme $P(u)=\sum_{k=0}^pa_ku^k\in\mathcal L(E)$ ;
- on note $P(A)$ la matrice $P(A)=\sum_{k=0}^pa_kA^k\in\mathcal M_n(\mathbb K)$.

**Reformulation.** Avec les notations précédentes, on a : $P(u)=a_0\,\mathrm{Id}_E+a_1u+\dots+a_pu^p$ et $P(A)=a_0I_n+a_1A+\dots+a_pA^p$.

**Terminologie.** On appelle :
- **polynôme en $u$** tout endomorphisme de la forme $P(u)$ avec $P\in\mathbb K[X]$ ;
- **polynôme en $A$** toute matrice de la forme $P(A)$ avec $P\in\mathbb K[X]$.

**Notation.** L'ensemble des polynômes en $u$ (respectivement en $A$) est noté $\mathbb K[u]$ (respectivement $\mathbb K[A]$).

**Proposition 15.** Soit $u\in\mathcal L(E)$ et $A\in\mathcal M_n(\mathbb K)$. Les deux applications : $\mathbb K[X]\to\mathcal L(E),\;P\mapsto P(u)$ et $\mathbb K[X]\to\mathcal M_n(\mathbb K),\;P\mapsto P(A)$ sont des morphismes d'algèbres. (Démonstration page 72.)

**Principe de démonstration.** Pour la première application, les propriétés $1(u)=\mathrm{Id}_E$ et la linéarité de $u\mapsto P(u)$ sont immédiates. Il s'agit donc essentiellement de vérifier que : $\forall(P,Q)\in\mathbb K[X]^2\;\;P(u)\circ Q(u)=(PQ)(u).$

**Conséquence.** En particulier, la propriété $P(u)\circ Q(u)=(PQ)(u)$ implique, puisque $PQ=QP$, que les endomorphismes $P(u)$ et $Q(u)$ commutent. De même, la propriété $P(A)Q(A)=(PQ)(A)$ implique que les matrices $P(A)$ et $Q(A)$ commutent.

## L6 p. 22
**Ex. 33. Sous-espace cyclique**
Supposons $E$ de dimension finie. Soit $u\in\mathcal L(E)$ et $x\in E\setminus\{0\}$. Considérons le sous-espace cyclique engendré par $x$ (cf. exemple 24 de la page 58) : $E_x=\mathrm{Vect}\{u^k(x)\mid k\in\mathbb N\}$ ou encore $E_x=\{P(u)(x)\mid P\in\mathbb K[X]\}$.
Notons $d$ le plus grand entier tel que la famille $(x,u(x),\dots,u^{d-1}(x))$ soit libre (on a $d\ge1$ car $x\ne0$, et $d\le\dim E$). Montrons qu'alors la famille $\mathcal B=(x,u(x),\dots,u^{d-1}(x))$ est une base de $E_x$. Cette famille étant libre par définition de $d$, il suffit de montrer qu'elle est génératrice.
- Par définition de $d$, on a $u^d(x)\in\mathrm{Vect}\,\mathcal B$, donc il existe $(a_k)_{0\le k\le d-1}\in\mathbb K^d$ tel que : $u^d(x)=\sum_{k=0}^{d-1}a_ku^k(x).$ En notant $P=X^d-\sum_{k=0}^{d-1}a_kX^k$, on a donc $P(u)(x)=0$.
- Pour tout $\ell\in\mathbb N$, en écrivant la division euclidienne de $X^\ell$ par $P$ : $X^\ell=PQ+R$ avec $\deg R<d$, on a : $u^\ell=Q(u)\circ P(u)+R(u)$ puis $u^\ell(x)=Q(u)\big(\underbrace{P(u)(x)}_{=0}\big)+R(u)(x)=R(u)(x)$, ce qui prouve, puisque $\deg R<d$, que $u^\ell(x)\in\mathrm{Vect}(\mathcal B)$.

D'où le caractère générateur de $\mathcal B$.
**Remarques**
- Avec les notations ci-dessus, on a $E_x=\{A(u)(x)\mid A\in\mathbb K_{d-1}[X]\}$.
- Dans la base $\mathcal B$ de $E_x$, l'endomorphisme induit par $u$ sur $E_x$ a pour matrice :
$$\begin{pmatrix}0&&(0)&a_0\\1&\ddots&&\vdots\\&\ddots&0&\vdots\\(0)&&1&a_{d-1}\end{pmatrix}.$$
Une telle matrice s'appelle **matrice compagnon du polynôme** $X^d-\sum_{k=0}^{d-1}a_kX^k$.

### 3 Polynômes annulateurs
Ce qui suit est énoncé dans le cadre d'un endomorphisme $u\in\mathcal L(E)$, mais s'adapte sans difficulté à une matrice $A\in\mathcal M_n(\mathbb K)$.

**Définition 8.** Soit $u\in\mathcal L(E)$. Un polynôme $P\in\mathbb K[X]$ est dit **annulateur** de $u$ si $P(u)=0$.

## L6 p. 23
**Proposition 16.** Soit $u\in\mathcal L(E)$. L'ensemble des polynômes annulateurs de $u$ est un idéal de $\mathbb K[X]$. On l'appelle l'**idéal annulateur de $u$**.

**Démonstration.** C'est le noyau du morphisme d'anneaux $\mathbb K[X]\to\mathcal L(E),\;P\mapsto P(u)$. $\square$

**Remarques**
- Si $E$ n'est pas l'espace nul, alors pour tout $u\in\mathcal L(E)$, on a $1(u)=\mathrm{Id}_E\ne0$ ; par conséquent l'idéal annulateur de $u$ n'est pas égal à $\mathbb K[X]$.
- Si $E$ est de dimension finie $n$, alors $\dim\mathcal L(E)=n^2$. Par conséquent, la famille $(\mathrm{Id}_E,u,\dots,u^{n^2})$, de cardinal $n^2+1$, est liée. Cela garantit [note 2] l'existence d'un polynôme annulateur non nul de $u$ (de degré au plus $n^2$), autrement dit que l'idéal annulateur de $u$ est non nul (c'est-à-dire non réduit à $\{0\}$).

[Note 2 : Nous verrons dans le chapitre suivant, comme conséquence du théorème de Cayley-Hamilton, que $u$ admet un polynôme annulateur de degré $n$.]

**Attention.** En revanche, dans un espace de dimension infinie, rien ne garantit *a priori* l'existence d'un polynôme annulateur non nul.

**Ex. 34.** Dans $\mathbb K[X]$, considérons l'endomorphisme $u:P\mapsto XP$. Alors, pour tout $n\in\mathbb N$, la famille $(\mathrm{Id}_E(1),u(1),\dots,u^n(1))$, qui n'est rien d'autre que $(1,X,\dots,X^n)$, est libre. Par conséquent, la famille $(\mathrm{Id}_E,u,\dots,u^n)$ est libre également, ce qui entraîne que $u$ ne possède pas de polynôme annulateur de degré au plus $n$. Puisque $n$ a été pris quelconque dans $\mathbb N$, cela prouve que $u$ ne possède aucun polynôme annulateur non nul.

**Point méthode.** Si $u$ admet un polynôme annulateur $P\in\mathbb K[X]$ dont $0$ n'est pas racine (*i.e.* ayant un terme constant non nul), alors en écrivant $P=\alpha+XQ$ avec $\alpha\in\mathbb K^*$, puis en évaluant en $u$, on obtient : $\underbrace{P(u)}_{=0}=\alpha\,\mathrm{Id}_E+u\circ Q(u)$ puis $u\circ\dfrac{-Q(u)}{\alpha}=\mathrm{Id}_E$. Puisque les endomorphismes $u$ et $-\frac{Q(u)}{\alpha}$ commutent (car ce sont deux polynômes en $u$), il en résulte que $u$ est bijectif et l'on a $u^{-1}=-\frac{Q(u)}{\alpha}$.

**Ex. 35.** Supposons que $u\in\mathcal L(E)$ vérifie $u^3-2u^2+4u-5\,\mathrm{Id}_E=0$. On a alors : $u\circ(u^2-2u+4\,\mathrm{Id}_E)=5\,\mathrm{Id}_E$ *i.e.* $u\circ\left(\dfrac{u^2-2u+4\,\mathrm{Id}_E}{5}\right)=\mathrm{Id}_E$. Puisque $u$ et $\frac15(u^2-2u+4\,\mathrm{Id}_E)$ commutent, $u$ est bijectif et l'on a $u^{-1}=\frac15(u^2-2u+4\,\mathrm{Id}_E)$.

## L6 p. 24
Rappelons que dans $\mathbb K[X]$, tout idéal est de la forme $B\mathbb K[X]$ avec $B\in\mathbb K[X]$. Cela justifie la définition ainsi que la proposition qui suivent.

**Définition 9.** Soit $u\in\mathcal L(E)$. Si l'idéal annulateur de $u$ est non trivial (c'est-à-dire si $u$ possède un polynôme annulateur non nul), on appelle **polynôme minimal** de $u$, et l'on note $\pi_u$, le générateur unitaire de l'idéal annulateur de $u$.

**Proposition 17.** Si $u$ admet un polynôme minimal, alors tout polynôme annulateur de $u$ en est un multiple.

**Remarque.** Si $E$ est de dimension finie, et si $A\in\mathcal M_n(\mathbb K)$ représente $u\in\mathcal L(E)$ dans une base, alors on a $\pi_A=\pi_u$.

**Ex. 36.** Si $E\ne\{0\}$, alors pour $\lambda\in\mathbb K$ l'homothétie $\lambda\,\mathrm{Id}_E$ admet $X-\lambda$ comme polynôme minimal.

**Ex. 37.** Un projecteur $p\in\mathcal L(E)$ vérifiant $p^2=p$, ou encore $p^2-p=0$, il possède $X^2-X$ comme polynôme annulateur. Par conséquent, le polynôme minimal de $p$, étant un diviseur unitaire de $X^2-X=X(X-1)$, vaut $X$, $X-1$ ou $X^2-X$. Dans le cas où $p\ne0$ et $p\ne\mathrm{Id}_E$, on a $\pi_p=X^2-X$.

**Ex. 38.** Sur le même principe, une symétrie $s\in\mathcal L(E)$ vérifie $s^2-\mathrm{Id}_E=0$, donc possède $X^2-1$ comme polynôme annulateur. Si de plus $s\ne\pm\mathrm{Id}_E$, alors $\pi_s=X^2-1$.

**Ex. 39.** Un endomorphisme $u\in\mathcal L(E)$ est nilpotent s'il admet un polynôme annulateur de la forme $X^k$ avec $k\in\mathbb N^*$. Alors, le polynôme minimal en étant un diviseur unitaire, il est de la forme $\pi_u=X^p$ avec $p\in\mathbb N$. Il est alors immédiat que $p$ est l'indice de nilpotence de $u$.

**Ex. 40. Polynôme minimal d'une matrice compagnon.** Soit $(a_0,\dots,a_{d-1})\in\mathbb K^d$. Considérons la matrice compagnon du polynôme $P=X^d-\sum_{k=0}^{d-1}a_kX^k$ (cf. exemple 33 de la page 64) :
$$A=\begin{pmatrix}0&&(0)&a_0\\1&\ddots&&\vdots\\&\ddots&0&\vdots\\(0)&&1&a_{d-1}\end{pmatrix}.$$
Montrons que le polynôme minimal de $A$ est $\pi_A=P$. On sait que $\pi_A=\pi_u$ où $u$ est l'endomorphisme de $\mathbb K^d$ canoniquement associé à $A$.
- En notant $\mathcal B=(e_1,\dots,e_d)$ la base canonique de $\mathbb K^d$, on a $\mathcal B=(e_1,u(e_1),\dots,u^{d-1}(e_1))$. Par liberté de cette famille, on déduit que la famille $(\mathrm{Id}_{\mathbb K^d},u,\dots,u^{d-1})$ est libre. Par conséquent, $\pi_u$ est de degré au moins $d$.

## L6 p. 25
- Le polynôme $P$ étant unitaire et de degré $d$, pour conclure que $\pi_u=P$, il suffit de prouver que $P$ est annulateur de $u$, ce qui peut se faire en prouvant que l'endomorphisme $P(u)$ est nul sur la base $\mathcal B$. C'est le cas car, par définition de $P$ : $P(u)(e_1)=0$ puis $\forall k\in[\![1,d]\!]\;\;P(u)(e_k)=P(u^{k-1}(e_1))=u^{k-1}\big(\underbrace{P(u)(e_1)}_{=0}\big)=0.$

**Proposition 18.** Soit $u\in\mathcal L(E)$. Si $u$ admet un polynôme minimal, alors en notant $d$ son degré, la famille $(\mathrm{Id}_E,u,\dots,u^{d-1})$ est une base de $\mathbb K[u]$.

**Démonstration.** Considérons l'application $\varphi:\mathbb K[X]\to\mathcal L(E),\;P\mapsto P(u)$. Le noyau de $\varphi$ est, par définition, l'idéal annulateur de $u$ : c'est donc l'ensemble des multiples du polynôme minimal $\pi_u$. Pour tout $P\in\mathbb K[X]$, le théorème de la division euclidienne montre l'existence et l'unicité de l'écriture suivante : $P=\underbrace{Q\pi_u}_{\in\mathrm{Ker}\,\varphi}+\underbrace{R}_{\in\mathbb K_{d-1}[X]},$ ce qui prouve que $\mathrm{Ker}\,\varphi$ et $\mathbb K_{d-1}[X]$ sont supplémentaires dans $\mathbb K[X]$. Par conséquent, $u$ induit un isomorphisme de $\mathbb K_{d-1}[X]$ vers $\mathrm{Im}\,\varphi=\mathbb K[u]$. L'image de la base canonique de $\mathbb K_{d-1}[X]$ par $\varphi$, qui n'est rien d'autre que la famille $(\mathrm{Id}_E,u,\dots,u^{d-1})$, est donc une base de $\mathbb K[u]$. $\square$

**Point méthode.** Supposons que $u$ admette un polynôme minimal de degré $d$. Pour $P\in\mathbb K[X]$, la division euclidienne de $P$ par $\pi_u$ : $P=\pi_uQ+R$ avec $\deg R<d$ donne, en évaluant en $u$, $P(u)=R(u)$. Connaître le reste $R$ offre alors la décomposition de $P(u)$ dans la base $(\mathrm{Id}_E,u,\dots,u^{d-1})$ de $\mathbb K[u]$. (Renvoi : Exo 2.19.)

**Ex. 41.** Supposons que $u\in\mathcal L(E)$ admette comme polynôme minimal $\pi_u=X^2-3X+2$. Alors la famille $(\mathrm{Id}_E,u)$ est une base de $\mathbb K[u]$. Pour $n\in\mathbb N$, déterminons l'expression de $u^n$ dans cette base. Écrivons la division euclidienne de $X^n$ par $\pi_u$ : $X^n=\pi_uQ+R$ avec $\deg R<2.\quad(\star)$
En évaluant cette relation en $u$, cela donne $u^n=R(u)$. Pour déterminer $R$, remarquons que $\pi_u(1)=\pi_u(2)=0$. La relation $(\star)$ donne alors $R(1)=1$ et $R(2)=2^n$, ce qui permet de déterminer $R$ puisque $\deg R\le1$. On obtient $R=(2^n-1)X+(2-2^n)$, puis : $u^n=(2-2^n)\,\mathrm{Id}_E+(2^n-1)u.$

**Remarque.** Si l'on dispose d'un polynôme annulateur de $u$ de degré $d$, même s'il ne s'agit pas du polynôme minimal, la technique précédente s'applique : $R(u)$ est alors une expression de $P(u)$ comme combinaison linéaire de $\mathrm{Id}_E,u,\dots,u^{d-1}$ (sans propriété d'unicité de l'écriture, car *a priori* $(\mathrm{Id}_E,u,\dots,u^{d-1})$ n'est pas une base de $\mathbb K[u]$).

## L6 p. 26
### 4 Lemme de décomposition des noyaux
**Théorème 19 (Lemme de décomposition des noyaux).** Soit $u\in\mathcal L(E)$ et $P_1,\dots,P_r$ des polynômes deux à deux premiers entre eux. Alors, en notant $P=\prod_{k=1}^rP_k$, on a :
$$\mathrm{Ker}\,P(u)=\bigoplus_{k=1}^r\mathrm{Ker}\,P_k(u).$$
(Démonstration page 72.)

**Principe de démonstration.** Le cas $r=2$ se traite grâce à la relation de Bézout. Ensuite, effectuer une récurrence sur $r$.

**Conséquence.** Si $P$ est un polynôme annulateur non nul de $u$, et si l'on écrit $P=\prod_{k=1}^rP_k$ avec $P_1,\dots,P_r$ deux à deux premiers entre eux, alors : $E=\bigoplus_{k=1}^r\mathrm{Ker}\,P_k(u).$

**Ex. 42.** Soit $(a,b)\in\mathbb K^2$. Si l'on note $\mathcal S$ l'ensemble des suites $u$ telles que : $\forall n\in\mathbb N\;\;u_{n+2}=au_{n+1}+bu_n,$ alors on a $S=\mathrm{Ker}\,P(T)$ avec : $P=X^2-aX-b$ et $T:\mathbb K^{\mathbb N}\to\mathbb K^{\mathbb N},\;u\mapsto(u_{n+1})_{n\in\mathbb N}$.
Si le polynôme $P$ a deux racines distinctes $r_1$ et $r_2$, alors on a $P=(X-r_1)(X-r_2)$ ; les polynômes $X-r_1$ et $X-r_2$ étant premiers entre eux, le lemme des noyaux donne :
$$\mathcal S=\mathrm{Ker}(T-r_1\,\mathrm{Id})\oplus\mathrm{Ker}(T-r_2\,\mathrm{Id})=\{(\lambda r_1^n+\mu r_2^n)_{n\in\mathbb N}\mid(\lambda,\mu)\in\mathbb K^2\}.$$
On retrouve ainsi le résultat obtenu en première année.

**Ex. 43.** Soit $(a,b)\in\mathbb K^2$. Considérons l'ensemble $\mathcal S$ des fonctions $f$ deux fois dérivables sur $\mathbb R$ telles que $f''+af'+bf=0$. Il est aisé de montrer que tout élément de $\mathcal S$ est de classe $\mathcal C^\infty$ sur $\mathbb R$. Ainsi, $\mathcal S$ est le noyau de l'endomorphisme $Q(D)$, avec : $Q=X^2+aX+b$ et $D:\mathcal C^\infty(\mathbb R,\mathbb K)\to\mathcal C^\infty(\mathbb R,\mathbb K),\;f\mapsto f'$.
Si le polynôme $Q$ a deux racines distinctes $r_1$ et $r_2$, alors le lemme des noyaux donne :
$$\mathcal S=\mathrm{Ker}(D-r_1\,\mathrm{Id})\oplus\mathrm{Ker}(D-r_2\,\mathrm{Id})=\{x\mapsto\lambda e^{r_1x}+\mu e^{r_2x}\mid(\lambda,\mu)\in\mathbb K^2\}.$$
On retrouve donc le résultat obtenu en première année.

## L6 p. 30
**Proposition 10.** Quitte à faire une récurrence sur le nombre de blocs, prouvons le résultat pour une matrice $M\in\mathcal M_n(\mathbb K)$ de la forme $M=\begin{pmatrix}A&C\\0&B\end{pmatrix}$ avec $A\in\mathcal M_r(\mathbb K)$. Par produit par blocs, on a : $M=\begin{pmatrix}I_r&C\\0&B\end{pmatrix}\begin{pmatrix}A&0\\0&I_{n-r}\end{pmatrix}$.
Le déterminant de $M$ est alors le produit des déterminants de ces deux matrices.
- En développant $r$ fois de suite par rapport à la première colonne, on obtient : $\det\begin{pmatrix}I_r&C\\0&B\end{pmatrix}=\det B$.
- De même, en développant $n-r$ fois de suite par rapport à la dernière colonne, on obtient : $\det\begin{pmatrix}A&0\\0&I_{n-r}\end{pmatrix}=\det A$.

On a ainsi prouvé que : $\det(M)=\det(A)\det(B),$ ce qui est le résultat attendu.

**Proposition 15.** La relation $1(u)=\mathrm{Id}_E$ et la linéarité de $P\mapsto P(u)$ sont immédiates. Soit $P=\sum_{p=0}^na_pX^p$ et $Q=\sum_{q=0}^mb_qX^q$. Par propriété du produit polynomial, on a : $PQ=\sum_{\substack{0\le p\le n\\0\le q\le m}}a_pb_qX^{p+q}$ et donc, par linéarité de $P\mapsto P(u)$, on a $(PQ)(u)=\sum_{\substack{0\le p\le n\\0\le q\le m}}a_pb_qu^{p+q}$. Par bilinéarité de la composition dans $\mathcal L(E)$ :
$$P(u)\circ Q(u)=\Big(\sum_{p=0}^na_pu^p\Big)\circ\Big(\sum_{q=0}^mb_qu^q\Big)=\sum_{\substack{0\le p\le n\\0\le q\le m}}a_pb_qu^{p+q}$$
d'où l'égalité $(PQ)(u)=P(u)\circ Q(u)$. La preuve est similaire pour l'application $P\mapsto P(A)$ de $\mathbb K[X]$ dans $\mathcal M_n(\mathbb K)$.

**Théorème 19**
**Cas $r=2$.** Soit $P_1$ et $P_2$ deux polynômes premiers entre eux. Notons $P=P_1P_2$.
- Comme $P(u)=P_1(u)\circ P_2(u)=P_2(u)\circ P_1(u)$, on a : $\mathrm{Ker}\,P_2(u)\subset\mathrm{Ker}\,P(u)$ et $\mathrm{Ker}\,P_1(u)\subset\mathrm{Ker}\,P(u)$. Par suite, $\mathrm{Ker}\,P_1(u)+\mathrm{Ker}\,P_2(u)\subset\mathrm{Ker}\,P(u)$.
- Les polynômes $P_1$ et $P_2$ étant premiers entre eux, le théorème de Bézout assure l'existence de $(U_1,U_2)\in\mathbb K[X]^2$ tel que $P_1U_1+P_2U_2=1$ ; on a alors : $(P_1U_1)(u)+(P_2U_2)(u)=\mathrm{Id}_E$. Soit $x\in\mathrm{Ker}\,P(u)$ ; posons : $x_1=(P_2U_2)(u)(x)$ et $x_2=(P_1U_1)(u)(x)$.

## L6 p. 31
On a alors $x=x_1+x_2$ et :
$$\begin{aligned}P_1(u)(x_1)&=\big(P_1(u)\circ(P_2U_2)(u)\big)(x)\\&=(P_1P_2U_2)(u)(x)\\&=(PU_2)(u)(x)=0&&(P\text{ annule }u,\text{ donc }PU_2\text{ aussi})\end{aligned}$$
donc $x_1\in\mathrm{Ker}\,P_1(u)$. De même, on a $x_2\in\mathrm{Ker}\,P_2(u)$. On a ainsi établi l'inclusion : $\mathrm{Ker}\,P(u)\subset\mathrm{Ker}\,P_1(u)+\mathrm{Ker}\,P_2(u)$ et, avec le point précédent, l'égalité $\mathrm{Ker}\,P(u)=\mathrm{Ker}\,P_1(u)+\mathrm{Ker}\,P_2(u)$.
- Enfin, si $x\in\mathrm{Ker}\,P_1(u)\cap\mathrm{Ker}\,P_2(u)$, l'égalité : $x=U_1(u)\circ P_1(u)(x)+U_2(u)\circ P_2(u)(x)$ montre que $x=0$. Par suite, $\mathrm{Ker}\,P_1(u)\cap\mathrm{Ker}\,P_2(u)=\{0\}$.

On a donc prouvé que $\mathrm{Ker}\,P(u)=\mathrm{Ker}\,P_1(u)\oplus\mathrm{Ker}\,P_2(u)$.
**Cas général.** Procédons par récurrence sur $r\ge1$. Le cas $r=1$ est trivial. Soit donc $r\ge2$ tel que le résultat soit vrai au rang $r-1$ ; montrons-le au rang $r$. Considérons $(P_1,\dots,P_r)$ une famille de $r$ polynômes deux à deux premiers entre eux ; notons $P=\prod_{k=1}^rP_k$. Posons $Q=\prod_{k=1}^{r-1}P_k$ ; les polynômes $Q$ et $P_r$ sont alors premiers entre eux. Ainsi, d'après le cas $r=2$, on a $\mathrm{Ker}\,P(u)=\mathrm{Ker}\,Q(u)\oplus\mathrm{Ker}\,P_r(u)$. Or, d'après l'hypothèse de récurrence, on a $\mathrm{Ker}\,Q(u)=\bigoplus_{k=1}^{r-1}\mathrm{Ker}\,P_k(u)$. Par associativité de la somme directe, on a alors $\mathrm{Ker}\,P(u)=\bigoplus_{k=1}^r\mathrm{Ker}\,P_k(u)$, d'où le résultat.
