# Partie II : lignes du tableau

| R54 | Notation : une matrice A ∈ Mn(K) de colonnes C1, ..., Cn est notée (C1 ... Cn) | notation | L1:p1,L3:p4,L4:p6,L5:p4,L8:p1 | II.A.1 | fusion (notation unifiée, voir notations.md) | |
| R55 | Définition : f : Mn(K) → K est linéaire par rapport à chacune des colonnes de sa variable lorsque, pour tout j, l'application C ↦ f(C1, ..., C, ..., Cn) (C en j-ème place) est linéaire ; terminologie « linéarité par rapport à la j-ème colonne » | définition | L1:p1,L2:p3,L3:p4,L5:p4-5 | II.A.1 | mixte (L2 dit « multi-linéaire » : vocabulaire HP, voir ligne dédiée) | |
| R56 | Exemples 1 et 2 : linéarité par rapport à la deuxième, puis à la troisième colonne | exemple | L1:p1-2 | II.A.1 | garder L1 | |
| R57 | Remarque : écriture explicite de la linéarité par rapport à une colonne (coefficients λa + μb dans la colonne) | remarque | L3:p4,L5:p5 | II.A.1 | fusion ; ERREUR L3 p4 « première ligne » au lieu de colonne (voir signalements) | |
| R58 | Exemple 1.1.1 : linéarité sur la deuxième colonne et mise en facteur d'un scalaire | exemple | L3:p4 | II.A.1 | garder L3 (calcul donné dans l'énoncé) | |
| R59 | Exemple 2 : mise en facteur de 5 dans une colonne ; linéarité sur la troisième colonne | exemple | L5:p5 | II.A.1 | garder L5 | |
| R60 | Définition : f est antisymétrique par rapport aux colonnes lorsque f(B) = -f(A) pour toute matrice B obtenue à partir de A en échangeant deux colonnes | définition | L1:p2,L2:p3,L3:p4 | II.A.1 | mixte (L3 : remarque « on dit aussi antisymétrique ») | |
| R61 | Remarque : on dit aussi que le déterminant est une forme n-linéaire (multilinéaire) | remarque | L3:p4,L5:p5,L2:p3,7 | II.A.1 | HP (vocabulaire des formes multilinéaires, hors programme PTSI et PT) ; fusion (L2 p7 : « forme n-linéaire alternée ») | |
| R62 | Remarque : il s'agit plutôt d'un théorème, la définition demanderait des objets hors programme | remarque | L3:p4 | II.A.2 | garder L3 | |
| R63 | Théorème fondamental (admis) : il existe une unique application det : Mn(K) → K linéaire par rapport à chacune des colonnes, antisymétrique par rapport aux colonnes, et telle que det(In) = 1 | théorème | L1:p2,L2:p3,L3:p3-4,L4:p6,L8:p3 | II.A.2 | mixte (n ⩾ 2 chez L1, L4, L8) ; contradiction C1 ; version du programme officiel (démonstration pour n ⩾ 4 hors programme ; L3 p3 recopie le programme) | |
| R64 | Théorème 1 (version L5) : unique application det linéaire par rapport à chaque colonne, nulle sur toute matrice ayant deux colonnes identiques, avec det(In) = 1 | théorème | L5:p4,7 | II.A.2 | contradiction C1 (caractérisation par « deux colonnes identiques », différente de celle du programme) ; garder les deux versions ; existence prouvée en VI.B.3, unicité admise (L5 p7) | |
| R65 | Notation : det(A), ou tableau des coefficients entre barres verticales | notation | L1:p2,L2:p3,L3:p4,L5:p4,L6:p7 | II.A.3 | fusion (Det de L2 renommé det) | |
| R66 | Notation : det(A) = det(C1, ..., Cn) où C1, ..., Cn sont les colonnes de A | notation | L2:p7,L5:p4 | II.A.3 | fusion | |
| R67 | Propriété : le déterminant d'une matrice diagonale est le produit des coefficients diagonaux | propriété | L1:p2,L3:p4-5,L5:p6 | II.B.1 | fusion (L1 exemple 4, L3 propriété, L5 corollaire 2) ; preuve L3 p5 (pointillés : principe seul lisible) et calcul L1 p2 | |
| R68 | Exemple 3 : déterminant diagonal 3 x 3 par linéarité successive sur les colonnes | exemple | L1:p2 | II.B.1 | garder L1 | |
| R69 | Exemple 4 (suite) : det(λIn) = λ^n et det((λ)) = λ pour une matrice de taille 1 | exemple | L1:p2 | II.B.1 | garder L1 | |
| R70 | Propriété : det(0n) = 0 et det(In) = 1 | propriété | L5:p5,L6:p7 | II.B.1 | garder L5 | |
| R71 | Exemple 1.1.2 : déterminants d1 (taille 2) et d2 (taille 3) de matrices anti-diagonales de 1 | exemple | L3:p4,12 | II.B.1 | garder L3 ; correction manuscrite illisible (L3 p12) | |
| R72 | Exemple 1.1.3 : déterminants de In, de λIn et de la matrice anti-diagonale Cn | exemple | L3:p4,12 | II.B.1 | garder L3 ; correction manuscrite illisible (L3 p12 ; fragment : ±1 selon n modulo 4) | |
| R73 | Propriété : si l'une des colonnes de A est nulle, det A = 0 | propriété | L1:p3,L8:p3 | II.B.2 | fusion ; preuve L1 p3 | |
| R74 | Propriété : le déterminant d'une matrice ayant deux colonnes égales est nul | propriété | L1:p3,L3:p5,L4:p6-7,L8:p3 | II.B.2 | fusion (énoncé du programme) ; preuves L1 p3, L3 p5, L4 p6-7 (même argument) | |
| R75 | Remarque : on dit que le déterminant est alterné | remarque | L3:p5,L5:p5 | II.B.2 | HP (vocabulaire des formes multilinéaires alternées, hors programme PTSI et PT) ; fusion | |
| R76 | Conséquence : si une colonne de A est combinaison linéaire des autres colonnes, det A = 0 | propriété | L1:p3,L3:p5,L5:p6 | II.B.2 | fusion ; preuves L1 p3, L3 p5 (pointillés) | |
| R77 | Propriété : le déterminant d'une matrice dont les colonnes sont liées est nul | propriété | L4:p6-7 | II.B.2 | garder L4 (formulation voisine de la ligne précédente, non fusionnée) ; preuve L4 p7 | |
| R78 | Exemple 5 : trois déterminants nuls sans calcul (colonnes égales, proportionnelles, demi-somme) | exemple | L1:p3 | II.B.2 | garder L1 | |
| R79 | Propriété : pour A ∈ Mn(K) et λ ∈ K, det(λA) = λ^n det(A) | propriété | L1:p5,L2:p3,L3:p5,L4:p7,L6:p7,L7:p3,L8:p3 | II.B.3 | fusion (énoncé du programme) ; preuves L1 p5, L3 p5 (pointillés), L4 p7 | |
| R80 | Exemples : det(3I2) = 9 et det(2I3) = 8 | exemple | L4:p7 | II.B.3 | garder L4 | |
| R81 | Mise en garde : on n'a aucune formule générale pour det(A + B) | mise en garde | L2:p3 | II.B.3 | garder L2 | |
| R82 | Mise en garde : le déterminant n'est pas linéaire ; en général det(λA + μB) ≠ λ det(A) + μ det(B) | mise en garde | L6:p7 | II.B.3 | garder L6 ; le symbole ≠ a été perdu à la conversion (texte converti « = »), voir signalements | |
| R83 | Mini-exercices : det(-In) ; det(λA) ; invariance par ajout d'une combinaison linéaire des autres colonnes | exemple | L5:p9 | II.B.3 | garder L5 ; sans correction | |
| R84 | Propriété : l'opération Cj ← Cj + λCk (k ≠ j) ne change pas le déterminant | propriété | L1:p3,L3:p5,L4:p7,L5:p5-6,L6:p9,L8:p4 | II.C.1 | fusion ; preuves L1 p3, L4 p7 (ERREUR dans la dernière égalité, voir signalements), L5 p6, L6 p9 | |
| R85 | Propriété : ajouter à une colonne une combinaison linéaire des autres colonnes ne change pas le déterminant | propriété | L1:p3,L2:p7,L3:p5-6,L5:p5,L7:p4,L8:p4 | II.C.1 | fusion ; preuve L3 p6 (pointillés) | |
| R86 | Propriété : multiplier une colonne par un scalaire λ ∈ K multiplie le déterminant par λ | propriété | L1:p6,L2:p7,L4:p7,L7:p4 | II.C.1 | fusion ; découle de la linéarité (L4 p7) | |
| R87 | Propriété : l'opération élémentaire de dilatation Cj ← λCj, avec λ ≠ 0, multiplie le déterminant par λ (L8 : det(A) = (1/λ) det(B)) | propriété | L3:p6,L5:p5,L8:p4 | II.C.1 | fusion (hypothèse λ ≠ 0 des trois sources ; non fusionnée avec la ligne précédente, qui vaut pour tout λ) ; L3 : symbole ≠ perdu à la conversion | |
| R88 | Propriété : échanger deux colonnes change le déterminant en son opposé | propriété | L1:p6,L2:p7,L3:p6,L4:p7,L5:p5-6,L7:p4,L8:p4 | II.C.1 | fusion ; preuve L5 p6 (déduite de la version C1) ; pour L3 et L4 c'est la définition | |
| R89 | Méthode 20.2 : comment manipuler les lignes ou les colonnes d'un déterminant (ajout de combinaison, colonne somme C' + C'', échange, une colonne fois λ, toutes les colonnes fois λ donne λ^n ; mêmes règles sur les lignes) ; remarque : on fait ainsi apparaître des zéros sans changer le déterminant | méthode | L2:p7 | II.C.1 | garder L2 (annexe C) ; L2 y parle de « forme n-linéaire alternée » (vocabulaire HP) | |
| R90 | Remarque : en pratique on ne multiplie presque jamais une colonne par un réel λ ≠ 1 | remarque | L3:p6 | II.C.1 | garder L3 | |
| R91 | Exemple 1.3.1 : déterminants obtenus après des opérations sur les colonnes (à compléter) | exemple | L3:p6,12 | II.C.1 | garder L3 ; correction manuscrite illisible (L3 p12) | |
| R92 | Exemple : effet d'opérations sur les colonnes de déterminants 2 x 2 (échange, mise en facteur, C1 ← C1 - C2) | exemple | L4:p8 | II.C.1 | garder L4 | |
| R93 | Propriété : si A et B sont équivalentes par colonnes, det(A) = 0 si et seulement si det(B) = 0 ; explication par les opérations élémentaires | propriété | L3:p7 | II.C.2 | garder L3 ; symbole d'équivalence perdu à la conversion, sens déduit de l'explication de la source (énoncé complété, voir signalements) | |
| R94 | Exemples 1.3.2 et 1.3.3 : calcul de déterminants (3 x 3 numérique, 2 x 2 littéral) par l'algorithme de Gauss-Jordan sur les colonnes | exemple | L3:p7,12-13 | II.C.2 | garder L3 ; correction manuscrite illisible (L3 p12-13) | |
| R95 | Théorème : le déterminant d'une matrice triangulaire (supérieure ou inférieure) est le produit de ses coefficients diagonaux | théorème | L1:p7,L2:p4,L3:p6,L4:p9-10,L5:p6-7,L6:p8,L7:p4,L8:p4 | II.D.1 | fusion (énoncé du programme) ; preuves : L1 p7 (récurrence et transposition), L4 p10 (développements successifs), L5 p7 (pivot sur les colonnes), L3 p6 (pointillés, même idée que L5), L6 p8 et L7 p4 (formule explicite, HP) | |
| R96 | Remarque : la transposée d'une triangulaire supérieure est triangulaire inférieure, d'où le résultat pour les triangulaires inférieures | remarque | L4:p10 | II.D.1 | garder L4 | |
| R97 | Exemple : déterminant triangulaire 3 x 3 égal à -2 | exemple | L6:p8 | II.D.1 | garder L6 | |
| R98 | Théorème : le déterminant d'une matrice triangulaire par blocs est le produit des déterminants des blocs diagonaux | théorème | L6:p8,L7:p4,L8:p4 | II.D.2 | HP (hors programme PTSI et PT) ; mixte (L6, L7 : r blocs ; L8 : deux blocs, « à savoir ») ; preuves L6 p8, L7 p4 | |
| R99 | Mise en garde : en général det((A B ; C D)) ≠ det(A)det(D) - det(B)det(C), même pour des blocs carrés | mise en garde | L7:p4 | II.D.2 | HP (hors programme PTSI et PT) ; garder L7 | |
| R100 | Exemple : déterminant 4 x 4 triangulaire par blocs égal à 14 | exemple | L6:p8 | II.D.2 | HP (hors programme PTSI et PT) ; garder L6 | |
| R101 | Exemple : déterminant 5 x 5 triangulaire par blocs | exemple | L7:p4 | II.D.2 | HP (hors programme PTSI et PT) ; garder L7 | |

# Passages sources

