# Partie IV : lignes du tableau

| R49 | Tout système de n équations linéaires à p inconnues est équivalent à un système échelonné | théorème | L2:p3 | IV.A | garder L2 ; aucune preuve (la méthode R50 en tient lieu dans L1, sans être présentée comme preuve) | |
| R50 | Algorithme du pivot de Gauss, présentation générale (colonne nulle, choix du pivot, échange, transvections, équation (E) et système (Ŝ), solutions (∗), itération) | méthode | L1:p12-14 | IV.A | garder L1, Annexe C (version du programme : « en termes d'opérations élémentaires, toute technicité est exclue ») ; ERREUR E4 | |
| R51 | Méthode : échelonner un système par le pivot (total) de Gauss, avec permutation éventuelle des inconnues | méthode | L2:p6 | IV.A | garder L2, Annexe C ; ERREUR E5 (a_{i_1}^{(1)}) | |
| R52 | En pratique : permuter les inconnues seulement si indispensable, encadrer les pivots, arrêter dès une équation auxiliaire incompatible | remarque | L2:p6 | IV.B | garder L2 | |
| R53 | Méthode du pivot sur un exemple : forme échelonnée (pivots), forme échelonnée réduite (de bas à droite vers haut à gauche), solutions | méthode | L3:p8-9 | IV.B | garder L3, Annexe C | |
| R54 | Exemple : système 3 × 4 traité par les parties A, B, C | exemple | L3:p8-9 | IV.B | garder L3, Annexe B | |
| R55 | Méthode : résoudre un système (opérations évidentes, sinon pivot puis méthode R47) | méthode | L2:p7 | IV.B | garder L2, Annexe C ; ERREUR E6 (« (S) » pour le système échelonné) | |
| R56 | Exemple : système de 4 équations à 3 inconnues résolu par le pivot | exemple | L2:p7 | IV.B | garder L2, Annexe B | |
| R57 | Remarque : il peut être plus efficace de ne pas suivre strictement le pivot (analyse-synthèse) | remarque | L1:p14 | IV.B | garder L1 ; renvoi à l'exercice 19.1 absent des sources, non reproduit | |
| R58 | Mini-exercices de la partie 3 (systèmes échelonnés, opération réciproque, pivot, paramètres a, b) | exemple | L3:p9-10 | IV.B | garder L3, Annexe B ; sans correction (à signaler) | |
| R59 | Tout système homogène dont le nombre d'inconnues est strictement supérieur au nombre d'équations a une infinité de solutions | théorème | L3:p9 | IV.C | garder L3 ; seule justification : une phrase (forme échelonnée réduite) | |
| R60 | Exemple 9 : système homogène 4 × 5, ensemble infini de solutions | exemple | L3:p9 | IV.C | garder L3, Annexe B | |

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

## L1 p. 13
II Systèmes linéaires

Présentation de la méthode du pivot de Gauss
Considérons un système linéaire à n équations et p inconnues :
                
                
                   a1,1 x1 + a1,2 x2 + · · · + a1,j xj + · · · + a1,p xp = b1
                
                                                  ..
                
                
                                                   .
          (S) :     ai,1 x1 + ai,2 x2 + · · · + ai,j xj + · · · + ai,p xp = bi
                
                                                 ..
                
                
                
                                                  .
                
                    an,1 x1 + an,2 x2 + · · · + an,j xj + · · · + an,p xp = bn .
 • Si tous les coeﬃcients devant x1 sont nuls, alors l’inconnue x1 n’intervient pas
   dans l’écriture du système.
   On résout alors le système (S̃), qui a la même écriture que (S), mais que l’on voit
   comme un système à seulement p − 1 inconnues qui sont x2 , . . . , xp .
   Les solutions de (S) sont alors les p-listes :
          (x1 , x2 , . . . , xp )        avec     x1 ∈ IK et (x2 , . . . , xp ) solution de (S̃).

 • Si au moins l’un des coeﬃcients devant x1 est non nul, alors choisissons-en un,
   que l’on appelle pivot.
    ∗ En notant i0 l’indice de la ligne où se trouve le pivot choisi et en réalisant
      l’échange de lignes Li0 ↔ L1 , on obtient un système équivalent à (S) où le
      pivot choisi est le coeﬃcient devant x1 à la première ligne :

             
             
                  ã1,1 x1         +    ã1,2 x2   +      ···     ···        ···     ···       +    ã1,p xp   =     b̃1
             
                  ã2,1 x1         +      ···      ···    ···     ···        ···    ···        +    ã2,p xp   =     b̃2
                      ..                                                                                ..             ..
             
                       .                                                                                 .              .
             
                   ãn,1 x1         +      ···      ···    ···     ···        ···    ···        +    ãn,p xp   =     b̃n .

    ∗ On utilise alors la première ligne pour éliminer l’inconnue x1 dans les autres.
      Plus précisément, en réalisant les transvections suivantes (peu importe l’ordre) :
                                                                                    ãi,1
                                           ∀i ∈ [[2, n]] Li ← Li −                        L1 ,
                                                                                    ã1,1
       on obtient un système équivalent à (S) de la forme ci-dessous :
              
              
               â1,1 x1        +       â1,2 x2    +     ···     ···     ···       ···     +       â1,p xp    =   b̂1
              
              
              
                                       â2,2 x2    +     ···     ···     ···       ···     +       â2,p xp    =   b̂2
                                           ..                                                          ..           ..
              
                                            .                                                           .            .
              
              
              
                                        ân,2 x2    +     ···     ···     ···       ···     +       ân,p xp    =   b̂n .

    ∗ Dans le système obtenu, on voit apparaître :
       ⋆ une équation linéaire :
                  (E) : â1,1 x1            +       ···     ···         ···     ···         +       â1,p xp    =     b̂1 ;

                                                                                                                              675

## L1 p. 14
Chapitre 19. Calcul matriciel et systèmes linéaires

                ⋆ un système à p − 1 inconnues formé par les n − 1 dernières lignes :

                                           
                                           
                                            â2,2 x2     +     ···   ···   +   â2,p xp   =    b̂2
                                           
                                                  ..                                ..           ..
                                 (Ŝ) :            .                                 .            .
                                           
                                           
                                           
                                               ân,2 x2   +     ···   ···   +   ân,p xp   =    b̂n .



               La résolution du système (Ŝ) mène alors à la résolution du système (S). En
               eﬀet, une p-liste (x1 , . . . , xp ) est solution de (S) si, et seulement si, on a à la
               fois les deux propriétés suivantes :
                ⋆ (x2 , . . . , xp ) est solution de (Ŝ) ;
                ⋆ (x1 , . . . , xp ) est solution de (E).
               Plus précisément, comme â1,1 est non nul, à chaque solution (x2 , . . . , xp )
               de (Ŝ) correspond une unique solution de (S) qui est la p-liste suivante :
                                 (  1                                         )
                                            b̂1 − â1,2 x2 − · · · − â1,p xp , x2 , . . . , xp .       (∗)
                                   â1,1

               L’ensemble des solutions de (S) est donc l’ensemble des p-listes de la
               forme (∗), avec (x2 , . . . , xp ) solution de (S).

             ∗ Il s’agit désormais de résoudre le système (Ŝ) : pour ce faire, on peut itérer le
               processus précédent.



       Remarque    Dans certains cas, il peut se révéler plus eﬃcace de ne pas suivre scrupu-
       leusement la méthode du pivot de Gauss lors de la résolution d’un système linéaire,
       en raisonnant éventuellement par analyse-synthèse. C’est le cas dans l’exercice 19.1
Exo    de la page 694.
19.1




       III    Ensemble des matrices carrées
       1     Généralités

       Définition 11
        Dans Mn (IK), on appelle matrice identité, et l’on note In , la matrice :
                                                        
                                           1        (0)
                                       
                                  In =        ..        
                                                         .
                                                  .
                                                          (0)           1


       676

## L2 p. 3
#### Résolution d'un système linéaire : cas général

Le cas particulier des systèmes échelonnés est le plus important. En effet :

> **Théorème 5.4.— Algorithme du pivot de Gauss —.** Tout système de $n$ équations linéaires à $p$ inconnues est équivalent à un système échelonné.

> **Proposition 5.5.—** Tout système de $n$ équations linéaires à $p$ inconnues possède
> - **ou bien** une infinité de solutions ;
> - **ou bien** aucune solution ;
> - **ou bien** une unique solution.

#### Structure de l'ensemble des solutions d'un système linéaire

> **Proposition 5.6.— Structure de $\mathcal{S}_o$ —.** Soit $(S)$ un système de $n$ équations linéaires à $p$ inconnues. On note $\mathcal{S}_o$ l'ensemble des solutions du système homogène associé.
> - $(0,\dots,0)$ appartient à $\mathcal{S}_o$.
> - $\forall x=(x_1,\dots,x_p)\in\mathcal{S}_o,\ \forall y=(y_1,\dots,y_p)\in\mathcal{S}_o,\ x+y=(x_1+y_1,\dots,x_p+y_p)\in\mathcal{S}_o$.
> - $\forall x=(x_1,\dots,x_p)\in\mathcal{S}_o,\ \forall\lambda\in\mathbb{K},\ \lambda\cdot x=(\lambda x_1,\dots,\lambda x_p)\in\mathcal{S}_o$

> **Proposition 5.7.— Structure de $\mathcal{S}$ —.** Soit $(S)$ un système compatible de $n$ équations linéaires à $p$ inconnues. Soit $x^\circ=(x_1^\circ,\dots,x_p^\circ)\in\mathbb{K}^p$ une solution particulière de $(S)$. Notons $\mathcal{S}$ et $\mathcal{S}_o$ les ensembles des solutions de $(S)$ et du système homogène associé $(S_o)$. Alors
> $$\boxed{\forall x\in\mathbb{K}^p,\quad x\in\mathcal{S}\iff x-x^\circ\in\mathcal{S}_o}$$
> soit en d'autres termes $\mathcal{S}=x^\circ+\mathcal{S}_o$.

### Systèmes de Cramer

**Définition :** Un système de $n$ équations linéaires à $n$ inconnues possédant une unique solution est appelé un **système de Cramer**.

> **Proposition 5.8.—** Soit $(S)$ un système de $n$ équations à $n$ inconnues.
> $$(S)\text{ est de Cramer si et seulement si }(S)\text{ est équivalent à un système triangulaire à coefficients diagonaux tous non nuls.}$$

> **Théorème 5.9.—** Soit $(S)$ un système de $n$ équations linéaires à $n$ inconnues. Les assertions suivantes sont équivalentes :
> - $(S)$ possède une unique solution, c'est-à-dire $(S)$ est de Cramer.
> - $(S_o)$ possède une unique solution.

## L2 p. 6
#### L'algorithme de Gauss (pivot total)

Soit $(S)$ un système de $n$ équations à $p$ inconnues, à coefficients non tous nuls.
$$(S)\quad\begin{cases}a_{1,1}x_1+a_{1,2}x_2+\cdots+a_{1,p}x_p=b_1 & (L_1)\\ a_{2,1}x_1+a_{2,2}x_2+\cdots+a_{2,p}x_p=b_2 & (L_2)\\ \quad\vdots & \vdots\\ a_{n,1}x_1+a_{n,2}x_2+\cdots+a_{n,p}x_p=b_n & (L_n)\end{cases}$$
La méthode du pivot de Gauss permet dans tous les cas de ramener la résolution du système $(S)$ à celle d'un système échelonné $(E)$.

> **Méthode 5.3.— Comment échelonner un système d'équations linéaires.** Pour échelonner $(S)$ à l'aide de la méthode du pivot (total) de Gauss :
> 1. On commence par repérer un coefficient non nul, appelé **pivot**. Un tel pivot $(a_{i,j})$ existe par hypothèse.
> 2. Par échange de lignes et éventuellement permutation des inconnues, on *ramène* le pivot en première position. On a ainsi obtenu l'équivalence (avec $a_{1,1}^{(1)}\neq0$)
> $$(S)\iff\begin{cases}\mathbf{a_{1,1}^{(1)}}x_1+a_{1,2}^{(1)}x_2+\cdots+a_{1,p}^{(1)}x_p=b_1^{(1)} & (L_1)\\ \boxed{\begin{aligned}a_{2,1}^{(1)}x_1+a_{2,2}^{(1)}x_2+\cdots+a_{2,p}^{(1)}x_p&=b_2^{(1)}\\ \vdots\qquad&\ \ \vdots\\ a_{n,1}^{(1)}x_1+a_{n,2}^{(1)}x_2+\cdots+a_{n,p}^{(1)}x_p&=b_n^{(1)}\end{aligned}} & (S^{(1)})\end{cases}$$
> 3. On échelonne le système en **éliminant** l'inconnue $x_1$ du système $(S^{(1)})$ au moyen d'opérations élémentaires avec la ligne du pivot. Par exemple, on peut effectuer pour $i\in[\![2,n]\!]$ l'opération élémentaire $L_i\leftarrow L_i-\dfrac{a_{i_1}^{(1)}}{a_{1,1}^{(1)}}L_1$.
> On se ramène ainsi à un système du type :
> $$(S)\iff\begin{cases}\mathbf{a_{1,1}^{(1)}}x_1+a_{1,2}^{(1)}x_2+\cdots+a_{1,p}^{(1)}x_p=b_1^{(1)} & (L_1)\\ \boxed{\begin{aligned}a_{2,2}^{(2)}x_2+\cdots+a_{2,p}^{(2)}x_p&=b_2^{(2)}\\ \vdots\qquad&\ \ \vdots\\ a_{n,2}^{(2)}x_2+\cdots+a_{n,p}^{(2)}x_p&=b_n^{(2)}\end{aligned}} & (S^{(2)})\end{cases}$$
> 4. Deux cas se présentent :
>    - si le système $S^{(2)}$ a tous ses coefficients nuls, le système est échelonné ;
>    - sinon, on applique la procédure ci-dessus, à partir de 1, au système $(S^{(2)})$ et ainsi de suite…

(Sic : le texte écrit « $a_{i_1}^{(1)}$ » dans l'opération de l'étape 3, ce qui est probablement « $a_{i,1}^{(1)}$ » ; recopié tel quel.)

**En pratique :**
1. On n'effectue une permutation des inconnues que lorsque c'est indispensable.
2. Il peut être commode d'encadrer les pivots successifs (ils seront indiqués en gras ici).
3. On arrête l'algorithme de Gauss dès qu'apparaît une équation auxiliaire incompatible.

## L2 p. 7
> **Méthode 5.4.— Comment résoudre un système d'équations linéaires.** Des opérations élémentaires *évidentes* sur les lignes permettent-elles de trouver un système équivalent beaucoup plus simple ? Sinon, dans tous les cas, la résolution de $(S)$ s'effectue en deux étapes :
> 1. La **méthode du pivot de Gauss** (**méthode 5.3**) permet de se ramener par opérations élémentaires sur les lignes à un système échelonné, $(S)$.
> 2. On résout alors $(S)$ à l'aide de la **méthode 5.2**.

**Exemple :** on considère le système de 4 équations à 3 inconnues $(S)$ :
$$\begin{cases}x+2y-3z=4 & (L_1)\\ x+3y+z=11 & (L_2)\\ 2x+5y-4z=13 & (L_3)\\ 4x+11y=37 & (L_4)\end{cases}.$$
Résolvons $(S)$ à l'aide de la méthode du pivot de Gauss.

1. $$(S)\iff\begin{cases}x+2y-3z=4 & L_1\\ x+3y+z=11 & L_2\\ 2x+5y-4z=13 & L_3\\ 4x+11y=37 & L_4\end{cases}\iff\begin{cases}\mathbf{1}x+2y-3z=4\\ \mathbf{1}y+4z=7 & L_2\leftarrow L_2-L_1\\ y+2z=5 & L_3\leftarrow L_3-2L_1\\ 3y+12z=21 & L_4\leftarrow L_4-4L_1\end{cases}$$
$$\iff\begin{cases}\mathbf{1}x+2y-3z=4\\ \mathbf{1}y+4z=7\\ \mathbf{1}z=1 & L_3\leftarrow(1/2)(L_2-L_3)\\ 0=0 & L_4\leftarrow L_4-3L_2\end{cases}$$
2. Ainsi, $(S)$ est équivalent à un système échelonné compatible de rang 3. Par remontée, il vient :
$$(S)\iff\begin{cases}x+2y-3z=4\\ y+4z=7\\ z=1\end{cases}\iff\begin{cases}x=1\\ y=3\\ z=1\end{cases}$$
Par conséquent, $(S)$ admet pour unique solution le triplet $(1,3,1)$.

**Mise en œuvre : exercice 5.1, exercice 5.3.**

### Résoudre et discuter un système d'équations linéaires à paramètres

#### Lorsque les paramètres apparaissent au second membre

> **Méthode 5.5.— Comment résoudre un système à second membre paramétré.**
> 1. On applique à la lettre la **méthode 5.3** pour se ramener à un système échelonné.
> 2. Ensuite la **méthode 5.2** permet de guider la discussion.
>    - Si $r=n$, alors le système a une solution unique si $n=p$ ou une infinité de solutions si $n<p$. Ces solutions dépendent des valeurs des paramètres.
>    - Si $r<n$, il y a $n-r$ équations de compatibilités $b_{r+1}=0,\dots,b_n=0$. Comme les seconds membres $b_i$ dépendent des paramètres, il convient de discuter sur la valeur des paramètres. $(S)$ n'a de solutions que si les relations de compatibilité sont vérifiées, donc pour certaines valeurs des paramètres.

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

## L3 p. 9
SYSTÈMES LINÉAIRES                                                           3. RÉSOLUTION PAR LA MÉTHODE DU PIVOT DE GAUSS   9

On fait apparaître des 0 sur la deuxième colonne (en utilisant le pivot de la deuxième ligne) :
                                   
                                    x1            −4x 4 = −2            L1 ←L1 +2L2
                                          x2       −3x 4 = 3
                                               x 3 +5x 4 = 4
                                   

Le système est sous forme échelonnée réduite.

Partie C. Solutions. Le système est maintenant très simple à résoudre. En choisissant x 4 comme variable libre, on
peut exprimer x 1 , x 2 , x 3 en fonction de x 4 :
                                     x 1 = 4x 4 − 2,       x 2 = 3x 4 + 3,   x 3 = −5x 4 + 4.
Ce qui permet d’obtenir toutes les solutions du système :
                                        
                                  S = { (4x4 − 2, 3x4 + 3, −5x4 + 4, x4) | x4 ∈ R }.


3.4. Systèmes homogènes
Le fait que l’on puisse toujours se ramener à un système échelonné réduit implique le résultat suivant :
   Théorème 2.
   Tout système homogène d’équations linéaires dont le nombre d’inconnues est strictement plus grand que le nombre
   d’équations a une infinité de solutions.

Exemple 9.
Considérons le système homogène
                          
                          
                            3x 1         +    3x 2    −     2x 3                 −    x5         =   0
                             −x 1         −     x2     +      x3     +   3x 4     +    x5         =   0
                          
                          
                            2x 1         +    2x 2    −      x3     +   2x 4     +   2x 5        =   0
                                                              x3     +   8x 4     +   4x 5        =   0.
                          

Sa forme échelonnée réduite est
                                     
                                      x1      +      x2                 +   13x 5    =      0
                                                            x3           +   20x 5    =      0
                                                                    x4   −    2x 5    =      0.
                                     
On pose comme variables libres x 2 et x 5 pour avoir
                                   x 1 = −x 2 − 13x 5 ,          x 3 = −20x 5 ,       x 4 = 2x 5 ,
et l’ensemble des solutions :
                                     
                                  S = { (−x2 − 13x5, x2, −20x5, 2x5, x5) | x2, x5 ∈ R }
qui est bien infini.
  Mini-exercices.
   1. Écrire un système linéaire à 4 équations et 5 inconnues qui soit échelonné mais pas réduit. Idem avec échelonné,
      non réduit, dont tous les coefficients sont 0 ou +1. Idem avec échelonné et réduit.
   2. Résoudre les systèmes échelonnés suivants :
      (a) { 2x1 − x2 + x4 = 1 ; x2 + x3 − 2x4 = 3 ; 2x3 + x4 = 4 ; x4 = −2 }
      (b) { x1 + x2 + x4 = 0 ; x2 + x3 = 0 ; 2x3 + x4 = 0 }
      (c) { x1 + 2x2 + x4 = 0 ; 2x3 − 3x4 = 0 }
   3. Si l’on passe d’un système (S) par une des trois opérations élémentaires à un système (S′), alors quelle opération
      permet de passer de (S′) à (S) ?

## L3 p. 10
SYSTÈMES LINÉAIRES                                              3. RÉSOLUTION PAR LA MÉTHODE DU PIVOT DE GAUSS   10

  4. Résoudre les systèmes linéaires suivants par la méthode du pivot de Gauss :
                                           
                                            2x + y + z = 3
                                               x − y + 3z = 8
                                               x + 2 y − z = −3
                                           
                                   
                                    2x 1 + 4x 2 − 6x 3 − 2x 4 = 2
                                       3x 1 + 6x 2 − 7x 3 + 4x 4 = 2
                                       5x 1 + 10x 2 − 11x 3 + 6x 4 = 3
                                   

  5. Résoudre le système suivant, selon les valeurs de a, b ∈ R :
                                              
                                               x + y −z            =   a
                                                 −x          +2z    =   b
                                                       2 y +2z      =   4
                                              




Auteurs du chapitre
 • D’après un cours de Eva Bayer-Fluckiger, Philippe Chabloz, Lara Thomas de l’École Polytechnique Fédérale de
   Lausanne,
 • et un cours de Sophie Chemla de l’université Pierre et Marie Curie, reprenant des parties d’un cours de H. Ledret
   et d’une équipe de l’université de Bordeaux animée par J. Queyrut,
 • mixés et révisés par Arnaud Bodin, relu par Vianney Combet.
