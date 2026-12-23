# Partie I : lignes du tableau

| R1 | Somme, somme directe et supplémentaires de 2 puis r sous-espaces ; caractérisation par l'unicité de la décomposition du vecteur nul | définition | L7:p5 | I.A.1 | garder L7 ; réunir le cas de 2 et le cas de r sous-espaces ; « somme directe dans E » = somme directe et somme égale à E, notation E = F_1 ⊕ … ⊕ F_r |
| R2 | Famille libre (resp. base) et droites en somme directe (resp. de somme directe égale à E) | exemple | L7:p5 | I.A.1 | garder L7 |
| R3 | Somme directe si et seulement si décomposition unique de tout vecteur de la somme ; cas E = F_1 ⊕ … ⊕ F_r | proposition | L7:p5-6,L4:p7 | I.A.2 | mixte ; HP PT/PTSI (« toute autre caractérisation est hors programme ») |
| R4 | E = F_1 ⊕ … ⊕ F_r si et seulement si la concaténation de bases des F_i est une base de E | proposition | L4:p7 | I.A.2 | garder L4 (sans preuve) ; HP PT/PTSI (autre caractérisation) |
| R5 | Somme directe si et seulement si dim de la somme = somme des dimensions ; cas de E | proposition | L7:p6,L4:p7 | I.A.2 | mixte ; HP PT/PTSI (autre caractérisation ; le sens direct est au programme : R7) |
| R6 | Si E = F_1 ⊕ … ⊕ F_r, la réunion de bases des F_i est une base de E (base adaptée) | propriété | L7:p6 | I.A.3 | garder L7 ; compléter : dimension finie |
| R7 | Dimension d'une somme directe : somme des dimensions | propriété | L7:p6 | I.A.3 | sens direct de R5, énoncé seul |
| R8 | Sous-espace stable par u : pour tout x de F, u(x) dans F (soit u(F) inclus dans F) | définition | L1:p3 | I.B.1 | garder L1 |
| R9 | Endomorphisme induit (restriction) de u sur un sous-espace stable F | définition | L1:p5 | I.B.1 | garder L1 ; notation u_F annoncée (sources : f_|F, u_|F) ; même objet que l'« endomorphisme induit » du programme |
| R10 | Rotation de R^3 d'axe e_3 et d'angle θ : F_1 = Vect(e_1,e_2) et F_2 = Vect(e_3) stables, matrice par blocs | exemple | L1:p3-4 | I.B.1 | garder L1 ; ERREUR (f au lieu de r_θ) |
| R11 | F stable : matrice triangulaire par blocs dans une base de E qui complète une base de F ; bloc A = matrice de l'induit | propriété | L1:p4 | I.B.2 | garder L1 (justification comprise dans le texte) |
| R12 | E = F_1 ⊕ F_2 avec F_1 et F_2 stables : matrice diagonale par blocs dans une base adaptée | remarque | L1:p4,L4:p1 | I.B.2 | garder L1 |
| R13 | Si u et v commutent, Ker v et Im v sont stables par u | proposition + preuve | L1:p5 | I.B.3 | garder L1 |

# Passages sources

## L1 p. 3
**Exemple 4.**
Montrer plus généralement que pour une matrice triangulaire
$$T=\begin{pmatrix}\lambda_1&*&\cdots&*\\0&\lambda_2&\ddots&\vdots\\\vdots&\ddots&\ddots&*\\0&\cdots&0&\lambda_n\end{pmatrix}$$
on a :
$$P(T)=\begin{pmatrix}P(\lambda_1)&*&\cdots&*\\0&P(\lambda_2)&\ddots&\vdots\\\vdots&\ddots&\ddots&*\\0&\cdots&0&P(\lambda_n)\end{pmatrix}$$
pour tout polynôme $P(X)\in\mathbb{K}[X]$. Les coefficients au-dessus de la diagonale peuvent avoir une expression compliquée, mais les coefficients diagonaux sont obtenus simplement en leur appliquant le polynôme $P$.