## L1 p. 1
Déterminant
                                       (option PSI)                             25
! Ce chapitre concerne uniquement les étudiants ayant choisi
  de suivre l’option PSI en deuxième année. !
  Dans ce chapitre, IK = IR ou IK = C et n est un entier naturel non nul.

  I    Déterminant d’une matrice carrée de taille n
  1    Cas général
  Notation
  Soit A ∈ Mn (IK). Si (C1 , . . . , Cn ) est la famille des colonnes de A, alors la matrice A
  pourra être notée [C1 , . . . , Cn ].

  Définition 1
   Une application f : Mn (IK) → IK est dite linéaire par rapport à chacune des
   colonnes de sa variable si, pour toute matrice A = [C1 , . . . , Cn ] ∈ Mn (IK) et
   pour tout j ∈ [[1, n]], l’application suivante est linéaire :
                                 IKn   −→ IK!                              "
                                   C   $−→ f [C1 , . . . , C , . . . , Cn ] .
                                                            ↑
                                                        j-ème place


  Terminologie
  Avec les notations ci-dessus, la linéarité de l’application :
                                       !                             "
                                C $→ f [C1 , . . . , C , . . . , Cn ]
                                                        ↑
                                                   j-ème place

  est appelée linéarité par rapport à la j -ème colonne.


  Soit f une application de M3 (IK) dans IK linéaire par rapport aux colonnes.
                  #         $         #           $
                    1 2 3               1 4 3
  Ex. 1. Si A = 4 5 6 et B = 4 10 6 , alors f (B) = 2f (A) par linéarité de f par
                    7 8 9               7 16 9
  rapport à la deuxième colonne.

## L1 p. 2
I Déterminant d’une matrice carrée de taille n
                           !            "           !             "                              !                   "
                         1 2 3                   1 2 5                                               1      2    8
       Ex. 2. Si B = 2 3 4 et C = 2 3 4 , alors, en posant A =                                       2      3    8 , on
                         3 4 5                   3 4 3                                               3      4    8
       a f (A) = f (B) + f (C) par linéarité de f par rapport à la troisième colonne.


       Définition 2
        Une application f : Mn (IK) → IK est dite antisymétrique par rapport aux
        colonnes de sa variable si, pour toute matrice A ∈ Mn (IK), on a f (B) = −f (A)
        où B est une matrice obtenue à partir de A en échangeant deux colonnes.

       On admet le théorème suivant.
       Théorème 1
         Soit n un entier naturel supérieur ou égal à 2 . Il existe une unique application,
         notée det et appelée déterminant, définie sur Mn (IK) à valeurs dans IK , vérifiant
         les propriétés suivantes :
          • det est linéaire par rapport à chacune des colonnes de sa variable ;
          • det est antisymétrique par rapport aux colonnes de sa variable ;
Exo
25.1      • det(In ) = 1 .

       Notation         Si A = (ai,j )1⩽i,j⩽n , le déterminant de A se note :
                                             #                              #
                                             # a1,1 · · · a1,j · · · a1,n #
                                             #                              #
                                             # ..           ..         .. #
                                             # .             .          . ##
                                             #
                                   det A = ## ai,1 · · · ai,j · · · ai,n ## .
                                             # .             ..         .. ##
                                             # ..             .          . #
                                             #
                                             # an,1 · · · an,j · · · an,n #


       Ex. 3. Soit (λ1 , λ2 , λ3 ) ∈ IK3 . En utilisant la linéarité successivement par rapport à chacune
       des colonnes, on a :
          #                  #      #               #         #              #
          # λ1     0      0 #      # 1      0    0 #         # 1      0   0 #
          #                  #     #                #        #               #
          # 0      λ2     0 # = λ1 # 0      λ2   0 # = λ1 λ2 # 0      1   0 # = λ1 λ2 λ3 det I3 = λ1 λ2 λ3 .
          # 0      0      λ3 #     # 0      0    λ3 #        # 0      0   λ3 #

                                                                                                                    
                                                                                    λ1     0         ...        0
                                                                                                    ..         .. 
                                                                  0                      λ2            .        . 
       Ex. 4. Plus généralement, pour toute matrice diagonale A =                                                    , on
                                                                   ..                    ..
                                                                                             .
                                                                                                     ..
                                                                                                        .            
                                                                                      .                          0
                                                                                      0   ...         0         λn
                   *
                   n
       a det A =         λk . En particulier, pour tout λ ∈ IK , on a det(λIn ) = λn et :
                   k=1


                                            ∀(λ) ∈ M1 (IK)    det(λ) = λ.




                                                                                                                         877

## L1 p. 3
Chapitre 25. Déterminant (option PSI)

Propriétés immédiates Soit A ∈ Mn (IK).
 • Si l’une des colonnes de A est nulle, alors det A = 0 . C’est une conséquence directe
   de la linéarité par rapport aux colonnes (l’image du vecteur nul vaut 0 ).
 • Si deux colonnes de A sont égales, alors det A = 0 . En eﬀet, échanger ces deux
   colonnes ne modifie pas la matrice ; par cette opération élémentaire, le déterminant
   est à la fois inchangé et transformé en son opposé par la propriété d’antisymétrie ;
   donc det A = 0 .
 • Si B est la matrice obtenue à partir de A en ajoutant à une colonne un multiple
   d’une autre colonne, alors det B = det A.
    En eﬀet, si B est obtenue par l’opération élémentaire Cj ← Cj +λCk , avec k #= j ,
    par linéarité de det par rapport à la j -ème colonne, det B = det A + λ det M
    où M est la matrice obtenue à partir de A en remplaçant la j -ème colonne par
    la k -ième ; comme deux colonnes de M sont égales, det M = 0 .
   Plus généralement, si l’on ajoute à une colonne de A une combinaison linéaire des
   autres colonnes, le déterminant est inchangé.
 • Si une colonne de A est combinaison linéaire des autres colonnes, alors det A = 0 .
   En eﬀet, en retranchant à cette colonne une « bonne » combinaison des autres
   colonnes, on fait apparaitre une colonne nulle et l’on ne change pas le déterminant.

Ex. 5. Sans les calculer explicitement, justifions que les déterminants suivants sont nuls :
                    !               !     !           !                 !             !
                    ! 2 1         2 !     ! 1   2   3 !                 ! 1   2    3 !
                    !               !     !           !                 !            !
                    ! 1 3         1 !,    ! 1   2   4 !      et         ! 2   3    4 !.
                    ! 0 0         0 !     ! 1   2   5 !                 ! 3   4    5 !

Le premier déterminant est nul, puisque les colonnes 1 et 3 sont identiques.
Le second aussi, puisque la matrice a deux colonnes proportionnelles.
Enfin, le troisième est nul car la deuxième colonne est la demi-somme des deux autres.
Ex. 6. Supposons que M soit une matrice de transvection : fixons (i, j) ∈ [[1, n]]2 distincts
et λ ∈ IK tel que M = Ti,j,λ .
Alors, par linéarité par rapport à la j -ème colonne, det M = det In + det M ! où M ! est une
matrice dont la i -ème colonne et la j -ème colonne sont proportionnelles. Ainsi, det M = 1 .


2     Cas des matrices de taille 2 et 3
Proposition 2
           "     #
             a c
  Soit A =         ∈ M2 (IK). Alors det A = ad − bc.
             b d
                                                                    "             # Démonstration page 887
                                                                         a    c
Principe de démonstration.               Vérifier que la fonction                   "→ ad − bc satisfait les
                                                                         b    d
hypothèses du théorème 1 de la page précédente.

                  "           #
                      1   2
Ex. 7. Pour A =                   , det(A) = 1 × 4 − 2 × 3 = −2 .
                      3   4



878

## L1 p. 5
Chapitre 25. Déterminant (option PSI)

       3     Propriétés du déterminant
       Déterminant et produit
       Proposition 4
         Soit A une matrice de Mn (IK) et λ un scalaire. Alors det(λA) = λn det(A).

       Démonstration. En utilisant la linéarité du déterminant par rapport à chacune des colonnes,
       on peut factoriser λ dans chaque colonne de la matrice λA .

       Proposition 5
         Soit A et B des matrices de Mn (IK). On a alors det(AB) = det A det B .
                                                                    Démonstration (non exigible) page 887

       Remarque
       Soit A et B deux matrices carrées de taille n. Alors on a :
                            det(AB) = det A det B = det B det A = det(BA).

       Ex. 9. Soit A ∈ Mn (IK) . Alors, par récurrence immédiate, on a :

                                          ∀p ∈ IN   det Ap = (det A)p .


       Proposition 6
         Une matrice A ∈ Mn (IK) est inversible si, et seulement si, det A "= 0 et alors :
Exo                                     !     "
25.3                                 det A−1 = (det A)−1 .

       Démonstration.
        • Supposons A inversible. Alors, AA−1 = In puis, par passage au détermi-
          nant, det A det A−1 = det In = 1 . Ainsi, det A #= 0 et det A−1 = det1 A ·
        • Supposons A non inversible. Alors il existe une colonne de la matrice A qui est combinaison
          linéaire des autres colonnes. Par propriété du déterminant, on obtient det A = 0 .


       Ex. 10. Soit A ∈ GLn (IK) . Alors, en utilisant l’exemple précédent avec la matrice A−1 , on a :

                                          ∀p ∈ ZZ   det Ap = (det A)p .

       Ex. 11. Soit (λ1 , . . . , λn ) ∈ IKn . Par linéarité du déterminant selon la dernière colonne et non
       inversibilité d’une matrice dont la dernière ligne est nulle, on a :
                 #                      # #                          # #                        #
                 # 1      (0)       λ1  # # 1             (0)    λ1  # # 1 0          ···    0  #
                 #   .               .. # #    .                  .. # #    .         ..     .. #
                 #                      # #                          # #                        #
                 # 0 ..               . # # 0 ..                   . # # 0 ..            .    . #
                 # . .                  #=# . .                      #+# . .                    #
                 # .                    # #                          # #                        #
                 # .   ..  1       λn−1 # # ..   ..        1    λn−1 # # ..   ..       1      0 #
                 # 0 ··· 0          λn
                                        # # 0 ···          0     0
                                                                     # # 0 ···         0     λ
                                                                                                #
                                                                                              n

                                           = 0 + λn det In = λn .




       880

## L1 p. 6
I Déterminant d’une matrice carrée de taille n

La proposition qui suit montre que deux matrices semblables ont même déterminant.
Proposition 7
  Soit A ∈ Mn (IK) et P ∈ GLn (IK). Alors on a :
                                    det(P −1 AP ) = det A.

Démonstration.       On calcule :
                        det(P −1 AP ) = det P −1 det A det P = det A.

Remarque
On peut aussi obtenir ce résultat en utilisant la remarque de la page 880 :
                        !          "        !         "
                    det P −1 (AP ) = det (AP )P −1 = det A.

Déterminant et transposition
Le résultat suivant induit que A "→ det(A) est aussi une application linéaire et anti-
symétrique par rapport aux lignes de sa variable.
Proposition 8
                                                       ! "
  Étant donné une matrice A ∈ Mn (IK), on a det A = det AT .
                                                         Démonstration (non exigible) page 888


Ex. 12. Soit A ∈ An (IK) une matrice antisymétrique de taille impaire. Alors :

          det(A) = det(AT ) = det(−A) = (−1)n det(A) = − det(A),                 (n est impair)
donc det(A) = 0 .


Grâce à la proposition 8, tout ce qui a été dit jusqu’à présent à propos des colonnes de
la matrice peut se dire aussi pour les lignes. On peut donc énoncer les règles suivantes.
 • Si une matrice a deux colonnes (ou deux lignes) identiques, son déterminant est
   nul.
 • Si l’on échange deux colonnes (ou deux lignes) d’une matrice, on change son dé-
   terminant en son opposé.
 • Si l’une des colonnes (respectivement lignes) d’une matrice est combinai-
   son linéaire des autres colonnes (respectivement des autres lignes), alors son
   déterminant est nul.
 • Si une matrice a une colonne (ou une ligne) nulle, son déterminant est nul.
 • Le déterminant d’une matrice est inchangé si l’on ajoute à une colonne (respecti-
   vement à une ligne) une combinaison linéaire des autres colonnes (respectivement
   des autres lignes).
 • Si l’on multiplie une colonne (ou une ligne) d’une matrice par un scalaire λ, son
   déterminant est multiplié par λ.

                                                                                          881

## L1 p. 7
Chapitre 25. Déterminant (option PSI)


    Point méthode Ces règles de transformation d’un déterminant permettent :
    • soit de prouver qu’il est nul ;
    • soit d’introduire dans une colonne (respectivement une ligne) un maximum de 0
      afin d’utiliser avec profit les résultats qui vont suivre, à savoir développer par
      rapport à une colonne ou une ligne.

4     Développement suivant une colonne ou une ligne
On suppose dans cette partie n ⩾ 2 .
Proposition 9
  Soit A une matrice carrée de la forme :
                                                                        
                                                                    ∗
                                    
                                                A!                  ..   
                                                                    .   
                                  A=                                    .
                                                                   ∗    
                                            0 ··· 0            an,n
    Alors det A = an,n det A! .
                                                                Démonstration (non exigible) page 889

