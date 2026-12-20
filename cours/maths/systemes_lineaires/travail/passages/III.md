# Partie III : lignes du tableau

| R33 | Opérations élémentaires sur les lignes : échange L_i ↔ L_j, dilatation L_i ← λL_i (λ ≠ 0), transvection L_i ← L_i + λL_j (i ≠ j) | définition | L2:p1,L3:p7 | III.A | fusion ; notations du programme | |
| R34 | Toute opération élémentaire transforme un système en un système équivalent | théorème | L1:p12,L2:p1,L3:p7 | III.A | fusion (L1 Prop. 12, L2 Th.-déf. 5.1, L3 § 3.2) | |
| R35 | Preuve : les opérations élémentaires conservent l'ensemble des solutions | preuve | L1:p28 | III.A | garder L1, Annexe A ; renommer (S̃) → (S′) et µ → λ | |
| R36 | On peut remplacer L_i par une combinaison linéaire de lignes dans laquelle L_i figure | remarque | L2:p4 | III.A | garder L2 ; énoncé à compléter (coefficient de L_i non nul, déduit des opérations élémentaires combinées) | |
| R37 | Exemple 8 : résolution d'un système 3 × 3 par opérations élémentaires | exemple | L3:p7-8 | III.A | garder L3, Annexe B | |
| R38 | Système triangulaire supérieur (n équations, n inconnues, a_{i,j} = 0 pour i > j) ; triangulaire inférieur par analogie | définition | L2:p2 | III.B | garder L2 | |
| R39 | Un système triangulaire possède une unique solution ⟺ tous ses coefficients diagonaux sont non nuls | théorème | L2:p2 | III.B | garder L2 ; ERREUR E2 (« (T) » pour « (S) ») ; aucune preuve | |
| R40 | Méthode de remontée (résolution d'un système triangulaire) | méthode | L2:p4 | III.B | garder L2, Annexe C | |
| R41 | Système échelonné, définition de L2 : r pivots diagonaux a_{1,1}, …, a_{r,r} non nuls, puis n − r équations 0 = b_i | définition | L2:p2 | III.C.1 | contradiction C1 | |
| R42 | Système échelonné, définition de L3 : nombre de coefficients nuls en tête croissant strictement ; échelonné réduit | définition | L3:p6 | III.C.1 | contradiction C1 ; énoncé à compléter (cadre : n équations, p inconnues) | |
| R43 | Vocabulaire : pivots, équations principales et auxiliaires (de compatibilité), inconnues principales, paramètres, rang r | définition | L2:p2,5 | III.C.1 | garder L2 ; ERREUR E3 (« (E) » pour « (S) ») | |
| R44 | Exemple 6 : un système échelonné, un système non échelonné | exemple | L3:p6 | III.C.1 | garder L3, Annexe B | |
| R45 | Exemple 7 : résolution d'un système échelonné réduit | exemple | L3:p7 | III.C.1 | garder L3, Annexe B | |
| R46 | Système échelonné de rang r : compatible ⟺ équations auxiliaires vérifiées ; alors unique solution ⟺ r = p, infinité ⟺ r < p | théorème | L2:p2 | III.C.2 | garder L2 ; aucune preuve | |
| R47 | Méthode : résoudre un système échelonné | méthode | L2:p5 | III.C.2 | garder L2, Annexe C | |
| R48 | Exemple : systèmes échelonnés (S_1), (S_2), (S_3) dans ℝ⁴ | exemple | L2:p5 | III.C.2 | garder L2, Annexe B | |

# Passages sources

## L1 p. 12
Chapitre 19. Calcul matriciel et systèmes linéaires

                                                                 p
                                                                 Σ
 • En notant C1 , . . . , Cp les colonnes de A, on a AX =              xj Cj . Ainsi :
                                                                 j=1

                                                                                 p
                                                                                 Σ
      ∗ la p–liste (x1 , . . . , xp ) est solution de (S) si, et seulement si,         xj Cj = B ;
                                                                                 j=1

      ∗ le système (S) est compatible si, et seulement si, B s’écrit comme combinaison
        linéaire des colonnes de A.

3     Structure de l’ensemble des solutions

Proposition 11
  Considérons un système linéaire :
                                        (S) : AX = B.
    En notant S et S0 les ensembles des solutions des systèmes (S) et (S0 ) respecti-
    vement, alors, si X1 est une solution de (S), on a :
                    {                 }
              S = X1 + H | H ∈ S0        que l’on note aussi S = X1 + S0 .


Démonstration.         Il s’agit de prouver que si X1 ∈ Mn,1 (IK) est une solution particulière
de (S) , alors, pour tout X ∈ Mn,1 (IK) , X est solution de (S) si, et seulement si, X − X1 est
solution du système homogène (S0 ) associé à (S) . Pour X ∈ Mn,1 (IK) , on a :

             X solution de (S) ⇐⇒ AX = B
                                ⇐⇒ AX = AX1
                               ⇐⇒ A(X − X1 ) = 0 ⇐⇒ X − X1 solution de (S0 ).



4     Algorithme du pivot de Gauss
La méthode du pivot de Gauss a déjà été introduite et mise en œuvre sur des
exemples de petits systèmes linéaires dans le chapitre 4 (page 113 et suivantes). Sans
donner d’exemples concrets supplémentaires, nous présentons ici la méthode en toute
généralité, pour des systèmes de taille (n, p). Le principe est, par opérations élé-
mentaires sur les lignes, de transformer le système (S) en un système plus simple à
résoudre.
Commençons par énoncer le résultat qui valide la démarche d’eﬀectuer des opérations
élémentaires sur les lignes pour résoudre un système linéaire :

Proposition 12
  Toute opération élémentaire sur les lignes d’un système linéaire le transforme en un
  système linéaire qui lui est équivalent.
                                                                         Démonstration page 690



674

## L1 p. 28
Chapitre 19. Calcul matriciel et systèmes linéaires

   •   Soit (i, j) ∈ [[1, n]]2 tel que i ≠ j . On a :
                                     Pi,j A = (In − Ei,i − Ej,j + Ei,j + Ej,i )A
                                            = A − Ei,i A − Ej,j A + Ei,j A + Ej,i A.

       ∗    Pour k ∈ [[1, n]] \ {i, j} , les k -ièmes lignes des matrices Ei,i A , Ej,j A , Ei,j A et Ej,i A
            sont nulles ; par conséquent, la k -ième ligne de Pi,j A vaut Lk ;
       ∗    les i -èmes lignes des matrices Ej,j A et Ej,i A sont nulles, tandis que les i -èmes lignes
            de Ei,i A et Ei,j A et valent respectivement Li et Lj ; par conséquent, la i -ème ligne
            de Pi,j A vaut Li − Li + Lj , i.e. Lj ;
       ∗    par un raisonnement analogue, la j -ème ligne de Pi,j A vaut Lj − Lj + Li , i.e. Li .
       Ainsi, la matrice Pi,j A est bien obtenue à partir de A par l’échange Li ↔ Lj .

Proposition 12   Soit (S) un système linéaire et (S̃) un système obtenu à partir de (S) par une
   opération élémentaire sur les lignes. Montrons que (S) et (S̃) ont les mêmes solutions.

   •   C’est évident si l’opération réalisée est un échange de deux lignes.
   •   Supposons que l’opération réalisée soit une transvection : Li ← Li + λLj ( λ ∈ IK et i ≠ j ).
       ∗   Montrons que toute solution (x1 , . . . , xp ) de (S) est aussi solution de (S̃). Toutes les
           équations de (S̃) sauf éventuellement la i -ème sont vérifiées (car ce sont les mêmes que
           celles de (S) ). Quant à la i -ème équation de (S̃), elle est également vérifiée car :
                               ai,1 x1 + · · · + ai,p xp +λ (aj,1 x1 + · · · + aj,p xp ) = bi + λ bj .
                               (sous-accolades : ai,1 x1 + · · · + ai,p xp = bi  et  aj,1 x1 + · · · + aj,p xp = bj)
       ∗   Réciproquement, le point précédent nous donne que toute solution de (S̃) est également
           solution de (S) , car on passe de (S̃) à (S) en appliquant la transvection Li ← Li −λLj .
   •   Le cas où l’opération est une dilatation : Li ← µLi (avec µ ≠ 0 ) se traite de la même
       manière que le cas précédent (l’opération permettant de passer de (S̃) à (S) étant alors la
       dilatation Li ← (1/µ) Li ).
Proposition 16
   •   Soit (A, B) ∈ Tn+ (IK)2 . En notant ai,j et bi,j les coeﬃcients des matrices A et B , on a,
       pour 1 ⩽ k < i ⩽ n :
                                                                n
                                                                Σ
                                                  [AB]i,k =           ai,j bj,k .                        (∗)
                                                                j=1

         Soit j ∈ [[1, n]] :
       ∗    si j > k , alors bj,k = 0 car B est triangulaire supérieure ;
       ∗    si j ⩽ k , alors j < i (puisque k < i ) et donc ai,j = 0 car A est triangulaire supérieure.
       Donc tous les termes intervenant dans la somme de la relation (∗) sont nuls, et l’on en déduit
       que [AB]i,k est nul. Par suite, AB est une matrice triangulaire supérieure.
       On peut de plus remarquer que, pour tout i ∈ [[1, n]] : [AB]i,i = ai,i bi,i .
                                                                   (        )T           T
   •   Si (A, B) ∈ Tn− (IK)2 , alors la relation AB = (AB)T     = (B T AT ) donne, d’après le
       point précédent, que AB est la transposée d’une matrice triangulaire supérieure, donc est
       triangulaire inférieure.

   690

## L2 p. 1
## Résumé de cours

Dans tout le chapitre, $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$.

### Généralités sur les systèmes d'équations linéaires

**Définition :** On appelle **système d'équations linéaires** un système du type :
$$(S)\quad\begin{cases} a_{1,1}x_1 + a_{1,2}x_2 + \cdots + a_{1,p}x_p = b_1 & (L_1)\\ a_{2,1}x_1 + a_{2,2}x_2 + \cdots + a_{2,p}x_p = b_2 & (L_2)\\ \quad\vdots\qquad\quad\vdots & \vdots\quad\vdots\\ a_{n,1}x_1 + a_{n,2}x_2 + \cdots + a_{n,p}x_p = b_n & (L_n)\end{cases}$$

- Pour $i\in[\![1,n]\!]$ et $j\in[\![1,p]\!]$, les nombres $a_{i,j}\in\mathbb{K}$ sont appelés les **coefficients** du système.
- Pour $i\in[\![1,n]\!]$ les nombres $b_i\in\mathbb{K}$ forment ce que l'on appelle le **second membre**.
- Pour $j\in[\![1,p]\!]$ les $x_j$ sont les **inconnues** du système.
- On dit que $(S)$ est un **système de $n$ équations linéaires à $p$ inconnues**.

**Remarque :** les coefficients $(a_{i,j})$ sont indexés par les couples $(i,j)\in[\![1,n]\!]\times[\![1,p]\!]$. Le premier indice $i$ est le numéro de la ligne $(L_i)$. Le deuxième indice $j$ repère la colonne, c'est-à-dire l'inconnue devant laquelle le coefficient apparaît.

**Vocabulaire :** lorsque les $b_i$ sont **tous nuls**, on dit que le système $(S)$ est **homogène**. Dans le cas général, on appelle **système homogène associé à $(S)$**, et on note $(S_o)$, le système de mêmes coefficients que $(S)$ et avec second membre nul.

**Définition :** Soit $(S)$ un système de $n$ équations linéaires à $p$ inconnues. On appelle **solution** du système $(S)$ tout $p$-uplet $(x_1,x_2,\dots,x_p)\in\mathbb{K}^p$ tel que les $n$ équations de $(S)$ soient vérifiées. Résoudre le système $(S)$ consiste à déterminer l'ensemble $\mathcal{S}$ des solutions.

- Un système dont l'ensemble des solutions est vide est dit **incompatible**.
- Un système possédant au moins une solution est dit **compatible**.

**Remarque :** un système homogène est toujours compatible car le $p$-uplet $(0,\dots,0)$ est solution évidente.

### Résolution des systèmes d'équations linéaires

#### Opérations élémentaires sur les lignes d'un système

**Définition :** Deux systèmes $(S_1)$ et $(S_2)$ sont dits **équivalents** s'ils ont le même ensemble de solutions. On note cette relation $(S_1)\iff(S_2)$.

> **Théorème-Définition 5.1.— Opérations élémentaires sur les lignes d'un système —.** On obtient un système équivalent à $(S)$ lorsqu'on effectue les **opérations élémentaires** suivantes :
> - échanger l'ordre des lignes $L_i$ et $L_j$ $\qquad(L_i\leftrightarrow L_j)$ ;
> - multiplier la ligne $L_i$ par une constante non nulle $\lambda_i\in\mathbb{K}^\star$ $\qquad(L_i\leftarrow\lambda_i L_i)$ ;
> - ajouter à la ligne $L_i$ un multiple d'une autre ligne $L_j$ ($i\neq j$) $\qquad(L_i\leftarrow L_i+\lambda_jL_j)$.

## L2 p. 2
#### Résolution de systèmes triangulaires

**Définition :** Un système $(S)$ de $n$ équations à $n$ inconnues est dit **triangulaire supérieur** lorsque
$$(\forall(i,j)\in[\![1,n]\!]^2),\quad (i>j\Rightarrow a_{i,j}=0).$$
Ainsi, un système triangulaire supérieur de $n$ équations à $n$ inconnues s'écrit sous la forme :
$$(S)\quad\begin{cases} a_{1,1}x_1 + a_{1,2}x_2 + \cdots + a_{1,n}x_n = b_1\\ \qquad\quad\ a_{2,2}x_2 + \cdots + a_{2,n}x_n = b_2\\ \qquad\qquad\qquad\ddots\qquad\ \vdots\qquad\vdots\\ \qquad\qquad\qquad\qquad\ a_{n,n}x_n = b_n\end{cases}$$

**Remarque :** on définit de façon analogue les systèmes triangulaires inférieurs.

> **Théorème 5.2.—** Soit $(S)$ un système triangulaire de $n$ équations à $n$ inconnues. Alors
> $$\boxed{(S)\text{ possède une unique solution si et seulement si tous les coefficients diagonaux de }(T)\text{ sont non nuls.}}$$

(Sic : le texte écrit « $(T)$ » au lieu de « $(S)$ ».)

#### Résolution de systèmes échelonnés

**Définition :** Un système $(S)$ de $n$ équations à $p$ inconnues est dit **échelonné** s'il existe $r\in\mathbb{N}$, $0\leqslant r\leqslant\min(n,p)$ tel que $(S)$ s'écrive sous la forme :
$$(S)\quad\begin{cases} \mathbf{a_{1,1}}x_1 + a_{1,2}x_2 + \cdots + a_{1,r}x_r + \cdots + a_{1,p}x_p = b_1\\ \qquad\ \mathbf{a_{2,2}}x_2 + \cdots + a_{2,r}x_r + \cdots + a_{2,p}x_p = b_2\\ \qquad\qquad\ddots\qquad\qquad\vdots\qquad\qquad\vdots\\ \qquad\qquad\qquad\mathbf{a_{r,r}}x_r + \cdots + a_{r,p}x_p = b_r\\ \qquad\qquad\qquad\qquad\qquad\qquad 0 = b_{r+1}\\ \qquad\qquad\qquad\qquad\qquad\qquad \vdots\quad\vdots\\ \qquad\qquad\qquad\qquad\qquad\qquad 0 = b_n\end{cases}$$
les $r$ premières lignes sont les « $r$ équations principales », les $n-r$ dernières les « $n-r$ équations auxiliaires », où les coefficients diagonaux $a_{1,1},a_{2,2},\dots,a_{r,r}$ sont non nuls.

**Vocabulaire :**
- Les coefficients $a_{1,1},\dots,a_{r,r}$ sont appelés les **pivots**.
- Les inconnues $x_1,x_2,\dots,x_r$ sont appelées les **inconnues principales**.
- Les inconnues $x_{r+1},\dots,x_p$ sont appelées les **variables auxiliaires** ou **paramètres**.
- $r$ s'appelle le **rang du système** $(E)$.

(Sic : le texte écrit « $(E)$ » au lieu de « $(S)$ ».)

> **Théorème 5.3.—** Soit $(S)$ un système échelonné de $n$ équations, à $p$ inconnues, de rang $r$. Alors
> $$\boxed{(S)\text{ est compatible si et seulement si les }n-r\text{ équations auxiliaires sont vérifiées.}}$$
> Dans ce cas,
> - $(S)$ possède une unique solution si et seulement si $r=p$ ;
> - $(S)$ possède une infinité de solutions si et seulement si $r<p$.

## L2 p. 4
## Méthodes

### Résolution des systèmes linéaires

Soit $(S)$ un système de $n$ équations linéaires à $p$ inconnues :
$$(S)\quad\begin{cases} a_{1,1}x_1+a_{1,2}x_2+\cdots+a_{1,j}x_j+\cdots+a_{1,p}x_p=b_1 & (L_1)\\ \quad\vdots & \vdots\\ a_{i,1}x_1+a_{i,2}x_2+\cdots+a_{i,j}x_j+\cdots+a_{i,p}x_p=b_i & (L_i)\\ \quad\vdots & \vdots\\ a_{n,1}x_1+a_{n,2}x_2+\cdots+a_{n,j}x_j+\cdots+a_{n,p}x_p=b_n & (L_n)\end{cases}$$

#### Équivalence de systèmes d'équations linéaires

La résolution d'un système d'équations linéaires peut s'effectuer par la **méthode de substitution**. Il s'agit tout simplement de résoudre l'une des équations en l'une des inconnues : par exemple $(L_n)$ permet d'exprimer $x_p$ en fonction de $x_1,\dots,x_{p-1}$. On remplace alors $x_p$ par cette expression dans les autres équations.

En pratique, cette méthode n'est utilisée que pour des systèmes très simples, lorsque $n$ et $p$ sont inférieurs ou égaux à 2.

Plus généralement, on utilise des **opérations élémentaires sur les lignes** du système (**théorème 5.1**). En combinant ces opérations élémentaires, on voit qu'il est possible de remplacer une ligne $L_i$ par une combinaison linéaire de lignes, pourvu que la ligne $L_i$ figure dans cette combinaison.

#### Résolution d'un système triangulaire

Soit $(S)$ est un système triangulaire à coefficients diagonaux non nuls :
$$(S)\quad\begin{cases} \mathbf{a_{1,1}}x_1+a_{1,2}x_2+\cdots+a_{1,k}x_k+\cdots+a_{1,n}x_n=b_1\\ \qquad\ \mathbf{a_{2,2}}x_2+\cdots+a_{2,k}x_k+\cdots+a_{2,n}x_n=b_2\\ \qquad\qquad\ddots\qquad\qquad\vdots\qquad\vdots\\ \qquad\qquad\mathbf{a_{i,i}}x_i+\cdots+a_{i,n}x_n=b_i\\ \qquad\qquad\qquad\ddots\qquad\vdots\qquad\vdots\\ \qquad\qquad\qquad\qquad\mathbf{a_{n,n}}x_n=b_n\end{cases}$$
On sait, d'après le **théorème 5.2** qu'il admet une solution unique.

> **Méthode 5.1.— Comment résoudre un système triangulaire.** Pour résoudre un système triangulaire, on procède par remontée :
> 1. Résoudre la dernière équation, $x_n=\dfrac{b_n}{a_{n,n}}$.
> 2. Remonter à l'avant-dernière en substituant à $x_n$ sa valeur. Ainsi, l'avant-dernière équation est une équation du premier degré en $x_{n-1}$ que l'on résout.
> 3. Remonter à la $(n-2)^{\text{ième}}$ équation en substituant aux inconnues $x_n$ et $x_{n-1}$ les valeurs obtenues, etc…

## L2 p. 5
#### Résolution d'un système échelonné

Soit $(S)$ un système échelonné de $n$ équations à $p$ inconnues de rang $r$, avec $0\leqslant r\leqslant\min(n,p)$ :
$$(S)\quad\begin{cases} \mathbf{a_{1,1}}x_1+a_{1,2}x_2+\cdots+a_{1,r}x_r+\cdots+a_{1,p}x_p=b_1 & (L_1)\\ \qquad\ \mathbf{a_{2,2}}x_2+\cdots+a_{2,r}x_r+\cdots+a_{2,p}x_p=b_2 & (L_2)\\ \qquad\qquad\ddots\qquad\qquad\vdots\qquad\vdots\\ \qquad\qquad\mathbf{a_{r,r}}x_r+\cdots+a_{r,p}x_p=b_r & (L_r)\\ \qquad\qquad\qquad\qquad\qquad 0=b_{r+1} & (L_{r+1})\\ \qquad\qquad\qquad\qquad\qquad\vdots\quad\vdots\\ \qquad\qquad\qquad\qquad\qquad 0=b_n & (L_n)\end{cases}$$

> **Méthode 5.2.— Comment résoudre un système échelonné.** Dans le **théorème 5.3**, les rôles des équations principales $(L_1),\dots,(L_r)$ et des équations auxiliaires (ou de compatibilité) $(L_{r+1}),\dots,(L_n)$ sont bien distincts.
> - S'il y a (au moins) une équation auxiliaire non compatible le système n'a pas de solutions : $\mathcal{S}=\emptyset$.
> - Si toutes les équations auxiliaires sont satisfaites, le système est compatible. Deux cas se donnent :
>   - **Le système est de rang maximal $p$.** En ce cas, il n'y a pas de variables auxiliaires. Le système est équivalent à un système triangulaire $p\times p$ à coefficients diagonaux non nuls. Par conséquent, on résout par remontée et on obtient une unique solution.
>   - **Le système est de rang strictement inférieur à $p$.** En ce cas, il y a $p-r$ variables auxiliaires. L'ensemble des solutions est infini et paramétré par ces $p-r$ variables libres. On les *passe* au second membre et on résout en fonction de ces paramètres le système triangulaire $r\times r$ à coefficients diagonaux non nuls par remontée.

**Exemple :** résolvons dans $\mathbb{R}^4=\{(x,y,z,w)\}$ les systèmes échelonnés suivants :
$$(S_1)\begin{cases}2x+\ y-2z+3w=1\\ \qquad 7y+4z-5w=6\\ \qquad\qquad\qquad 0=-8.\end{cases}\quad (S_2)\begin{cases}2x+\ y-2z+3w=1\\ \qquad 7y+4z-5w=6\\ \qquad\qquad 2z+\ w=3\\ \qquad\qquad\qquad w=1\end{cases}\quad (S_3)\begin{cases}2x+\ y-2z+3w=1\\ \qquad 7y+4z-5w=6\\ \qquad\qquad 2z+\ w=3\end{cases}$$

1. $(S_1)$ admet une équation auxiliaire incompatible. Par conséquent, $\mathcal{S}_1=\emptyset$.
2. $(S_2)$ est triangulaire à coefficients diagonaux tous non nuls, il admet une unique solution obtenue par remontée $\mathcal{S}_2=\left\{\left(-\tfrac12,1,1,1\right)\right\}$.
3. $(S_3)$ est un système échelonné de rang 3. Il n'y a pas d'équation auxiliaire donc il est compatible. Il y a une variable libre, $w$. On la passe au second membre et on résout par remontée :
$$\begin{cases}\mathbf{2}x+\ y-2z+3w=1\\ \qquad\mathbf{7}y+4z-5w=6\\ \qquad\qquad\mathbf{2}z+\ w=3\end{cases}\iff\begin{cases}x=2-\frac52w\\ y=w\\ z=\frac32-\frac w2\end{cases}$$
Ainsi $\mathcal{S}_3=\left\{\left(2-\tfrac52w,\,w,\,\tfrac32-\tfrac12w,\,w\right);\ w\in\mathbb{R}\right\}$.

## L3 p. 6
SYSTÈMES LINÉAIRES                                                       3. RÉSOLUTION PAR LA MÉTHODE DU PIVOT DE GAUSS          6


2.2. Différents types de systèmes
Voici un résultat théorique important pour les systèmes linéaires.
   Théorème 1.
   Un système d’équations linéaires n’a soit aucune solution, soit une seule solution, soit une infinité de solutions.

En particulier, si vous trouvez 2 solutions différentes à un système linéaire, alors c’est que vous pouvez en trouver une
infinité ! Un système linéaire qui n’a aucune solution est dit incompatible. La preuve de ce théorème sera vue dans un
chapitre ultérieur (« Matrices »).


2.3. Systèmes homogènes
Un cas particulier important est celui des systèmes homogènes, pour lesquels b1 = b2 = · · · = bn = 0, c’est-à-dire
dont le second membre est nul. De tels systèmes sont toujours compatibles car ils admettent toujours la solution
s1 = s2 = · · · = s p = 0. Cette solution est appelée solution triviale. Géométriquement, dans le cas 2 × 2, un système
homogène correspond à deux droites qui passent par l’origine, (0, 0) étant donc toujours solution.
  Mini-exercices.
  1. Écrire un système linéaire de 4 équations et 3 inconnues qui n’a aucune solution. Idem avec une infinité de
     solution. Idem avec une solution unique.
  2. Résoudre le système à n équations et n inconnues dont les équations sont (L i ) : x i − x i+1 = 1 pour i = 1, . . . , n − 1
     et (L n ) : x n = 1.
  3. Résoudre les systèmes suivants :
     (a) { x1 + 2x2 + 3x3 + 4x4 = 0 ; x2 + 2x3 + 3x4 = 9 ; x3 + 2x4 = 0 }
     (b) { x1 + 2x2 + 3x3 = 1 ; x1 + x2 + x3 = 2 ; x1 − x2 + x3 = 3 }
     (c) { x1 + x2 = 1 ; x2 + x3 = 2 ; x3 + x4 = 3 ; x1 + 2x2 + 2x3 + x4 = 0 }

  4. Montrer que si un système linéaire homogène a une solution (x 1 , . . . , x p ) ≠ (0, . . . , 0), alors il admet une infinité
     de solutions.



3. Résolution par la méthode du pivot de Gauss

3.1. Systèmes échelonnés

   Définition 5.
   Un système est échelonné si :
    • le nombre de coefficients nuls commençant une ligne croît strictement ligne après ligne.
   Il est échelonné réduit si en plus :
    • le premier coefficient non nul d’une ligne vaut 1 ;
    • et c’est le seul élément non nul de sa colonne.

Exemple 6.
 • { 2x1 + 3x2 + 2x3 − x4 = 5 ; −x2 − 2x3 = 4 ; 3x4 = 1 } est échelonné (mais pas réduit).
 • { 2x1 + 3x2 + 2x3 − x4 = 5 ; −2x3 = 4 ; x3 + x4 = 1 } n’est pas échelonné (la dernière ligne commence avec la même variable
   que la ligne au-dessus).
Il se trouve que les systèmes linéaires sous une forme échelonnée réduite sont particulièrement simples à résoudre.

## L3 p. 7
SYSTÈMES LINÉAIRES                                                       3. RÉSOLUTION PAR LA MÉTHODE DU PIVOT DE GAUSS   7

Exemple 7.
Le système linéaire suivant à 3 équations et 4 inconnues est échelonné et réduit.
                                         
                                          x1         +2x 3        = 25
                                                  x 2 −2x 3        = 16
                                                              x4 = 1
                                         

Ce système se résout trivialement en            
                                                 x 1 = 25 − 2x 3
                                                   x 2 = 16 + 2x 3
                                                   x4 =         1.
                                                
En d’autres termes, pour toute valeur de x 3 réelle, les valeurs de x 1 , x 2 et x 4 calculées ci-dessus fournissent une
solution du système, et on les a ainsi toutes obtenues. On peut donc décrire entièrement l’ensemble des solutions :
                                           
                                      S = { (25 − 2x3, 16 + 2x3, x3, 1) | x3 ∈ R }.


3.2. Opérations sur les équations d’un système
Nous allons utiliser trois opérations élémentaires sur les équations (c’est-à-dire sur les lignes) qui sont :
1. L i ← λL i avec λ ≠ 0 : on peut multiplier une équation par un réel non nul.
2. L i ← L i + λL j avec λ ∈ R (et j ≠ i) : on peut ajouter à l’équation L i un multiple d’une autre équation L j .
3. L i ↔ L j : on peut échanger deux équations.
Ces trois opérations élémentaires ne changent pas les solutions d’un système linéaire ; autrement dit ces opérations
transforment un système linéaire en un système linéaire équivalent.
Exemple 8.
Utilisons ces opérations élémentaires pour résoudre le système suivant.
                                       
                                        x      + y +7z = −1            (L1 )
                                          2x − y +5z = −5               (L2 )
                                         −x −3 y −9z = −5               (L3 )
                                       

Commençons par l’opération L2 ← L2 − 2L1 : on soustrait à la deuxième équation deux fois la première équation. On
obtient un système équivalent avec une nouvelle deuxième ligne (plus simple) :
                                     
                                      x        +y     +7z     =    −1
                                                −3 y   −9z     =    −3        L2 ←L2 −2L1
                                          −x    −3 y   −9z     =    −5
                                     
Puis L3 ← L3 + L1 :                    
                                        x    + y +7z = −1
                                             −3 y −9z = −3
                                             −2 y −2z = −6              L3 ←L3 +L1
                                     
On continue pour faire apparaître un coefficient 1 en tête de la deuxième ligne ; pour cela on divise la ligne L2 par −3 :
                                      
                                       x + y +7z = −1
                                                y    +3z = 1           L2 ← −(1/3) L2
                                              −2 y −2z = −6
                                      

On continue ainsi
                                                                  
                 x      +y    +7z    =    −1                       x      +y         +7z     =   −1
                          y    +3z    =    1                                 y         +3z     =   1
                                4z    =    −4    L3 ←L3 +2L2                            z      =   −1      L3 ← (1/4) L3
                                                                  
                                                                   
                   x    +y    +7z  = −1                             x      +y            =   6        L1 ←L1 −7L3
                          y         = 4       L2 ←L2 −3L3                     y            =   4
                               z    = −1                                               z   =   −1
                                                                   
On aboutit à un système réduit et échelonné :
                                       
                                        x              =       2         L1 ←L1 −L2
                                               y        =       4
                                                   z =         −1
                                       

## L3 p. 8
SYSTÈMES LINÉAIRES                                                    3. RÉSOLUTION PAR LA MÉTHODE DU PIVOT DE GAUSS       8

On obtient ainsi x = 2, y = 4 et z = −1 et l’unique solution du système est (2, 4, −1).
La méthode utilisée pour cet exemple est reprise et généralisée dans le paragraphe suivant.


3.3. Méthode du pivot de Gauss
La méthode du pivot de Gauss permet de trouver les solutions de n’importe quel système linéaire. Nous allons décrire
cet algorithme sur un exemple. Il s’agit d’une description précise d’une suite d’opérations à effectuer, qui dépendent de
la situation et d’un ordre précis. Ce processus aboutit toujours (et en plus assez rapidement) à un système échelonné
puis réduit, qui conduit immédiatement aux solutions du système.
Partie A. Passage à une forme échelonnée.
Soit le système suivant à résoudre :
                                      
                                               −x 2 +2x 3 +13x 4 = 5
                                          x 1 −2x 2 +3x 3 +17x 4 = 4
                                         −x 1 +3x 2 −3x 3 −20x 4 = −1
                                      

Pour appliquer la méthode du pivot de Gauss, il faut d’abord que le premier coefficient de la première ligne soit non
nul. Comme ce n’est pas le cas ici, on échange les deux premières lignes par l’opération élémentaire L1 ↔ L2 :
                               
                                x 1 −2x 2 +3x 3 +17x 4 = 4                    L1 ↔L2
                                          −x 2 +2x 3 +13x 4 = 5
                                    −x 1 +3x 2 −3x 3 −20x 4 = −1
                               

Nous avons déjà un coefficient 1 devant le x 1 de la première ligne. On dit que nous avons un pivot en position (1, 1)
(première ligne, première colonne). Ce pivot sert de base pour éliminer tous les autres termes sur la même colonne.
Il n’y a pas de terme x 1 sur le deuxième ligne. Faisons disparaître le terme x 1 de la troisième ligne ; pour cela on fait
l’opération élémentaire L3 ← L3 + L1 :
                                  
                                   x 1 −2x 2 +3x 3 +17x 4 = 4
                                          −x 2 +2x 3 +13x 4 = 5
                                            x2             −3x 4 = 3          L3 ←L3 +L1
                                  

On change le signe de la seconde ligne (L2 ← −L2 ) pour faire apparaître 1 au coefficient du pivot (2, 2) (deuxième
ligne, deuxième colonne) :        
                                   x 1 −2x 2 +3x 3 +17x 4 = 4
                                              x2    −2x 3 −13x 4 = −5             L2 ← −L2
                                              x2             −3x 4 = 3
                                  
On fait disparaître le terme x 2 de la troisième ligne, puis on fait apparaître un coefficient 1 pour le pivot de la position
(3, 3) :                          
                                   x 1 −2x 2 +3x 3 +17x 4 = 4
                                             x2    −2x 3 −13x 4 = −5
                                                    2x 3 +10x 4 = 8
                                  
                                                                                 L3 ←L3 −L2
                                  
                                   x 1 −2x 2 +3x 3 +17x 4 = 4
                                              x2    −2x 3 −13x 4 = −5
                                                     x3      +5x 4 = 4            L3 ← (1/2) L3
                                  
Le système est maintenant sous forme échelonnée.

Partie B. Passage à une forme réduite.
Il reste à le mettre sous la forme échelonnée réduite. Pour cela, on ajoute à une ligne des multiples adéquats des lignes
situées au-dessous d’elle, en allant du bas à droite vers le haut à gauche.
On fait apparaître des 0 sur la troisième colonne en utilisant le pivot de la troisième ligne :
                                  
                                   x 1 −2x 2 +3x 3 +17x 4 = 4
                                           x2             −3x 4 = 3            L2 ←L2 +2L3
                                                   x3     +5x 4 = 4
                                  
                                    
                                     x 1 −2x 2          +2x 4 = −8           L1 ←L1 −3L3
                                            x2          −3x 4 = 3
                                                   x 3 +5x 4 = 4
                                    