**Mini-exercices.**
1. Soit $A=\begin{pmatrix}-2&1\\0&3\end{pmatrix}$. Pour $P(X)=X^2-X$, calculer $P(A)$. Idem avec $P(X)=X^3-X$, puis $P(X)=X^4-X$.
2. Soit $f:\mathbb{R}^3\to\mathbb{R}^3$, $f(x,y,z)=(\frac{y}{2},-x,3z)$. Pour $P(X)=X^n$, calculer $P(f)$ en fonction de $n\geqslant1$ (commencer par les petites valeurs de $n$ : $n=1,2,3,4,\ldots$).
3. Soient $A=\begin{pmatrix}2&-3\\-4&1\end{pmatrix}$, $P(X)=X^2-3X$. Montrer que $P(A)=10I_2$. Factoriser $P(X)$ et en déduire $A^{-1}$. Faire un travail similaire pour $A=\begin{pmatrix}1&0&-2\\0&-4&1\\1&0&-1\end{pmatrix}$, $P(X)=X^3+4X^2+X$.
4. Soient $A,A',B$ des matrices (avec $B$ inversible) telles que $A'=BAB^{-1}$. Montrer que, pour tout polynôme $P(X)\in\mathbb{K}[X]$, $P(A')=BP(A)B^{-1}$.
5. Trouver une matrice $A$ de taille $3\times3$ telle que $A^2\neq0$, mais $A^3=0$. Trouver une matrice $B$ de taille $3\times3$ telle que $B^2\neq I_3$, mais $B^3=I_3$.

## 2. Sous-espaces stables
### 2.1. Définition
**Définition 1.**
Soit $E$ un $\mathbb{K}$-espace vectoriel. Soit $f\in\mathcal{L}(E)$. Le sous-espace vectoriel $F$ de $E$ est **stable** par $f$ si :
$$\forall x\in F\quad f(x)\in F.$$

Autrement dit, $F$ est stable par $f$ si $f(F)\subset F$.
Un premier exemple : les sous-espaces propres de $f$ sont stables par $f$. En effet, si $F=\mathrm{Ker}(f-\lambda\,\mathrm{id}_E)$ alors, pour $x\in F$, $f(x)=\lambda x\in F$.

**Exemple 5.**
Soit $(e_1,e_2,e_3)$ la base canonique de $\mathbb{R}^3$. Soit $r_\theta$ la rotation d’axe vertical $e_3$ et d’angle $\theta$. L’endo-

## L1 p. 4
morphisme $r_\theta$ de $\mathbb{R}^3$ laisse invariant deux sous-espaces :
$$F_1=\mathrm{Vect}(e_1,e_2)=\mathbb{R}e_1\oplus\mathbb{R}e_2\quad\text{et}\quad F_2=\mathrm{Vect}(e_3)=\mathbb{R}e_3$$
La matrice de $f$ dans cette base $(e_1,e_2,e_3)$ est la matrice
$$\begin{pmatrix}\cos\theta&-\sin\theta&0\\\sin\theta&\cos\theta&0\\0&0&1\end{pmatrix}.$$
La matrice de cet exemple a une structure particulière. Voyons pourquoi.

**Effet sur les matrices.**
Supposons que $E$ est de dimension $n$, que $f$ est un endomorphisme de $E$, et que $F$ est un sous-espace de $E$ stable par $f$. Notons
$$(e_1,\ldots,e_p)$$
une base de $F$. On la complète en une base de $E$ :
$$\mathcal{B}=(e_1,\ldots,e_p,e_{p+1},\ldots,e_n).$$
La matrice de $f$ dans la base $\mathcal{B}$ est triangulaire par blocs :
$$\mathrm{Mat}_{\mathcal{B}}(f)=\left(\begin{array}{ccc|ccc}a_{1,1}&\cdots&a_{1,p}&b_{1,1}&\cdots&b_{1,n-p}\\\vdots&&\vdots&\vdots&&\vdots\\a_{p,1}&\cdots&a_{p,p}&b_{p,1}&\cdots&b_{p,n-p}\\\hline0&\cdots&0&d_{1,1}&\cdots&d_{1,n-p}\\\vdots&&\vdots&\vdots&&\vdots\\0&\cdots&0&d_{n-p,1}&\cdots&d_{n-p,n-p}\end{array}\right)=\left(\begin{array}{c|c}A&B\\\hline0&D\end{array}\right)$$
où $A=(a_{i,j})_{1\leqslant i,j\leqslant p}\in M_p(\mathbb{K})$ est la matrice de $f_{|F}$ dans la base $(e_1,\ldots,e_p)$ de $F$.

**Remarque.**
Si $E=F_1\oplus F_2$ et que $F_1$ et $F_2$ sont tous les deux stables par $f$, alors la matrice de $f$ est diagonale par blocs :
$$\mathrm{Mat}_{\mathcal{B}}(f)=\left(\begin{array}{ccc|ccc}a_{1,1}&\cdots&a_{1,p}&0&\cdots&0\\\vdots&&\vdots&\vdots&&\vdots\\a_{p,1}&\cdots&a_{p,p}&0&\cdots&0\\\hline0&\cdots&0&d_{1,1}&\cdots&d_{1,n-p}\\\vdots&&\vdots&\vdots&&\vdots\\0&\cdots&0&d_{n-p,1}&\cdots&d_{n-p,n-p}\end{array}\right)=\left(\begin{array}{c|c}A&0\\\hline0&D\end{array}\right)$$
Voir l’exemple 5 ci-dessus.

### 2.2. Polynôme d’endomorphisme
**Lemme 1.**
Si $F$ est un sous-espace vectoriel stable par $f$ alors, pour tout polynôme $P\in\mathbb{K}[X]$, $F$ est stable par $P(f)$.

*Démonstration.* Si $x\in F$, alors $f(x)\in F$ et donc $f(f(x))\in F$. Par récurrence sur $k$, on montre que $f^k(x)\in F$, pour tout $k\geqslant0$. Maintenant, si $P(X)=\sum_{k=0}^m a_kX^k$, alors $P(f)$ est l’endomorphisme défini par
$$P(f)=a_0\,\mathrm{id}_E+a_1f+a_2f^2+\cdots+a_mf^m.$$

## L1 p. 5
Donc
$$P(f)(x)=a_0x+a_1f(x)+a_2f^2(x)+\cdots+a_mf^m(x).$$
Chaque terme $a_kf^k(x)\in F$, donc $P(f)(x)\in F$ car $F$ est un espace vectoriel. Conclusion : $F$ est stable par $P(f)$. □

Une autre proposition souvent utile est la suivante :

**Proposition 2.**
Soient $f$ et $g$ deux endomorphismes de $E$ qui commutent, c’est-à-dire tels que $f\circ g=g\circ f$. Alors $\mathrm{Ker}\,g$ et $\mathrm{Im}\,g$ sont stables par $f$.

*Démonstration.*
- Soit $x\in\mathrm{Ker}\,g$. On a $g(x)=0$, d’où $g(f(x))=f(g(x))=f(0)=0$, donc $f(x)\in\mathrm{Ker}\,g$.
- Soit $y\in\mathrm{Im}\,g$. Il existe $x\in E$ tel que $y=g(x)$, d’où $f(y)=f(g(x))=g(f(x))$, donc $f(y)\in\mathrm{Im}\,g$.
□

### 2.3. Polynôme caractéristique
Soit $F$ un sous-espace stable par un endomorphisme $f:E\to E$. Dans ce cas, on note $f_{|F}:F\to F$, $x\in F\mapsto f(x)\in F$, la **restriction** de $f$ à $F$. L’application $f_{|F}$ est un endomorphisme de $F$.

**Lemme 2.**
Soit $f$ un endomorphisme de $E$ (de dimension finie). On suppose aussi qu’il existe un sous-espace $F$ de $E$ laissé stable par $f$. Notons $\chi_{f_{|F}}$ le polynôme caractéristique de la restriction de $f$ à $F$. Alors :
$$\chi_{f_{|F}}(X)\ \text{ divise }\ \chi_f(X)\ \text{ dans }\mathbb{K}[X].$$

*Démonstration.* On considère une base $(e_1,\ldots,e_p)$ de $F$, et on la complète en une base $(e_1,\ldots,e_p,e_{p+1},\ldots,e_n)$ de $E$. La matrice de $f$ dans cette base est de la forme
$$M=\left(\begin{array}{c|c}A&B\\\hline0&D\end{array}\right)$$
où $A\in M_p(\mathbb{K})$ est la matrice de $f_{|F}$ dans la base $(e_1,\ldots,e_p)$.
On a alors
$$\begin{aligned}\chi_f(X)&=\det(M-XI_n)\\&=\left|\begin{array}{c|c}A-XI_p&B\\\hline0&D-XI_{n-p}\end{array}\right|\\&=\det(A-XI_p)\times\det(D-XI_{n-p})\\&=\chi_{f_{|F}}(X)\times Q(X).\end{aligned}$$
Cela prouve que $\chi_{f_{|F}}(X)$ divise $\chi_f(X)$. □

**Mini-exercices.**
1. Soit $f:\mathbb{R}^3\to\mathbb{R}^3$, $f(x,y,z)=(2x-y,3x-2y,\frac13 z)$. Calculer la matrice de $f$ dans la base canonique et déterminer le polynôme caractéristique de $f$. En déduire les sous-espaces stables de l’application $f$.

## L4 p. 1
# 6 — Réduction d'endomorphismes (1)

« Les chaussures sont un instrument pour marcher, les maths sont un instrument pour penser. On peut marcher sans chaussures, mais on va moins loin. » Jean-Marie Souriau (1995)

**Plan de cours** : I Éléments propres d'un endomorphisme (p. 2) ; II Diagonalisation d'un endomorphisme (p. 6) ; III Trigonalisation d'un endomorphisme (p. 9) ; IV Endomorphismes nilpotents (p. 11) ; V Applications classiques de la réduction (p. 12).

**♦ Introduction** – Étant donné un endomorphisme $u$ d'un $\mathbb K$-espace vectoriel $E$ de dimension finie $n$, on cherche à déterminer une représentation matricielle de $u$ de la forme la plus simple possible pour répondre à des objectifs aussi variés que le calcul des puissances successives, la résolution de systèmes différentiels linéaires, la résolution d'équations matricielles, la recherche du commutant...

Réduire l'endomorphisme $u$ revient au fond à identifier au sein d'une classe de similitude de $\mathcal M_n(\mathbb K)$ donnée (l'ensemble des matrices représentatives de $u$) le ou les représentants les plus adaptés à ces objectifs. Pour y parvenir, il nous faudra « casser » l'espace $E$ en somme directe de sous-espaces stables par $u$. En effet, dans une base adaptée, la matrice obtenue sera diagonale par blocs. Nous serons donc amenés à comprendre comment déterminer de tels sous-espaces et, s'ils existent, sous quelles conditions obtenir des blocs triangulaires, voire diagonaux.

[FIGURE p.1 : portrait photographique de Camille Jordan (légende « Camille Jordan », note 1)]

Dans un premier temps, et parce que la forme diagonale est de loin la plus avantageuse, faisons l'hypothèse qu'il existe une base $\mathcal B=(e_1,\dots,e_n)$ qui *diagonalise* $u$, c'est-à-dire pour laquelle la matrice associée est diagonale :
$$\mathrm{Mat}_{\mathcal B}(u)=\begin{bmatrix}\lambda_1&&\\&\ddots&\\&&\lambda_n\end{bmatrix}\quad\text{où}\quad\lambda_1,\dots,\lambda_n\in\mathbb K$$

Nécessairement, $u(e_i)=\lambda_ie_i$ pour tout $i\in⟦1,n⟧$. En d'autres termes, $e_i\in\mathrm{Ker}(u-\lambda_i\mathrm{id}_E)$. De plus, puisque $\mathcal B$ est une base, de tels vecteurs $e_i$ ne peuvent être nuls : les applications $u-\lambda_i\mathrm{id}_E$ ne sont pas injectives, donc non bijectives. Bref, $\det(u-\lambda_i\mathrm{id}_E)=0$ ! En conclusion, si une telle base existe, les coefficients de la matrice diagonale sont à chercher parmi les valeurs de $\lambda$ pour lesquelles $\det(u-\lambda\mathrm{id}_E)=0$.

Réciproquement, connaissant de telles valeurs $\lambda$, est-on en mesure de construire une base de diagonalisation ? Formulé autrement, peut-on décomposer $E$ en somme directe de sous-espaces stables sur chacun desquels $u$ va agir telle une homothétie ? La réponse sera hélas négative pour des endomorphismes ne respectant pas certains critères, comme par exemple les endomorphismes nilpotents. La diagonalisation d'un endomorphisme ou d'une matrice ne constitue pas en ce sens une réduction « universelle ».

Ce premier chapitre consacré à la réduction vise à énoncer des premiers critères simples de diagonalisabilité et de trigonalisabilité. Il sera complété d'un deuxième opus où nous verrons comment les polynômes d'endomorphismes peuvent être efficacement mis au service de la réduction.

(Note 1 : Camille Jordan (1838 – 1922), un des grands contributeurs à la théorie de la réduction.)

## L4 p. 7
**Exemples**
$\mathrm{id}_E$ est diagonalisable ; un projecteur est diagonalisable.

**Définition 6.20 : Diagonalisabilité d'une matrice**
Par analogie, une matrice est dite diagonalisable si elle est semblable à une matrice diagonale.

**Rappel** : Deux matrices semblables ont même trace, même déterminant et même polynôme caractéristique donc mêmes valeurs propres.

Attention, une matrice (ou un endomorphisme) n'est pas toujours diagonalisable ! De plus, l'ensemble des matrices (ou des endomorphismes) diagonalisables n'est pas stable par addition, ni par composition.

**Exemple**
Soit $M=\begin{bmatrix}0&1\\0&0\end{bmatrix}$. Clairement, $\mathrm{Sp}(M)=\{0\}$. Si $M$ était diagonalisable, $M=P\times\begin{bmatrix}0&0\\0&0\end{bmatrix}\times P^{-1}=\begin{bmatrix}0&0\\0&0\end{bmatrix}$. Absurde !
Remarquons par ailleurs que $E_0(M)=\mathrm{Vect}\left(\begin{bmatrix}1\\0\end{bmatrix}\right)$.

À quelle condition un endomorphisme est-il diagonalisable ? De façon grossière, il faut et il suffit qu'il admette *suffisamment* de vecteurs propres pour pouvoir former une base de $E$ et ainsi construire une matrice diagonale. C'est exactement ce qu'expriment les théorèmes suivants. Mais rappelons auparavant que :
$$\begin{aligned}E=\bigoplus_{i=1}^pF_i&\overset{\text{déf.}}{\iff}\forall x\in E\ \ \exists!(x_1,\dots,x_p)\in F_1\times\cdots\times F_p\quad x=x_1+\cdots+x_p\\&\overset{\text{prop}}{\iff}\text{la concaténation de bases de }F_1,\dots,F_p\text{ est une base de }E\\&\overset{\text{prop}}{\iff}\sum_{i=1}^pF_i\text{ est directe et }\dim(E)=\sum_{i=1}^p\dim(F_i)\end{aligned}$$

**Théorème 6.21 : Condition nécessaire et suffisante de diagonalisabilité (1)**
L'endomorphisme $u$ est diagonalisable si et seulement si $E=\bigoplus_{\lambda\in\mathrm{Sp}(u)}E_\lambda$.

**Démonstration**
Raisonnons par double implication :
- $\Longleftarrow$ Soit $(e_1,\dots,e_n)$ une base de $E$ obtenue par concaténation de bases des sous-espaces $E_\lambda$. Par définition, $u(e_i)=\lambda_ie_i$ donc la matrice représentative de $u$ dans cette base est diagonale.
- $\Longrightarrow$ Réciproquement, si $(e_1,\dots,e_n)$ est une base de vecteurs propres de $u$, tout vecteur de $E$ s'écrit bien comme combinaison linéaire d'éléments des sous-espaces propres $E_{\lambda_i}$. Par ailleurs, cette décomposition est unique puisque ces sous-espaces sont en somme directe (cf. section I). ∎

**Corollaire 6.22**
L'endomorphisme $u$ est diagonalisable si et seulement si $\dim(E)=\sum_{\lambda\in\mathrm{Sp}(u)}\dim(E_\lambda)$.

**Théorème 6.23 : Condition nécessaire et suffisante de diagonalisabilité (2)**
L'endomorphisme $u$ est diagonalisable ssi $\chi_u$ est scindé **et** pour tout $\lambda\in\mathrm{Sp}(u)$, $\dim E_\lambda=m(\lambda)$.

## L7 p. 5
DIAGONALISATION                                                       1. VALEURS PROPRES, VECTEURS PROPRES     5

(le vecteur vr n’apparaît plus dans cette expression). On applique l’hypothèse de récurrence à la
famille de n − 1 vecteurs (λ1 − λ r )v1 , . . . ,(λ r−1 − λ r )vr−1 , ce qui implique que tous ces vecteurs
sont nuls :
                          (λ1 − λ r )v1 = 0          ...      (λ r−1 − λ r )vr−1 = 0
Comme les valeurs propres sont distinctes, alors λi − λ r ≠ 0 (pour i = 1, . . . , r − 1). Ainsi
                                           v1 = 0        ...       vr−1 = 0.
L’équation (1) implique en plus
                                                        vr = 0.
Cela termine la récurrence.


1.4. Rappels sur les sommes directes
Il faut bien comprendre le vocabulaire suivant. On commence par le cas de deux sous-espaces.
   Définition 3.
   Soient E1 , E2 deux sous-espaces vectoriels d’un espace vectoriel E.
    • La somme de E1 et de E2 est
                                           
                                 E1 + E2 = v1 + v2 | v1 ∈ E1 et v2 ∈ E2 .
    • On dit que E1 et E2 sont en somme directe si E1 ∩ E2 = {0}.
    • On dit que E1 et E2 sont en somme directe dans E si E1 + E2 = E et E1 ∩ E2 = {0}. On note
      alors E = E1 ⊕ E2 .

Cela se généralise à plusieurs sous-espaces.
   Définition 4.
   Soient E1 , E2 , . . . , E r des sous-espaces vectoriels d’un espace vectoriel E.
    • La somme de E1 , E2 , . . . , E r est
                                              
                       E1 + E2 + · · · + E r = v1 + v2 + · · · + vr | v1 ∈ E1 , v2 ∈ E2 , . . . , vr ∈ E r .
    • On dit que E1 , E2 , . . . , E r sont en somme directe si
                      ∀v1 ∈ E1 , . . . , ∀vr ∈ E r      v1 + · · · + vr = 0 =⇒ v1 = 0, . . . , vr = 0.
    • On dit que E1 , E2 , . . . , E r sont en somme directe dans E s’ils sont en somme directe et que
      E1 + E2 + · · · + E r = E. On note alors E = E1 ⊕ E2 ⊕ · · · ⊕ E r .

Exemple 6.
 • Si (v1 , . . . , vn ) est une famille libre de E, alors les droites Kv1 , . . . , Kvn sont en somme directe.
 • Si (v1 , . . . , vn ) est une base de E, alors les droites Kv1 , . . . , Kvn sont en somme directe dans E :
   E = Kv1 ⊕ · · · ⊕ Kvn .
La notion de somme directe généralise celle de base :
   Proposition 1.
   Les sous-espaces vectoriels E1 , . . . , E r sont en somme directe si et seulement si, pour chaque v ∈
   E1 + · · · + E r , il existe vi ∈ Ei unique (1 ⩽ i ⩽ r) tel que
                                                 v = v1 + v2 + · · · + vr .

## L7 p. 6
DIAGONALISATION                                                   1. VALEURS PROPRES, VECTEURS PROPRES          6

En particulier, E = E1 ⊕ · · · ⊕ E r si et seulement si, pour tout v ∈ E, il existe un unique vi ∈ Ei tel
que
                                            v = v1 + v2 + · · · + vr .
Voici une autre application : si E = E1 ⊕ · · · ⊕ E r et si Bi est une base de Ei (pour 1 ⩽ i ⩽ r) alors
B = B1 ∪ . . . ∪ B r est une base de E.

Il est facile de calculer la dimension d’une somme directe :
   Proposition 2.
   Les sous-espaces vectoriels E1 , . . . , E r sont en somme directe si et seulement si
                                 dim(E1 + · · · + E r ) = dim E1 + · · · + dim E r .

En particulier, si E = E1 + · · · + E r , alors les sous-espaces vectoriels E1 , . . . , E r sont en somme directe
dans E si et seulement si
                                          dim E = dim E1 + · · · + dim E r .
  Mini-exercices.
  1. Soit f : E → E un endomorphisme. Quel est le lien entre l’assertion « f injective » et les
     valeurs propres de f ? Si E est de dimension finie, que peut-on dire de plus ?
  2. Soit f : E → E un endomorphisme. Dire si les assertions suivantes sont vraies ou fausses.
     Justifier.
     (a) Si λ1 et λ2 sont valeurs propres, alors λ1 + λ2 aussi.
     (b) Si v1 et v2 sont vecteurs propres, alors v1 + v2 aussi.
     (c) Si λ est valeur propre, alors µ · λ aussi (pour µ ∈ K∗ ).
     (d) Si v est vecteur propre, alors µ · v aussi (pour µ ∈ K∗ ).
  3. Soient f , g : E → E deux endomorphismes. Dire si les assertions suivantes sont vraies ou
     fausses. Justifier.
     (a) Si λ est valeur propre pour f et pour g, alors λ est valeur propre pour f + g.
     (b) Si v est vecteur propre pour f et pour g, alors v est vecteur propre pour f + g.
     (c) Si λ est valeur propre pour f , alors µ · λ est valeur propre pour µ · f (pour µ ∈ K∗ ).
     (d) Si v est vecteur propre pour f , alors µ · v est vecteur propre pour µ · f (pour µ ∈ K∗ ).
  4. Montrer (sans utiliser le cours) que si λ et µ sont deux valeurs propres distinctes d’un
     endomorphisme f : E → E alors Eλ ∩ Eµ = {0}.
  5. Montrer que si f : E → E est un endomorphisme vérifiant f 2 = f (c’est-à-dire, pour tout
     x ∈ E, f ( f (x)) = f (x)) alors E0 = Ker f et E1 = Im f .