Corollaire 10
  Soit A une matrice carrée de la forme :
                                                                        
                                                                    0
                                    
                                                A!                  ..   
                                                                    .   
                                  A=                                    .
                                                                   0    
                                            ∗ ··· ∗            an,n

    Alors det A = an,n det A! .

Démonstration.       C’est une conséquence directe du résultat précédent et de la conservation
du déterminant par transposition.

Corollaire 11
  Soit A = (ai,j )1⩽i,j⩽n une matrice triangulaire de Mn (IK). Alors on a :
                                                     n
                                                     '
                                          det A =          ai,i .
                                                     i=1


Démonstration.
 • Comme le déterminant d’une matrice est égal au déterminant de sa transposée, il suﬃt de
   démontrer le résultat pour les matrices triangulaires supérieures.
 • Si A est triangulaire supérieure, la proposition 9 nous donne :
                                         det A = an,n det A! ,
     où A! est la sous-matrice de A obtenue en supprimant la dernière ligne et la dernière colonne.
     Le résultat est alors immédiat par récurrence.


882

## L2 p. 3
Résumé de cours

Déterminant d'une matrice carrée

Définition

**Théorème-Définition 20.1.** — Il existe une seule fonction $f : \mathcal{M}_n(\mathbb{K}) \to \mathbb{K}$ vérifiant les propriétés suivantes :
- La fonction $f$ est **multi-linéaire**, c'est-à-dire linéaire par rapport à chaque colonne des matrices carrées de $\mathcal{M}_n(\mathbb{K})$ : si $C_1,\cdots,C_n$ sont des matrices colonnes de $\mathcal{M}_{n,1}(\mathbb{K})$, pour tout $j\in\{1,\cdots,n\}$, l'application $X\mapsto f(C_1,\cdots,C_{j-1},X,C_{j+1},\cdots,C_n)$ est linéaire de $\mathcal{M}_{n,1}(\mathbb{K})$ vers $\mathbb{K}$ (en identifiant chaque matrice carrée avec le $n$-uplet de ses colonnes).
- La fonction $f$ est **anti-symétrique**, c'est-à-dire que pour toute matrice carrée $A$, si $B$ est la matrice obtenue à partir de $A$ en échangeant deux de ses colonnes, alors $f(B) = -f(A)$.
- On a : $f(I_n) = 1$.
Cette unique application $f$ est appelée **déterminant** et si $A\in\mathcal{M}_n(\mathbb{K})$ est une matrice carrée, le nombre $\mathrm{Det}(A)\in\mathbb{K}$ est appelé **déterminant de la matrice $A$**.

Notation : Si $A = (a_{ij})$ matrice $n\times n$ (a11 a12 ... a1n / a21 a22 ... a2n / ... / an1 an2 ... ann), on note $\mathrm{Det}\,A$ le même tableau entre barres verticales.

Propriétés du déterminant des matrices carrées

**Théorème 20.2.** — Le déterminant vérifie les propriétés suivantes sur l'espace $\mathcal{M}_n(\mathbb{K})$ :
- pour toutes matrices $A$ et $B$, on a $\mathrm{Det}(A\times B) = \mathrm{Det}(A)\times\mathrm{Det}(B)$
- pour toute matrice $A\in\mathcal{M}_n(\mathbb{K})$ et tout scalaire $\lambda\in\mathbb{K}$, $\mathrm{Det}(\lambda\cdot A) = \lambda^n\cdot\mathrm{Det}(A)$
- pour toute matrice $A\in\mathcal{M}_n(\mathbb{K})$, $\mathrm{Det}({}^tA) = \mathrm{Det}(A)$

Remarque : on n'a aucune formule, en général, pour $\mathrm{Det}(A+B)$.

Développement suivant une ligne ou une colonne

Définition : $A = (a_{ij})_{1\leqslant i,j\leqslant n}\in\mathcal{M}_n(\mathbb{K})$ une matrice carrée d'ordre $n$. On appelle **mineur d'indices** $(i_0,j_0)$, le nombre :
$$\Delta_{i_0j_0} = (-1)^{i_0+j_0}\cdot\mathrm{Det}(A_{i_0j_0}),$$
où $A_{i_0j_0}$ est la matrice carrée d'ordre $n-1$ obtenue à partir de la matrice $A$, en supprimant sa $i_0^{\text{ième}}$ ligne et sa $j_0^{\text{ième}}$ colonne.

**Théorème 20.3.** — Développement par une ligne ou une colonne. Soit $A=(a_{i,j})_{1\leqslant i,j\leqslant n}\in\mathcal{M}_n(\mathbb{K})$ et $(i_0,j_0)\in[\![1,n]\!]^2$,
- $\mathrm{Det}(A) = \sum_{j=1}^{n} a_{i_0,j}\Delta_{i_0,j}$
- $\mathrm{Det}(A) = \sum_{i=1}^{n} a_{i,j_0}\Delta_{i,j_0}$

(pied de page : DÉTERMINANTS*, p. 597)

## L2 p. 4
**Proposition 20.4.** — Déterminant d'une matrice triangulaire. Soit $A=(a_{i,j})_{1\leqslant i,j\leqslant n}\in\mathcal{M}_n(\mathbb{K})$ une matrice triangulaire (supérieure ou inférieure) d'ordre $n$. Alors
$$\mathrm{Det}(A) = a_{1,1}\times a_{2,2}\times\cdots\times a_{n,n} = \prod_{i=1}^{n} a_{i,i}$$
Ainsi, le déterminant d'une matrice triangulaire est égal au produit des coefficients diagonaux.

Déterminant d'une famille de $n$ vecteurs, d'un endomorphisme de $E$

Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension finie $n$.

Déterminant d'une famille de vecteurs selon une base $\mathcal{B}$

Définition : Soit $\mathcal{B}=(e_1,\ldots,e_n)$ une base de $E$, $\mathcal{F}=(a_1,\ldots,a_n)$ une famille de $n$ vecteurs. On appelle **déterminant de la famille $\mathcal{F}$ selon la base $\mathcal{B}$**, le déterminant de la matrice représentative de $\mathcal{F}$ dans la base $\mathcal{B}$. Ce déterminant est noté $\mathrm{Det}_{\mathcal{B}}(\mathcal{F})$. Ainsi, si $\mathsf{M}_{\mathcal{B}}(a_1,\ldots,a_n)=A\in\mathcal{M}_n(\mathbb{K})$, on note $\mathrm{Det}_{\mathcal{B}}(\mathcal{F})=\mathrm{Det}(A)$.

Interprétation géométrique :
- Si $E=\mathbb{R}^2$, notons $\mathcal{B}=(e_1,e_2)$ la base canonique de $E$. Pour tout couple $(x_1,x_2)\in E^2$, le déterminant $\mathrm{Det}_{\mathcal{B}}(x_1,x_2)$ est l'aire algébrique du parallélogramme engendré sur les vecteurs $x_1$ et $x_2$. Cette aire est comptée positivement si $(x_1,x_2)$ est directe, négativement sinon.
Plus précisément, l'échelle de calcul d'aire est donnée par : l'aire du carré engendré par la base canonique $\mathcal{B}$ vaut 1 et l'aire algébrique a un signe. En notant $\mathcal{A}$ l'aire géométrique du parallélogramme reposant sur $x_1$ et $x_2$, puis $\theta\in\,]-\pi,\pi]$, l'angle permettant de passer de $x_1$ à $x_2$, alors l'aire algébrique vaut $+\mathcal{A}$ si $\theta\in[0,\pi]$ et vaut $-\mathcal{A}$ si $\theta\in\,]-\pi,0[$.
[FIGURE p. 4 : deux parallélogrammes sur $x_1,x_2$, angle $\theta$, aires $+\mathcal{A}$ et $-\mathcal{A}$]
On retrouve le fait que la famille $(x_1,x_2)$ est une base si et seulement si les vecteurs $x_1$ et $x_2$ ne sont pas colinéaires, si et seulement si le parallélogramme est non aplati, si et seulement si son aire géométrique est non nulle, si et seulement si $\mathrm{Det}_{\mathcal{B}}(x_1,x_2)\neq 0$.
- Lorsque $E=\mathbb{R}^3$ (correspondant à $n=3$) est l'espace muni de la base canonique $\mathcal{B}$, pour tout triplet $(x_1,x_2,x_3)\in E^3$ le déterminant $\mathrm{Det}_{\mathcal{B}}(x_1,x_2,x_3)$ est le volume algébrique du parallélépipède engendré par les trois vecteurs $x_1$, $x_2$ et $x_3$.
[FIGURE p. 4 : parallélépipède sur $x_1,x_2,x_3$, volume $+\mathcal{V}$]
On retrouve le fait que la famille $(x_1,x_2,x_3)$ est une base si et seulement si les vecteurs $x_1$, $x_2$ et $x_3$ ne sont pas coplanaires, si et seulement si le parallélépipède est non aplati, si et seulement si son volume géométrique est non nul, si et seulement si $\mathrm{Det}_{\mathcal{B}}(x_1,x_2,x_3)\neq 0$.

(pied de page : p. 598, CHAPITRE 20)

## L2 p. 7
3. Dans le cas d'une matrice carrée d'ordre $n\geqslant3$, le **théorème 20.3** donne $\mathrm{Det}(A)$ comme une combinaison linéaire de $n$ déterminants d'ordre $n-1$ : on peut donc itérer ce processus pour ce ramener à des calculs de déterminants d'ordre 2.
À chaque étape, on prendra soin de choisir une rangée avec un maximum de coefficients nuls pour limiter les calculs ! Au besoin, on pourra même effectuer des opérations sur les lignes ou les colonnes des déterminants successifs de façon à faire apparaître des coefficients nuls.

La fiche méthode qui suit résume cet algorithme de calcul :

**Méthode 20.1.** — Comment calculer le déterminant d'une matrice carrée.
En pratique, pour calculer le déterminant d'une matrice $A$ carrée d'ordre $n$ :
[1] Effectuer des manipulations sur lignes ou colonnes pour faire apparaître des zéros.
[2] Développer par rapport à une ligne ou une colonne comportant un maximum de zéros.
→ On se ramène ainsi à des déterminants avec une ligne et une colonne de moins.
[3] Reprendre à l'étape [1] jusqu'à se ramener à des déterminants de taille $2\times2$.

Mise en œuvre : exercice 20.3, exercice 20.4, exercice 20.5.

Opérations élémentaires sur les lignes ou les colonnes d'un déterminant
La définition de l'application $A\mapsto\mathrm{Det}(A)$ comme forme $n$-linéaire alternée sur les colonnes de $A$ conduisent aux règles de calcul suivantes :

**Méthode 20.2.** — Comment manipuler les lignes ou colonnes d'un déterminant.
Soit $A\in\mathcal{M}_n(\mathbb{K})$, notons $C_1,\ldots,C_n$ ses colonnes et $\mathrm{Det}(A)=\mathrm{Det}(C_1,\ldots,C_n)$.
- Lorsqu'on ajoute à $C_j$ une combinaison d'autres colonnes, le déterminant est inchangé :
$\mathrm{Det}(C_1,\ldots,C_j+\sum_{i\neq j}\lambda_i\cdot C_i,\ldots,C_n)=\mathrm{Det}(C_1,\ldots,C_j,\ldots,C_n)$
- Si $C_j=C_j'+C_j''$, le déterminant de $A$ est la somme des deux déterminants obtenus :
$\mathrm{Det}(C_1,\ldots,C_j'+C_j'',\ldots,C_n)=\mathrm{Det}(C_1,\ldots,C_j',\ldots,C_n)+\mathrm{Det}(C_1,\ldots,C_j'',\ldots,C_n)$
- Lorsqu'on échange deux colonnes $C_i\leftrightarrow C_j$, le déterminant change de signe :
$\mathrm{Det}(C_1,\ldots,C_i,\ldots,C_j,\ldots,C_n)=-\mathrm{Det}(C_1,\ldots,C_j,\ldots,C_i,\ldots,C_n)$
- Lorsqu'on multiplie **une** colonne par $\lambda\in\mathbb{K}$, $\mathrm{Det}\,A$ est multiplié par $\lambda$ :
$\mathrm{Det}(C_1,\ldots,\lambda\cdot C_j,\ldots,C_n)=\lambda\,\mathrm{Det}(C_1,\ldots,C_j,\ldots,C_n)$
- Lorsqu'on multiplie **toutes** les colonnes par $\lambda\in\mathbb{K}$, $\mathrm{Det}\,A$ est multiplié par $\lambda^n$ :
$\mathrm{Det}(\lambda\cdot C_1,\ldots,\lambda\cdot C_j,\ldots,\lambda\cdot C_n)=\lambda^n\mathrm{Det}(C_1,\ldots,C_j,\ldots,C_n)$
Comme le déterminant d'une matrice carrée est égal à celui de sa transposée, les mêmes règles de calcul ont lieu pour les lignes de $A$.

