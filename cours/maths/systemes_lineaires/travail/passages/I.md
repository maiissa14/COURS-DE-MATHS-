# Partie I : lignes du tableau

| R1 | Équation linéaire dans les inconnues x_1, …, x_p : a_1x_1 + ⋯ + a_px_p = b | définition | L3:p4 | I.A.1 | garder L3 ; énoncé à compléter (cadre 𝕂 au lieu de « nombres réels », d'après R3 et L1/L2) | |
| R2 | Exemples d'équations linéaires (2x + 3y = 6) et non linéaires (2x + y² = 1, y = sin x, x = √y) | exemple | L3:p1 | I.A.1 | garder L3, Annexe B | |
| R3 | Remarque : équations linéaires implicites ; résoudre = rendre explicite ; coefficients rationnels ou complexes possibles | remarque | L3:p4-5 | I.A.1 | garder L3 | |
| R4 | Système de n équations linéaires à p inconnues ; coefficients, second membre, inconnues | définition | L1:p11,L2:p1,L3:p5 | I.A.1 | mixte (cadre 𝕂 et écriture générale de L1/L2, « liste de n équations » de L3, mot « inconnues » de L2) | |
| R5 | Remarque : convention d'indices a_{i,j} (i numéro de ligne, j numéro de colonne = inconnue) | remarque | L2:p1,L3:p5 | I.A.1 | fusion (même remarque), forme la plus complète L3 + L2 | |
| R6 | Exemple 4 : système à 2 équations et 3 inconnues, identification de n, p, a_{i,j}, b_i | exemple | L3:p5 | I.A.1 | garder L3, Annexe B | |
| R7 | Écriture condensée : ∀i ∈ ⟦1, n⟧, Σ_{j=1}^{p} a_{i,j}x_j = b_i | propriété | L1:p11 | I.A.1 | garder L1 | |
| R8 | Solution d'un système (p-uplet de 𝕂^p vérifiant les n équations) ; ensemble des solutions ; résoudre | définition | L1:p11,L2:p1,L3:p5 | I.A.2 | mixte (L2 le plus complet ; « p-liste » L1, « substituer » L3 = différences de forme) | |
| R9 | Exemple 5 : (−18, −6, 1) solution, (7, 2, 0) non solution | exemple | L3:p5 | I.A.2 | garder L3, Annexe B | |
| R10 | Système compatible (au moins une solution) / incompatible (aucune solution) | définition | L1:p11,L2:p1,L3:p6 | I.A.2 | fusion, forme la plus complète L2 | |
| R11 | Système homogène (second membre nul, « sans second membre ») ; système homogène associé (S_0) | définition | L1:p11,L2:p1,L3:p6 | I.A.3 | mixte ; notation (S_0) (L2 : (S_o)) | |
| R12 | Tout système homogène est compatible (solution nulle, appelée solution triviale) | propriété | L1:p11,L2:p1,L3:p6 | I.A.3 | fusion ; vocabulaire « solution triviale » de L3 | |
| R13 | Interprétation géométrique d'un système homogène 2 × 2 : deux droites passant par l'origine | remarque | L3:p6 | I.A.3 | garder L3 | |
| R14 | Systèmes équivalents (même ensemble de solutions) ; notation (S_1) ⟺ (S_2) | définition | L2:p1,L3:p5 | I.A.4 | fusion, notation de L2 | |
| R15 | Principe de résolution : transformer en un système équivalent plus simple | remarque | L3:p5 | I.A.4 | garder L3 | |
| R16 | Écriture matricielle AX = B ; matrice du système ; (x_1, …, x_p) solution ⟺ AX = B | définition | L1:p11 | I.B.1 | garder L1 (version du programme) | |
| R17 | Le système homogène associé s'écrit AX = 0 | propriété | L1:p11 | I.B.1 | garder L1 | |
| R18 | AX = Σ_{j=1}^{p} x_jC_j ; (x_1, …, x_p) solution ⟺ Σ x_jC_j = B | propriété | L1:p12 | I.B.2 | garder L1 | |
| R19 | (S) compatible ⟺ B combinaison linéaire des colonnes de A | propriété | L1:p12 | I.B.2 | garder L1 (programme : « compatible si B est combinaison linéaire des colonnes de A ») | |
| R20 | Droite du plan ax + by = e ; intersection de deux droites : un point, aucun, une infinité (trois cas) | remarque | L3:p1 | I.C.1 | garder L3 | |
| R21 | Figure : deux droites sécantes, parallèles, confondues | figure | L3:p2 | I.C.1 | Figure à extraire (L3 p. 2) | |
| R22 | Plan de l'espace ax + by + cz = d ; intersection de deux plans (trois cas) ; trois plans peuvent se couper en un point | remarque | L3:p2-3 | I.C.1 | garder L3 ; notation locale a′, b′, c′, d′ | |
| R23 | Exemple 1 : trois systèmes de 2 équations à 3 inconnues (aucune solution, un plan, une droite) | exemple | L3:p2-3 | I.C.1 | garder L3, Annexe B | |
| R24 | Méthode de substitution (exprimer une inconnue, remplacer ; réservée aux très petits systèmes) | méthode | L2:p4,L3:p2 | I.C.2 | fusion (même méthode) ; Annexe C | |
| R25 | Exemple : résolution de 3x + 2y = 1, 2x − 7y = −2 par substitution | exemple | L3:p2 | I.C.2 | garder L3, Annexe B | |

# Passages sources

## L1 p. 11
II Systèmes linéaires


II     Systèmes linéaires
1     Définitions
On appelle système linéaire de n équations à p inconnues x1 , . . . , xp tout système
du type :
                
                
                  a1,1 x1 + a1,2 x2 + · · · + a1,j xj + · · · + a1,p xp = b1
                
                                                ..
                
                
                                                 .
          (S) :    ai,1 x1 + ai,2 x2 + · · · + ai,j xj + · · · + ai,p xp = bi
                
                                                 ..
                
                
                
                                                  .
                
                   an,1 x1 + an,2 x2 + · · · + an,j xj + · · · + an,p xp = bn

avec (ai,j )1⩽i⩽n une famille d’éléments de IK et (b1 , . . . , bn ) ∈ IKn .
            1⩽j⩽p

 • Les ai,j sont appelés coeﬃcients du système.
 • La n–liste (b1 , . . . , bn ) est appelée second membre du système.
 • On appelle solution du système toute p–liste (x1 , . . . , xp ) ∈ IKp vérifiant les n
   équations de (S).
 • Le système (S) est dit compatible s’il admet au moins une solution.
 • Lorsque b1 = · · · = bn = 0 on dit que le système est homogène, ou que le sys-
   tème est sans second membre. Tout système homogène est compatible puisqu’il
   admet au moins la solution nulle, i.e. la p–liste (0, 0, . . . , 0).
 • Le système (S0 ) obtenu en remplaçant tous les bi par 0 est appelé système
   homogène associé à (S).

Le système (S) s’écrit aussi :
                                                p
                                                Σ
                                ∀i ∈ [[1, n]]         ai,j xj = bi .
                                                j=1


2     Écriture matricielle d’un système linéaire
 • Reprenons le système (S) précédemment introduit. Alors, en notant :
                                                             
                                         x1                  b1
                A = (ai,j )1⩽i⩽n , X =  ...  et B =  ...  ,
                                                             
                              1⩽j⩽p
                                                  xp                     bn

     la p–liste (x1 , . . . , xp ) est solution de (S) si, et seulement si, AX = B .
 • L’équation matricielle AX = B s’appelle écriture matricielle du système (S).
 • La matrice A s’appelle la matrice du système.
 • Avec ces notations, le système homogène associé a pour écriture matri-
   cielle AX = 0 .

                                                                                        673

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

## L3 p. 1
Systèmes linéaires


Vidéo  partie 1. Introduction aux systèmes d'équations linéaires
Vidéo  partie 2. Théorie des systèmes linéaires
Vidéo  partie 3. Résolution par la méthode du pivot de Gauss
Fiche d'exercices  Systèmes d'équations linéaires


1. Introduction aux systèmes d’équations linéaires
L’algèbre linéaire est un outil essentiel pour toutes les branches des mathématiques, en particulier lorsqu’il s’agit
de modéliser puis résoudre numériquement des problèmes issus de divers domaines : des sciences physiques ou
mécaniques, des sciences du vivant, de la chimie, de l’économie, des sciences de l’ingénieur ...
Les systèmes linéaires interviennent à travers leurs applications dans de nombreux contextes, car ils forment la base
calculatoire de l’algèbre linéaire. Ils permettent également de traiter une bonne partie de la théorie de l’algèbre linéaire
en dimension finie. C’est pourquoi ce cours commence avec une étude des équations linéaires et de leur résolution.
Le but de ce chapitre est essentiellement pratique : il s’agit de résoudre des systèmes linéaires. La partie théorique
sera revue et prouvée dans le chapitre « Matrices ».


1.1. Exemple : deux droites dans le plan
L’équation d’une droite dans le plan (O x y) s’écrit
                                                       ax + b y = e
où a, b et e sont des paramètres réels, a et b n’étant pas simultanément nuls. Cette équation s’appelle équation
linéaire dans les variables (ou inconnues) x et y.

Par exemple, 2x + 3 y = 6 est une équation linéaire, alors que les équations suivantes ne sont pas des équations
linéaires :
                                2x + y² = 1     ou     y = sin(x)     ou     x = √y.

Considérons maintenant deux droites D1 et D2 et cherchons les points qui sont simultanément sur ces deux droites.
Un point (x, y) est dans l’intersection D1 ∩ D2 s’il est solution du système :
                                                      ax + b y = e
                                                  
                                                                                                             (S)
                                                      cx + d y = f
Trois cas se présentent alors :
1. Les droites D1 et D2 se coupent en un seul point. Dans ce cas, illustré par la figure de gauche, le système (S) a une
   seule solution.
2. Les droites D1 et D2 sont parallèles. Alors le système (S) n’a pas de solution. La figure du centre illustre cette
   situation.
3. Les droites D1 et D2 sont confondues et, dans ce cas, le système (S) a une infinité de solutions.

## L3 p. 2
SYSTÈMES LINÉAIRES                                                 1. INTRODUCTION AUX SYSTÈMES D’ÉQUATIONS LINÉAIRES    2

                        y                          y                           y
                                     D1                               D1

                                                                      D2
                            D2

                                                                                         D1 = D2

                                           x                               x                        x



Nous verrons plus loin que ces trois cas de figure (une seule solution, aucune solution, une infinité de solutions) sont
les seuls cas qui peuvent se présenter pour n’importe quel système d’équations linéaires.


1.2. Résolution par substitution
Pour savoir s’il existe une ou plusieurs solutions à un système linéaire, et les calculer, une première méthode est la
substitution. Par exemple pour le système :
                                                    3x + 2 y = 1
                                                 
                                                                                                                  (S)
                                                    2x − 7 y = −2
Nous réécrivons la première ligne 3x + 2y = 1 sous la forme y = 1/2 − (3/2)x. Et nous remplaçons (nous substituons) le y
de la seconde équation, par l’expression 1/2 − (3/2)x. Nous obtenons un système équivalent :
        { y = 1/2 − (3/2)x
        { 2x − 7(1/2 − (3/2)x) = −2
La seconde équation est maintenant une expression qui ne contient que des x, et on peut la résoudre :
        { y = 1/2 − (3/2)x                { y = 1/2 − (3/2)x
        { (2 + 7 × 3/2)x = −2 + 7/2   ⇐⇒  { x = 3/25
Il ne reste plus qu’à remplacer dans la première ligne la valeur de x obtenue :
        { y = 8/25
        { x = 3/25
Le système (S) admet donc une solution unique (3/25, 8/25). L’ensemble des solutions est donc
        S = { (3/25, 8/25) }.


1.3. Exemple : deux plans dans l’espace
Dans l’espace (Ox yz), une équation linéaire est l’équation d’un plan :
                                                       ax + b y + cz = d
(on suppose ici que a, b et c ne sont pas simultanément nuls).
L’intersection de deux plans dans l’espace correspond au système suivant à 2 équations et à 3 inconnues :
                                   ax + by + cz = d
                                   a′x + b′y + c′z = d′
Trois cas se présentent alors :
 • les plans sont parallèles (et distincts) et il n’y a alors aucune solution au système,
 • les plans sont confondus et il y a une infinité de solutions au système,
 • les plans se coupent en une droite et il y a une infinité de solutions.
Exemple 1.
1. Le système { 2x + 3y − 4z = 7 ; 4x + 6y − 8z = −1 } n’a pas de solution. En effet, en divisant par 2 la seconde équation, on
   obtient le système équivalent : { 2x + 3y − 4z = 7 ; 2x + 3y − 4z = −1/2 }. Les deux lignes sont clairement incompatibles : aucun
   (x, y, z) ne peut vérifier à la fois 2x + 3y − 4z = 7 et 2x + 3y − 4z = −1/2. L’ensemble des solutions est donc S = ∅.

## L3 p. 3
SYSTÈMES LINÉAIRES                                                  1. INTRODUCTION AUX SYSTÈMES D’ÉQUATIONS LINÉAIRES       3

2. Pour le système { 2x + 3y − 4z = 7 ; 4x + 6y − 8z = 14 }, les deux équations définissent le même plan ! Le système est donc
   équivalent à une seule équation : 2x + 3y − 4z = 7. Si on réécrit cette équation sous la forme z = (1/2)x + (3/4)y − 7/4,
   alors on peut décrire l’ensemble des solutions sous la forme : S = { (x, y, (1/2)x + (3/4)y − 7/4) | x, y ∈ R }.

3. Soit le système { 7x + 2y − 2z = 1 ; 2x + 3y + 2z = 1 }. Par substitution :
   { 7x + 2y − 2z = 1 ; 2x + 3y + 2z = 1 }  ⇐⇒  { z = (7/2)x + y − 1/2 ; 2x + 3y + 2((7/2)x + y − 1/2) = 1 }
   ⇐⇒  { z = (7/2)x + y − 1/2 ; 9x + 5y = 2 }  ⇐⇒  { z = (7/2)x + y − 1/2 ; y = −(9/5)x + 2/5 }
   ⇐⇒  { z = (17/10)x − 1/10 ; y = −(9/5)x + 2/5 }
   Pour décrire l’ensemble des solutions, on peut choisir x comme paramètre :
        S = { (x, −(9/5)x + 2/5, (17/10)x − 1/10) | x ∈ R }.
   Géométriquement : nous avons trouvé une équation paramétrique de la droite définie par l’intersection de deux
   plans.
Du point de vue du nombre de solutions, nous constatons qu’il n’y a que deux possibilités, à savoir aucune solution ou
une infinité de solutions. Mais les deux derniers cas ci-dessus sont néanmoins très différents géométriquement et il
semblerait que dans le second cas (plans confondus), l’infinité de solutions soit plus grande que dans le troisième cas.
Les chapitres suivants nous permettront de rendre rigoureuse cette impression.
Si on considère trois plans dans l’espace, une autre possibilité apparaît : il se peut que les trois plans s’intersectent en
un seul point.


1.4. Résolution par la méthode de Cramer
On note |a b; c d| = ad − bc le déterminant. On considère le cas d’un système de 2 équations à 2 inconnues :
        { ax + by = e ; cx + dy = f }
Si ad − bc ≠ 0, on trouve une unique solution dont les coordonnées (x, y) sont :
        x = |e b; f d| / |a b; c d|        y = |a e; c f| / |a b; c d|
Notez que le dénominateur égale le déterminant pour les deux coordonnées et est donc non nul. Pour le numérateur
de la première coordonnée x, on remplace la première colonne par le second membre ; pour la seconde coordonnée
y, on remplace la seconde colonne par le second membre.
Exemple 2.
Résolvons le système { tx − 2y = 1 ; 3x + ty = 1 } suivant la valeur du paramètre t ∈ R.
Le déterminant associé au système est |t −2; 3 t| = t² + 6 et ne s’annule jamais. Il existe donc une unique solution (x, y)
et elle vérifie :
        x = |1 −2; 1 t| / (t² + 6) = (t + 2)/(t² + 6),        y = |t 1; 3 1| / (t² + 6) = (t − 3)/(t² + 6).
Pour chaque t, l’ensemble des solutions est S = { ((t + 2)/(t² + 6), (t − 3)/(t² + 6)) }.


1.5. Résolution par inversion de matrice
En termes matriciels, le système linéaire
        { ax + by = e ; cx + dy = f }

## L3 p. 4
SYSTÈMES LINÉAIRES                                                                     2. THÉORIE DES SYSTÈMES LINÉAIRES     4

est équivalent à
        AX = Y     où  A = (a b; c d),  X = (x; y),  Y = (e; f).
Si le déterminant de la matrice A est non nul, c’est-à-dire si ad − bc ≠ 0, alors la matrice A est inversible et
        A⁻¹ = 1/(ad − bc) · (d −b; −c a)
et l’unique solution X = (x; y) du système est donnée par
        X = A⁻¹ Y.

Exemple 3.
Résolvons le système { x + y = 1 ; x + t²y = t } suivant la valeur du paramètre t ∈ R.
Le déterminant du système est |1 1; 1 t²| = t² − 1.
Premier cas. t ≠ +1 et t ≠ −1. Alors t² − 1 ≠ 0. La matrice A = (1 1; 1 t²) est inversible d’inverse A⁻¹ = 1/(t² − 1) · (t² −1; −1 1). Et
la solution X = (x; y) est
        X = A⁻¹Y = 1/(t² − 1) · (t² −1; −1 1)(1; t) = 1/(t² − 1) · (t² − t; t − 1) = (t/(t + 1); 1/(t + 1)).
Pour chaque t ≠ ±1, l’ensemble des solutions est S = { (t/(t + 1), 1/(t + 1)) }.
Deuxième cas. t = +1. Le système s’écrit alors : { x + y = 1 ; x + y = 1 } et les deux équations sont identiques. Il y a une
infinité de solutions : S = { (x, 1 − x) | x ∈ R }.
Troisième cas. t = −1. Le système s’écrit alors : { x + y = 1 ; x + y = −1 }, les deux équations sont clairement incompatibles
et donc S = ∅.
  Mini-exercices.
   1. Tracer les droites d’équations { x − 2y = −1 ; −x + 3y = 3 } et résoudre le système linéaire de trois façons différentes :
      substitution, méthode de Cramer, inverse d’une matrice. Idem avec { 2x − y = 4 ; 3x + 3y = −5 }.
   2. Résoudre suivant la valeur du paramètre t ∈ R : { 4x − 3y = t ; 2x − y = t² }.
   3. Discuter et résoudre suivant la valeur du paramètre t ∈ R : { tx − y = 1 ; x + (t − 2)y = −1 }. Idem avec
      { (t − 1)x + y = 1 ; 2x + ty = −1 }.



2. Théorie des systèmes linéaires

2.1. Définitions

   Définition 1.
   On appelle équation linéaire dans les variables (ou inconnues) x 1 , . . . , x p toute relation de la forme
                                                      a1 x 1 + · · · + a p x p = b,                                        (1)
   où a1 , . . . , a p et b sont des nombres réels donnés.

Remarque.
 • Il importe d’insister ici sur le fait que ces équations linéaires sont implicites, c’est-à-dire qu’elles décrivent des
   relations entre les variables, mais ne donnent pas directement les valeurs que peuvent prendre les variables.
 • Résoudre une équation signifie donc la rendre explicite, c’est-à-dire rendre plus apparentes les valeurs que les
   variables peuvent prendre.

## L3 p. 5
SYSTÈMES LINÉAIRES                                                                       2. THÉORIE DES SYSTÈMES LINÉAIRES   5

 • On peut aussi considérer des équations linéaires de nombres rationnels ou de nombres complexes.
Soit n ⩾ 1 un entier.
   Définition 2.
   Un système de n équations linéaires à p inconnues est une liste de n équations linéaires.

On écrit usuellement de tels systèmes en n lignes placées les unes sous les autres.
Exemple 4.
Le système suivant a 2 équations et 3 inconnues :
                  x1 − 3x2 + x3 = 1
                 −2x1 + 4x2 − 3x3 = 9
La forme générale d’un système linéaire de n équations à p inconnues est la suivante :
   a11 x1 + a12 x2 + a13 x3 + · · · + a1p xp = b1     (← équation 1)
   a21 x1 + a22 x2 + a23 x3 + · · · + a2p xp = b2     (← équation 2)
     ⋮        ⋮        ⋮                ⋮         ⋮
   ai1 x1 + ai2 x2 + ai3 x3 + · · · + aip xp = bi     (← équation i)
     ⋮        ⋮        ⋮                ⋮         ⋮
   an1 x1 + an2 x2 + an3 x3 + · · · + anp xp = bn     (← équation n)

Les nombres ai j , i = 1, . . . , n, j = 1, . . . , p, sont les coefficients du système. Ce sont des données. Les nombres bi ,
i = 1, . . . , n, constituent le second membre du système et sont également des données.
Il convient de bien observer comment on a rangé le système en lignes (une ligne par équation) numérotées de 1 à
n par l’indice i, et en colonnes : les termes correspondant à une même inconnue x j sont alignés verticalement les
uns sous les autres. L’indice j varie de 1 à p. Il y a donc p colonnes à gauche des signes d’égalité, plus une colonne
supplémentaire à droite pour le second membre. La notation avec double indice ai j correspond à ce rangement : le
premier indice (ici i) est le numéro de ligne et le second indice (ici j) est le numéro de colonne. Il est extrêmement
important de toujours respecter cette convention.
Dans l’exemple 4, on a n = 2 (nombre d’équations = nombre de lignes), p = 3 (nombre d’inconnues = nombre de
colonnes à gauche du signe =) et a11 = 1, a12 = −3, a13 = 1, a21 = −2, a22 = 4, a23 = −3, b1 = 1 et b2 = 9.
   Définition 3.
   Une solution du système linéaire est une liste de p nombres réels (s1 , s2 , . . . , s p ) (un p-uplet) tels que si l’on
   substitue s1 pour x 1 , s2 pour x 2 , etc., dans le système linéaire, on obtient une égalité. L’ ensemble des solutions
   du système est l’ensemble de tous ces p-uplets.

Exemple 5.
Le système
                  x1 − 3x2 + x3 = 1
                 −2x1 + 4x2 − 3x3 = 9
admet comme solution (−18, −6, 1), c’est-à-dire
                                      x 1 = −18 ,           x 2 = −6 ,             x3 = 1 .
Par contre, (7, 2, 0) ne satisfait que la première équation. Ce n’est donc pas une solution du système.
En règle générale, on s’attache à déterminer l’ensemble des solutions d’un système linéaire. C’est ce que l’on appelle
résoudre le système linéaire. Ceci amène à poser la définition suivante.
   Définition 4.
   On dit que deux systèmes linéaires sont équivalents s’ils ont le même ensemble de solutions.

À partir de là, le jeu pour résoudre un système linéaire donné consistera à le transformer en un système équivalent
dont la résolution sera plus simple que celle du système de départ. Nous verrons plus loin comment procéder de façon
systématique pour arriver à ce but.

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
