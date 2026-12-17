# Partie VI : lignes du tableau

| R227 | Définition : application n-linéaire (bilinéaire, trilinéaire), forme n-linéaire | définition | L6:p2 | VI.A.1 | HP (hors programme PTSI et PT) ; garder L6 | |
| R228 | Exemples d'applications bilinéaires : produit scalaire, produit vectoriel, (λ,x) ↦ λx, produit dans une algèbre, produit matriciel, composition | exemple | L6:p2 | VI.A.1 | HP (hors programme PTSI et PT) ; garder L6 | |
| R229 | Définition : forme multilinéaire alternée (nulle sur toute famille dont deux vecteurs sont égaux) | définition | L6:p2 | VI.A.2 | HP (hors programme PTSI et PT) ; garder L6 | |
| R230 | Théorème : une forme n-linéaire alternée est nulle sur toute famille liée, inchangée par ajout d'une combinaison linéaire des autres variables, antisymétrique | théorème | L6:p2 | VI.A.2 | HP (hors programme PTSI et PT) ; garder L6 ; preuve L6 p2 | |
| R231 | Calcul : f(x1, ..., xn) = somme sur σ de produit des a_{σ(i),i} fois f(e_{σ(1)}, ..., e_{σ(n)}) ; exemples pour n = 4 | remarque | L6:p3 | VI.A.2 | HP (hors programme PTSI et PT) ; garder L6 | |
| R232 | Remarque : le déterminant est la seule forme multilinéaire alternée valant 1 en In ; les autres en sont des multiples scalaires | remarque | L5:p5 | VI.A.2 | HP (hors programme PTSI et PT) ; garder L5 | |
| R233 | Théorème : toute forme n-linéaire alternée f vérifie f = f(B) det_B ; les formes n-linéaires alternées forment une droite vectorielle | théorème | L6:p5 | VI.A.2 | HP (hors programme PTSI et PT) ; garder L6 ; preuve L6 p5 | |
| R234 | Théorème : det_B est l'unique forme n-linéaire alternée sur E valant 1 en B ; les formes n-linéaires alternées sont proportionnelles | théorème | L7:p3 | VI.A.2 | HP (hors programme PTSI et PT) ; garder L7 (forme voisine de la ligne précédente, non fusionnée) | |
| R235 | Théorème : S_n est engendré par les transpositions ; décomposition non unique, parité du nombre de transpositions invariante | théorème | L6:p3,L7:p2 | VI.B.1 | HP (hors programme PTSI et PT : groupe symétrique) ; mixte ; preuve L6 p3 | |
| R236 | Exemple : décomposition d'une permutation de S5 en produit de transpositions | exemple | L7:p2 | VI.B.1 | HP (hors programme PTSI et PT) ; garder L7 | |
| R237 | Définition-théorème : signature ε, unique morphisme de S_n dans {±1} valant -1 sur les transpositions ; permutations paires et impaires | définition | L6:p3-4 | VI.B.1 | HP (hors programme PTSI et PT) ; garder L6 ; preuve L6 p4 | |
| R238 | Définition : ε(σ) = 1 si le nombre de transpositions d'une décomposition est pair, -1 sinon ; ε est un morphisme de groupes | définition | L7:p2 | VI.B.1 | HP (hors programme PTSI et PT) ; garder L7 (définition différente de la ligne précédente, non fusionnée) | |
| R239 | Théorème : la signature d'un p-cycle est (-1)^{p-1} ; exemple | théorème | L6:p4 | VI.B.1 | HP (hors programme PTSI et PT) ; garder L6 ; preuve L6 p4 | |
| R240 | Théorème : pour une forme n-linéaire alternée f et σ ∈ S_n, f(x_{σ(1)}, ..., x_{σ(n)}) = ε(σ) f(x1, ..., xn) | théorème | L6:p4 | VI.B.1 | HP (hors programme PTSI et PT) ; garder L6 ; preuve L6 p4 | |
| R241 | Définition-théorème : det_B(X) = somme sur σ ∈ S_n de ε(σ) produit des a_{σ(i),i} ; det_B est n-linéaire alternée et det_B(B) = 1 | définition | L6:p5,L7:p3 | VI.B.2 | HP (hors programme PTSI et PT) ; mixte ; preuve L6 p5 (caractéristique différente de 2) | |
| R242 | Définition : det(A) = somme sur σ de ε(σ) produit des a_{σ(i),i}, déterminant des colonnes dans la base canonique ; det(A) est un polynôme en les coefficients | définition | L6:p7,L7:p3 | VI.B.2 | HP (hors programme PTSI et PT) ; mixte | |
| R243 | Remarque : par invariance par transposition, on peut remplacer a_{σ(i),i} par a_{i,σ(i)} dans la formule | remarque | L6:p7 | VI.B.2 | HP (hors programme PTSI et PT) ; garder L6 | |
| R244 | Théorème : existence du déterminant par récurrence (det((a)) = a ; formule de développement suivant une ligne i) | théorème | L5:p7-9 | VI.B.3 | HP (démonstration de l'existence pour n ⩾ 4 hors programme PTSI et PT) ; garder L5 ; preuve L5 p8-9 (ERREURS, voir signalements) | |
| R245 | Remarque : par unicité, le résultat ne dépend pas de la ligne choisie | remarque | L5:p9 | VI.B.3 | HP (hors programme PTSI et PT) ; garder L5 | |
| R246 | Théorème : formule de changement de base det_B(X) = det_B(B') det_{B'}(X) | théorème | L6:p6,L7:p3 | VI.C.1 | HP (le programme déclare cette formule hors programme PTSI et PT) ; fusion ; preuve L6 p6 | |
| R247 | Propriété : si X est une base, det_X(B) = 1/det_B(X) | propriété | L6:p6,L7:p3 | VI.C.1 | HP (hors programme PTSI et PT) ; fusion ; preuve L6 p6 | |
| R248 | Remarque : det_B et det_{B'} sont proportionnelles | remarque | L7:p3 | VI.C.1 | HP (hors programme PTSI et PT) ; garder L7 | |
| R249 | Définition-théorème : orientation d'un R-espace vectoriel (B' a la même orientation que B si det_B(B') > 0 ; relation d'équivalence à deux classes ; bases directes et indirectes ; orientation canonique de R^n) | définition | L6:p6,L7:p3 | VI.C.2 | HP (hors programme PTSI et PT ; en PT, l'orientation n'est au programme que pour les plans et espaces euclidiens, section Isométries, sans cette définition générale) ; mixte ; preuve L6 p6 | |
| R250 | Définition : comatrice Com(A), matrice des cofacteurs | définition | L5:p15,L6:p10,L7:p5 | VI.D.1 | HP (le programme déclare la comatrice hors programme PTSI et PT) ; fusion | |
| R251 | Théorème : formule d'inversion A Com(A)^T = Com(A)^T A = det(A) In ; si A est inversible, A^{-1} = Com(A)^T / det(A) | théorème | L6:p11,L7:p6 | VI.D.1 | HP (hors programme PTSI et PT) ; fusion ; preuve L6 p11 | |
| R252 | Théorème : si A est inversible, A^{-1} = (1/det A) C^T où C est la comatrice | théorème | L5:p15 | VI.D.1 | HP (hors programme PTSI et PT) ; garder L5 ; preuve par le lemme suivant | |
| R253 | Lemme : pour toute matrice A, A C^T = (det A) In, soit somme sur k de a_{i,k} C_{j,k} = det A si i = j, 0 sinon | lemme | L5:p15 | VI.D.1 | HP (hors programme PTSI et PT) ; garder L5 ; preuve L5 p15 | |
| R254 | Exemple 8 : inverse d'une matrice 3 x 3 par la comatrice | exemple | L5:p15 | VI.D.1 | HP (hors programme PTSI et PT) ; garder L5 | |
| R255 | Exemple : comatrice d'une matrice 3 x 3 (à vérifier de tête) | exemple | L6:p10 | VI.D.1 | HP (hors programme PTSI et PT) ; garder L6 | |
| R256 | Mise en garde : la formule d'inversion n'est pas faite pour inverser une matrice concrète (coût) ; rôle surtout théorique | mise en garde | L6:p11,L7:p6 | VI.D.1 | HP (hors programme PTSI et PT) ; fusion | |
| R257 | Théorème (règle de Cramer) : si det A ≠ 0, l'unique solution de AX = B est x_j = det A_j / det A, A_j obtenue en remplaçant la j-ème colonne de A par B | théorème | L5:p16-17 | VI.D.2 | HP (le programme déclare les formules de Cramer hors programme PTSI et PT) ; garder L5 ; preuve L5 p16-17 | |
| R258 | Exemple 9 : résolution d'un système 3 x 3 par la règle de Cramer | exemple | L5:p17 | VI.D.2 | HP (hors programme PTSI et PT) ; garder L5 | |
| R259 | Remarque : la méthode de Cramer n'est pas la plus efficace, mais elle est utile pour les systèmes à paramètres | remarque | L5:p17 | VI.D.2 | HP (hors programme PTSI et PT) ; garder L5 | |
| R260 | Définition : mineur d'ordre k d'une matrice de M_{n,p}(K) (déterminant d'une matrice carrée de taille k extraite) | définition | L5:p18 | VI.E.1 | HP (hors programme PTSI et PT) ; garder L5 | |
| R261 | Exemple 11 : mineurs d'ordre 1, 2, 3 d'une matrice 3 x 4 | exemple | L5:p18 | VI.E.1 | HP (hors programme PTSI et PT) ; garder L5 | |
| R262 | Définition (rappel) : rang d'une matrice, dimension de l'espace engendré par les colonnes | définition | L5:p18 | VI.E.2 | garder L5 (rappel, au programme PTSI) | |
| R263 | Théorème : le rang de A est le plus grand entier r tel qu'il existe un mineur d'ordre r non nul | théorème | L5:p18-20 | VI.E.2 | HP (hors programme PTSI et PT) ; garder L5 ; preuve en L5 p19-20 | |
| R264 | Exemple 12 : rang d'une matrice 3 x 4 selon un paramètre α | exemple | L5:p19 | VI.E.2 | HP (hors programme PTSI et PT) ; garder L5 | |
| R265 | Proposition : le rang de A est égal au rang de A^T | proposition | L5:p19 | VI.E.2 | garder L5 (énoncé au programme PTSI, section Matrices, où il est admis) ; preuve par les mineurs HP | |
| R266 | Théorème : p vecteurs (p ⩽ n) forment une famille libre si et seulement s'il existe un mineur d'ordre p non nul de leur matrice | théorème | L5:p19-20 | VI.E.2 | HP (hors programme PTSI et PT) ; garder L5 ; preuve L5 p19-20 ; ERREUR d'indice (voir signalements) | |
| R267 | Remarque : déterminants de matrices à coefficients dans K(X) ou K[X] (fraction rationnelle, polynôme) | remarque | L6:p11 | VI.F.1 | HP (hors programme PTSI et PT) ; garder L6 | |
| R268 | Théorème : polynôme caractéristique χ_A = det(X In - A), unitaire de degré n, ses racines sont les valeurs propres, invariant par similitude ; usage pour les éléments propres | théorème | L6:p11 | VI.F.2 | HP (hors programme PTSI ; au programme PT, section Réduction) ; garder L6 ; preuve L6 p11 | |
| R269 | Exemple : χ_J = X^{n-1}(X - n) pour la matrice J dont tous les coefficients valent 1 ; sp(J) = {0, n} | exemple | L6:p12 | VI.F.2 | HP (hors programme PTSI ; au programme PT) ; garder L6 | |
| R270 | Théorème : polynôme caractéristique χ_f d'un endomorphisme (indépendant de la base), unitaire de degré n, racines = valeurs propres | théorème | L6:p13 | VI.F.2 | HP (hors programme PTSI ; au programme PT, section Réduction) ; garder L6 ; preuve L6 p13 | |
| R271 | Exercice 2 : polynôme caractéristique d'une matrice compagnon | exemple | L7:p6 | VI.F.2 | HP (hors programme PTSI ; au programme PT) ; garder L7 ; sans correction | |

# Passages sources

## L5 p. 5
DÉTERMINANTS                                                                                             2. DÉFINITION DU DÉTERMINANT   5

Avec cette notation, la propriété (i) de linéarité par rapport à la colonne j s’écrit : pour tout λ, µ ∈ K, det(C1 , . . . , λC j +
µC j0 , . . . , Cn ) = λ det(C1 , . . . , C j , . . . , Cn ) + µ det(C1 , . . . , C j0 , . . . , Cn ), soit

                             a11     ···   λa1 j + µa10 j   ···      a1n
                               ..                ..                   ..
                                .                 .                    .
                             ai1     ···   λai j + µai0 j   ···      ain
                              ..                  ..                   ..
                               .                   .                    .
                             an1     ···   λan j + µan0 j   ···      ann

                                        a11    ···   a1 j   ···      a1n     a11    ···    a10 j   ···    a1n
                                         ..            ..              ..     ..            ..             ..
                                          .             .               .      .             .              .
                                    = λ ai1    ···   ai j   ···      ain + µ ai1    ···    ai0 j   ···    ain .
                                          ..          ..              ..       ..            ..             ..
                                           .           .               .        .             .              .
                                        an1    ···   an j   ···      ann     an1    ···    an0 j   ···    ann

Exemple 2.

                                        6    5                4        6        1          4
                                        7 −10                −3 = 5 × 7         −2        −3
                                       12 25                 −1       12        5         −1
Car la seconde colonne est un multiple de 5.


                                    3 2               4−3   3            2     4   3      2        3
                                    7 −5              3−2 = 7            −5    3 − 7      −5       2
                                    9 2              10 − 4 9            2    10   9      2        4
Par linéarité sur la troisième colonne.
Remarque.
 • Une application de Mn (K) dans K qui satisfait la propriété (i) est appelée forme multilinéaire.
 • Si elle satisfait (ii), on dit qu’elle est alternée.
Le déterminant est donc la seule forme multilinéaire alternée qui prend comme valeur 1 sur la matrice I n . Les autres
formes multilinéaires alternées sont les multiples scalaires du déterminant. On verra plus loin comment on peut
calculer en pratique les déterminants.


2.2. Premières propriétés
Nous connaissons déjà le déterminant de deux matrices :
 • le déterminant de la matrice nulle 0n vaut 0 (par la propriété (ii)),
 • le déterminant de la matrice identité I n vaut 1 (par la propriété (iii)).

Donnons maintenant quelques propriétés importantes du déterminant : comment se comporte le déterminant face
aux opérations élémentaires sur les colonnes ?
   Proposition 3.
   Soit A ∈ Mn (K) une matrice ayant les colonnes C1 , C2 , . . . , Cn . On note A0 la matrice obtenue par une des opérations
   élémentaires sur les colonnes, qui sont :
    1. Ci ← λCi avec λ 6= 0 : A0 est obtenue en multipliant une colonne de A par un scalaire non nul. Alors det A0 = λ det A.
    2. Ci ← Ci + λC j avec λ ∈ K (et j = 6 i) : A0 est obtenue en ajoutant à une colonne de A un multiple d’une autre
       colonne de A. Alors det A = det A.
                                0


    3. Ci ↔ C j : A0 est obtenue en échangeant deux colonnes distinctes de A. Alors det A0 = − det A .
                                                   Pn
Plus généralement pour (2) : l’opération Ci ← Ci + j=1 λ j C j d’ajouter une combinaison linéaire des autres colonnes
                                                                  j6=i
conserve le déterminant.
Attention ! Échanger deux colonnes change le signe du déterminant.

## L5 p. 7
DÉTERMINANTS                                                                                            2. DÉFINITION DU DÉTERMINANT   7

Démonstration. On traite le cas des matrices triangulaires supérieures (le cas des matrices triangulaires inférieures
est identique). Soit donc
                                                                         
                                                 a11 a12 a13 · · · a1n
                                                0 a22 a23 · · · a2n 
                                                                         
                                           A= 0
                                                      0 a33 · · · a3n   .
                                                .     ..    .. ..     .. 
                                                ..     .     .    .    . 
                                                  0    0     0 · · · ann
La façon de procéder utilise l’algorithme du pivot de Gauss (sur les colonnes, alors qu’il est en général défini sur les
lignes). Par linéarité par rapport à la première colonne, on a
                                                            1      a12        a13     ···      a1n
                                                            0      a22        a23     ···      a2n
                                                det A = a11 0       0         a33     ···      a3n .
                                                            ..      ..         ..     ..        ..
                                                             .       .          .        .       .
                                                            0       0          0      ···      ann
On soustrait maintenant de chaque colonne C j , pour j ⩾ 2, la colonne C1 multipliée par −a1 j . C’est l’opération
élémentaire C j ← C j − a1 j C1 . Ceci ne modifie pas le déterminant d’après la section précédente. Il vient donc
                                                            1       0          0      ···       0
                                                            0      a22        a23     ···      a2n
                                                det A = a11 0       0         a33     ···      a3n .
                                                            ..      ..         ..     ..        ..
                                                             .       .          .        .       .
                                                            0       0          0      ···      ann
Par linéarité par rapport à la deuxième colonne, on en déduit
                                                               1         0       0      ···      0
                                                               0         1      a23     ···     a2n
                                             det A = a11 · a22 0         0      a33     ···     a3n ,
                                                               ..        ..      ..     ..       ..
                                                                .         .       .        .      .
                                                               0         0       0      ···     ann
et l’on continue ainsi jusqu’à avoir parcouru toutes les colonnes de la matrice. Au bout de n étapes, on a obtenu
                                                         1    0    0     ···        0
                                                         0    1    0     ···        0
                       det A = a11 · a22 · a33 · · · ann 0    0    1     ···        0 = a · a · a · · · a · det I ,
                                                                                         11  22  33      nn      n
                                                         ..   ..   ..    ..         ..
                                                          .    .    .       .        .
                                                         0    0    0     ···        1
d’où le résultat, car det I n = 1, par (iii).


2.4. Démonstration de l’existence du déterminant
La démonstration du théorème d’existence du déterminant, exposée ci-dessous, est ardue et pourra être gardée pour
une seconde lecture. Par ailleurs, l’unicité du déterminant, plus difficile, est admise.
Pour démontrer l’existence d’une application satisfaisant aux conditions (i), (ii), (iii) du théorème-définition 1, on
donne une formule qui, de plus, nous offre une autre méthode de calcul pratique du déterminant d’une matrice, et
on vérifie que les propriétés caractéristiques des déterminants sont satisfaites. On retrouvera cette formule, dite de
développement par rapport à une ligne, en section 4.2.
Notation. Soit A ∈ Mn (K) une matrice carrée de taille n× n. Il est évident que si l’on supprime une ligne et une colonne
dans A, la matrice obtenue a n − 1 lignes et n − 1 colonnes. On note Ai, j ou Ai j la matrice obtenue en supprimant la
i-ème ligne et la j-ème colonne de A. Le théorème d’existence peut s’énoncer de la façon suivante :
   Théorème 2 (Existence du déterminant).
   Les formules suivantes définissent par récurrence, pour n ⩾ 1, une application de Mn (K) dans K qui satisfait aux
   propriétés (i), (ii), (iii) caractérisant le déterminant :
    • Déterminant d’une matrice 1 × 1. Si a ∈ K et A = (a), det A = a.

## L5 p. 8
DÉTERMINANTS                                                                                                                 2. DÉFINITION DU DÉTERMINANT   8

    • Formule de récurrence. Si A = (ai, j ) est une matrice carrée de taille n × n, alors pour tout i fixé
                                det A = (−1)i+1 ai,1 det Ai,1 + (−1)i+2 ai,2 det Ai,2 + · · · + (−1)i+n ai,n det Ai,n .


Démonstration. La preuve se fait par récurrence sur l’ordre des matrices.
Initialisation. Dans le cas n = 1, il est évident que toutes les propriétés souhaitées sont satisfaites.

Hérédité. Supposons maintenant que l’application det : Mn−1 (K) → K soit définie et satisfasse les propriétés (i), (ii)
et (iii). Pour faciliter l’exposition, la preuve va être faite pour i = n. Soit A = (ai, j ) notée aussi A = (C1 · · · Cn ) où
       a1, j                                                     a1, j 
C j = ..  .     est la j-ème colonne de A. On notera aussi C̄ j =    ..     la colonne à (n − 1) éléments, égale à C j privée
                                                                      .
        an, j                                                                             an−1, j
de son dernier coefficient.
 • Propriété (i).
   Il s’agit de vérifier que l’application
                         A 7→ det A = (−1)n+1 an,1 det An,1 + (−1)n+2 an,2 det An,2 + · · · + (−1)n+n an,n det An,n
   est linéaire par rapport à chaque colonne. Nous allons le prouver pour la dernière colonne, c’est-à-dire que :
                         det(C1 , . . . , Cn−1 , λCn0 + µCn00 ) = λ det(C1 , . . . , Cn−1 , Cn0 ) + µ det(C1 , . . . , Cn−1 , Cn00 ) .
   Notons A, A0 , A00 les matrices (C1 · · · Cn−1 · · · λCn0 + µCn00 ), (C1 · · · Cn−1 · · · Cn0 ) et (C1 · · · Cn−1 · · · Cn00 ), et An, j , A0n, j , A00n, j
   les sous-matrices extraites en enlevant n-ème ligne et la j-ème colonne. En comparant les différentes matrices,
                              j = an, j = an, j si j < n tandis que an,n = λan,n + µan,n . Similairement, An,n = An,n = An,n =
                            0      00                                              0            00                           0         00
   on constate que an,
   (C̄1 · · · C̄n−1 ) puisque la n-ème colonne est enlevée. Par contre, pour j < n, An, j , A0n, j , A00n, j ont leurs (n − 2) premières
   colonnes identiques, et diffèrent par la dernière. Comme ce sont des déterminants de taille n − 1, on peut utiliser
   l’hypothèse de récurrence :
                                          det An, j       =   det(C̄1 , . . . , C̄ j−1 , C̄ j+1 , . . . , C̄n−1 , λC̄n0 + µC̄n00 )
                                                          =   λ det(C̄1 , . . . , C̄ j−1 , C̄ j+1 , . . . , C̄n−1 , C̄n0 )
                                                                 +µ det(C̄1 , . . . , C̄ j−1 , C̄ j+1 , . . . , C̄n−1 , C̄n00 )
                                                          =   λ det A0n, j + µ det A00n, j
   Finalement, en mettant de côté dans la somme le n-ème terme :
                             det A    =     (−1)n+1 an,1 det An,1 + (−1)n+2 an,2 det A1,2 + · · · + (−1)n+n an,n det An,n
                                             n−1                         
                                             X
                                      =           (−1)n+ j an, j det An, j + (−1)2n an,n det An,n
                                              j=1
                                             n−1                                               
                                             X
                                      =           (−1)n+ j an, j (λ det A0n, j + µ det A00n, j ) + (−1)2n (λan,n
                                                                                                             0
                                                                                                                 + µan,n
                                                                                                                     00
                                                                                                                         ) det An,n
                                              j=1
                                              n
                                              X                               n
                                                                              X
                                      =     λ   (−1)n+ j an,
                                                          0
                                                             j
                                                               det A0
                                                                     n, j
                                                                          + µ   (−1)n+ j an,
                                                                                          00
                                                                                             j
                                                                                               det A00n, j
                                               j=1                                  j=1

                                      =     λ det A + µ det A
                                                      0           00


    La démonstration est similaire pour les autres colonnes (on peut aussi utiliser la propriété (ii) ci-dessous).
 • Propriété (ii).
   Supposons que C r = Cs pour r < s. Si k est différent de r et de s, la matrice An,k possède encore deux colonnes
   identiques C̄ r et C̄s . Par hypothèse de récurrence, det An,k = 0. Par conséquent,
                                                      det A = (−1)n+r det An,r + (−1)n+s det An,s
   Or An,r et An,s possèdent toutes les deux les mêmes colonnes : An,r = (C̄1 · · · C̄ r−1 C̄ r+1 · · · C̄s · · · C̄n ) et An,s =
   (C̄1 · · · C̄ r · · · C̄s−1 C̄s+1 · · · C̄n ), car C̄ r = C̄s . Pour passer de An,s à An,r , il faut faire s − r − 1 échanges de colonnes
   C̄ j ↔ C̄ j+1 successifs, qui par hypothèse de récurrence changent le signe par (−1)s−r−1 : det An,s = (−1)s−r−1 det An,r .
   On conclut immédiatement que
                                                                                          
                                                        det A = (−1)n+r + (−1)n+2s−r−1 det An,r = 0 .
 • Propriété (iii). Si l’on considère pour A la matrice identité I n , ses coefficients ai, j sont tels que :
                                                                       i = j =⇒ ai, j = 1
                                                                       i 6= j =⇒ ai, j = 0.

## L5 p. 9
DÉTERMINANTS                                                                                 3. PROPRIÉTÉS DU DÉTERMINANT       9

   Donc det I n = (−1)n+n det An,n . Or, la matrice An,n obtenue à partir de la matrice identité en supprimant la dernière
   ligne et la dernière colonne est la matrice identité de taille (n − 1) × (n − 1). Par hypothèse de récurrence, on a
   det I n−1 = 1. On en déduit det I n = 1.
Conclusion. Le principe de récurrence termine la preuve du théorème d’existence du déterminant.

Remarque.
La définition donnée ci-dessus suppose le choix d’un indice i de ligne (i = n dans la démonstration) et peut paraître
arbitraire. Alors se pose naturellement la question : que se passe-t-il si l’on prend une autre valeur de i ? L’unicité du
déterminant d’une matrice permet de répondre : quelle que soit la ligne choisie, le résultat est le même.

  Mini-exercices.
  1. En utilisant la linéarité du déterminant, calculer det (−I n ).
  2. Pour A ∈ Mn (K), calculer det(λA) en fonction de det A.
  3. Montrer que le déterminant reste invariant par l’opération Ci ← Ci +             j=1..n λ j C j (on ajoute à une colonne de A
                                                                                  P
                                                                                       j6=i
      une combinaison linéaire des autres colonnes de A).



3. Propriétés du déterminant
Nous allons voir trois propriétés importantes du déterminant : le déterminant d’un produit de matrices, le déterminant
de l’inverse d’une matrice, le déterminant de la transposée d’une matrice. Pour prouver ces propriétés, nous aurons
besoin des matrices élémentaires.


3.1. Déterminant et matrices élémentaires
Pour chacune des opérations élémentaires sur les colonnes d’une matrice A, on associe une matrice élémentaire E,
telle que la matrice obtenue par l’opération élémentaire sur A soit A0 = A × E.
1. Ci ← λCi avec λ =   6 0 : ECi ←λCi = diag(1, . . . , 1, λ, 1, . . . , 1) est la matrice diagonale ne comportant que des 1, sauf
   en position (i, i) ;
2. Ci ← Ci + λC j avec λ ∈ K (et j 6= i) : ECi ←Ci +λC j est comme la matrice identité, sauf en position ( j, i) où son
   coefficient vaut λ ;
3. Ci ↔ C j : ECi ↔C j est comme la matrice identité, sauf que ses coefficients (i, i) et ( j, j) s’annulent, tandis que les
   coefficients (i, j) et ( j, i) valent 1.
                                          1                                    1                         
                                                                                    .
                                             .
                                           ..                                    ..                       
                                                                                      1
                                                                    
                                                           λ
                                               1
                                                                                                           
                                                                                        0          1
                                                                                                         
                                                 ..                                       1
                                                                                                         
                                          
                          ECi ←Ci +λC j =          .               
                                                                                            .
                                                                     ECi ↔C j = 
                                                                                                           
                                                                                            ..
                                                      .
                                                                                                            
                                                       ..                                     1
                                                                                                            
                                                                                        1          0
                                                                                                           
                                                          1        
                                                                                                     1
                                                                                                           
                                                             ..
                                                                                                         
                                                                .                                      ..
                                                                  1                                       .
                                                                                                         1

Nous allons détailler le cas de chaque opération et son effet sur le déterminant :
   Proposition 5.
   1. det ECi ←λCi = λ
   2. det ECi ←Ci +λC j = +1
   3. det ECi ↔C j = −1
   4. Si E est une des matrices élémentaires ci-dessus, det (A × E) = det A × det E

Démonstration. Nous utilisons les propositions 3 et 4.
1. La matrice ECi ←λCi est une matrice diagonale, tous les éléments diagonaux valent 1, sauf un qui vaut λ. Donc son
   déterminant vaut λ.

## L5 p. 15
DÉTERMINANTS                                                                                   4. CALCULS DE DÉTERMINANTS   15


4.4. Inverse d’une matrice
Soit A ∈ Mn (K) une matrice carrée.
Nous lui associons la matrice C des cofacteurs, appelée comatrice, et notée Com(A) :
                                                                          
                                                       C11 C12 · · · C1n
                                                      C21 C22 · · · C2n 
                                       C = (Ci j ) =  .
                                                                          
                                                            ..          .. 
                                                      ..    .           . 
                                                       Cn1 Cn2 · · · Cnn

   Théorème 5.
   Soient A une matrice inversible, et C sa comatrice. On a alors

                                                                     1
                                                            A−1 =         CT
                                                                    det A

Exemple8.             
            1 1 0
Soit A =  0 1 1 . Le calcul donne que det A = 2. La comatrice C s’obtient en calculant 9 déterminants 2 × 2
            1 0 1
(sans oublier les signes +/−). On trouve :
                                                                                    
                            1    1 −1                                      1 −1 1
                                                          1           1
                      C = −1 1        1  et donc A−1 =       · CT =  1       1 −1
                                                         det A        2
                            1 −1 1                                        −1 1       1
La démonstration se déduit directement du lemme suivant.
   Lemme 1.
   Soit A une matrice (inversible ou pas) et C sa comatrice. Alors AC T = (det A)I n , autrement dit
                                                               det A si i = j
                                              X              
                                                  aik C jk =
                                                               0     sinon
                                                   k


Démonstration. Le terme de position (i, j) dans AC T est k aik C jk , et donc si i = j, le résultat découle de la formule
                                                             P

de développement par rapport à la ligne i.
Pour le cas i 6= j, imaginons que l’on remplace A par une matrice A0 = (ai0 j ) identique, si ce n’est que la ligne L j est
remplacée par la ligne L i , autrement dit a0jk = aik pour tout k. De plus, comme A0 possède deux lignes identiques, son
déterminant est nul. On appelle C 0 la comatrice de A0 , et la formule de développement pour la ligne j de A0 donne
                                                         X               X
                                           0 = det A0 =      a0jk C jk
                                                                    0
                                                                       =         0
                                                                           aik C jk
                                                              k            k

Or, C jk se calcule à partir de la matrice extraite A jk , qui ne contient que les éléments de A0 sur les lignes différentes de
      0                                              0

j et colonnes différents de k. Mais sur les lignes différentes de j, A0 est identique à A, donc C jk 0
                                                                                                        = C jk . On conclut que
  k aik C jk = 0.
P

Finalement,                                                                   
                                                  det A      0      ...   0
                                                                         ..   
                                                    0     det A           .   
                                      AC = 
                                         T
                                                     ..
                                                                                = det A · I
                                                                  ..          
                                                     .               .    0 
                                                     0      ...     0 det A
et en particulier, si det A 6= 0, c’est-à-dire si A est inversible, alors on a
                                                                  1
                                                          A−1 =         CT .
                                                                 det A


  Mini-exercices.
                                                          
                  2       0   −2            t          0   t
   1. Soient A = 0       1   −1 et B =  0           t   0. Calculer les matrices extraites, les mineurs d’ordre 2 et les
                  2       0    0           −t          0   t

## L5 p. 16
DÉTERMINANTS                                                                                        5. APPLICATIONS DES DÉTERMINANTS   16

      cofacteurs de chacune des matrices A et B. En déduire le déterminant de A et de B. En déduire l’inverse de A et
      de B lorsque c’est possible.
  2. Par développement suivant une ligne (ou une colonne) bien choisie, calculer les déterminants :
                                               1     0     1      2                t     0     1    0
                                               0     0     0      1                1     t     0    0
                                               1     1     1      0                0     1     t    0
                                               0     0     0     −1                0     0     0    t
  3. En utilisant la formule de développement par rapport à une ligne, recalculer le déterminant d’une matrice
     triangulaire.



5. Applications des déterminants
Nous allons voir plusieurs applications des déterminants.


5.1. Méthode de Cramer
Le théorème suivant, appelé règle de Cramer, donne une formule explicite pour la solution de certains systèmes
d’équations linéaires ayant autant d’équations que d’inconnues. Considérons le système d’équations linéaires à n
équations et n inconnues suivant :
                                     
                                     
                                       a11 x 1 + a12 x 2 + · · · + a1n x n = b1
                                        a21 x 1 + a22 x 2 + · · · + a2n x n = b2
                                     
                                     
                                                         ...
                                        an1 x 1 + an2 x 2 + · · · + ann x n = bn
                                     

Ce système peut aussi s’écrire sous forme matricielle AX = B où
                                                                                                               
                          a11 a12 · · · a1n                         x1                                           b1
                       a21 a22 · · · a2n                         x2                                         b2 
                  A= .                        ∈ Mn (K),      X = .                               et    B =  . .
                                                                                                               
                                 .         .
                       ..       ..        ..                     ..                                         .. 
                            an1    an2   ···   ann                                       xn                       bn
Définissons la matrice A j ∈ Mn (K) par
                                                                                                      
                                           a11       ...       a1, j−1   b1    a1, j+1   ...       a1n
                                          a21       ...       a2, j−1   b2    a2, j+1   ...       a2n 
                                    Aj =  .
                                                                                                      
                                                                  ..      ..      ..                .. 
                                          ..                      .       .       .                 . 
                                           an1       ...       an, j−1   bn    an, j+1   ...       ann
Autrement dit, A j est la matrice obtenue en remplaçant la j-ème colonne de A par le second membre B. La règle de
Cramer va nous permettre de calculer la solution du système dans le cas où det A 6= 0 en fonction des déterminants
des matrices A et A j .

   Théorème 6 (Règle de Cramer).
   Soit
                                                        AX = B
   un système de n équations à n inconnues. Supposons que det A 6= 0. Alors l’unique solution (x 1 , x 2 , . . . , x n ) du système
   est donnée par :
                                       det A1          det A2                     det An
                                  x1 =           x2 =              ...      xn =         .
                                       det A           det A                       det A

Démonstration. Nous avons supposé que det A 6= 0. Donc A est inversible. Alors X = A−1 B est l’unique solution du
système. D’autre part, nous avons vu que A−1 = det1 A C T où C est la comatrice. Donc X = det1 A C T B. En développant,
                                                                                                    
                       x1             C11 . . . Cn1       b1              C11 b1 + C21 b2 + · · · + Cn1 bn
                    .        1  .             ..   ..         1                  ..
               X =  ..  =          ..              . =
                                                                                                           
                              det A               .              det A
                                                                                        .                 
                       xn             C1n . . . Cnn       bn              C1n b1 + C2n b2 + · · · + Cnn bn

## L5 p. 17
DÉTERMINANTS                                                                                         5. APPLICATIONS DES DÉTERMINANTS   17

C’est-à-dire
                             C11 b1 + · · · + Cn1 bn        C1i b1 + · · · + Cni bn        C1n b1 + · · · + Cnn bn
                       x1 =                          , xi =                         , xn =
                                     det A                          det A                          det A
Mais b1 C1i + · · · + bn Cni est le développement en cofacteurs de det Ai par rapport à sa i-ème colonne. Donc
                                                                   det Ai
                                                             xi =           ·
                                                                   det A


Exemple 9.
Résolvons le système suivant :              
                                              x1                         +    2x 3    =         6
                                              −3x 1        +   4x 2       +    6x 3    =        30
                                              −x 1         −   2x 2       +    3x 3    =        8.
                                            
On a                                                                                    
                                                  1         0       2                   6
                                            A=  −3         4       6           B =  30 
                                                 −1        −2       3                   8
                                                                                                                 
                             6       0    2                  1             6    2               1             0     6
                     A1 =  30       4    6         A2 =  −3            30    6      A3 =  −3             4    30 
                             8      −2    3                 −1             8    3                       −1   −2     8
et
                               det A = 44       det A1 = −40              det A2 = 72            det A3 = 152.
La solution est alors
                      det A1    40    10         det A2    72    18        det A3   152    38
                    x1 =     =−    =−      x2 =          =    =      x3 =         =     =     ·
                      det A     44    11          det A    44    11        det A    44     11
La méthode de Cramer n’est pas la méthode la plus efficace pour résoudre un système, mais est utile si le système
contient des paramètres.


5.2. Déterminant et base
Soit E un K-espace vectoriel de dimension n. Fixons une base B de E. On veut décider si n vecteurs v1 , v2 , . . . , vn
forment aussi une base de E. Pour cela, on écrit la matrice A ∈ Mn (K) dont la j-ème colonne est formée des coordonnées
du vecteur v j par rapport à la base B (comme pour la matrice de passage). Le calcul de déterminant apporte la
réponse à notre problème.
     Théorème 7.
     Soit E un K espace vectoriel de dimension n, et v1 , v2 , . . . , vn , n vecteurs de E. Soit A la matrice obtenue en juxtaposant
     les coordonnées des vecteurs par rapport à une base B de E. Les vecteurs (v1 , v2 , . . . , vn ) forment une base de E si et
     seulement si det A 6= 0.

     Corollaire 5.
     Une famille de n vecteurs de Rn
                                                                                       
                                                      a11         a12                   a1n
                                                     a21       a22                 a2n 
                                                                               ···
                                                                                   
                                                     .         .                   . 
                                                     ..        ..                  .. 
                                                     an1            an2                   ann
     forme une base si et seulement si det (ai j ) 6= 0.

Exemple 10.
Pour quelles valeurs de a, b ∈ R les vecteurs
                                                                            
                                                         0         a            b
                                                        a       b          0
                                                           b          0          a

## L5 p. 18
DÉTERMINANTS                                                                             5. APPLICATIONS DES DÉTERMINANTS   18

forment une base de R3 ? Pour répondre, il suffit de calculer le déterminant
                                                     0   a     b
                                                     a   b     0 = −a3 − b3 .
                                                     b   0     a
Conclusion : si a3 6= −b3 alors les trois vecteurs forment une base de R3 . Si a3 = −b3 alors les trois vecteurs sont liés.
(Exercice : montrer que a3 + b3 = 0 si et seulement si a = −b.)

Démonstration. La preuve fait appel à des résultats du chapitre « Matrices et applications linéaires » (section « Rang
d’une famille de vecteurs ») :
                            (v1 , v2 , . . . , vn ) forment une base   ⇐⇒   rg(v1 , v2 , . . . , vn ) = n
                                                                       ⇐⇒   rg A = n
                                                                       ⇐⇒   A est inversible
                                                                       ⇐⇒   det A 6= 0




5.3. Mineurs d’une matrice

   Définition 2.
   Soit A = (ai j ) ∈ Mn,p (K) une matrice à n lignes et p colonnes à coefficients dans K. Soit k un entier inférieur à
   n et à p. On appelle mineur d’ordre k le déterminant d’une matrice carrée de taille k obtenue à partir de A en
   supprimant n − k lignes et p − k colonnes.

Noter que A n’a pas besoin d’être une matrice carrée.


Exemple 11.
Soit la matrice                                                    
                                                         1 2 3 4
                                                   A = 1 0 1 7
                                                         0 1 6 5
 • Un mineur d’ordre 1 est simplement un coefficient de la matrice A.
 • Un mineur d’ordre 2 est le déterminant d’une matrice 2× 2 extraite
                                                                      de A. Par exemple en ne retenant que la ligne 1
                                                             2 4                                           2 4
   et 3 et la colonne 2 et 4, on obtient la matrice extraite      . Donc un des mineurs d’ordre 2 de A est        = 6.
                                                             1 5                                           1 5
 • Un mineur d’ordre 3 est le déterminant d’une matrice 3 × 3 extraite de A. Par exemple, en ne retenant que les
   colonnes 1, 3 et 4 on obtient le mineur
                                                       1 3 4
                                                       1 1 7 = −28
                                                       0 6 5
 • Il n’y a pas de mineur d’ordre 4 (car la matrice n’a que 3 lignes).


5.4. Calcul du rang d’une matrice
Rappelons la définition du rang d’une matrice.
   Définition 3.
   Le rang d’une matrice est la dimension de l’espace vectoriel engendré par les vecteurs colonnes. C’est donc le
   nombre maximum de vecteurs colonnes linéairement indépendants.

   Théorème 8.
   Le rang d’une matrice A ∈ Mn,p (K) est le plus grand entier r tel qu’il existe un mineur d’ordre r extrait de A non nul.

La preuve sera vue en section 5.6.

## L5 p. 19
DÉTERMINANTS                                                                                  5. APPLICATIONS DES DÉTERMINANTS   19

Exemple 12.
Soit α un paramètre réel. Calculons le rang de la matrice A ∈ M3,4 (R) :
                                                                  
                                                      1 1 2 1
                                                A = 1 2 3 1 
                                                              1   1   α       1
 • Clairement, le rang ne peut pas être égal à 4, puisque 4 vecteurs de R3 ne sauraient être indépendants.
 • On obtient les mineurs d’ordre 3 de A en supprimant une colonne. Calculons le mineur d’ordre 3 obtenu en
   supprimant la première colonne, en le développant par rapport à sa première colonne :
                                          1       2   1
                                                          3   1    2      1   2       1
                                          2       3   1 =       −2          +           = α − 2.
                                                          α   1    α      1   3       1
                                          1       α   1
   Par conséquent, si α 6= 2, le mineur précédent est non nul et le rang de la matrice A est 3.
 • Si α = 2, on vérifie que les 4 mineurs d’ordre 3 de A sont nuls :
                                      1       2   1   1   2   1   1       1       1   1   1    2
                                      2       3   1 = 1   3   1 = 1       2       1 = 1   2    3 =0
                                      1       2   1   1   2   1   1       1       1   1   1    2
                                                                      1   1
   Donc dans ce cas, A est de rang inférieur ou égal à 2. Or                = 1 (lignes 1, 2, colonnes 1, 2 de A) est un mineur
                                                                      1   2
   d’ordre 2 non nul. Donc si α = 2 , le rang de A est 2.


5.5. Rang d’une matrice transposée

   Proposition 6.
   Le rang de A est égal au rang de sa transposée AT .


Démonstration. Les mineurs de AT sont obtenus à partir des mineurs de A par transposition. Comme les déterminants
d’une matrice et de sa transposée sont égaux, la proposition découle de la caractérisation du rang d’une matrice à
l’aide des mineurs (théorème 8).


5.6. Indépendance et déterminant
Revenons sur le théorème 8 et sa preuve avec une version améliorée.
   Théorème 9 (Caractérisation de l’indépendance linéaire de p vecteurs).
   Soit E un K-espace vectoriel de dimension n et B = (e1 , . . . , en ) une base de E. Soient v1 , . . . , vp des vecteurs de E avec
                       Pn
   p ⩽ n. Posons v j = i=1 ai, j ei pour 1 ⩽ j ⩽ n. Alors les vecteurs {v1 ,. . . , vp } forment une famille libre si et seulement
   s’il existe un mineur d’ordre p non nul extrait de la matrice A = ai, j ∈ Mn,p (K).


Démonstration. Supposons d’abord que la famille F = {v1 , . . . , vp } soit libre.
 • Si p = n, le résultat est une conséquence du théorème 7.
 • Si p < n, on peut appliquer le théorème de la base incomplète à la famille F et à la base B = {e1 , . . . , en } ; et quitte
   à renuméroter les vecteurs de B, on peut supposer que B 0 = (v1 , . . . , vp , e p+1 , . . . , en ) est une base de E. (Note :
   cette renumérotation change l’ordre de ei , autrement dit échange les lignes de la matrice A, ce qui n’a pas d’impact
   sur ses mineurs ; on appellera encore B la base renumérotée.) La matrice P de passage de B vers B 0 contient les

## L5 p. 20
DÉTERMINANTS                                                                                   5. APPLICATIONS DES DÉTERMINANTS        20

   composantes des vecteurs (v1 , . . . , vp , e p+1 , . . . , en ) par rapport à la base (renumérotée) B = (e1 , . . . , en ) c’est-à-dire
                                                                                                 
                                                           a1,1      ...    a1,p    0 ... 0
                                                      ..            ..      ..     .. . .      .
                                                      .                .     .      .       . .. 
                                                      ..                     ..     .. . .     .
                                                                                                 
                                                                     ..
                                                      .                .      .      .      . .. 
                                              P = a
                                                                                                 
                                                      p,1           ...   a p,p    0 . . . 0    
                                                      p+1,1 . . . a p+1,p 1 . . . 0
                                                     a                                           
                                                      .             ..        .      .         .
                                                      ..                      ..     .. . . . .. 
                                                                                                  
                                                                        .
                                                        an,1     ...    an,p    0    ...   1
   Le déterminant det P est non nul puisque les vecteurs (v1 , . . . , vp , e p+1 , . . . , en ) forment une base de E. Or ce
   déterminant se calcule en développant par rapport aux dernières colonnes autant de fois que nécessaire (soit n − p
   fois). Et l’on trouve que
                                                       a1,1 . . . a1,p
                                                         .   ..        ..
                                               det P = ..        .      .
                                                       a p,1 . . . a p,p
             a1,1       ...    a1,p
               .        ..       ..
   Le mineur ..            .      . est donc non nul.
             a p,1      ...    a p,p

Montrons maintenant la réciproque. Supposons que le mineur correspondant aux lignes i1 , i2 , . . . , i p soit non nul.
Autrement dit, la matrice                                                           
                                                              ai1 ,1 . . . ai1 ,p
                                                             .      ..          .. 
                                                     B =  ..            .        . 
                                                              aip ,1 . . . aip ,p
satisfait det B 6= 0. Supposons aussi
                                                      λ1 v1 + · · · + λ p vp = 0
En exprimant chaque vi dans la base (e1 , . . . , en ), on voit aisément que cette relation équivaut au système suivant à n
lignes et p inconnues :                
                                       
                                         a1,1 λ1 + . . . + a1,p λ p = 0
                                        a2,1 λ1 + . . . + a2,p λ p = 0
                                       
                                                  ..      ..      ..  ..        ..     .. ..
                                       
                                       
                                                  .       .       .   .         .      . .
                                          an,1 λ1 + . . . + an,p λ p = 0
                                       
Ce qui implique, en ne retenant que les lignes i1 , . . . , i p :
                                      
                                      
                                        ai1 ,1 λ1 + . . . + ai1 ,p λ p = 0
                                       ai ,1 λ1 + . . . + ai ,p λ p = 0
                                      
                                             2                               2
                                                 ..      ..      ..  ..           ..     .. ..
                                      
                                      
                                                 .       .       .   .            .      . .
                                      a λ + . . . + a λ                               = 0
                                            i p ,1 1                        i p ,p p

ce qui s’écrit matriciellement                                       
                                                                  λ1
                                                                  . 
                                                               B  ..  = 0.
                                                        λp
Comme B est inversible (car det B 6= 0), cela implique λ1 = · · · = λ p = 0. Ce qui montre l’indépendance des vi .

  Mini-exercices.
                                                                                    
                                                                                      ty +z       =    1
  1. Résoudre ce système linéaire, en fonction du paramètre t ∈ R :                   2x + t y     =    2
                                                                                      − y + tz     =    3
                                                                                    

## L6 p. 2
Christophe Bertault — Mathématiques en MPSI




       2         FORMES MULTILINÉAIRES ALTERNÉES
    Prenons maintenant de la hauteur en abandonnant le strict point de vue d’une géométrie du plan et de l’espace. Par quoi
les notions d’aire et volume orientés pourraient-elles bien être remplacées en dimension finie quelconque ?


   Définition (Application multilinéaire) Soient E1 , . . . , En et F des K-espaces vectoriels et f : E1 × . . . × En −→ F une
  application. On dit que f est n-linéaire si :
                 pour tout k ∈ ¹1, nº et pour tout (x 1 , . . . , x k−1 , x k+1 , . . . , x n ) ∈ E1 × . . . × Ek−1 × Ek+1 × . . . × En fixé,
                             l’application x 7−→ f (x 1 , . . . , x k−1 , x, x k+1 , . . . , x n ) est linéaire de Ek dans F.
  On dit que f est bilinéaire si n = 2, trilinéaire si n = 3, et si F = K, que f est une forme n-linéaire.


   En résumé, pour tout k ∈ ¹1, nº, f est linéaire par rapport à sa kème variable quand on fixe les n − 1 variables restantes.
Bien sûr, une application 1-linéaire n’est rien d’autre qu’une application linéaire.

Exemple
     • Dans l’espace, le produit scalaire et le produit vectoriel sont bilinéaires.
     • Pour tout K-espace vectoriel E, la multiplication par un scalaire (λ, x) 7−→ λx est bilinéaire de K × E dans E.
     • Dans une K-algèbre A, l’application (x, y) 7−→ x y est bilinéaire de A × A dans A. Par exemple, le produit fonctionnel
       ( f , g) 7−→ f g est bilinéaire de RR × RR dans RR .
     • Le produit matriciel (A, B) 7−→ AB est bilinéaire de M p,q (K) × Mq,r (K) dans M p,r (K).
     • Pour tous K-espaces vectoriels E, E ′ et E ′′ , la composition ( f , g) 7−→ g ◦ f est bilinéaire de L (E, E ′ ) × L (E ′ , E ′′ ) dans
       L (E, E ′′ ).


   Définition (Forme multilinéaire alternée) Soient E un K-espace vectoriel et f une forme n-linéaire de E n . On dit
  que f est alternée si f est nulle sur toute famille de vecteurs dont au moins deux sont égaux.



  Théorème (Propriétés des formes multilinéaires alternées) Soient E un K-espace vectoriel et f une forme n-linéaire
  alternée de E n .
      (i) f est nulle sur toute famille liée.
      (ii) On ne change pas la valeur de f quand on ajoute à l’une de ses variables une combinaison linéaire des autres.
      (iii) f est antisymétrique, ce qui signifie que pour tous x 1 , . . . , x n ∈ E et i, j ∈ ¹1, nº pour lesquels i < j :
                                                                       f (. . . , x j , . . . , x i , . . .) = − f (. . . , x i , . . . , x j , . . .).


               Démonstration
                                                                                                          X
                   (i) Soit (x 1 , . . . , x n ) une famille liée de E, avec disons x k =                       λi x i pour un certain k ∈ ¹1, nº et pour certains
                       λ1 , . . . , λk−1 , λk+1 , . . . , λ ∈ K. Alors :                                  i6=k
                                                                               X                                        X z
                                                                                                                                         x i figure 2 fois
                                                                                                                                                }|                  {
                                                                                                            n-linéarité
                                     f (x 1 , . . . , x n ) = f . . . , x k−1 ,   λi x i , x k+1 , . . .        =          λi f (. . . , x k−1 , x i , x k+1 , . . .) = 0.
                                                                                           i6=k                                               i6=k

                   (ii) Soient x 1 , . . . , x n ∈ E et λ1 , . . . , λk−1 , λk+1 , . . . , λn ∈ K. Seule la kème variable est explicitée ci-après :
                                                     X                                                X
                                                                                           n-linéarité
                                              f    . . . , xk +           λi x i , . . .          =        f (. . . , x k , . . .) +          λi f (. . . , x i , . . .) = f (. . . , x k , . . .).
                                                                                                                                                 |        {z           }
                                                                   i6=k                                                                i6=k
                                                                                                                                                     x i figure 2 fois
                                                  ème          ème
                   (iii) Seules les i                   et j         variables sont explicitées ci-après. Par n-linéarité et caractère alternée de f :
           f (. . . , x i + x j , . . . , x i + x j , . . .) = f (. . . , x i , . . . , x i , . . .) + f (. . . , x i , . . . , x j , . . .)+ f (. . . , x j , . . . , x i , . . .)+ f (. . . , x j , . . . , x j , . . .),
           |                    {z                         } |                {z                   }                                                                                |               {z                   }
                                  =0                                               =0                                                                                                                 =0

                         donc f (. . . , x j , . . . , x i , . . .) = − f (. . . , x i , . . . , x j , . . .).




                                                                                                       2

## L6 p. 3
Christophe Bertault — Mathématiques en MPSI



   À présent, afin de généraliser les notions d’aire orientée dans le plan et de volume orienté dans l’espace, tâchons de
déterminer toutes les formes n -linéaires alternées d’un K-espace vectoriel E de dimension finie n .
   Soient donc E un K-espace vectoriel de dimension n, f une forme n-linéaire alternée de E n , B = (e1 , . . . , en ) une base
de E et (x 1 , . . . , x n ) une famille de n vecteurs de E de matrice A dans B . Par n-linéarité de f :
                                                               X
                                                                n                       X
                                                                                        n           X
                                                                                                                                                  
                                    f (x 1 , . . . , x n ) = f    a k1 1 e k1 , . . . ,   akn n ekn =  a k1 1 . . . a k n n f e k1 , . . . , e k n .
                                                         k1 =1                 kn =1           (k1 ,...,kn )
                                                                                                ∈¹1,nºn
                                             
    Dans cette somme, f ek1 , . . . , ekn est nul dès que deux des vecteurs eki sont égaux, donc nous pouvons ne conserver que
les n-listes (k1 , . . . , kn ) d’éléments distincts, i.e. les n-arrangements de ¹1, nº. Or se donner un n-arrangement (k1 , . . . , kn ) de
¹1, nº revient à se donner une permutation σ de ¹1, nº via la relation σ(i) = ki pour tout i ∈ ¹1, nº. Par conséquent :
                                                                        X Y
                                                                           n       
                                                                                                           
                                               f (x 1 , . . . , x n ) =      aσ(i)i f eσ(1) , . . . , eσ(n) ,
                                                                 σ∈Sn    i=1

où l’on rappelle que Sn désigne le groupe symétrique de ¹1, nº, i.e. l’ensemble      des permutations de ¹1, nº. Pour aller plus
loin, nous allons devoir étudier davantage les quantités f eσ(1) , . . . , eσ(n) . Donnons-en deux exemples dans le cas n = 4.
L’outil principal des calculs qui suivent, c’est l’antisymétrie de f .
    — Si σ est définie par les relations :             σ(1) = 3, σ(2) = 4, σ(3) = 1 et σ(4) = 2, alors :
                                                                               e1 ↔ e3                    e2 ↔ e4
                        f eσ(1) , eσ(2) , eσ(3) , eσ(4) = f (e3 , e4 , e1 , e2 ) = − f (e1 , e4 , e3 , e2 ) =      + f (e1 , e2 , e3 , e4 ).
    — Si σ est définie par les relations : σ(1) = 2, σ(2) = 4, σ(3) = 1 et σ(4) = 3, alors :
                                                                e1 ↔ e2                    e2 ↔ e4                  e3 ↔ e4
         f eσ(1) , eσ(2) , eσ(3) , eσ(4) = f (e2 , e4 , e1 , e3 ) = − f (e1 , e4 , e2 , e3 ) = f (e1 , e2 , e4 , e3 ) =      − f (e1 , e2 , e3 , e4 ).

   Deux questions s’imposent après ces exemples. D’abord, peut-on « défaire » toute permutation par des échanges successifs
de deux valeurs ? Que dire ensuite des signes + et − que les calculs précédents mettent en évidence ? Un petit détour par le
groupe symétrique s’impose.




       3       TRANSPOSITIONS ET SIGNATURE
   Nous avons déjà étudié un peu le groupe symétrique Sn au chapitre « Groupes et anneaux ». Nous y avons notamment
énoncé l’existence et l’unicité ; à l’ordre près, de la décomposition de toute permutation en produit de cycles disjoints.


  Théorème (Engendrement par les transpositions) Sn est engendré par ses transpositions. En d’autres termes, toute
  permutation de ¹1, nº peut être décomposée comme un produit de transpositions.


   En d’autres termes, quand on permute n objets — quelle que soit la complexité apparente de la permutation — on peut
toujours le faire pas à pas par des échanges de deux objets.

             Démonstration Sachant que Sn est engendré par ses cycles, il nous suffit de montrer que tout cycle est un produit
             de transpositions. Or pour tous x 1 , . . . , x p ∈ ¹1, nº distincts : (x 1 . . . x p ) = (x 1 x 2 ) (x 2 x 3 ) . . . (x p−1 x p ).

    Attention, la décomposition d’une permutation en produit de transpositions n’est pas du tout unique, par exemple :
(1 2 3) = (1 2) (2 3) = (1 3) (1 2). À défaut d’unicité, cela dit, deux décompositions en produit de transpositions d’une
même permutation n’ont-elles rien de commun ? Nous allons voir que si. Deux décompositions de ce genre ne font pas
forcément intervenir les mêmes nombres p et p′ de transpositions, mais p et p′ ont toujours la même parité.


   Définition-théorème (Signature)
        • Signature : Il existe un et un seul morphisme de groupes de Sn dans { ±1} qui donne à toute transposition la
          valeur −1. On le note ǫ et on l’appelle la signature de Sn .
        • Permutation paire/impaire : Pour tout σ ∈ Sn , on dit que σ est paire si ǫ(σ) = 1 et impaire si ǫ(σ) = −1.




                                                                            3

## L6 p. 4
Christophe Bertault — Mathématiques en MPSI



             Démonstration
                 • Notons P l’ensemble des paires {i, j } d’entiers i, j ∈ ¹1, nº distincts, et pour toute permutation σ ∈ Sn , µσ
                                 §
                                    P         −→      P
                   l’application                                bijective de réciproque µσ−1 . Cette bijectivité nous autorise à
                                   {i, j } 7−→ {σ(i), σ( j)} ,                Y                     Y              Y
                                                                        
                   effectuer le changement d’indice {u, v } = µσ {i, j } :          |σ( j)−σ(i)| =       |v −u| =        | j − i|. Ainsi,
                                       Y σ( j) − σ(i)                       {i, j}∈P              {u,v}∈P        {i, j}∈P
                   le produit ǫ(σ) =                  vaut ±1.
                                     {i, j}∈P
                                                j−i
                 • Montrons que ǫ est un morphisme de groupes. Pour tous σ, σ′ ∈ Sn :
                          Y σσ′ ( j) − σσ′ (i)      Y σσ′ ( j) − σσ′ (i)        Y σ′ ( j) − σ′ (i)
               ǫ(σσ′ ) =                         =                           ×
                        {i, j}∈P
                                   j−i            {i, j}∈P
                                                            σ′ ( j) − σ′ (i)  {i, j}∈P
                                                                                         j−i
                          Y σ(v) − σ(u)       Y σ′ ( j) − σ′ (i)                                                                       
                       =                   ×                          = ǫ(σ) ǫ(σ′ )    via le changement d’indice {u, v } = µσ′ {i, j } .
                        {u,v}∈P
                                 v−u        {i, j}∈P
                                                           j−i

                 • Soit τ = (a b) ∈ Sn une transposition avec a < b. Pour montrer que ǫ(τ) = −1, passons simplement en
                   revue les termes du produit qui définit ǫ(τ).
                                                             τ( j) − τ(i)    j−i
                   — Si {i, j } ne contient ni a ni b, alors              =       = 1.
                                                                 j−i         j−i
                   — Pour tout i ∈ ¹1, nº distinct de a et b, regroupons les termes d’indices {i, a} et {i, b}. Leur contribution
                                        τ(a) − τ(i) τ(b) − τ(i)         b−i a−i
                      au produit vaut                ×               =        ×       = 1.
                                            a−i             b−i         a−i b−i
                                                                          τ(b) − τ(a)    a−b
                   — Pour finir, le terme d’indice {a, b} vaut −1 car                 =      = −1.
                                                                             b−a         b−a
                   Finalement, ǫ(τ) = −1 par produit.
                 • Pour l’unicité de la signature, soient η et η′ deux morphismes de groupes de Sn dans { ±1} qui envoient
                   toute transposition sur −1. Pour tout σ ∈ Sn , σ = τ1 . . . τ p pour certaines transpositions τ1 , . . . , τ p , donc
                   η(σ) = η(τ1 ) . . . η(τ p ) = (−1) p = η′ (τ1 ) . . . η′ (τ p ) = η′ (τ1 . . . τ p ) = η′ (σ). Comme voulu, η = η′ .


   Théorème (Signature d’un cycle) Soit p ∈ ¹2, nº. La signature d’un p-cycle de Sn est (−1) p−1 .


             Démonstration Pour tous x 1 , . . . , x p ∈ ¹1, nº distincts : (x 1 . . . x p ) = (x 1 x 2 ) (x 2 x 3 ) . . . (x p−1 x p )                                et cette
                                                                                         
             décomposition fait intervenir p − 1 transpositions, donc ǫ (x 1 . . . x p ) = (−1) p−1 .
                                                                                                    
Exemple      (1 5 3)(2 4 6 1) est une permutation paire car ǫ (1 5 3)(2 4 6 1) = ǫ (1 5 3) ǫ (2 4 6 1) = (−1)3−1 (−1)4−1 = 1.




       4      DÉTERMINANT D’UNE FAMILLE DE VECTEURS DANS UNE BASE
    Nous avons quitté les formes n-linéaires sur une question à laquelle nous sommes maintenant en mesure de répondre.


   Théorème (Effet d’une permutation sur une forme multilinéaire alternée) Soient E un K-espace vectoriel et f
  une forme n-linéaire alternée de E n . Pour tous x 1 , . . . , x n ∈ E et σ ∈ Sn : f x σ(1) , . . . , x σ(n) = ǫ(σ) f (x 1 , . . . , x n ).


             Démonstration Soient x 1 , . . . , x n ∈ E et σ ∈ Sn . Si σ est une transposition, le résultat est vrai par antisymétrie :
             f x σ(1) , . . . , x σ(n) = − f (x 1 , . . . , x n ) = ǫ(σ) f (x 1 , . . . , x n ). Dans le cas général, σ = τ1 . . . τ p pour certaines
             transpositions τ1 , . . . , τ p , donc :
                                                                                                                                                                        
                  f x σ(1) , . . . , x σ(n) = ǫ(τ p ) f x τ1 ...τ p−1 (1) , . . . , x τ1 ...τ p−1 (n) = ǫ(τ p−1 ) ǫ(τ p ) f x τ1 ...τ p−2 (1) , . . . , x τ1 ...τ p−2 (n)
                                              = ǫ(τ1 ) . . . ǫ(τ p ) f (x 1 , . . . , x n ) = ǫ(τ1 . . . τ p ) f (x 1 , . . . , x n ) = ǫ(σ) f (x 1 , . . . , x n ).

   Ce résultat nous permet de conclure le calcul savant amorcé plus haut. Si E est un K-espace vectoriel de dimension n, f
une forme n-linéaire alternée de E n , B = (e1 , . . . , en ) une base de E et (x 1 , . . . , x n ) une famille de n vecteurs de E de matrice
                                            X Y
                                               n         
                                                                               
                                                                                  X                 Yn        
A dans B , alors : f (x 1 , . . . , x n ) =      aσ(i)i f eσ(1) , . . . , eσ(n) =             ǫ(σ)       aσ(i)i f (e1 , . . . , en ).
                                              σ∈Sn     i=1                                             σ∈Sn           i=1



                                                                                    4

## L6 p. 5
Christophe Bertault — Mathématiques en MPSI




   Définition-théorème (Déterminant d’une famille de vecteurs dans une base) Soient E un K-espace vectoriel de
  dimension n et B une base de E. Pour toute famille X de n vecteurs de E de matrice A dans B , on appelle déterminant
  de X dans B le scalaire :                             X        Yn
                                            detB (X ) =     ǫ(σ)     aσ(i)i .
                                                                                  σ∈Sn             i=1
  L’application detB ainsi définie sur E n est une forme n-linéaire alternée de E n et detB (B ) = 1.


$ Attention !         Seul le déterminant d’une famille de n vecteurs dans un espace vectoriel de dimension n est ainsi défini.

             Démonstration           Vous montrerez la multilinéarité seuls si vous voulez vous en convaincre.
                • Caractère alterné : Nous supposerons pour simplifier que le corps K n’est pas de caractéristique 2, i.e. que
                    2 6= 0 dans K. Soient x 1 , . . . , x n ∈ E. Faisons l’hypothèse que x u = x v pour certains u, v ∈ ¹1, nº distincts et
                    posons τ = (u v). Dans le calcul suivant, on effectue le changement d’indice j = τ(i) associé à la bijection
                    τ, puis le changement d’indice θ = στ−1 associé à la bijection σ 7−→ στ−1 de Sn sur lui-même.
                                                                  X      Y
                                                                          n
                                                                                      j = τ(i)
                                                                                               X      Y
                                                                                                      n
                                                                                                                     θ = στ−1
                                                                                                                              X        Y
                                                                                                                                       n
         detB (x 1 , . . . , x n ) = detB x τ(1) , . . . , x τ(n) =  ǫ(σ)    aσ(i)τ(i) =         ǫ(σ)    aστ−1 ( j) j =         ǫ(θ τ)    aθ ( j) j
                                                                       σ∈Sn            i=1                           σ∈Sn             j=1                            θ ∈Sn         j=1
                                   X                    Y
                                                        n                     X              Y
                                                                                             n
                               =         ǫ(θ ) ǫ(τ)           aθ ( j) j = −        ǫ(σ)            aσ(i)i = −detB (x 1 , . . . , x n ),                    donc detB (x 1 , . . . , x n ) = 0
                                 θ ∈Sn                  j=1               σ∈Sn               i=1                                                                               car 2 6= 0.
                                                                                                   Y
                                                                                                   n
                • Calcul de detB (B ) : Sachant que MatB (B ) = I n ,                                   bσ(i)i = 0 pour tout σ ∈ Sn r {Id} car l’un des termes
                                                                                                   i=1           X         Yn                 Y
                                                                                                                                              n
                      de ce produit au moins est nul. Par conséquent :                               detB (B ) =     ǫ(σ)      bσ(i)i = ǫ(Id)     bId(i)i = 1.
                                                                                                                        σ∈Sn           i=1                           i=1



   Théorème (Toute forme multilinéaire alternée est un multiple du déterminant dans une base donnée)
  Soient E un K-espace vectoriel de dimension n, B une base de E et f une forme n-alternée de E n . Alors f = f (B )detB .


   On peut exprimer le résultat de façon plus abstraite en disant que l’ensemble des formes n-linéaires alternées d’un K-
espace vectoriel E de dimension n est une droite vectorielle engendrée par detB pour toute base B de E.
                                                                      X         Yn       
             Démonstration           Résultat déjà prouvé :                   f (x 1 , . . . , x n ) =              ǫ(σ)          aσ(i)i     f (e1 , . . . , en ).
                                                                                                             σ∈Sn           i=1



   Théorème (Déterminants en dimensions 2 et 3)
      (i) Dimension 2 : Soient E un K-espace vectoriel de dimension 2 de base B et x, y ∈ E de coordonnées respectives
          (x 1 , x 2 ) et ( y1 , y2 ) dans B . Alors :
                                                                                                             x   y
                                                detB (x, y) = x 1 y2 − x 2 y1 , quantité que l’on note aussi x 1 y1 .
                                                                                                                                                       2     2

      (ii) Dimension 3 : Soient E un K-espace vectoriel de dimension 3 de base B et x, y, z ∈ E de coordonnées
          respectives (x 1 , x 2 , x 3 ), ( y1 , y2 , y3 ) et (z1 , z2 , z3 ) dans B . Alors :
                      detB (x, y, z) = (x 1 y2 z3 + x 2 y3 z1 + x 3 y1 z2 ) − (x 3 y2 z1 + x 2 y1 z3 + x 1 y3 z2 )                               (règle de Sarrus),
                                       |               {z                } |                  {z                }
                                                 « Diagonales descendantes »                       « Diagonales montantes »

                                                   x1    y1     z1
          quantité que l’on note aussi x 2               y2     z2 .
                                                   x3    y3     z3



             Démonstration
                                           X                                         
               (i)      detB (x, y) =            ǫ(σ) x σ(1) yσ(2) ,          or S2 = Id, (1 2) , donc detB (x, y) = x 1 y2 − x 2 y1 .
                                                                                                                     |{z} |{z}
                                          σ∈S2
                                             X                                                                                                    Id         (1 2)
                                                                                                         
               (ii)      detB (x, y, z) =           ǫ(σ) x σ(1) yσ(2) zσ(3) ,              or S3 = Id, (1 2 3), (1 3 2), (1 3), (1 2), (2 3) , donc :
                                             σ∈S3
                                                                  detB (x, y, z) = x 1 y2 z3 + x 2 y3 z1 + x 3 y1 z2 − x 3 y2 z1 − x 2 y1 z3 − x 1 y3 z2 .
                                                                                   | {z } | {z } | {z } | {z } | {z } | {z }
                                                                                                Id            (1 2 3)       (1 3 2)          (1 3)           (1 2)         (2 3)


   Nous avons motivé l’introduction des déterminants par les notions d’aire orientée en dimension 2 et de volume orienté
en dimension 3. La notion abstraite de déterminant que nous venons d’introduire est-elle a posteriori satisfaisante ? Notons


                                                                                       5

## L6 p. 6
Christophe Bertault — Mathématiques en MPSI



B2 la base canonique de R2 . Le petit carré élémentaire que B2 engendre est à nos yeux, dans le monde physique, d’aire
orientée 1. Nous nous attendons donc à ce que l’application detB2 soit une mesure de l’aire orientée des parallélogrammes
au sens le plus intuitif du terme. Les figures ci-dessous sont particulièrement convaincantes. Rappelons au passage que l’aire
d’un parallélogramme peut être calculée comme un produit « base × hauteur ».

                                                                                                                            v
         u                                                                            v                  u




                                                                                                   2
                                                   v
                                                                 u                                       θ                           u
                 b                                     b                                       b                        b


                           v

          0           2                                2   0                        2 cos θ   −2 sin θ              2       1       15
             3
                      0
                        = −3                           1
                                                           1
                                                               =2                   2 sin θ   2 cos θ
                                                                                                         =4         1
                                                                                                                            2
                                                                                                                                =
             2                                         2                                                            2       2       4


  Théorème (Propriétés du déterminant d’une famille de vecteurs dans une base) Soient E un K-espace vectoriel
  de dimension n, B et B ′ deux bases de E et X une famille de n vecteurs de E.
      (i) Formule de changement de base :                      detB (X ) = detB (B ′ ) detB ′ (X ).
      (ii) Caractérisation des bases : X est une base de E si et seulement si detB (X ) 6= 0.
                                                                          1
                                       Le cas échéant : detX (B ) =             .
                                                                      detB (X )


                     Démonstration
                      (i) detB est une forme n-linéaire alternée de E et detB ′ engendre la droite vectorielle des formes n-linéaires
                          alternées de E, donc detB = detB (B ′ ) detB ′ . Pour conclure, évaluer en X .
                                                                                    (i)
                      (ii) Si X est une base de E, alors detB (X ) detX (B ) = detB (B ) = 1, donc detB (X ) est non nul d’inverse
                          detX (B ). Pour la réciproque, raisonnons par contraposition. Si X n’est pas une base de E, alors X est liée
                          — car de cardinal n en dimension n — or detB est n-linéaire alternée, donc detB (X ) = 0.

$ Attention !             Dans la définition qui suit, on travaille seulement avec le corps K = R.


   Définition-théorème (Orientation d’un R-espace vectoriel de dimension finie) Soit E un R-espace vectoriel de
  dimension finie non nulle. Pour toutes bases B et B ′ de E, on dit que B ′ a la même orientation que B si et seulement
  si detB (B ′ ) > 0.
  La relation ainsi définie sur l’ensemble des bases de E est une relation d’équivalence et possède exactement deux classes
  d’équivalence. Orienter E, c’est choisir arbitrairement d’appeler directes les bases de l’une des classes et indirectes les
  bases de l’autre.


    En particulier, on dit que Rn est muni de son orientation canonique quand sa base canonique est décrétée directe.
     Jusqu’ici, personne n’a pu vous définir proprement le concept d’orientation — et pour cause, c’est compliqué. Désormais,
l’orientation d’un R-espace vectoriel repose sur l’idée que ses bases sont de deux sortes et que le choix d’une orientation est
totalement arbitraire. Cet arbitraire n’est pas vraiment surprenant car vous n’appréciez pas l’orientation d’un plan de la même
façon selon que vous vous placez au-dessus ou en-dessous de lui — les bases qui paraissent directes d’un côté paraissent
indirectes de l’autre. La notion d’orientation ne s’en trouve pas ruinée car l’essentiel c’est ceci — deux bases qui ont la même
orientation quand on regarde le plan d’en haut ont aussi la même orientation quand on le regarde d’en bas.

                     Démonstration       Soient B , B ′ et B ′′ trois bases de E.
                       • Réflexivité :      detB (B ) = 1 > 0.
                                                                                                                       1
                       • Symétrie : Si B ′ a la même orientation que B , alors detB (B ′ ) > 0, donc detB ′ (B ) =             > 0,
                                                                                                                   detB (B ′ )
                         autrement dit B a la même orientation que B ′ .
                       • Transitivité : Si B ′ a la même orientation que B et si B ′′ a la même que B ′ , alors detB (B ′ ) > 0 et
                         detB ′ (B ′′ ) > 0, donc detB (B ′′ ) = detB (B ′ ) detB ′ (B ′′ ) > 0, donc B ′′ a la même orientation que B .
                       • Deux classes d’équivalence : Il s’agit de montrer que si B n’a pas la même orientation que B ′ et B ′′ ,
                         alors B ′ et B ′′ ont la même orientation. Or en effet, si detB (B ′ ) < 0 et detB (B ′′ ) < 0, alors B ′ et B ′′
                                                                                                 detB (B ′′ )
                         ont la même orientation car detB ′ (B ′′ ) = detB ′ (B ) detB (B ′′ ) =              > 0.
                                                                                                 detB (B ′ )


                                                                           6

## L6 p. 7
Christophe Bertault — Mathématiques en MPSI




       5      DÉTERMINANT D’UNE MATRICE CARRÉE

       5.1 DÉFINITION ET PREMIÈRES PROPRIÉTÉS

   Définition (Déterminant d’une matrice carrée) Soit A ∈ Mn (K). On appelle déterminant de A le déterminant de la
                                                                                               a11    ···         a1n        a11   ···         a1n
  famille de ses colonnes dans la base canonique de Kn , noté det(A) ou                                                 ou                               .
                                                                                                b                  b          b                 b
                                                                                                      b                            b

                                                                                                b         b        b          b        b        b

                                                                                                              b                            b
                                                                                                b                  b          b                 b




                                   X        Yn                          an1 · · ·                                 ann        an1   ···         ann [n]
  Par définition, donc : det(A) =      ǫ(σ)    aσ(i)i .
                                         σ∈Sn         i=1



$ Attention !       Seul le déterminant d’une matrice carrée est ainsi défini.

Exemple      En notant Bn la base canonique de Kn :                 det(I n ) = detBn (Bn ) = 1.


   Théorème (Lien entre le déterminant d’une matrice carrée et celui d’une famille de vecteurs dans une base)
  Soient E un K-espace vectoriel de dimension n, B une base de E et X une famille de n vecteurs de E.
  Alors detB (X ) = det(MatB (X )).


             Démonstration Les colonnes de MatB (X ) sont exactement les coordonnées des vecteurs de X dans B et les
             deux déterminants sont définis par la même formule.


   Théorème (Premières propriétés du déterminant d’une matrice carrée) Soient A, B ∈ Mn (K).
      (i) Multilinéarité par rapport aux colonnes : L’application A 7−→ det(A) sur Mn (K) est n-linéaire par rapport aux
          colonnes de A.
                                                                               AT TENTION !
                                                                       n
           En particulier, pour tout λ ∈ K :          det(λA) = λ det(A).
      (ii) Déterminant d’un produit :               det(AB) = det(A) det(B).
                                               A est inversible si et seulement si det(A) 6= 0.
      (iii) Caractérisation de l’inversibilité :
                                                                                  1
                                               Le cas échéant : det(A−1 ) =           .
                                                                               det(A)
      (iv) Invariance par similitude : Deux matrices semblables de Mn (K) ont même déterminant.
      (v) Invariance par transposition :               det(A⊤ ) = det(A).
           A fortiori, l’application A 7−→ det(A) sur Mn (K) est n-linéaire par rapport aux lignes de A.


   D’après (ii) et (iii), det GL (K) est un morphisme de groupes de GLn (K) dans K∗ .
                                n
                                                                                 X         Yn
   L’invariance du déterminant par transposition signifie que dans l’expression       ǫ(σ)     aσ(i)i , on peut si on le souhaite
remplacer aσ(i)i par aiσ(i) .                                                   σ∈Sn       i=1


$ Attention !       Le déterminant n’est pas linéaire. En général, pour λ, µ ∈ K :                                det(λA + µB) = λ det(A) + µ det(B).

             Démonstration         Notons Bn la base canonique de Kn .
               (i) L’application detBn est n-linéaire, c’est tout !
                                                                                                                                                     ϕ
               (ii) Notons A1 , . . . , An les colonnes de A et B1 , . . . , Bn celles de B. Montrons que (C1 , . . . , Cn ) 7−→ detBn (AC1 , . . . , ACn )
                                                                     n
                   est une forme n-linéaire alternée de (Kn ) , le résultat en découlera.
                    • Multilinéarité : Pour tous k ∈ ¹1, nº, Ck , Ck′ ∈ Kn et λ ∈ K — les autres variables étant fixées :
                          ϕ(. . . , λCk + Ck′ , . . .) = detBn ( . . . , A(λCk + Ck′ ), . . . ) = detBn (. . . , λACk + ACk′ , . . .)
                                                     = λ detBn (. . . , ACk , . . .) + detBn (. . . , ACk′ , . . .) = λϕ(. . . , Ck , . . .) + ϕ(. . . , Ck′ , . . .).
                    • Caractère alterné : Si deux des colonnes C1 , . . . , Cn sont égales, ϕ(C1 , . . . , Cn ) = 0 car detBn est alterné.
                                                                                                                                                             n
                   Sachant que detBn est une base de la droite vectorielle des formes n-linéaires alternées de (Kn ) :
                                          ϕ = ϕ(Bn ) detBn = detBn (A1 , . . . , An ) detBn = det(A) detBn ,
                   donc det(AB) = detBn (AB1 , . . . , ABn ) = ϕ(B1 , . . . , Bn ) = det(A) detBn (B1 , . . . , Bn ) = det(A) det(B).


                                                                             7

## L6 p. 10
Christophe Bertault — Mathématiques en MPSI



     Morale de l’histoire, un déterminant de taille n peut être calculé comme une combinaison linéaire de déterminants de
taille n − 1. Plus précisément, les déterminants de taille n − 1 auxquels nous avons permis d’apparaître ne sont jamais que
des déterminants de la matrice A à laquelle on a supprimé une ligne et une colonne.


   Définition (Mineurs, cofacteurs, comatrice) Soient A ∈ Mn (K) et i, j ∈ ¹1, nº.
        • Mineurs : On appelle mineur de A de position (i, j) le déterminant de la matrice extraite de A par suppression de
          sa i ème ligne et de sa j ème colonne. Nous le noterons ∆i j (A) dans ce cours, mais la notation n’est pas universelle.

        • Cofacteurs : On appelle cofacteur de A de position (i, j) le scalaire (−1)i+ j ∆i j (A).
                                                                                                                                                                                      
        • Comatrice : On appelle comatrice de A la matrice des cofacteurs de A :                                                                            com(A) = (−1)i+ j ∆i j (A) 1⩽i, j⩽n .


    Le cofacteur de position (i, j) est égal, au signe près, au mineur de même position — mais comment                                                                                                                      
                                                                                                                                                                                               +         −   +   ···
ces signes sont-ils distribués ? La matrice ci-contre schématise leur distribution.                                                                                                            −
                                                                                                                                                                                              +
                                                                                                                                                                                                         +   −   ···
                                                                                                                                                                                                                    
                               1 0 0                        −1 3 2                                                                                                                                   −   +   ···
                                                                                                                                                                                                  b      b   b
                                                                                                                                                                                                                 b

                                                                                                                                                                                                  b      b   b       b

                                                                                                                                                                                                                         b
                                                                                                                                                                                                  b      b   b




Exemple      La comatrice de               1        1           −1                  est la matrice                  0    −1    0   . Vérifiez de tête !
                                           −2       0           −1                                                  0    1     1

    Finalement, nous avons démontré en introduction de ce paragraphe le théorème suivant.


   Théorème (Développement par rapport à une ligne ou une colonne) Soit A ∈ Mn (K).
                                                                                  Xn
      • Développement par rapport à une ligne : Pour tout i ∈ ¹1, nº :   det(A) =    (−1)i+ j ai j ∆i j (A).
                                                                                                                                                                         j=1
                                                                                                                                                                         X
                                                                                                                                                                         n
        • Développement par rapport à une colonne : Pour tout j ∈ ¹1, nº :                                                                                   det(A) =          (−1)i+ j ai j ∆i j (A).
                                                                                                                                                                         i=1


    Ces formules se comprennent sur des exemples simples. En voici un, où l’on développe par rapport à la première colonne :
                                      Ceci ne doit pas figurer sur vos copies, c’est juste pour expliquer.
                                       z                                                                   }|                                       {
               1    4       7                       1           4           7                             1     4   7              1    4       7
                                                                                                                                                             5   8    4         7    4        7
               2    5       8        = +1           2           5           8             − 2             2     5   8    + 3       2    5       8       = 6      9
                                                                                                                                                                   −2 6         9
                                                                                                                                                                                  +3 5        8
                                                                                                                                                                                                      = 0.
               3    6       9                       3           6           9                             3     6   9              3    6       9

    Ici, la nullité du déterminant montre que la matrice 3 × 3 considérée n’est pas inversible.
   Le développement par rapport à une ligne/colonne est souvent utile, mais dans la mesure du possible, il faut choisir de
développer par rapport à une ligne/colonne contenant beaucoup de zéros. En règle générale, il vaut mieux privilégier la
méthode du pivot, qui fournit davantage des résultats sous forme factorisée — car après tout, ce que l’on veut savoir d’un
déterminant, c’est souvent s’il est nul ou non.
                                                                                                                                       3ème colonne
                                                                                                                                   z        }|           {
               0        2       −1     1        2                   4           0         0
                                                                                                                                     2              4   0            1     2      0
               −1       0        0     2        −1                  0           0         2                                                                                             L 1 ← 21 L 1
Exemple                                    =                                                              L1 ← L1 + L3         = 1 × −1             0   2    = 4 × −1      0      1
               2        2        1    −1        2                   2           1         −1
                                                                                                                                     0              1   2            0     1      1     C3 ← 12 C3
               0        1        0     2        0                   1           0         2

                                                                1                    2            0
                                                                                                                                            1       2
                                           = 4 × −1                                 −1            0       L2 ← L2 − L3         = 4 × −1             −1
                                                                                                                                                       × 1 = 4.
                                                                0                    1            1

    Les déterminants tridiagonaux sont un exemple typique de développement fructueux par rapport à une ligne/colonne. Il
faut savoir faire !
                                                3           2               0        ···              0
                                                                                                      b




                                                1           3               2        ···
                                                                                                      b

                                                                                                      b




                                      ∗
Exemple      Pour tout n ∈ N :                                                                            = 2n+1 − 1.
                                                                                      b




                                                0           1               3                         0
                                                                                          b

                                                                                              b




                                                b
                                                        b               b             b




                                                                                                      2
                                                b           b               b             b

                                                                b               b             b
                                                b




                                                0       ···                 0             1           3 [n]

             Démonstration Pour tout n ∈ N∗ , notons Dn le déterminant de taille n étudié. Un développement par rapport à
             la première colonne fournit aisément la relation de récurrence suivante, vraie pour n ⩾ 3 : Dn = 3Dn−1 − 2Dn−2
             — il faut l’écrire soi-même pour s’en convaincre. La suite (Dn )n∈N∗ est donc récurrente linéaire d’ordre 2 de
             polynôme caractéristique X 2 −3X +2 = (X −1)(X −2). Il existe ainsi deux réels λ et µ pour lesquels Dn = λ2n +µ1n
             pour tout n ∈ N∗ . Cela dit, D1 = 3 et D2 = 7, donc λ = 2 et µ = −1.




                                                                                                                        10

## L6 p. 11
Christophe Bertault — Mathématiques en MPSI




   Théorème (Formule d’inversion) Pour tout A ∈ Mn (K) :                             Acom(A)⊤ = com(A)⊤ A = det(A) I n .
                                                 1
   En particulier, si A est inversible : A−1 =        com(A)⊤ .
                                               det(A)

                                                                                   Xn
             Démonstration Montrons seulement que Acom(A)⊤ = det(A) I n , i.e. que     aik (−1) j+k ∆ jk (A) = det(A)δi j pour
             tous i, j ∈ ¹1, nº. Soient i, j ∈ ¹1, nº.                             k=1

                • Pour i = j, le résultat n’est qu’un développement par rapport à la i ème ligne.
                • Et pour i 6= j ? Remplaçons dans A la j ème ligne par la i ème et notons B la matrice obtenue. Les i ème et j ème
                  lignes de B sont égales, donc det(B) = 0. Développons par ailleurs det(B) par rapport à sa j ème ligne. Les
                  mineurs ∆ jk (A) de A et ∆ jk (B) de B associés à cette ligne étant égaux :
                                           Xn                        Xn
                                                     j+k
                                                 (−1) aik ∆ jk (A) =     (−1) j+k b jk ∆ jk (B) = det(B) = 0.
                                                      k=1                        k=1
                                                                                                                 
                            a        c                                1                 1                 d    −c
Exemple      Pour tout A = b         d
                                             ∈ GL2 (K) :    A−1 =          com(A)⊤ =                      −b   a
                                                                                                                        .   Résultat bien connu !
                                                                    det(A)           ad − bc

$pourAttention  !   La formule d’inversion est plus satisfaisante pour l’esprit qu’en pratique et il ne faut surtout pas s’en servir
                                                                                       −1
       inverser une matrice concrète ! Elle ramène en effet le calcul de A au calcul de det(A) et com(A), c’est-à-dire au calcul
                                               2
d’un déterminant de taille n et de n déterminants de taille n − 1. Trop coûteux !


       5.5 DÉTERMINANTS MATRICIELS À COEFFICIENTS DANS K(X )
   Nos matrices ont généralement des nombres complexes pour coefficients, mais la théorie des déterminants que nous
venons de développer est valable sur n’importe quel corps. Et si on travaillait avec des matrices à coefficients dans K(X ), le
corps des fractions rationnelles à coefficients dans K ?
                                                                                                    X         Yn
   Pour tout A ∈ Mn (K(X )), les coefficients de A sont des fractions rationnelles, donc det(A) =      ǫ(σ)       aσ(i)i est lui-
                                                                                                                              σ∈Sn      i=1
même une fraction rationnelle. Cela dit, si les coefficients de A sont dans K[X ], i.e. si ce sont des polynômes, det(A) est
lui-même un polynôme et c’est ce qui arrivera le plus souvent.
   En particulier, la notion de polynôme caractéristique n’est pas au programme de MPSI, mais je tiens à ce que vous la
connaissiez dès maintenant et vous la retrouverez en deuxième année de toute façon.


    Théorème (Polynôme caractéristique d’une matrice carrée) Soit A ∈ Mn (K). Le polynôme χA(X ) = det(X I n − A)
   est appelé le polynôme caractéristique de A.
       (i) Degré et coefficient dominant : χA est unitaire de degré n.
       (ii) Racines : Les racines de χA (dans K) sont exactement les valeurs propres de A (dans K).
       (iii) Invariance par similitude : Deux matrices semblables de Mn (K) ont même polynôme caractéristique.


   Jusqu’ici, pour chercher les éléments propres d’une matrice carrée A, nous résolvions d’un coup d’un seul l’équation
AX = λX d’inconnue X ∈ Kn pour tout λ ∈ K. Grâce au polynôme caractéristique, nous pourrons désormais couper le travail
en deux. Généralement, on calcule d’abord χA, le spectre de A en découle et on sait ainsi tout de suite pour quelles valeurs
de λ il est intéressant de résoudre l’équation AX = λX .

             Démonstration
                        X       Y
                                n
                                                   
              (i)  χA =    ǫ(σ)   δσ(i)i X − aσ(i)i ,                    donc χA est un polynôme de degré au plus n. Dans cette somme,
                             σ∈Sn             i=1
                      cela dit, le terme associé à une permutation σ est de degré n si et seulement si σ(i) = i pour tout i ∈ ¹1, nº,
                                                                     Yn
                                                                                            Y  n
                      i.e. σ = Id, et le terme en question vaut ǫ(σ)      δσ(i)i X − aσ(i)i =     (X − aii ). Le résultat en découle.
                                                                               i=1                             i=1

               (ii)     Pour tout λ ∈ K :           λ est racine de χA    ⇐⇒         χA(λ) = 0                          ⇐⇒     det(λI n − A) = 0
                          ⇐⇒        A − λI n n’est pas inversible         ⇐⇒         Ker (A − λI n ) 6= {0}             ⇐⇒     λ est valeur propre de A.
                                                                                                 −1
               (iii) Soient A, B ∈ Mn (K). Si A et B sont semblables, alors B = P AP pour une certaine matrice P ∈ GLn (C),
                    donc χB (X ) = det(X I n − P −1 AP ) = det( P −1 (X I n − A) P ) = det(P)−1 det(X I n − A) det(P) = χA(X ).


                                                                          11

## L6 p. 12
Christophe Bertault — Mathématiques en MPSI


                                             1 · · · 1
Exemple      Si on note J la matrice                             de taille n, alors χJ = X n−1 (X − n). A fortiori, sp(J ) = {0, n}.
                                                b            b

                                                b            b

                                                b            b




                                                1 ··· 1

                                                      X −1        −1                           ···                      −1                                     1        −1          ···                  −1
                                                                                                                         b                                                                                   b
                                                                                               b                                                                                    b




                                                       −1        X −1                                                                                          1    X −1
                                                                                                   b                     b                                                              b                    b

                                                                                                       b                                                                                    b
                                                                                                                         b                                                                                   b




             Démonstration               χJ =            b
                                                                  b                            b
                                                                                                                                         = (X − n)             b
                                                                                                                                                                        b           b
                                                                                                                                                                                                                           C1 ← C1 + . . . + C n
                                                                                                                        −1                                                                               −1
                                                         b                b                        b                                                           b            b           b

                                                                              b                        b                                                                        b           b
                                                         b                                                                                                     b




                                                       −1         ···                          −1                      X − 1 [n]                               1        ···         −1                  X − 1 [n]

                                                                  1               −1                       −1                ···          −1
                                                                  0               X                        0                 ···          0              L2 ← L2 − L1
                                                                                                                                                                                        = X n−1 (X − n).
                                                                      b                                                                      b
                                                                                   b                       b                 b




                                              = (X − n)
                                                                                                                                                           b
                                                                      b                b                       b                 b           b
                                                                                                                                                           b
                                                                                           b                       b                 b
                                                                      b                                                                      b
                                                                                                                                                           b




                                                                      b
                                                                                                           b




                                                                                                                                 X         0     L n ← L n − L1
                                                                      b                                        b

                                                                                                                   b
                                                                      b




                                                                  0               ···                      ···                   0         X [n]
                                                                                                                                                                                                                                      !
                                                                                                                                                                                                1 x 1 x 12 · · · x 1n−1
Exemple Soient x 1 , . . . , x n ∈ C. Nous savons déjà que la matrice de Vandermonde                                 de x 1 , . . . , x n est
                                                                                                                                                                                                b        b         b           b

                                                                                                                                                                                                b        b         b           b

                                                                                                                                                                                                b        b         b           b




inversible si et seulement si x 1 , . . . , x n sont distincts.                              1 x n x n2 · · · x nn−1
                                                                        Y
Nous allons retrouver ce résultat en montrant que son déterminant vaut     (x j − x i ), mais honnêtement, si on veut seulement
                                                                                                                                                     1⩽i< j⩽n
la condition nécessaire et suffisante d’inversibilité des matrices de Vandermonde, le calcul qui suit est bien trop compliqué.

             Démonstration Pour tous x 1 , . . . , x n ∈ C, notons Vn (x 1 , . . . , x n ) le déterminant de Vandermonde de x 1 , . . . , x n
             et Vn+1 (x 1 , . . . , x n , X ) le déterminant de Vandermonde de x 1 , . . . , x n et X . Attention, Vn+1 (x 1 , . . . , x n , X ) est un
             polynôme !
                 • Fixons x 1 , . . . , x n ∈ C distincts. Un simple développement par rapport à la (n + 1)ème ligne montre que
                   Vn+1 (x 1 , . . . , x n , X ) = an X n + . . . + a1 X + a0 pour certains a0 , . . . , an ∈ C, donc Vn+1 (x 1 , . . . , x n , X ) est de
                   degré au plus n. En outre, an = Vn (x 1 , . . . , x n ).
                    Observons ensuite que Vn+1 (x 1 , . . . , x n , x i ) = 0 pour tout i ∈ ¹1, nº car les i ème et (n+1)ème lignes de la ma-
                    trice de Vandermonte sous-jacente sont identiques. Le polynôme Vn+1 (x 1 , . . . , x n , X ) admet ainsi x 1 , . . . , x n
                                                                                                                                     Y
                                                                                                                                     n
                    pour racines distinctes, donc pour une raison de degré : Vn+1 (x 1 , . . . , x n , X ) = Vn (x 1 , . . . , x n )   (X − x i ).
                                                                                                                                                                                                                                                    i=1
                 • En réalité, l’égalité obtenue reste vraie si x 1 , . . . , x n ne sont pas distincts car elle s’écrit alors 0 = 0.
                 • Finalement, pour tous x 1 , . . . , x n ∈ C :
                                                                                                                       Y
                                                                                                                       n−1                                                                                   Y
                                                                                                                                                                                                             n−2                          Y
                                                                                                                                                                                                                                          n−1
                          Vn (x 1 , . . . , x n ) = Vn−1 (x 1 , . . . , x n−1 )                                                      (x n − x i ) = Vn−2 (x 1 , . . . , x n−2 )                                        (x n−1 − x i )              (x n − x i )
                                                                                                                        i=1                                           j−1                                    i=1                          i=1
                                                                  Y
                                                                  1                                                                      Y
                                                                                                                                         n−1                        n Y
                                                                                                                                                                    Y                                                     Y
                                                    = V1 (x 1 )                   (x 2 − x i ) . . .                                             (x n − x i ) =                     (x j − x i ) =                                 (x j − x i ).
                                                                  i=1                                                                    i=1                        j=2 i=1                                            1⩽i< j⩽n




       6      DÉTERMINANT D’UN ENDOMORPHISME
    Nous sommes maintenant au point sur la notion de volume orienté généralisé, mais une question subsiste — comment
les endomorphismes se comportent-ils vis-à-vis d’un volume orienté ? On a noté ci-dessous B2 la base canonique de R2 .



                          y                 x                                     u(x, y) = (x + y, y − x)                                                                                              u( y)
                                                                                                                                                     
                              b
                                                                                                                                                 1   1
                                                                                                                                                                                                    b
                                                                                                                                                                                                                        u(x)
                                                                                       MatB2 (u) = −1                                                1


                                                                                                                                                                                                                                            
                                      2                −1                                                                                                                                              3                                   0
                       MatB2 (x, y) = 1                1
                                                                                                                                                                                MatB2 (u(x), u( y)) = −1                                   2
                                                                                                                                                                   =6                                                                              =3
                                                                       z       }|        {                    z }| {
    L’égalité MatB2 (u(x), u( y)) = MatB2 (u) × MatB2 (x, y) s’écrit : detB2 (u(x), u( y)) = det(MatB2 (u)) × detB2 (x, y) en
termes de déterminants, ce qui montre que u agit sur les aires orientées en les multipliant tous par det(MatB2 (u)) = 2. C’est
ce facteur 2 que nous appelons ci-après le déterminant de u.



                                                                                                                                 12

## L6 p. 13
Christophe Bertault — Mathématiques en MPSI




    Définition-théorème (Déterminant d’un endomorphisme) Soient E un K-espace vectoriel de dimension finie non
   nulle et u ∈ L (E). Le scalaire detB (u(B )) = det(MatB (u)) ne dépend pas de la base B choisie pour le calculer. On
   l’appelle déterminant de u, noté det(u).


$famille
    Attention !    Pour commencer, seul le déterminant d’un endomorphisme est ainsi défini. Ensuite, le déterminant d’une
         de vecteurs était relatif à une base, mais ce n’est plus le cas pour celui d’un endomorphisme.

             Démonstration Pour toutes bases B et B ′ de E, les matrices MatB (u) et MatB ′ (u) ont le même déterminant
             car elles sont semblables.


   Théorème (Déterminant de l’endomorphisme canoniquement associé à une matrice carrée) Soit A ∈ Mn (K). Si
           b l’endomorphisme de Kn canoniquement associé à A, alors det(A
   on note A                                                            b) = det(A).



                                                                    de la famille (C1 , . . . , Cn ) des colonnes de A dans la
             Démonstration Par définition, det(A) est le déterminant
                                                b ) = det MatB (A
             base canonique Bn de Kn , donc det(A               b ) = detB (C1 , . . . , Cn ) = det(A).
                                                              n           n




    Théorème (Propriétés du déterminant d’un endomorphisme) Soient E un K-espace vectoriel de dimension n et
   u, v ∈ L (E).
      (i) Effet d’un endomorphisme sur un déterminant de famille de vecteurs : Pour toute base B de E et pour
          toute famille X de n vecteurs de E : detB (u(X )) = det(u) detB (X ).
      (ii) Déterminant d’une composée :             det(uv) = det(u) det(v).
                                                                   AT TENTION !
          En particulier, pour tout λ ∈ K :      det(λu) = λn det(u).
      (iii) Caractérisation des automorphismes : u est un automorphisme de E si et seulement si det(u) 6= 0.
                                                                                 1
                                                 Le cas échéant : det(u−1 ) =        .
                                                                              det(u)

    D’après (ii) et (iii), det GL(E) est un morphisme de groupes de GL(E) dans K∗ .

$ Attention !         Le déterminant n’est pas linéaire. En général, si λ, µ ∈ K :      det(λu + µv) = λ det(u) + µ det(v).

             Démonstration      Donnons-nous une base B de E.
                                                      
               (i)     detB (u(X )) = det MatB (u(X )) = det(MatB (u) MatB (X )) = det(MatB (u)) det(MatB (X ))
                                                                                                             = det(u) detB (X ).
               (ii)     det(uv) = det(MatB (uv)) = det(MatB (u) MatB (v)) = det(MatB (u)) det(MatB (v)) = det(u) det(v).
               (iii) u est un automorphisme de E si et seulement si u(B ) est une base de E, autrement dit si et seulement si
                    detB (u(B )) 6= 0, ou encore det(u) 6= 0.


    Théorème      (Polynôme caractéristique d’un endomorphisme) Soient E un K-espace vectoriel de dimension n et
   u ∈ L (E).
      (i) Définition : Le polynôme caractéristique χMatB (u) de MatB (u) ne dépend pas de la base B de E choisie pour le
          calculer. On l’appelle le polynôme caractéristique de u, noté χu .
          Pour tout x ∈ K :      χu (x) = det( x Id E − u).
      (ii) Degré et coefficient dominant : χu est unitaire de degré n.
      (iii) Racines : Les racines de χu dans K sont exactement les valeurs propres de u.


             Démonstration Pour toutes bases B et B ′ de E, MatB (u) et MatB ′ (u) sont semblables dans Mn (K), donc
             X I n − MatB (u) et X I n − MatB ′ (u) le sont dans Mn (K(X )) avec la même matrice de passage, donc :
                                                                                  det( X I n − MatB (u)) = det(X I n − MatB ′ (u)).




                                                                 13

## L7 p. 2
2                                                             Chap. 5 Déterminants


Démonstration
  Si u⃗ = x ı⃗ + y ȷ⃗ et v⃗ = x ′ ı⃗ + y ′ ȷ⃗, alors :

         det(u⃗ , v⃗) = det(x ı⃗ + y ȷ⃗, x ′ ı⃗ + y ′ ȷ⃗) = x det(⃗                            ȷ , x ′ ı⃗ + y ′ ȷ⃗)
                                                                  ı , x ′ ı⃗ + y ′ ȷ⃗) + y det(⃗
                      = x x ′ det(⃗
                                  ı , ı⃗) + x y ′ det(⃗
                                                      ı , ȷ⃗) + y x ′ det(⃗
                                                                          ȷ , ı⃗) + y y ′ det(⃗
                                                                                              ȷ , ȷ⃗) = (x y ′ − y x ′ )det(⃗
                                                                                                                            ı , ȷ⃗) = x y ′ − y x ′
                                                                                                                                                         ■

B – Déterminant dans l’espace
L’espace euclidien est supposé muni d’une base orthonormée directe notée ⃗ı , ⃗ȷ , k⃗ .
                                                                                      

On rappelle que le déterminant de trois vecteurs u⃗ , v⃗ et w⃗ , également appelé produit mixte, est défini par :

                                                             det(u⃗ , v⃗, w⃗ ) = (u⃗ ∧ v⃗) · w⃗


                                                                          det(u⃗ , v⃗, w⃗ ) n’est rien d’autre que le volume algébrique
                                                                          du parallélépipède engendré par u,         ⃗ v⃗ et w⃗ . De plus,
                w⃗                                                        det(u⃗ , v⃗, w⃗ ) = 0 si et seulement si u⃗ , v⃗ et w⃗ sont copla-
                                                                          naires. Le parallélépipède engendré est alors « aplati », son
                     v⃗                                                   volume est nul.
                           u⃗
     Parallélépipède engendré par trois vecteurs


    Théorème 5.3
    Le déterminant vérifie les propriétés suivantes :
         (i) det est trilinéaire : l’application est linéaire par rapport à chacune de ses variables ;
        (ii) det est antisymétrique : permuter deux vecteurs revient à multiplier le déterminant par −1.
       (iii) (u⃗ , v⃗, w⃗ ) est une base de R3 si, et seulement si, det(u⃗ , v⃗, w⃗ ) ̸= 0.


    Théorème 5.4 : Expression du déterminant dans une base orthonormale directe
                                                                                                       ⃗ v⃗ et w⃗ dans la base orthonor-
    Si on note (x , y , z ), (x ′ , y ′ , z ′ ) et (x ′′ , y ′′ , z ′′ ) les coordonnées des vecteurs u,
    male directe ⃗ı , ⃗ȷ , k⃗ ,
                                      x         x′     x ′′
                         ⃗ v⃗, w⃗ ) = y
                     det(u,                     y′     y ′′ = x y ′ z ′′ + x ′ y ′′ z + x ′′ y z ′ − x ′′ y ′ z − y ′′ z ′ x − z ′′ x ′ y
                                      z         z′     z ′′



           II | Généralisation de la notion de déterminant
A – Déterminant d’une famille de vecteurs dans une base
E désignera dorénavant un K-espace vectoriel de dimension finie n , avec n ∈ N∗ .
On rappelle que toute permutation σ de ⟦1, n⟧ peut s’écrire comme composée de transpositions. Cette décom-
position n’est pas unique, mais la parité du nombre de transpositions est, quant à elle, invariante.

Exemple
            
   1 2 3 4 5                                     
               = 1 2 1 4 4 3 3 5 = 1 2 1 2 4 3 3 1 2 5 3 2
   4 1 5 3 2

On appelle signature l’application ϵ : Sn → {−1, 1} définie par ϵ(σ) = 1 si le nombre de transpositions dans une
décomposition de σ est pair, ϵ(σ) = −1 sinon. La signature est un morphisme de groupes.


© Mickaël PROST                                                                                                                             Année 2026/2027

## L7 p. 3
Partie II – Généralisation de la notion de déterminant                                                      3


   Définition 5.5
  Pour toute famille F de n vecteurs de E de matrice A dans une base B de E , on appelle déterminant
  de F dans la base B le scalaire :
                                                  X       n
                                                          Y
                                      detB (F ) =    ϵ(σ)   a σ(i ),i
                                                                      σ∈Sn          i =1



   Théorème 5.6
  Pour une base B de E , detB est l’unique forme n -linéaire alternée sur E vérifiant de plus detB (B) = 1.

On montre en fait que les formes n-linéaires alternées sont toutes proportionnelles et qu’une seule d’entre
elles prend la valeur 1 en B : c’est l’application « déterminant dans la base B ».

   Théorème 5.7 : Bases et déterminant
  Soient F = (u 1 , . . . , u n ) une famille de n vecteurs de E et B, B ′ deux bases de E .
    • Formule de changement de base :                      detB (•) = detB (B ′ ) × detB ′ (•)
    • Caractérisation d’une base :

                    (u 1 , . . . , u n ) libre       ⇐⇒      (u 1 , . . . , u n ) base de E           ⇐⇒   detB (u 1 , . . . , u n ) ̸= 0

                                                 1
       Dans ce cas, detF (B) =                        .
                                        detB (F )

On notera la proportionnalité des deux applications detB et detB ′ : elles sont identiques, à une constante
multiplicative près.
On dit que les bases B et B ′ définissent la même orientation si, et seulement si, detB (B ′ ) > 0. On définit de la
sorte une relation d’équivalence (elle est en particulier bien symétrique).

B – Déterminant d’une matrice carrée
1 – Définition et premières propriétés

   Définition 5.8
  Soit A ∈ Mn (K). On appelle déterminant de A le scalaire :

                                                                     X             n
                                                                                   Y
                                                          det(A) =          ϵ(σ)          a σ(i ),i
                                                                     σ∈Sn          i =1


Le déterminant de A est le déterminant dans la base canonique de Kn de la famille de ses vecteurs colonnes.
On remarquera que det(A) est un « polynôme en les coefficients de la matrice », cette observation sera par la
suite riche de conséquences.

   Théorème 5.9
  Soient A, B ∈ Mn (K) et λ ∈ K.
      (i) le déterminant est n-linéaire par rapport aux colonnes. En particulier, det(λA) = λn det(A).
      (ii) det(AB ) = det(A) × det(B ).
                                                                                                             1
     (iii) A ∈ GLn (K) si, et seulement si, det(A) ̸= 0. Dans ce cas, det(A −1 ) =                                .
                                                                                                           det(A)
     (iv) det(A ⊤ ) = det(A).
      (v) deux matrices semblables ont même déterminant.

La propriété (iv) indique que les propriétés du déterminant relatives aux colonnes sont valables pour les lignes.

Année 2026/2027                                                                                                           Lycée Louis-le-Grand – MP

## L7 p. 5
Partie II – Généralisation de la notion de déterminant                                              5


Exercice 1
                               2                −8       6    8
                                                               
                             3                 −9       5   10 
  Calculer le déterminant de                                   .
                              −3                0        1   −2
                               1                −4       0    6
  Par opérations successives, on trouve −36. La famille des vecteurs colonnes de cette matrice est une base de R4 .

Une autre possibilité pour calculer un déterminant consiste à le développer par rapport à une de ses lignes ou
une de ses colonnes.

   Définition 5.12 : Mineurs et cofacteurs
  Soit A = (a i , j ) ∈ Mn (K). On note A i , j la matrice obtenue en ôtant la i ème ligne et la j ème colonne de A.
  On appelle alors :
    • mineur relatif à a i , j le scalaire det(A i , j ).
    • cofacteur de a i , j le scalaire (−1)i + j det(A i , j ).
    • comatrice de A la matrice des cofacteurs de A.
  La comatrice est, en général, notée Com(A) ou A.
                                                e


Exemple                                    
                                  1 2 3
  On considère la matrice A = 4 5 6.
                                  7 8 9
                 
               1 2                                   1 2                                      1 2
   • A 2,3 =        , le mineur relatif à a 2,3 vaut     = −6 et le cofacteur associé (−1)2+3     = 6.
               7 8                                   7 8                                      7 8
                                                          
                                                              1       −2   1
     • La comatrice 1 de A est Com(A) = −3−2                         4    −2.
                                                              1       −2   1


   Théorème 5.13 : Développement par rapport à une ligne / à une colonne
  En conservant les mêmes notations,
                             n
                             X
    • ∀i ∈ ⟦1, n ⟧, det(A) =   (−1)i + j det(A i , j )a i , j (développement / ligne i )
                                        j =1
                                        n
                                        X
    • ∀ j ∈ ⟦1, n ⟧,        det(A) =         (−1)i + j det(A i , j ) a i , j (développement / colonne j )
                                        i =1
                                             |        {z          }
                                                 cofacteur


On retrouve immédiatement le déterminant d’une matrice triangulaire :

                      a 1,1     a 1,2   . . . a 1,n
                                        ..       ..            a 2,2       . . . a 2,n
                       0        a 2,2       .     .                        ..      ..
                       ..                             = a 1,1 × 0              .    . = · · · = a 1,1 × a 2,2 × · · · × a n,n
                                 ..     ..
                        .           .       . a n−1,n           0           0 a n,n
                       0         ...     0     a n,n

Exemples                                 
               1            2   5       −3
                                                                           
                                                     x            4   2x + 1
               0            8   0       0
  On pose A =                              et B =  2            x     3 .
              
               5            1   3       4 
                                                    −3x           0     5
               0            0   −2      2
     • En développant par rapport à L 2 , on trouve det(A) = −48.
     • Sans calcul, det(B ) est un polynôme en x de degré au plus 3.

  1. essayez de la calculer de tête.


Année 2026/2027                                                                                                      Lycée Louis-le-Grand – MP

## L7 p. 6
6                                                       Chap. 5 Déterminants


Exercice 2 – Polynôme caractéristique de la matrice compagnon (♥)
    Calculer det(x Ip − M ) où p ⩾ 2, (a 0 , . . . , a p −1 ) ∈ Kp , et :
                                                                                              
                                                             0     0       ···    0     −a 0
                                                                  ..       ..     ..
                                                         1
                                                                    .        .    .    −a 1  
                                                                  ..       ..            .. 
                                                     M = 0
                                                         
                                                                       .      .   0       . 
                                                          ..     ..       ..             .. 
                                                                                              
                                                             .      .         .   0        .
                                                             0    ···       0     1    −a p −1



La formule de développement par les lignes/colonnes nous permet de démontrer le résultat suivant.

    Théorème 5.14 : Formule d’inversion
    Soit A ∈ Mn (K). Alors, A × Com(A)⊤ = Com(A)⊤ × A = det(A)In .
                                                  1
    En particulier, si A est inversible, A −1 =        Com(A)⊤ .
                                                det(A)

Ce résultat joue davantage un rôle théorique que pratique dans le calcul de l’inverse d’une matrice.
                                                                         −1                  
                                              a b                       a b           1      d −b
Mais, très utile : si a d − b c ̸= 0, alors         est inversible et           =                   .
                                              c d                       c d       a d − b c −c  a

C – Déterminant d’un endomorphisme

    Théorème / Définition 5.15 : Déterminant d’un endomorphisme
    Soit f ∈ L (E ) avec E un K-e.v. de dimension n ∈ N∗ . det(MatB (f )) ne dépend pas de la base B choisie.
    On l’appelle déterminant de l’endomorphisme f et on le note det(f ).



    Théorème 5.16
    Soient f , g ∈ L (E ) et λ ∈ K.
        (i) det(idE ) = 1 et det(λf ) = λn det(f ).
        (ii) det(f ◦ g ) = det(f ) × det(g ).
                                                                                                      1
       (iii) f ∈ GL(E ) si, et seulement si, det(f ) ̸= 0. Dans ce cas, det(f −1 ) =                        .
                                                                                                    det(f )

Pour calculer le déterminant d’un endomorphisme, on se ramènera de façon quasi-systématique à un calcul
de déterminant matriciel.

D – Synthèse

    Théorème 5.17
    Soient B(e1 , . . . , en ), une base de E , f ∈ L (E ) et A sa matrice représentative dans la base B.

                                   f bijective      ⇐⇒       A inversible              ⇐⇒      rg(A) = n
                                                    ⇐⇒       det(A) = det(f ) ̸= 0
                                                    ⇐⇒       (f (e1 ), . . . , f (en )) est une base de E
                                                    ⇐⇒       detB (f (e1 ), . . . , f (en )) ̸= 0




© Mickaël PROST                                                                                                 Année 2026/2027