Remarque : au moyen d'opérations élémentaires, on peut donc faire apparaître un maximum de zéros sur une colonne $C_j$ ou une ligne $L_i$ de la matrice $A$. Ces manipulations changent les coefficients de la matrice $A$ mais le déterminant reste identique !

(pied de page : DÉTERMINANTS*, p. 601)

## L3 p. 3
Chapitre 7       DÉTERMINANTS
Sommaire
1. Déterminant d'une matrice carrée
       1. 1. Définition
       1. 2. Propriétés du déterminant
       1. 3. Opérations élémentaires sur un déterminant
       1. 4. Caractérisation d'une matrice inversible
       1. 5. Déterminants et opérations matricielles
       1. 6. Calcul d'un déterminant
2. Déterminant d'une famille de vecteurs
3. Déterminant d'un endomorphisme
Programme
B - Déterminants
Les déterminants, introduits en première année dans le cadre de la géométrie du plan ou de l’espace, sont généralisés à
la dimension n et aux cadres matriciel et vectoriel.
Les capacités attendues sont la connaissance et l’utilisation des propriétés du déterminant permettant un calcul simple
via des opérations élémentaires. Tout excès de technicité est exclu et l’outil informatique est utilisé dès que le calcul
s’avère trop lourd.
Le vocabulaire des formes multilinéaires alternées, le groupe symétrique et les formules de Cramer sont hors programme.

                  CONTENUS                                          CAPACITES & COMMENTAIRES
a) Déterminant d’une matrice carrée
Il existe une unique application det : Mn(K) → K vérifiant     La démonstration de ce théorème pour n  4 et la notion
les trois propriétés suivantes :                               générale de forme multilinéaire sont hors programme.
   i. det est linéaire par rapport à chacune des colonnes de   Pour n  {2 , 3}, on fait le lien avec le produit mixte de
sa variable ;                                                  deux ou trois vecteurs.
   ii. det est antisymétrique par rapport aux colonnes de sa
variable ;
   iii. det(In) = 1.
b) Propriétés du déterminant
Le déterminant d’une matrice ayant deux colonnes égales
est nul.
Expression de det(λA) pour λ  K et A  Mn(K).
Effet sur un déterminant des opérations élémentaires en        Les étudiants doivent savoir calculer un déterminant par
colonnes.                                                      opérations élémentaires sur les colonnes.
Déterminant d’une matrice triangulaire.
Une matrice carrée est inversible si et seulement si son       Le déterminant d'une matrice carrée est nul si et seulement
déterminant est non nul.                                       si la famille de ses colonnes est liée.
Déterminant d’un produit de matrices carrées.                  La démonstration est hors programme.
Déterminant de l’inverse.
Déterminant de la transposée.                                  La démonstration est hors programme.
                                                               Le déterminant vérifie les mêmes propriétés vis-à-vis des
                                                               lignes que des colonnes.
Développement par rapport à une colonne ou une ligne du        La démonstration n'est pas exigible.
déterminant d’une matrice.                                     La notion de comatrice est hors programme.

c) Déterminant d'une famille de vecteurs, d'un endomorphisme
Déterminant d'une famille de vecteurs dans une base.           La formule de changement de base pour un déterminant
Caractérisation des bases.                                     est hors programme.
Déterminant d'un endomorphisme. Caractérisation des            Traduction sur le déterminant d'un endomorphisme des
automorphismes.                                                propriétés relatives au déterminant d'une matrice.




                                                                                                                            2

## L3 p. 4
Chapitre 7         DÉTERMINANTS

1. Déterminant d'une matrice carrée
       1. 1. Définition
En fait, il s'agit plutôt d'un théorème. La définition est trop compliquée à donner. Il faudrait définir avant cela des objets
mathématiques qui ne sont pas au programme.

Théorème
Il existe une unique application de Mn(K) dans K, appelée déterminant, telle que :
          (i) le déterminant est linéaire par rapport à chacune des colonnes.
          (ii) l’échange de deux colonnes a pour effet de multiplier le déterminant par −1.
          (iii) le déterminant de la matrice unité In vaut 1.

Remarque : (i) On dit aussi que le déterminant est une forme n-linéaire (multilinéaire).
           (ii) On dit aussi que le déterminant est antisymétrique.

Notations
Cette application est notée det. Si A = (ai,j)1  i , j  n est une matrice de Mn(K), alors son déterminant est noté de la façon suivante :
                                                  𝑎1,1 ⋯ 𝑎1,𝑛
                                     det(A) = | ⋮             ⋱     ⋮ |.
                                                  𝑎𝑛,1 ⋯ 𝑎𝑛,𝑛

Autrement dit, (i) s'écrit aussi : pour tout couple (λ ; µ)  K 2, pour toute matrice A = (ai,j)  Mn(K), et B = (bi,1)  Mn,1(K), on a la
                                              𝝀𝑎1,1 + µ𝑏1,1 𝑎1,2 ⋯ 𝑎1,𝑛             𝑎1,1 𝑎1,2 ⋯ 𝑎1,𝑛              𝑏1,1 𝑎1,2 ⋯ 𝑎1,𝑛
linéarité par rapport à la première ligne : |       ⋮          ⋮           ⋮ | = λ| ⋮       ⋮            ⋮ | + µ| ⋮        ⋮           ⋮ |.
                                             𝝀𝑎𝑛,1 + µ𝑏𝑛,1 𝑎𝑛,2 ⋯ 𝑎𝑛,𝑛              𝑎𝑛,1 𝑎𝑛,2 ⋯ 𝑎𝑛,𝑛              𝑏𝑛,1 𝑎𝑛,2 ⋯ 𝑎𝑛,𝑛
Je trouve qu'on comprend mieux en notant les colonnes des matrices. Par exemple A = (C1 C2 … Cn).
On peut alors écrire : det(λC1 + µC1ʼ C2 … Cn) = λ.det(C1 C2 … Cn) + µ.det(C1ʼ C2 … Cn).
En généralisant la linéarité à la colonne i, cela donne :
                  det(C1 … Ci−1 λCi + µCiʼ Ci+1 … Cn) = λ.det(C1 … Ci−1 Ci Ci+1 … Cn) + µ.det(C1 … Ci−1 Ciʼ Ci+1 … Cn).

                  1     𝟐+𝟑       −1      1     𝟐    −1     1     𝟑   −1       1      3      𝟔      1     3     𝟑
Exemple 1.1.1. : |2     𝟑+𝟐        5 | = |2     𝟑    5 | + |2     𝟐    5 | et |2     −1     −𝟐| = 2|2    −1    −𝟏|.
                  0    −𝟏 + 𝟒      2      0    −𝟏    2      0     𝟒    2       0      4     𝟏𝟐      0     4     𝟔
                                                                             0   0    1
                                                              0   1
Exemple 1.1.2. : Calculer les déterminants suivants d1 = |          |, d2 = |0   1    0|.
                                                              1   0
                                                                             1   0    0
                                                                                                         0            ⋯   0   1
                                                                                                         ⋮            ⋰   ⋰   0
Exemple 1.1.3. : Soit n  ℕ*. Calculer les déterminants des matrices : A = In, B = λIn (λ  K) et Cn = (                        )  Mn(ℝ).
                                                                                                         0            ⋰   ⋰   ⋮
                                                                                                         1            0   ⋯   0

Remarque : On verra un peu plus loin dans la leçon que :
• Le déterminant d'une matrice de M2(K) correspond au produit mixte de deux vecteurs dans le plan.
Si A  de M2(K), alors | det(A) | correspond à l'aire du parallélogramme construit sur les vecteurs représentés par les
colonnes de A.
• Le déterminant d'une matrice de M3(K) correspond au produit mixte de trois vecteurs dans l'espace.
Si A  de M3(K), alors | det(A) | correspond au volume du parallélépipède construit sur les vecteurs représentés par les
colonnes de A.

                                                                                               1   1    −1
                                                                             2     3
Exemple 1.1.4. : Calculer le déterminant des matrices suivantes : A = (              ) et B = (0   1    1 ).
                                                                             4     5
                                                                                               1   0    0

         1. 2.     Propriétés du déterminant
Propriété
Le déterminant d'une matrice diagonale est égal au produit des coefficients de la diagonale.
Autrement dit, si A = diag(λ1 ; … ; λn)  Mn(K), alors det(A) = ∏𝑛𝑖=1 𝜆𝑖 .

                                                                                                                                 1

## L3 p. 5
Démonstration
       Soit A = diag(λ1 ; … ; λn)  Mn(K).
       Principe : On utilise la linéarité successivement sur chacune des colonnes jusqu'à obtenir λ 1  …  λn det(In).
       Raisonnement par pointillés.

        ……………………………………………………………………………………………………………………
                                                            ニ

        ……………………………………………………………………………………………………………………

        …………………………………………………………………………………………………………………❑

Propriété
Le déterminant d'une matrice ayant deux colonnes égales est nul.

Démonstration

        Soit
        ……………………………………………………………………………………………………………………

        On intervertit les deux colonnes i et j, on obtient une matrice B=A
        ……………………………………………………………………………………………………………………

        Or det(B)=-det(A) donc det(A)=-det(A) donc det(A)=0
        …………………………………………………………………………………………………………………❑

Remarque : On dit que le déterminant est alterné.

Conséquence
Le déterminant d'une matrice est nul si une colonne est une combinaison linéaire d'autres.

Démonstration

        Soit     Soit                   avec
        ……………………………………………………………………………………………………………………

       Par multilinéarité
        ……………………………………………………………………………………………………………………
                           contient 2 colonnes identiques la k-ème et la j-ème
        ……………………………………………………………………………………………………………………

        ……………………………………………………………………………………………………………………

        …………………………………………………………………………………………………………………❑

Propriété
Pour toute matrice A  Mn(K), pour tout λ  K, det(λA) = λ ndet(A).

Démonstration
       Soit A = (C1 … Cn)  Mn(K) et λ  K. Donc λA = (λC1 … λCn).
       Principe : On utilise la linéarité successivement sur chacune des colonnes comme pour les matrices diagonales
       jusqu'à obtenir λ  …  λ det(A).
       Raisonnement par pointillés.

        ……………………………………………………………………………………………………………………

               ⼆⼏ λ
        ……………………………………………………………………………………………………………………

        …………………………………………………………………………………………………………………❑

        1. 3.    Opérations élémentaires sur un déterminant
Théorème
(i) Le déterminant d'une matrice ne change pas si on ajoute à une colonne une combinaison linéaire d'une autre colonne.
                                          Cj  Cj + λ Ck avec k  j et λ  K.
(i*) Le déterminant d'une matrice ne change pas si on ajoute à une colonne une combinaison linéaire d'autres colonnes.
                                      Cj  Cj + ∑𝒏𝒌=𝟏 𝝀𝒌 𝑪𝒌 et (𝜆𝑘 )𝑘∈⟦1;𝑛⟧  K n−1.
                                                    𝒌≠𝒋               𝑘≠𝑗


                                                                                                                          2

## L3 p. 6
(ii) Le déterminant d'une matrice est multiplié par λ si on multiplie une colonne par λ.
                                                   Cj  λ Cj avec λ  0.
(iii) Le déterminant d'une matrice est multiplié par −1 si on permute deux colonnes.
                                                     Cj  Ci avec i  j.

Démonstration

        Soit
         ……………………………………………………………………………………………………………………

       (i)
         ……………………………………………………………………………………………………………………

         ……………………………………………………………………………………………………………………

         ……………………………………………………………………………………………………………………

         ……………………………………………………………………………………………………………………

      (i*)
        ……………………………………………………………………………………………………………………
        (i*)
         ……………………………………………………………………………………………………………………

         ……………………………………………………………………………………………………………………

         ……………………………………………………………………………………………………………………

         ……………………………………………………………………………………………………………………

         ……………………………………………………………………………………………………………………
         (ii) c’est le point (i) de la définition (linéarité)
         ……………………………………………………………………………………………………………………

         (iii) c’est le point (ii) de la définition (interversion de colonnes)
         …………………………………………………………………………………………………………………❑

Remarque : Dans la réalité, on n'utilisera pas l'item (ii). C'est-à-dire qu'on ne multipliera, pour ainsi dire jamais, une
colonne par un réel λ  1.

Exemple 1.3.1. : Compléter par le déterminant obtenu après la ou les opération(s) proposée(s) :
           1 −1 2                              1 1 0
       a. |1 0 4|           =     …        b. |2 −1 1|          =       …       =1 …
                        𝐶 ←𝐶 −2𝐶                           𝐶 ←𝐶 +𝐶 −𝐶       𝐶2 ←𝐶2 − 𝐶3
           3 2 5 3 3 1                         1 1 2 1 1 2 3                        2


Théorème
Le déterminant d'une matrice triangulaire est égal au produit des coefficients de la diagonale.

Démonstration
       Notons Tn = (ai,j)1  i , j  n la matrice triangulaire (ici supérieure) de Mn(K) (ie  (i ; j)  ⟦1; 𝑛⟧2 , i > j  ai,j = 0).
       Raisonnement par pointillés.

         Par linéarité selon la 1ère colonne, on factorise par a1,1 et elle devient :
         ……………………………………………………………………………………………………………………

         Puis, pour j=1,     pour obtenir :
         ……………………………………………………………………………………………………………………

         ……………………………………………………………………………………………………………………

         Où Tn-1 est triangulaire supérieure, on réitère le procédé sur Tn-1… jusqu’à avoir
         ……………………………………………………………………………………………………………………

         ……………………………………………………………………………………………………………………

         ……………………………………………………………………………………………………………………

         …………………………………………………………………………………………………………………❑

Remarque : Le procédé est similaire à celui de la réduction dans l'algorithme de Gauss-Jordan.

                                                                                                                                        3

## L3 p. 7
De là à passer d'un déterminant d'une matrice quelconque à celui d'une matrice triangulaire (après échelonnement) puis
 réduite… il n'y a qu'un pas !

                                                  1 4 2
 Exemple 1.3.2. : Calculer le déterminant D = |1 5 1| en utilisant l'algorithme de Gauss-Jordan (sur les colonnes).
                                                  3 6 3
                                                                            𝑎 𝑏
 Exemple 1.3.3. : Soit (a ; b ; c ; d)  ℝ 4. Calculer le déterminant D = |     | en utilisant l'algorithme de Gauss-Jordan
                                                                            𝑐 𝑑
 (sur les colonnes).

 Propriété
 Soit A et B deux matrices équivalentes par colonnes.
          det(A) = 0  det(B) = 0.

 Explications
          On passe d'une matrice à l'autre par une opération élémentaire, qui ne change rien, multiplie par −1 ou par λ.

          1. 4.      Caractérisation d'une matrice inversible
 Théorème : Caractérisation d'une matrice inversible
 Soit n  ℕ* et M  Mn(K).
          M  GLn(K)  det(M)  0.
 Autrement dit, une matrice est inversible si et seulement si son déterminant est non nul.

 Démonstration
        Soit M  Mn(K).
          M est équivalente par colonne à une matrice échelonnée E (triangulaire)
          ……………………………………………………………………………………………………………………

E est inversible ssi elle a n pivots non nuls ssi le produit des coefficients est non nul ssi det(E)=0
         ……………………………………………………………………………………………………………………

ssi det(M)=0
        …………………………………………………………………………………………………………………❑

 Remarque : Attention, cette caractérisation ne permet pas de calculer l'inverse d'une matrice.

                                   1 4 2
 Exemple 1.4.1. : La matrice A = (1 5 1) est-elle inversible ?
                                   3 6 3
                             𝑎 𝑏
 Exemple 1.4.2. : Soit A = (     )  M2(K). À quelle condition nécessaire et suffisante A est-elle inversible ?
                             𝑐 𝑑

          1. 5.      Déterminants et opérations matricielles
 Théorème (admis) : Déterminant et produit de matrices
 Soit n  ℕ* et (A ; B)  (Mn(K))2.
 det(AB) = det(A)det(B) = det(BA).
 Autrement dit, le déterminant d'un produit de matrices est le produit des déterminants.

 Conséquence 1 : Déterminant et inverse d'une matrice
 Soit n  ℕ* et A  GLn(K).
              1
 det(A −1) =     .
            det(𝐴)
 Autrement dit, le déterminant de l'inverse d'une matrice inversible est l'inverse du déterminant.

 Démonstration à connaître
        Soit A  GLn(K).
                                              -1
         Donc il existe une matrice A telle que :
         ……………………………………………………………………………………………………………………
         Donc               Donc
         ……………………………………………………………………………………………………………………

         Comme A inversible, alors det(A)=0. Donc
          …………………………………………………………………………………………………………………❑


                                                                                                                              4

## L3 p. 12
Exemple 1.1.2 :
                                                         4


                                                                                                                                                   常 を 品喜員
                                9                                    0
    ds      =
                                        =        -

                                                                             =       -
                                                                                         µ                                     d=                                                                                  =    detiB )              …
                        I               cnsaa
                                                         o           f
                                                         ~
                                                                     det ((2)


                oool
                                                                     to
                                                                                     oo

du = 営品皆災品
                                                 =


                                                                             {                                   +
                                                                                         ·




Exemple 1.1.3 :


 det(A) 1           =
                                                         det         (B)         =
                                                                                         X"                       det ((n)                                 =   -   1               Si    n =      2 kth

                                                                                                                       det             ((n)                    =   1               Si   n =    2k




 det
            (in)-[sin2 [                                                         =




                                                                                             -




                                                                                             -
                                                                                                 4
                                                                                                     i
                                                                                                     s

                                                                                                     fi
                                                                                                         to
                                                                                                         n
                                                                                                                 n =



                                                                                                                 n =

                                                                                                                 m.
                                                                                                                         0 ( 4)
                                                                                                                 =µ ( 4 ) t

                                                                                                                         2( 4)

                                                                                                                       3( 4)
                                                                                                                                       0,4,8,12
                                                                                                                                   9 , 5 9 93

                                                                                                                                       2
                                                                                                                                        , ,


                                                                                                                                           ,
                                                                                                                                               6 lo ly
                                                                                                                                               ,


                                                                                                                                       3, 7 9 t 95
                                                                                                                                                   ,
                                                                                                                                                       ,




                                                                                                                                                           ,




Exemple 1.1.4 :


 A
                =( )                        de+ ( a に
                                                                             =                       2       × 5- × 3




                f i 1
 B
                                                                                             11 = )
                                                                                                                                                                                                                            +
        -                                                det         (B)         =                                                                                                                        =       1              1
                                                                                                                                                                                                                                         +   0x(      -

                                                                                                                                                                                                                                                          1) + ext
                e of                                                                                                                                                                                                        ·    ·




                                                                                                                                                                                                      =           lxo   -
                                                                                                                                                                                                                            of   i ×2    =    2

Exemple 1.3.1 :
                1           1       2                                                    ー




    )
                        -




a                                                =



                0 C 3
                                                                                                             Z
                                            c Cz- 2
                                             -     y                         3           2

                                                                                                                                                                                                                                                           ·




                                                                                                                                                                                        for Garte
                                                                                                 2               1             0                                                                  σ
b                                                                                                                                                                                                                                            G    -




                                                                                                             E
                                                                                                 o



                                                                                                                                                   Graces
                                                         =

                                                                                                                                                                                    ·                                                                 Z
                1       1           2        Cy      ←
                                                          Cyt Cz             -
                                                                                 [
                                                                                     3
                                                                                                                                                                                                                                             00            2


                                        w
                                        0    -

                                                 - ℃                     =       2×      (巻                  ×    て        =
                                                                                                                               ー
                                                                                                                                   6
                                                 2
                                        0
                                             ·           Z




Exemple 1.3.2:
                                                                                                                                                                               2    2
                            4       2                                            '




                                                                                         1           2               2
 D                                                                                                                                                                     0       3
                {
        =
                        5       µ
                                                 =                                                   3                                 =                                                      =




                        G           3        L
                                                 2E      -Ca 2
                                                                     cy
                                                                                         β                             3           E       -       [
                                                                                                                                                       T
                                                                                                                                                           -


                                                                                                                                                               C
                                                                                                                                                               3                    3         (zc Cz C2
                                                                                                                                                                                                  -
                                                                                                                                                                                                              -
                                                                                                                                                                                                                        ·    0
                                                                                                                                                                                                                                     3


                                                                 ·
                                                                                                                                       9               o
                                                     話

                                                                 Eza
                                                                                                                                   -


     =                                                       ③




                                                                                                                                       0
                                                                                                                                                                   0           g
                                                                                                                                                           3
                                                                                                                                                                           =
                                                     '
    (2((2 + 2c                                                                       -   3 Cs + 2
                                                                                                                   Cz
                                                                                                                                       o
                                                                                                                                           0



                                                                                                                                                           0       3

## L3 p. 13
Exemple 1.3.2 :

                     b                                                                                         b

                                                                                                                                                             9
                                                                                     a +   1b
                a
                                                                                                                                                     柴
                                                                                                                                                                          ( ad =
                                                                                                                                             a   -




sid to                                                                                                                                                                    a                   ad   - be
                               2n 5G 1G xdd
                                                                                                                             =                                      =         ⼀




                c    d                                    +                               +
                                                                                                                                             σ

                                                                                                                        C← -




                                    ℃                                -1 ‰
                         .
 sid    =   o                                         =                                               ℃        =
                                                                                                                    -
                         2




        donc        F(a; bic, d)EKY                                      ,                ab                        ad-be




    Exemple 1.4.1 :

            var                      1 3                  2                                       det CAI FO                                         A est   inversible
                    exemple                   .       .


                                                                 ,
                                                                         comme
                                                                                                                                 ,
                                                                                                                                     alors




    Exemple 1.4.2 :

            A   =
                    )ab            avec           (a; b; c; d)                            EIR     Tu

                         A inversible                 =)
                                                      (          det (A) + 0

                                                                 ad-be                    +0                  van   exemple                  (1 3 3)
                                                                                                                                                 .
                                                                                                                                                     .




    Exemple 1.6.1 :
                     o2 j2a1
                                          ,   3



    。    De     =    2

                     11
                         3    0
                              1t
                                          =                    +× µ
                                                                                 %-                   x


                                                                                                              … …   ×            2号
                                                                                                                                                 =…          9             ( - )= u
                                                                                                                                                                                      -   5


                                     dvp [

                     5    0


    · D2 = 5                                                                               5 2 4

                     3       0-    133 ดัง                      <2
                                                                             -
                                                                             I                    M       ω         5    3
                                                                                                                                     oso
                                                                                                                                             ℃
                                                                                              3       1   3
                                                                                                                                     3           1 3
                                                                                                  -



                                                                                                                                             -




                                                                             t        o
                                                                                                                                                     1   0
                                                  =^       .
                                                                 5
                                                                             -
                                                                                 1    3
                                                                                                  t       3
                                                                                                               !3            +       3   .
                                                                                                                                             3
                                                                                                                                                     ℃



                                                  =       µ5 t 9             =       24




                          c
                o    a


                ao


                a          iscs n                                    -



                                                                                          ε


                               =     -
                                              abc Cat btc )



    Exemple 1.6.2 :                                                                  b
                                                                             a
                                                                                                                    xd                   - x             b
                                                                             cd               da

## L4 p. 6
3    Déterminant en dimension finie n ⩾ 2


     Exemple

         — det(u, v + λv 0 , w) = det(u, v, w) + λ det(u, v 0 , w).
         — det(w, v, u) = − det(u, v, w).



2.C -      Déterminant d’une matrice carrée de taille 3
    Définition 9
                                 
                   a11 a12 a13
      Soit A =  a21 a22 a23  ∈ M3 (R).
                   a31 a32 a33
      Appelle déterminant de la matrice A, le nombre det(A) :

                     a11     a12    a13
       det(A) =      a21     a22    a23     = a11 a22 a33 + a12 a23 a31 + a13 a21 a32 − a13 a22 a31 − a23 a32 a11 − a33 a12 a21
                     a31     a32    a33

     Remarques

     A nouveau il s’agit du déterminant des vecteurs colonnes de la matrice A.
     On le note souvent det(C1 |C2 |C3 ).

     Exemple

     det(I3 ) = 1.

    Théorème 10
      A ∈ M3 (R) est inversible si et seulement si det(A) 6= 0.



3-        Déterminant en dimension finie n ⩾ 2
     Dans ce qui suit K = R ou K = C et n est un entier naturel n ⩾ 2.
     On notera C1 , . . . , Cn les colonnes d’une matrice A ∈ Mn (K).

3.A -      Déterminant d’une matrice carrée carrée
    Théorème 11: Déterminant d’une matrice
      On admet qu’il existe une unique application det : Mn (K) → K, appelée déterminant, telle que :
         — L’application det est linéaire par rapport à chacune des colonnes ;
         — l’échange de deux colonnes a pour effet de multiplier le déterminant par −1 ;
         — det(In ) = 1.

    Proposition 12
         — Le déterminant d’une matrice ayant deux colonnes égales est nul.
         — Le déterminant d’une matrice dont les colonnes sont liées est nul.

     Démonstration. — On suppose que Ci = Cj alors :
              det(A) = det(C1 | . . . |Ci | . . . |Cj | . . . |Cn )
                           = − det(C1 | . . . |Cj | . . . |Ci | . . . |Cn ) = − det(C1 | . . . |Ci | . . . |Cj | . . . |Cn ) = − det(A),


Lycée Jules Dumont d’Urville - PT                                Déterminants                                                              5

## L4 p. 7
3    Déterminant en dimension finie n ⩾ 2


       après échange des colonnes identiques (qui a pour effet de multiplier le déterminant par −1).
       Ainsi, 2 det(A) = 0 ⇐⇒ det(A) = 0.
                              Xn
     — On suppose que Cj0 =       λk Ck est combinaison linéaire des autres colonnes. Alors :
                              k=1                                                       
                                     k6=j0
                                                                                     n
                                                                                     X
                                                                                                        
                     det(A) = det(C1 | . . . |Cj0 | . . . |Cn ) = det 
                                                                      C 1 | . . . |   λk Ck | . . . |Cn 
                                                                                                         
                                                                                         k=1
                                                                                         k6=j0
                                  n
                                  X
                              =           λk det(C1 | . . . |Ck | . . . |Cn ) = 0 car Ck est l’une des colonnes C1 , . . . , Cn .
                                             |             {z              }
                                  k=1
                                                           =0
                                  k6=j0




3.B -      Déterminant et opérations sur les matrices
    Proposition 13
      Soit A ∈ Mn (K) et λ ∈ K. Alors det(λA) = λn det(A).


     Démonstration.
       det(λA) = det(λC1 |λC2 | . . . |λCn ) = λ det(C1 |λC2 | . . . |λCn )
       det(λA) = λ2 det(C1 |C2 | . . . |λCn ) = · · · = λn det(C1 |C2 | . . . |Cn ) = λn det(A),
       en utilisant la linéarité du déterminant par rapport à chacune des colonnes.

     Exemple

                                             3 0
     det(3I2 ) = 32 det(I2 ) = 9 =               .
                                             0 3
                                             2 0 0
     det(2I3 ) = 23 det(I3 ) = 8 =           0 2 0 .
                                             0 0 2


    Proposition 14: Effet d’un échange de colonne, d’une dilatation, d’une transvetion
         — L’échange (Ci ↔ Cj ) de deux colonnes a pour effet de multiplier le déterminant par −1.
         — La multiplication (Cj ← λCj ) d’une colonne par λ ∈ K a pour effet de multiplier le déterminant par λ :

                                              det(C1 | . . . |λCj | . . . |Cn ) = λ det(C1 | . . . |Cj | . . . |Cn ).
         — La transvection (Cj ← Cj + λCi , i 6= j) n’a pas d’effet sur le déterminant :

                                           det(C1 | . . . |Cj + λCi | . . . |Cn ) = det(C1 | . . . |Cj | . . . |Cn ).


     Démonstration. Les deux premiers points découlent de la définition du déterminant.
       Le troisième s’obtient comme suit :

                  det(C1 | . . . |Cj + λCi | . . . |Cn ) = det(C1 | . . . |Cj | . . . |Cn ) + λ det(C1 | . . . |Ci | . . . |Cn )
                                                             = det(C1 | . . . |Cj + λCi | . . . |Cn ),

     car det(C1 | . . . |Ci | . . . |Cn ) = 0 : c’est le déterminant d’une matrice dont deux colonnes (Ci en position i, j) sont
     identiques.




Lycée Jules Dumont d’Urville - PT                                   Déterminants                                                    6

## L4 p. 8
3    Déterminant en dimension finie n ⩾ 2


     Exemple

               1 2          2 1          1 2
          ∗        = −2 et       =2=−
               3 4          4 3          3 4
               2 2           1 2
          ∗        = −4 = 2
               6 4           3 4
               −1 2           1 2
          ∗          = −2 =       : C1 ← C1 − C2 .
               −1 4           3 4


    Théorème 15: déterminant d’un produit, de la transposée
      Soient A, B ∈ Mn (K).
         — Le déterminant du produit est le produit des déterminants : det(AB) = det(A) det(B).
         — Le déterminant est invariant par transposition : det( t A) = det(A).

     Exemple
                                    
            2 3      −2 0            2 9
     det                     = det           = 24 − 72 = −48.
          0 4     2   3          8 12
           2 3        −2 0
     det        det          = 8 × (−6) = −48.
           0 4         2  3

     Exemple
              
           1 2
     det         = −2
           3 4
              >            
           1 2            1 3
     det          = det         = −2.
           3 4            2 4

     Remarques

     Les opérations sur les colonnes décrites ci-dessus vérifient donc les mêmes propriétés lorsqu’on les applique sur les
     lignes de la matrice.

    Théorème 16: inversibilité d’une matrice
      Soit A ∈ Mn (K).
      A est inversible si et seulement si det(A) 6= 0.
                                                     1
      Dans ce cas A ∈ GLn (K) et det(A−1 ) =             .
                                                  det(A)


     Démonstration. A est inversible ⇐⇒ rg(A) = n ⇐⇒ Im(f ) = Kn ,
       où f est l’endomorphisme de Kn canoniquement associé à A.
       Im(f ) = Kn ⇐⇒ (C1 , . . . , Cn ) est libre ⇐⇒ det(A) = det(C1 , . . . , Cn ) 6= 0,
       où Ci désigne la i-ème colonne de A.
       Ainsi, A est inversible si et seulement si det(A) 6= 0. Dans ce cas :
                                                                                                1
         AA−1 = In donc 1 = det(In ) = det(AA−1 ) = det(A) det(A−1 ) : det(A−1 ) =                  .
                                                                                             det(A)

    Théorème 17: Matrices semblables
     Deux matrices semblables ont le même déterminant.




Lycée Jules Dumont d’Urville - PT                        Déterminants                                                        7

## L4 p. 9
3     Déterminant en dimension finie n ⩾ 2


      Démonstration. On note P ∈ GLn (K) telle que A = P BP −1 . Alors :

                                                                                      1             det(P )
           det(A) = det(P BP −1 ) = det(P B) det(P −1 ) = det(P ) det(B)                   = det(B)         = det(B).
                                                                                   det(P )          det(P )



3.C -       Développement par rapport à une ligne, une colonne
    Notation 18
      Soit A = (aij )i,j∈[[1,n]] ∈ Mn (K).
      On note ∆i,j le déterminant de la matrice obtenue en supprimant de A : la ligne i et la colonne j.

     Exemple
                            
                1 2        3
                                                     5   6                         1   2
     Soit A =  4 5        6 . Alors : ∆1,1 =                  = −3,    ∆2,3 =             = −6.
                                                     8   9                         7   8
                7 8        9


    Théorème 19: Développement par rapport à une ligne, une colonne
                                      n
                                      X
          — ∀i ∈ [[1, n]], det(A) =       (−1)i+j aij ∆i,j       (développement par rapport à la ligne i).
                                      j=1
                                      Xn
          — ∀j ∈ [[1, n]], det(A) =         (−1)i+j aij ∆i,j     (développement par rapport à la colonne j).
                                      i=1


     Exemple
                                  
                  1 2 −1 3
                0 2       0 0 
     Soit A =  1 −4 0 2 
                                   

                  0 1      0 3
     En raison du nombre de 0 sur la deuxième ligne, on développe par rapport à cette ligne :


                                                         1     −1   3
                                                                                        1   −1
                              det(A) = (−1)2+2 2         1      0   2   = 2(−1)3+3 3                = 6,
                                                                                        1    0
                                                         0      0   3

     en développant le déterminant de taille 3 obtenu, par rapport à la troisième ligne.

    Proposition 20: Déterminant d’une matrice triangulaire
                                                    
                   a11 a12 . . . . . . a1n
                0 a22 . . . . . . a2n 
                                                    
                                ..            .. 
      Soit T =  0
                         0          .          .    ∈ Mn (K) une matrice triangulaire supérieure.
                .        .      .     .        .. 
                .  .     .
                          .        . .   . .     . 
                    0     0 ...         0 ann
                                             n
                                             Y
      Alors det(T ) = a11 a22 . . . ann =      aii .
                                            i=1




Lycée Jules Dumont d’Urville - PT                              Déterminants                                             8

## L4 p. 10
4    Déterminant d’une famille de vecteurs, d’un endomorphisme


     Démonstration. On développe par rapport à la première colonne, puis la deuxième, et ainsi de suite :

                           a11     a12    ...    ...    a1n
                                                                                   a22   ...    ...   a2n
                            0      a22    ...    ...    a2n                                            ..
                                                                                         ..
                                          ..             ..                        0        .           .
                            0       0        .            .      = (−1)1+1 a11     ..                   ..
                            ..      ..                    ..                             ..     ..
                                          ..     ..                                 .       .     .      .
                             .       .      .      .       .
                                                                                   0     ...     0    ann
                            0       0     ...     0     ann
                                                                 = (−1)1+1 a11 (−1)2+2 a22 . . . (−1)n+n ann
                                                                   Yn
                                                                 =    aii .
                                                                   i=1




     Remarques

     La transposée d’une matrice triangulaire supérieure est une matrice triangulaire inférieure.
     De plus, det( t T ) = det(T ).
     On en déduit que le déterminant d’une matrice triangulaire inférieure est également le produit de ses coefficients
     diagonaux.

    Le calcul du déterminant d’une matrice triangulaire est donc très simple.
    L’objectif sera donc (en général) de se ramener au calcul du déterminant d’une matrice triangulaire en effectuant des
opérations élémentaires sur les lignes (ou les colonnes) d’une matrice, comme on le fait pour échelonner un système
linéaire, une matrice.
    Attention aux effets des opérations sur le déterminant :
    — L’échange Li ↔ Lj multiplie le déterminant par −1.
    — La multiplication Li ← λLi d’une ligne par λ ∈ K, multiplie le déterminant par λ.
    — L’opération Li ← Li + λLj , i 6= j n’a pas d’effet sur le déterminant.
    Exercice 21
                                                           
                                  2              −8    6 8
                                 3              −9    5 10 
      Calculons det(B) avec B = 
                                 −3
                                                            .
                                                  0    1 −2 
                                  1              −4    0 6


     Solution.
         2   −8 6 8                          1         −4 0 6                  1   −4     0 6                1   −4   0   6
         3   −9 5 10                         3         −9 5 10                 0    3     5 −8               0    3   5 −8
                                     =     −                             =−                           =−
        −3    0 1 −2             (L1 ↔L4 )   −3         0 1 −2                 0   −12    1 16               0    0   21 −16
         1   −4 0 6                          2         −8 6 8                  0    0     6 −4               0    0   6 −4
                 1   −4   0   6                  1     −4      0     6
                 0    3    5 −8                  0      3       5   −8                                2
      = −2                               = −2                                  = −2 × 3 × ×21 ×         = −36.
                 0    0   21 −16                 0      0      21  −16                                7
                 0    0    3 −2                  0      0       0 −2 + 16
                                                                       7




4-        Déterminant d’une famille de vecteurs, d’un endomorphisme
     On considère un K-espace vectoriel E de dimension finie n ∈ N∗ .




Lycée Jules Dumont d’Urville - PT                               Déterminants                                                   9

## L5 p. 4
DÉTERMINANTS                                                                                        2. DÉFINITION DU DÉTERMINANT   4




                                              v20

                                               ~j
                                                                                v1

                                              O      ~i                   v10


On s’est donc ramené au premier cas d’un rectangle aux côtés parallèles aux axes, pour lequel le résultat est déjà
acquis.

Le cas tridimensionnel se traite de façon analogue.

  Mini-exercices.
                                   
                 1 2             −7 8
  1. Pour A =           et B =           calculer les déterminants de A, B, A × B, A + B, A−1 , λA, AT .
                 5 3             −9 5
                                                0      
                                    a b            a    0
  2. Mêmes questions pour A =             et B = 0         .
                                    c d            c d0
                                                              
                                    2 0 1                 1 2 3
  3. Mêmes questions pour A = 2 −1 2 et B = 0 2 2.
                                    3 1 0                 0 0 3
                                                                        
  4. Calculer l’aire du parallélogramme défini par les vecteurs 73 et 14 .
                                                                   2 1 1
  5. Calculer le volume du parallélépipède défini par les vecteurs 1 , 1 , 3 .
                                                                                 1     4     1




2. Définition du déterminant
Cette partie est consacrée à la définition du déterminant. La définition du déterminant est assez abstraite et il faudra
attendre encore un peu pour pouvoir vraiment calculer des déterminants.


2.1. Définition et premières propriétés
Nous allons caractériser le déterminant comme une application, qui à une matrice carrée associe un scalaire :
                                                     det : Mn (K) −→ K

   Théorème 1 (Existence et d’unicité du déterminant).
   Il existe une unique application de Mn (K) dans K, appelée déterminant, telle que
    (i) le déterminant est linéaire par rapport à chaque vecteur colonne, les autres étant fixés ;
    (ii) si une matrice A a deux colonnes identiques, alors son déterminant est nul ;
    (iii) le déterminant de la matrice identité I n vaut 1.

Une preuve de l’existence du déterminant sera donnée plus bas en section 2.4.
On note le déterminant d’une matrice A = (ai j ) par :
                                                                a11    a12       ···   a1n
                                                                a21    a22       ···   a2n
                                      det A         ou           ..     ..              ..   .
                                                                  .      .               .
                                                                an1    an2       ···   ann
Si on note Ci la i-ème colonne de A, alors
                                   det A = C1       C2    ···   Cn = det(C1 , C2 , . . . , Cn ) .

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

## L5 p. 6
DÉTERMINANTS                                                                                       2. DÉFINITION DU DÉTERMINANT   6

Démonstration.
1. La première propriété découle de la partie (i) de la définition du déterminant.
                                                
2. Soit A = C1 · · · Ci · · · C j · · · Cn une matrice représentée par ses vecteurs colonnes Ck . L’opération
   Ci ← Ci + λC j transforme la matrice A en la matrice A0 = C1 · · · Ci + λC j · · · C j · · · Cn . Par linéarité
   par rapport à la colonne i, on sait que
                                 det A0 = det A + λ det C1 · · · C j · · · C j · · · Cn .
                                                                                        
                                                                          
   Or les colonnes i et j de la matrice C1 · · · C j · · · C j · · · Cn sont identiques, donc son déterminant est
   nul.
                                                                                      
3. Si on échange les colonnes i et j de A = C1 · · · Ci · · · C j · · · Cn on obtient la matrice A0 =
    C1 · · · Ci · · · C j · · · Cn , où le vecteur C j se retrouve en colonne i et le vecteur    Ci en colonne j.
   Introduisons alors une troisième matrice B = C1 · · · Ci + C j · · · C j + Ci · · · Cn . Cette matrice a deux
                                                                                           

   colonnes distinctes égales, donc d’après (ii), det B = 0.
   D’un autre côté, nous pouvons développer ce déterminant en utilisant la propriété (i) de multilinéarité, c’est-à-dire
   linéarité par rapport à chaque colonne. Ceci donne
                            0 = det B = det C1 · · · Ci + C j · · · C j + Ci · · ·  Cn
                                                                                            

                                        = det C1 · · · Ci · · · C j + Ci · · · Cn 
                                            + det C1 · · · C j · · · C j + Ci ·· · Cn
                                        = det C1 · · · Ci · · · C j · · · Cn 
                                            + det C1 · · · Ci · · · Ci · · · Cn 
                                            + det C1 · · · C j · · · C j · · · Cn
                                            + det C1 · · · C j · · · Ci · · · Cn
                                        = det A + 0 + 0 + det A0 ,
   encore grâce à (i) pour les deux déterminants nuls du milieu.



   Corollaire 1.
   Si une colonne Ci de la matrice A est combinaison linéaire des autres colonnes, alors det A = 0.



2.3. Déterminants de matrices particulières
Calculer des déterminants n’est pas toujours facile. Cependant il est facile de calculer le déterminant de matrices
triangulaires.
   Proposition 4.
   Le déterminant d’une matrice triangulaire supérieure (ou inférieure) est égal au produit des termes diagonaux.

Autrement dit, pour une matrice triangulaire A = (ai j ) on a
                                      a11     a12    ...    ...      ...   a1n
                                       0      a22    ...    ...      ...   a2n
                                       ..     ..     ..                     ..
                                        .        .      .                    .
                              det A = .              ..     ..               .. = a11 · a22 · · · ann .
                                        ..              .        .            .
                                         ..                 ..       ..       ..
                                          .                   .       .        .
                                       0      ...    ...    ...      0     ann
Comme cas particulièrement important on obtient :
   Corollaire 2.
   Le déterminant d’une matrice diagonale est égal au produit des termes diagonaux.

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

## L6 p. 8
Christophe Bertault — Mathématiques en MPSI



                  (iii) Pour les familles de vecteurs, le résultat a été démontré dans les paragraphes précédents et A est inversible
                       si et seulement si la famille de ses colonnes est une base de Kn .
                  (iv) Pour tous A ∈ Mn (K) et P ∈ GLn (K), det( P −1 AP ) = det(P)−1 det(A) det(P) = det(A) d’après (ii) et (iii).
                                           X         Yn           X          Yn
                  (v) On veut montrer que       ǫ(σ)     aσ(i)i =      ǫ(σ)      aiσ(i) . On effectue ci-dessous le changement d’in-
                                                          σ∈Sn                  i=1                                    σ∈Sn              i=1
              dice j = σ(i) associé à la bijection σ, puis le changement d’indice ϕ = σ−1 associé à la bijection σ 7−→ σ−1
              de Sn sur Sn (de réciproque elle-même). Remarquons par ailleurs que pour tout ϕ ∈ Sn , ǫ(ϕ) = ±1 donc
              ǫ (ϕ −1 ) = ǫ(ϕ)−1 = ǫ(ϕ).
     X      Y
            n
                      j = σ(i)
                               X      Yn
                                                    ϕ = σ−1
                                                            X           Y
                                                                        n            X      Y
                                                                                            n            X      Y
                                                                                                                n
       ǫ(σ)   aσ(i)i =           ǫ(σ)    a jσ−1 ( j) =        ǫ (ϕ −1 )   a jϕ( j) =   ǫ(ϕ)   a jϕ( j) =   ǫ(σ)   aiσ(i) .
    σ∈Sn          i=1                σ∈Sn                 j=1                              ϕ∈Sn                                         j=1          ϕ∈Sn           j=1      σ∈Sn     i=1




       5.2 DÉTERMINANT D’UNE MATRICE TRIANGULAIRE PAR BLOCS

   Théorème (Déterminant d’une matrice triangulaire par blocs) Pour tous A1 ∈ M p1 (K), . . . , A r ∈ M pr (K) :
                                            A1 × · · · ×                              A1
                                                                           b               b
                                                  b           b




                                                                                      ×
                                                                                                   b
                                                      b           b        b
                                                                                                           b
                                                          b           b




                                                                               =                                                      = det(A1 ) . . . det(A r ).
                                                                           b




                                                              b




                                                                          ×
                                                                                      b
                                                                  b                            b                   b
                                                                      b               b                b               b

                                                                                                               b           b
                                                                                      b




                                                                          Ar          × ··· ×                                  Ar
  En particulier, le déterminant d’une matrice triangulaire est le produit de ses coefficients diagonaux.


             Démonstration L’invariance par transposition permet de ne travailler qu’avec des matrices triangulaires supé-
             rieures par blocs.
                   • Cas d’une matrice triangulaire tout court : Soit A ∈ Mn (K) triangulaire supérieure. Dans la relation
                              X      Yn
                     det(A) =   ǫ(σ)     aσ(i)i , si le terme associé à une permutation σ est non nul, alors aσ(i)i 6= 0 pour tout
                                 σ∈Sn       i=1
                        i ∈ ¹1, nº, donc σ(i) ⩽ i, mais nous montrons ci-dessous par récurrence forte qu’en réalité σ(i) = i.
                        Initialisation : σ(1) = 1 car σ(1) ⩽ 1 et σ(1) ∈ ¹1, nº.
                        Hérédité : Soit i ∈ ¹1, n − 1º. On suppose que σ( j) = j pour tous j ∈ ¹1, iº. Que vaut σ(i + 1) ? Nous
                        savons d’une part que σ(i + 1) ⩽ i + 1, mais aussi d’autre part que σ(i + 1) ∈/ ¹1, iº par hypothèse de
                        récurrence et injectivité de σ, donc σ(i + 1) = i + 1.
                        En d’autres termes, si le terme associé à une permutation σ est non nul dans la définition de det(A), forcé-
                                                                        Yn
                        ment σ = Id. Comme voulu : det(A) = ǫ(Id)          aId(i)i = a1 . . . an .
                                                                                                                                i=1
                   • Cas d’une matrice triangulaire par blocs : Prouvons le résultat pour r = 2, le cas général s’en déduit par
                     récurrence. Fixons A ∈ M p (K), B ∈ Mq (K) et X ∈ M p,q (K), et notons B p (resp. Bq ) la base canonique de
                                                          A X
                     K p (resp. Kq ). On veut montrer que          = det(A) det(B).
                                                          0 B
                                                                                                               ϕ M X
                     En notant M la matrice de colonnes M1 , . . . , M p , l’application (M1 , . . . , M p ) 7−→       est une forme p-
                                                                                                                 0 B
                     linéaire alternée de K p , donc ϕ = ϕ(B p ) detBp . En particulier, en notant A1 , . . . , A p les colonnes de A :
                                              A               X                                                   X          I
                                                                = ϕ(A1 , . . . , A p ) = ϕ(B p ) detBp (A1 , . . . , A p ) = p
                                                                                                                       det(A).
                                              0               B                                                   B          0
                                                                                                                       ψ   I   X
                        De même, en notant N la matrice de lignes N1 , . . . , Nq , l’application (N1 , . . . , Nq ) 7−→ p       est une forme
                                                                                                                           0 N
                                                q
                        q-linéaire alternée de K , donc ψ = ψ(Bq ) detBq . En particulier, en notant B1 , . . . , Bq les lignes de B :
                         A   X           I    X                                                                                        I                                                    X
                               = det(A) p        = det(A) ψ(B1 , . . . , Bq ) = det(A) ψ(Bq ) detBq (B1 , . . . , Bq ) = det(A) det(B) p                                                       ,
                         0   B           0 B                                                                                           0                                                    Iq
                                            
                                       I   X                                                             A X
                        or la matrice p        est vraiment triangulaire de déterminant 1, donc                      = det(A) det(B).
                                       0 Iq                                                              0 B

                                                                                           2                        4           −2      3
              2     4      7
                                                                                           3                       −1            2      5   2      4    4      1
Exemple       0     1      3   = 2 × 1 × (−1) = −2                             et          0                        0            4      1
                                                                                                                                          = 3      −1
                                                                                                                                                      × 1      0
                                                                                                                                                                    = (−14) × (−1) = 14.
              0     0     −1
                                                                                           0                        0            1      0


                                                                                                                           8

## L6 p. 9
Christophe Bertault — Mathématiques en MPSI



        5.3 CALCUL DE DÉTERMINANTS PAR LA MÉTHODE DU PIVOT

    Fixons A ∈ Mn (K) de colonnes C1 , . . . , Cn et notons Bn la base canonique de Kn .
    — Par linéarité par rapport à la j ème variable et caractère alterné de l’application detBn :
                               detBn (. . . , C j + λCi , . . .) = detBn (C1 , . . . , Cn ) + λ detBn (. . . , Ci , . . .) = det(A) + 0 = det(A).

    — Par linéarité par rapport à la j ème variable :                                                        detBn (. . . , λC j , . . .) = λ detBn (C1 , . . . , Cn ) = λ det(A).
    — Par caractère alterné :                         detBn (. . . , C j , . . . , Ci , . . .) = −detBn (. . . , Ci , . . . , C j , . . .) = −det(A).
    Ces petits calculs de rien du tout sont notre prochain théorème.


   Théorème (Déterminant d’une matrice et opérations élémentaires) Soient i, j ∈ ¹1, nº avec i 6= j et λ ∈ K.
        • Les opérations élémentaires L i ← L i + λL j et C j ← C j + λCi ne modifient pas les déterminants.
        • Les opérations élémentaires L i ← λL i et C j ← λC j multiplient les déterminants par λ.
        • Les opérations élémentaires L i ↔ L j et C j ↔ Ci multiplient les déterminants par −1.


    Il nous a suffi de montrer le résultat sur les colonnes car le déterminant est invariant par transposition.

                1   5      0     −1       3             5       1               0
                                                                                                                                    3    5    1      1                    5   3                                          1              5      3
                4   4      2     1        2             4       1               0             L1 ← L1 + L4                                                                                                                                             L2 ← L2 − L1
Exemple                             =                                                                                   = 2              4    1 ×1=− 1                    4   2        C1 ↔ C3                    =− 0                 −1     −1
                3   9      4     0        3             9       4               0             L2 ← L2 − L4                                                                                                                                             L 3 ← L 3 − 4L 1
                                                                                                                                    3    9    4      4                    9   3                                          0             −11    −9
                2   0      1     1        2             0       1               1
                                                                                                                                                                                                                                       −1     −1
                                                                                                                                                                                                                  = −1 × −11                  −9
                                                                                                                                                                                                                                                 = 2.

    Les déterminants qu’on vous donnera à calculer seront la plupart du temps très réguliers, harmonieux, plus ou moins
symétriques. . . Le cas échéant, il est souvent intéressant de commencer le calcul par l’une des opérations L1 ← L1 + . . . + L n
ou C1 ← C1 + . . . + Cn . Si la ligne/colonne obtenue est constante de valeur x, on peut sortir x en facteur du déterminant. La
ligne/colonne obtenue est alors constante de valeur 1 et facile à annuler via l’algorithme du pivot.

                                                            a           b           b             a + 2b            b           b                                                             1           b        b
Exemple       Pour tous a, b ∈ C :                          b           a           b          = a + 2b             a           b        C1 ← C1 + C2 + C3                = (a + 2b) 1                    a        b
                                                            b           b           a             a + 2b            b           a                                                             1           b        a
                                                                                                                        1            b         b
                                                                                                                                                           L2 ← L2 − L1
                                                                                               = (a + 2b) 0                         a− b       0                                       = (a + 2b)(b − a)2 .
                                                                                                                        0            0        a−b          L3 ← L3 − L1




        5.4 DÉVELOPPEMENT PAR RAPPORT À UNE LIGNE/COLONNE
            ET FORMULE D ’INVERSION

   On développe à présent une nouvelle stratégie de calcul des déterminants matriciels. Notons Bn = (E1 , . . . , En ) la base
canonique de Kn . Pour tous A ∈ Mn (K) et j ∈ ¹1, nº :
                                                             X
                                                              n                                        X
                                                                                                        n
                                                                                          n-linéarité
      det(A) = detBn (C1 , . . . Cn ) = detBn . . . , C j−1 ,   ai j Ei , C j+1 , . . .       =           ai j detBn (. . . , C j−1 , Ei , C j+1 , . . .)
                                                                                                            i=1                                                     i=1
                                                  b                 b                     b                                                                 b                  b                  b

                                                  b                 b                     b                                                                 b                  b                  b

                                                  b                 b                     b                                                                 b                  b                  b




                    X
                    n             ···   ai−1, j−1               0               ai−1, j+1          ···                          X
                                                                                                                                n                           0       ···    ai−1, j−1      ai−1, j+1                ···
                =         ai j    ···    ai, j−1                1                ai, j+1           ···                  =               (−1) j−1 ai j       1       ···     ai, j−1        ai, j+1                 ···
                    i=1           ···   ai+1, j−1               0               ai+1, j+1          ···                          i=1                         0       ···    ai+1, j−1      ai+1, j+1                ···
                                              b                 b                     b                                                                         b                  b                  b

                                              b                 b                     b                                                                         b                  b                  b

                                              b                 b                     b                                                                         b                  b                  b



                                                                                                             [n]                                                                                                         [n]
                                                                                                                                                        On échange la j ème colonne avec la ( j − 1)ème ,
                                                                                                                                                           puis la ( j − 1)ème avec la ( j − 2)ème , etc.
                                                                                                                                                    Au total, j − 1 échanges de colonnes, d’où le (−1) j−1 .
                                                                        1           ···          ai, j−1            ai, j+1             ···                                                                   b

                                                                                                                                                                                                              b
                                                                                                                                                                                                                                   b

                                                                                                                                                                                                                                   b

                                                                        b                           b                   b




                    X
                    n                                                                                                                                      X
                                                                                                                                                           n
                                                                                                                                                                                                              b                    b

                                                                        b                           b                   b

                                                                        b                           b                   b




                                                                                                                                                                                        ···       ai−1, j−1              ai−1, j+1           ···
                =         (−1)i−1 (−1) j−1 ai j 0 · · ·                                         ai−1, j−1          ai−1, j+1            ···            =            (−1)i+ j ai j       ···       ai+1, j−1              ai+1, j+1           ···
                                                                                                                                                                                                                                                   .
                    i=1                                                 0           ···         ai+1, j−1          ai+1, j+1            ···                i=1                                            b

                                                                                                                                                                                                          b
                                                                                                                                                                                                                               b

                                                                                                                                                                                                                               b

                                                                            b                           b                   b
                                                                                                                                                                                                          b                    b
                                                                            b

                                                                            b
                                                                                                        b

                                                                                                        b
                                                                                                                            b

                                                                                                                            b                                                                                                                      [n−1]
                                                                                                                                              [n]
                                                                     Même chose sur les lignes.
                                                            La matrice obtenue est triangulaire par blocs.


                                                                                                                                9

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

## L7 p. 4
4                                                                  Chap. 5 Déterminants


2 – Calcul pratique d’un déterminant

Commençons par le plus simple, le cas des matrices triangulaires (et donc, parmi elles, les matrices diagonales).

     Proposition 5.10 : Déterminant triangulaire
    Si A ∈ Mn (K) est triangulaire alors det(A) = a 1,1 × a 2,2 × · · · × a n,n .


Démonstration
                                                                                                                          X             n
                                                                                                                                        Y
    Supposons A triangulaire, mettons triangulaire supérieure. Par définition, det(A) =                                          ϵ(σ)          a σ(i ),i .
                                                                                                                          σ∈Sn          i =1
    Le produit est nul dès lors qu’il existe i 0 tel que σ(i 0 ) > i 0 . On montre par récurrence que :

                           ∀i ∈ ⟦1, n ⟧,         σ(i ) ⩽ i        =⇒         ∀i ∈ ⟦1, n⟧,      σ(i ) = i   c’est-à-dire   σ = id
                              n
                              Y
    Ainsi, det(A) = ϵ(id)            a id(i ),i = a 1,1 × a 2,2 × · · · × a n,n .                                                                            ■
                              i =1

On généralise ce résultat aux déterminants triangulaires par blocs. Ce résultat est utilisé à tour de bras dès lors
qu’il est question de sous-espaces stables.

     Théorème 5.11 : Déterminant triangulaire par blocs
    Soit A une matrice triangulaire par blocs, c’est-à-dire de la forme :

                                                 A1     ⋆     ⋆
                                                                  

                                      A=              ..                   avec A 1 ∈ Mp1 (K), . . . , A r ∈ Mpr (K)
                                                          .   ⋆
                                                                   
                                                              Ar

    Alors, det(A) = det(A 1 ) × · · · × det(A r ).
                                              
                           A                 B
Attention, en général, det                       ̸ det(A)det(D ) − det(B )det(C ) (même pour des blocs carrés).
                                                  =
                           C                 D

Démonstration
  On se contente de montrer le résultat pour deux blocs, la propriété se généralise par récurrence. On pose :
                              
                         A B
                    M=           ∈ Mp +q (K) avec A ∈ Mp (K), B ∈ Mp ,q (K), C ∈ Mq (K)
                         0 C
                                                                                         
                               A                      B      I          0p q         A     B
    On exploite l’égalité M =                            = p                                    et la multiplicativité du déterminant.                       ■
                              0q p                    C     0q p         C          0q p   Iq

Exemple
                                   1                      2   5         6      9
                                   3                      4   7         8     10
                                                                                   1       2   2 6
    D’après le théorème précédent, 0                      0   2         6      5 =           ×      × 8.
                                   0                      0   3        −1      7
                                                                                   3       4   3 −1
                                   0                      0   0         0      8

Pour calculer certains déterminants, on pourra opérer sur les lignes et les colonnes pour faire apparaître des
déterminants de matrices diagonales ou triangulaires (éventuellement par blocs).
Attention, les opérations du pivot de Gauss modifient le déterminant ! (valable pour les lignes et les colonnes)
    • Ci ↔ C j : on multiplie le déterminant par −1.
    • Ci ← λCi : on multiplie le déterminant par λ.
                X
    • Ci ← Ci +    λ j C j : le déterminant reste identique.
                   j ̸=i


© Mickaël PROST                                                                                                                    Année 2026/2027

## L8 p. 1
Maths en PT*                                                                                    Année 2026 - 2027


                                                   Chapitre n○ 6


                                          Déterminants

Table des matières
1     Déterminant d’une matrice carrée d’ordre 2 ou 3                                                            1
      1.1 Cas des matrices carrées d’ordre 2 (n = 2) . . . . . . . . . . . . . . . . . . . . . . . . . . .        1
      1.2 Cas des matrices carrées d’ordre 3 (n = 3) . . . . . . . . . . . . . . . . . . . . . . . . . . .        2

2     Déterminant d’une matrice carrée d’ordre n ≥ 2                                                             3
      2.1 Définition et propriétés élémentaires . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .   3
      2.2 Déterminant d’un produit de l’inverse ou d’une transposée . . . . . . . . . . . . . . . . .            4
      2.3 Développement par rapport à une colonne ou une ligne . . . . . . . . . . . . . . . . . . .             5

3     Déterminant d’une famille de vecteurs ou d’un endomorphisme                                                 6
      3.1 Déterminant d’une famille de vecteurs dans une base . . . . . . . . . . . . . . . . . . . .             6
      3.2 Déterminant d’un endomorphisme . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .            7



Dans ce chapitre, K désigne R ou C, n un entier supérieur ou égal à 2 et A = (C1 ∣⋯∣Cn ) ∈ Mn (K).



1      Déterminant d’une matrice carrée d’ordre 2 ou 3
1.1     Cas des matrices carrées d’ordre 2 (n = 2)



Théorème 1. (et définition) Il existe une unique application det ∶ M2 (K) Ð→ K vérifiant,

      pour toutes colonnes C1 , C2 , C3 ∈ M2,1 (K) et tout scalaire λ ∈ K :

       1. det(C1 + λC3 ∣C2 ) = det(C1 ∣C2 ) + λ det(C3 ∣C2 ),

               det(C1 ∣C2 + λC3 ) = det(C1 ∣C2 ) + λ det(C1 ∣C3 )     (bilinéaire) ;

       2. det(C2 ∣C1 ) = − det(C1 ∣C2 )     (antisymétrique) ;

       3. det(I2 ) = 1.

                    a b
      Pour A = (        ) ∈ M2 (K), det(A) est appelé déterminant de A, et on a :
                    c d

                                                         a b
                                            det(A) = ∣       ∣ = ad − bc.
                                                         c d




Lycée Jean Perrin                                    Page 1/7                                             Marseille

## L8 p. 3
Maths en PT*                                                                                             Année 2026 - 2027


Interprétation géométrique : Dans R3 muni d’une base orthonormée directe B = (⃗i, ⃗j, k),⃗ si les
                                                                                       ⃗, v⃗ et w
colonnes d’une matrice A non nulle sont les coordonnées respectives de trois vecteurs u        ⃗ dans
la base B, alors on a :
                           u, v⃗, w]
                 det(A) = [⃗                  ⃗ = (⃗   u ∧ v⃗) ⋅ w,
                                                                 ⃗         u ∧ v⃗∥ = ∥⃗
                                                                      où ∥⃗          u∥ × ∥⃗        u, v⃗)∣.
                                                                                            v ∥∣ sin(⃗
                          ´¹¹ ¹ ¹ ¹ ¹ ¹¸ ¹ ¹ ¹ ¹ ¹ ¹ ¶
                               produit mixte

Ainsi, det(A) est le volume (algébrique) du parallélépipède engendré par ces trois vecteurs : ce volume
                           u, v⃗, w)
est positif si la famille (⃗      ⃗ est directe, négatif sinon. En particulier, det(I3 ) = 1 est le volume du
                                                  ⃗
cube unité engendré par les vecteurs ⃗i, ⃗j et k.




Exercice 2. Soient les points A(−1, 0, 2), B(1, 1, 1), C(2, −1, 2) et D(2, 1, 0).
                                                        Ð→ Ð→ Ð→
Calculer le volume du parallélogramme engendré par (AB, AC, AD) et la distance de D à (ABC).




2     Déterminant d’une matrice carrée d’ordre n ≥ 2
2.1    Définition et propriétés élémentaires



Théorème 4. (et définition) Il existe une unique application det ∶ Mn (K) Ð→ K qui vérifie :

      1. det est linéaire par rapport à chacune des colonnes de sa variable (n-linéaire) ;

      2. en échangeant deux colonnes, on change le signe de la valeur de det (antisymétrique) ;

      3. det(In ) = 1.




Propriété 1. Soit A ∈ Mn (K).

      1. Si λ ∈ K alors det(λA) = λn det(A).

      2. Si A possède deux colonnes identiques ou une colonne nulle alors det(A) = 0.



Lycée Jean Perrin                                            Page 3/7                                            Marseille

## L8 p. 4
Maths en PT*                                                                                      Année 2026 - 2027



Propriété 2. Soit λ ∈ K∗ et λ1 , . . . , λn ∈ K. Si B se déduit de A

      1. par la permutation Ci ←→ Cj (i ≠ j) alors det(A) = − det(B) ;
                                                                   1
      2. par la dilatation Ci ←Ð λCi alors det(A) =                  det(B) ;
                                                                   λ

      3. par la transvection Ci ←Ð Ci + λCj (i ≠ j) alors det(A) = det(B) ;

                                          n
      4. par l’opération Ci ←Ð Ci + ∑ λj Cj alors det(A) = det(B).
                                         j=1
                                          j≠i




Application : (déterminant d’une matrice triangulaire ou triangulaire par blocs, à savoir)

      ● Le déterminant d’une matrice triangulaire est le produit de ses coefficients diagonaux.
                                                                      A B
      ● Si A ∈ Mn (K), B ∈ Mn,p (K), C ∈ Mp (K) et M = (                  ) alors det(M ) = det(A) × det(C).
                                                                      0 C


                             RRR 1       0 1 1 RRRR
                               RRR
                                 R 2 −1 3 0 RRRRR
Exercice 3. Calculer ∆ = RRRRR                     R.
                                 RRR −1 3 5 1 RRRRR
                                   RRR 0 2 1 −2 RRRR
                                     R



2.2    Déterminant d’un produit de l’inverse ou d’une transposée



Propriété 3. Soient A, B ∈ Mn (K). Alors on a :

                    det(AB) = det(A) × det(B)             et     det (An ) = [det(A)]n , ∀n ∈ N.




Théorème 5. (caractérisation de l’inversibilité)           A ∈ Mn (K) est inversible    ssi      det(A) ≠ 0.

                                                                  1
      Si A est inversible alors on a :        det (A−1 ) =            .
                                                               det(A)



Remarque : det(A) = 0 ssi la famille des colonnes de A est liée.

Exercice 4. Soit u1 = (1, 1, m), u2 = (1, m, 1), u3 = (m, 1, 1), H = (u1 , u2 , u3 ) et H = Vect(H ).
Pour quelles valeurs de m a-t-on H = R3 ? Préciser H si ce n’est pas le cas.


Lycée Jean Perrin                                      Page 4/7                                           Marseille
