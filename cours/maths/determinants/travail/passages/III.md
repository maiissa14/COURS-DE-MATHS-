# Partie III : lignes du tableau

| R102 | Définition (rappel) : matrices élémentaires associées aux opérations sur les colonnes (dilatation, transvection, échange), l'opération sur A donnant A E | définition | L5:p9 | III.A.1 | garder L5 (au programme PTSI, section Calcul matriciel) ; figure L5 p9 | |
| R103 | Proposition : det des matrices élémentaires (λ pour la dilatation, 1 pour la transvection, -1 pour l'échange) et det(A E) = det(A) det(E) | proposition | L5:p9-10 | III.A.1 | garder L5 ; preuve L5 p9-10 | |
| R104 | Exemple 6 : une matrice de transvection a pour déterminant 1 | exemple | L1:p3 | III.A.1 | garder L1 | |
| R105 | Théorème : pour A, B ∈ Mn(K), det(AB) = det(A) det(B) | théorème | L1:p5,13,L2:p3,L3:p7,L4:p8,L5:p10-11,L6:p7,L7:p3,L8:p4 | III.A.2 | fusion (énoncé du programme ; démonstration hors programme selon le programme) ; preuves L1 p13 (non exigible), L5 p10-11, L6 p7 (formes alternées) | |
| R106 | Lemme : si φ : Mn(K) → K est linéaire et antisymétrique par rapport aux colonnes, alors φ(M) = φ(In) det M pour tout M | lemme | L1:p13 | III.A.2 | HP (notion générale de forme multilinéaire, hors programme PTSI et PT) ; garder L1 ; preuve L1 p13 | |
| R107 | Remarque : det(AB) = det(A) det(B) = det(BA) | remarque | L1:p5,L3:p7 | III.A.2 | fusion | |
| R108 | Propriété : det(A^p) = (det A)^p pour tout p ∈ N | propriété | L1:p5,L8:p4 | III.A.2 | fusion (L1 exemple 9, L8 propriété 3 ; exposant n de L8 renommé p) | |
| R109 | Exemple : déterminant d'un produit de deux matrices 2 x 2 (égal à -48) calculé de deux façons | exemple | L4:p8 | III.A.2 | garder L4 | |
| R110 | Remarque : la restriction de det à GLn(K) est un morphisme de groupes de GLn(K) dans K* | remarque | L6:p7 | III.A.2 | HP (hors programme PTSI et PT) ; garder L6 | |
| R111 | Théorème : A ∈ Mn(K) est inversible si et seulement si det(A) ≠ 0 | théorème | L1:p5,L2:p5,L3:p7,L4:p8,L5:p11,L6:p7-8,L7:p3,L8:p4 | III.B.1 | fusion (énoncé du programme ; L2 parle de A sans l'introduire, énoncé à compléter) ; preuves L1 p5, L4 p8, L5 p11, L6 p8, L3 p7 (pointillés, ERREUR ou perte de ≠, voir signalements) | |
| R112 | Remarque : det(A) = 0 si et seulement si la famille des colonnes de A est liée | remarque | L3:p3,L8:p4 | III.B.1 | garder L8 (commentaire du programme PT, aussi recopié L3 p3) | |
| R113 | Mise en garde : cette caractérisation ne permet pas de calculer l'inverse | mise en garde | L3:p7 | III.B.1 | garder L3 | |
| R114 | Exemple 11 : déterminant d'une matrice égale à In sauf la dernière colonne (λ1, ..., λn), égal à λn | exemple | L1:p5 | III.B.1 | garder L1 | |
| R115 | Exemples 1.4.1 et 1.4.2 : inversibilité d'une matrice 3 x 3 ; condition nécessaire et suffisante pour une matrice 2 x 2 | exemple | L3:p7,13 | III.B.1 | garder L3 ; correction manuscrite illisible (L3 p13) | |
| R116 | Propriété : si A est inversible, det(A^{-1}) = 1/det(A) | propriété | L1:p5,L2:p5,L3:p7,L4:p8,L5:p11,L6:p7,L7:p3,L8:p4 | III.B.2 | fusion (énoncé du programme) ; preuves L1 p5, L4 p8, L5 p11, L3 p7 (démonstration à connaître, pointillés ; ERREUR ou perte de ≠, voir signalements) | |
| R117 | Exemple 10 : pour A ∈ GLn(K), det(A^p) = (det A)^p pour tout p ∈ Z | exemple | L1:p5 | III.B.2 | garder L1 | |
| R118 | Propriété : deux matrices semblables ont le même déterminant | propriété | L1:p6,L3:p8,L4:p8-9,L5:p11,L6:p7-8,L7:p3,L8:p5 | III.B.3 | fusion ; preuves L1 p6 (et remarque : autre preuve), L4 p9, L5 p11, L6 p8, L3 p8 (pointillés) | |
| R119 | Mise en garde : la réciproque est fausse | mise en garde | L8:p5 | III.B.3 | garder L8 | |
| R120 | Théorème : pour A ∈ Mn(K), det(A^T) = det(A) | théorème | L1:p6,13-14,L2:p3,L3:p8,L4:p8,L5:p11-12,L6:p7-8,L7:p3,L8:p5 | III.C.1 | fusion (énoncé du programme ; démonstration hors programme selon le programme) ; preuves L1 p13-14 (non exigible), L5 p12, L6 p8 (formule explicite, HP) | |
| R121 | Exemple : déterminant d'une matrice 2 x 2 et de sa transposée | exemple | L4:p8 | III.C.1 | garder L4 | |
| R122 | Exemple 12 : une matrice antisymétrique de taille impaire a un déterminant nul | exemple | L1:p6 | III.C.1 | garder L1 | |
| R123 | Remarque : le déterminant vérifie les mêmes propriétés vis-à-vis des lignes que des colonnes (linéarité et antisymétrie par rapport aux lignes) | remarque | L1:p6,L2:p7,L3:p8,L4:p8,L5:p12,L6:p7,L7:p3,L8:p5 | III.C.2 | fusion (commentaire du programme) | |
| R124 | Règles sur les lignes et les colonnes : deux lignes ou colonnes identiques, échange, ligne ou colonne combinaison linéaire des autres, ligne ou colonne nulle, ajout d'une combinaison linéaire, multiplication par λ | propriété | L1:p6,L3:p8,L8:p5 | III.C.2 | mixte | |
| R125 | Opérations élémentaires sur les lignes : Li ← λLi (λ ∈ K) multiplie par λ, Li ← Li + λLj (j ≠ i) ne change rien, Li ↔ Lj change le signe | propriété | L4:p10,L6:p9 | III.C.2 | fusion (L6 : énoncé commun lignes et colonnes) | |
| R126 | Opérations élémentaires sur les lignes (version L5) : Li ← λLi avec λ ≠ 0, Li ← Li + λLj, Li ↔ Lj | propriété | L5:p12 | III.C.2 | garder L5 (hypothèse λ ≠ 0 de la dilatation ; non fusionnée avec la ligne précédente) | |

# Passages sources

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

## L1 p. 13
Chapitre 25. Déterminant (option PSI)

Proposition 5     On commence par établir le lemme qui suit.
   Lemme
       Soit ϕ : Mn (IK) → IK linéaire et antisymétrique par rapport aux colonnes. Alors :
                                    ∀M ∈ Mn (IK)       ϕ(M ) = ϕ(In ) det M.

   Démonstration.
   • Si ϕ(In ) $= 0 , on applique le théorème 1 de la page 877 à la fonction M %→ ϕ(I1n ) ϕ(M ) .
   •    Supposons ϕ(In ) = 0 et fixons M ∈ Mn (IK) pour montrer que ϕ(M ) = 0 .
        ∗ Si la matrice M n’est pas inversible, il existe une colonne qui est combinaison linéaire
           des autres colonnes et par propriété, ϕ(M ) = 0 .
        ∗ Si la matrice M est inversible, il existe une suite d’opérations élémentaires sur les co-
           lonnes permettant d’obtenir la matrice In à partir de la matrice M . Les transvections ne
           changent pas l’image par ϕ , les échanges remplacent l’image par ϕ par son opposé et les
           dilatations multiplient l’image par ϕ par un scalaire non nul. Ainsi, il existe un scalaire
           non nul λ tel que λϕ(M ) = ϕ(In ) = 0 , ce qui conclut.
   Revenons à la démonstration de la propriété.
   •    Vérifions que l’application ϕ : M %→ det(AM ) est linéaire et antisymétrique par rapport aux
        colonnes de sa variable.
        On notera [C1 , . . . , Cn ] la matrice de Mn (IK) dont les colonnes sont C1 , . . . , Cn et l’on
        a A[C1 , . . . , Cn ] = [AC1 , . . . , ACn ] (cf. proposition 6 de la page 670)
        ∗   Soit M = [C1 , C2 . . . , Cn ] et N = [C1! , C2 . . . , Cn ] dans Mn (IK) ainsi que (λ, µ) ∈ IK2 .
            Par linéarité du déterminant par rapport à la première colonne de sa variable, on a :
             λ det(AM ) + µ det(AN ) = λ det [AC1 , AC2 , . . . , ACn ] + µ det [AC1! , AC2 , . . . , ACn ]

                                          = det [λAC1 + µAC1! , AC2 , . . . , ACn ]
                                          = det A(λM + µN ).
            On démontre de même que l’application ϕ est linéaire par rapport aux autres colonnes.
        ∗   Soit maintenant M = [C1 , C2 , . . . , Cn ] et N = [C2 , C1 , . . . , Cn ] dans Mn (IK) . Par
            antisymétrie du déterminant, on a :
                              det(AN ) = det [AC2 , AC1 , . . . , ACn ]
                                         = − det [AC1 , AC2 , . . . , ACn ] = − det(AM ).
            On démontre de même que l’application ϕ est antisymétrique par rapport aux colonnes.
   •    D’après le lemme, pour tout M ∈ Mn (IK) , ϕ(M ) = ϕ(In ) det M et en particulier :
                                              det AB = det A det B.
Proposition 8
   • Si A n’est pas inversible, alors AT n’est pas inversible et det AT = 0 = det A .
   • Supposons A inversible. D’après la proposition 25 de la page 684, il existe E1 , . . . , EN des
      matrices d’opérations élémentaires telles que :
                                                  A = E1 · · · EN .
        On a alors AT = EN
                         T
                           · · · E1T puis, par propriété multiplicative :
                     det A = det E1 · · · det EN        et      det AT = det EN
                                                                              T
                                                                                · · · det E1T .
        Pour conclure, il ne reste plus qu’à montrer le résultat sur les matrices d’opérations élémen-

   888

## L1 p. 14
Démonstrations

       taires. Fixons donc E une telle matrice :
       ∗ si E est une matrice de dilatation ou d’échange, alors E T = E donc det E T = det E ;
       ∗ si E est une matrice de transvection, alors E T est aussi une matrice de transvection et
           d’après l’exemple 6 de la page 878, det E = 1 = det E T .
Proposition 9
                                                            !               "
                                                                B      ∗
   •   Considérons l’application ϕ : B "→ det                                      définie sur Mn−1 (IK) .
                                                                0      1
       L’application ϕ est évidemment linéaire et antisymétrique par rapport aux colonnes.
       Par ailleurs, ϕ(In−1 ) = 1 d’après l’exemple 11 de la page 880.
       D’après le théorème 1 de la page 877, pour tout B ∈ Mn−1 (IK) , on a ϕ(B) = det B .
   •   Par linéarité du déterminant par rapport à la dernière ligne puis par application du point
       précédent, on a :
                        !                 "                     !                  "
                            A"      ∗                                A"        ∗
                  det                          = an,n det                              = an,n ϕ(A" ) = an,n det A" .
                            0     an,n                               0         1

Théorème 12 Dans cette preuve, on notera [C1 , . . . , Cn ] la matrice dont les colonnes
  sont C1 , . . . , Cn .
  Notons B = (ei )1⩽i⩽n la base canonique de IKn et C1 , . . . , Cn les colonnes de A .
  Fixons j ∈ [[1, n]] .
                   #
                   n
   Puisque Cj =          ai,j ei , la linéarité du déterminant par rapport à la j -ème colonne donne :
                   i=1
                                               $                      #
                                                                      n                                   %
                             det A = det C1 , . . . , Cj−1 ,                ai,j ei , Cj+1 , . . . , Cn
                                                                      i=1

                                         #
                                         n
                                    =          ai,j det [C1 , . . . , Cj−1 , ei , Cj+1 , . . . , Cn ] .
                                         i=1        &                          '(                    )
                                                                            =Di,j

   Pour conclure, prouvons que : ∀i ∈ [[1, n]] Di,j = (−1)i+j ∆i,j . Fixons i ∈ [[1, n]] .
   En eﬀectuant les échanges suivants entre colonnes successives :
                                   Ck ↔ Ck+1            pour k allant de j à n − 1 ,
   on obtient :
                             Di,j = (−1)n−j det [C1 , . . . , Cj−1 , Cj+1 , . . . , Cn , ei ].
   En eﬀectuant alors les échanges suivants entre lignes successives :
                                   Lk ↔ Lk+1             pour k allant de i à n − 1 ,
   on obtient Di,j = (−1)n−j (−1)n−i det B = (−1)i+j det B , avec B ∈ Mn (IK) de la forme :
                                                                                      
                                                                                   0
                                                                                  .. 
                                               B=               A"                 . ,
                                                                                  0
                                                                                      
                                                            ∗   ···        ∗       1
   où A" est la sous-matrice de A obtenue en supprimant sa i -ème ligne et sa j -ème colonne.
   On a alors, d’après le corollaire 10 de la page 882 :
                            det B = det A" = ∆i,j                   puis           Di,j = (−1)i+j ∆i,j .
   D’où le résultat.

                                                                                                                        889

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

## L2 p. 5
Déterminant d'un endomorphisme

**Théorème 20.5.** — Soit $f\in\mathcal{L}(E)$ un endomorphisme de $E$. Étant donnée une base $\mathcal{B}$ de $E$, on note $\mathsf{M}_{\mathcal{B}}(f)$ la matrice représentative de $f$ dans la base $\mathcal{B}$. Alors
Pour toute base $\mathcal{B}$ de $E$, le déterminant $\mathrm{Det}(\mathsf{M}_{\mathcal{B}}(f))$ est indépendant de la base $\mathcal{B}$.

Définition : Le scalaire $\mathrm{Det}\,\mathsf{M}_{\mathcal{B}}(f)$ ne dépend donc que de $f$. On appelle **déterminant de l'endomorphisme** $f$ ce scalaire. Ce déterminant est noté $\mathrm{Det}(f)$. Ainsi, $\mathrm{Det}(f)=\mathrm{Det}(\mathsf{M}_{\mathcal{B}}(f))$ pour n'importe quelle base $\mathcal{B}$ de $E$.

Applications des déterminants

**Théorème 20.6.** — Caractérisations à l'aide du déterminant. Soit $E$ un $\mathbb{K}$ espace vectoriel, rapporté à une base $\mathcal{B}$, $\mathcal{F}=(a_1,\ldots,a_n)$ une famille de $n$ vecteurs et $f:E\to E$ un endomorphisme de $E$. Alors
- $\mathcal{F}$ est une base de $E$ ssi $\mathrm{Det}_{\mathcal{B}}(\mathcal{F})\neq 0$.
- $f$ est un automorphisme ssi $\mathrm{Det}(f)\neq 0$, et dans ce cas, $\mathrm{Det}(f^{-1})=\mathrm{Det}(f)^{-1}$.
- $A$ est inversible ssi $\mathrm{Det}(A)\neq 0$, et dans ce cas, $\mathrm{Det}(A^{-1})=\mathrm{Det}(A)^{-1}$.

(pied de page : DÉTERMINANTS*, p. 599)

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

## L3 p. 8
Conséquence 2 : Déterminant et matrices semblables
Soit A et B deux matrices de Mn(K).
Si A et B sont semblables, alors det(A) = det(B).
Autrement dit, les déterminants de deux matrices semblables sont égaux.

Démonstration à connaître
       Soit A et B deux matrices de Mn(K). Supposons que A et B sont semblables.

           Alors il existe une matrice P inversible telle que
           ……………………………………………………………………………………………………………………
           Alors :
           ……………………………………………………………………………………………………………………

           …………………………………………………………………………………………………………………❑

Théorème (admis) : Déterminant et transposée d'une matrice
Soit n  ℕ* et A  Mn(K).
det(A T) = det(A).
Autrement dit, une matrice et sa transposée ont le même déterminant.

Remarque : Le déterminant vérifie donc les mêmes propriétés vis-à-vis des lignes et des colonnes.
Par exemple, le déterminant d'une matrice ne change pas si à une ligne, on ajoute une combinaison linéaire d'autres lignes.
Le déterminant est multiplié par −1 si on échange deux lignes.
Le déterminant est nul si deux lignes sont identiques.
Le déterminant est nul si une ligne est combinaison linéaire d'autres lignes.

           1. 6.    Calcul d'un déterminant
Théorème (admis) : Développement d'un déterminant par rapport à une ligne/une colonne
Soit n  ℕ* et A = (ai,j)  Mn(K).
Pour tout (i ; j)  ⟦1; 𝑛⟧2 , on note Δi,j le déterminant de la matrice
obtenue en enlevant la i-ème ligne et la j-ème colonne de A.
• Développement selon la i0-ème ligne.
Soit i0  ⟦1; 𝑛⟧. det(A) = ∑𝑛𝑘=1(−1)𝑖0 +𝑘 𝑎𝑖0 ,𝑘 𝛥𝑖0 ,𝑘 .
• Développement selon la j0-ème colonne.
Soit j0  ⟦1; 𝑛⟧. det(A) = ∑𝑛𝑘=1(−1)𝑘+𝑗0 𝑎𝑘,𝑗0 𝛥𝑘,𝑗0 .

                                                                   𝑎1,1    𝑎1,𝑗−1     𝑎1,𝑗+1         𝑎1,𝑛
            𝑎1,1       𝑎1,𝑗      𝑎1,𝑛
                                                               |                                           |
                                                                 𝑎𝑖−1,1   𝑎𝑖−1,𝑗−1   𝑎𝑖−1,𝑗+1       𝑎𝑖−1,𝑛
Soit A =     𝑎𝑖,1      𝑎𝑖,𝑗      𝑎𝑖,1      Mn(K), donc Δi,j =                                               .   Ligne i
                                                                 𝑎𝑖+1,1   𝑎𝑖+1,𝑗−1   𝑎𝑖+1,𝑗+1       𝑎𝑖+1,𝑛       enlevée
                                                               |                                           |
           (𝑎𝑛,1       𝑎𝑛,𝑗      𝑎𝑛,𝑛 )
                                                                   𝑎𝑛,1    𝑎𝑛,𝑗−1     𝑎𝑛,𝑗+1         𝑎𝑛,𝑛
                                                                               Colonne j enlevée
Remarque : En réalité, ce n'est pas le théorème que l'on retient. C'est la méthode.
On repère la colonne ou la ligne avec le plus de zéros, et les coefficients les plus simples (des 1, des −1…).
On développe selon cette ligne ou colonne.
On place des signes + et − au niveau des coefficients de cette ligne ou colonne en commençant par un + en haut à droite
et en alternant de la façon suivante :
                                                + − + −
           Toujours un + pour le                − + − +
                                                              .
            er
           1 coefficient : (−1) 1+1             +   − + −
                                                − + − +
Pour chacun de ces coefficients ai,j, on extrait les matrices Δi,j associées.

Remarque : Calculer le produit mixte de trois vecteurs dans l'espace, revient à effectuer un développement selon la colonne C1.




                                                                                                                       5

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

## L5 p. 10
DÉTERMINANTS                                                                                  3. PROPRIÉTÉS DU DÉTERMINANT   10

2. La matrice ECi ←Ci +λC j est triangulaire inférieure ou supérieure avec des 1 sur la diagonale. Donc son déterminant
   vaut 1.
3. La matrice ECi ↔C j est aussi obtenue en échangeant les colonnes i et j de la matrice I n . Donc son déterminant vaut
   −1.
4. La formule det A × E = det A × det E est une conséquence immédiate de la proposition 3.



Cette proposition nous permet de calculer le déterminant d’une matrice A de façon relativement simple, en utilisant
l’algorithme de Gauss. En effet, si en multipliant successivement A par des matrices élémentaires E1 , . . . , E r on obtient
une matrice T échelonnée, donc triangulaire
                                                     T = A · E1 · · · E r
alors, en appliquant r-fois la proposition précédente, on obtient :
                                          det T   =   det(A · E1 · · · E r )
                                                  =   det(A · E1 · · · E r−1 ) · det E r
                                                  =   ···
                                                  =   det A · det E1 · det E2 · · · det E r
Comme on sait calculer le déterminant de la matrice triangulaire T et les déterminants des matrices élémentaires Ei ,
on en déduit le déterminant de A.
En pratique cela ce passe comme sur l’exemple suivant.
Exemple 3.                           
                        0     3     2
Calculer det A, où A = 1     −6    6
                        5     9     1
                                                    
                                         0 3 2
                        det A =     det 1 −6 6
                                         5 9 1
                                    (opération C1 ↔ C2 pour  avoir un pivot en haut à gauche)
                                                   3 0 2
                                =   (−1) × det −6 1 6
                                                   9 5 1
                                           1
                                    (C1 ← 3 C1 , linéarité
                                                          par rapport
                                                                      à la première colonne)
                                                      1 0 2
                                =   (−1) × 3 × det −2 1 6
                                                   3         5 1 
                                                     1        0 0
                                =   (−1) × 3 × det −2        1 10        C3 ← C3 − 2C1
                                                   3         5 −5 
                                                     1        0    0
                                =   (−1) × 3 × det −2        1    0        C3 ← C3 − 10C2
                                                     3        5 −55
                                =   (−1) × 3 × (−55)          car la matrice est triangulaire
                                =   165


3.2. Déterminant d’un produit

   Théorème 3.


                                                      det(AB) = det A · det B


Démonstration. La preuve utilise les matrices élémentaires ; en effet, par la proposition 5, pour A une matrice quel-
conque et E une matrice d’une opération élémentaire alors :
                                                  det(A × E) = det A × det E.

## L5 p. 11
DÉTERMINANTS                                                                                     3. PROPRIÉTÉS DU DÉTERMINANT   11

Passons maintenant à la démonstration du théorème. On a vu dans le chapitre « Matrices » qu’une matrice B est
inversible si et seulement si sa forme échelonnée réduite par le pivot de Gauss est égale à I n , c’est-à-dire qu’il existe
des matrices élémentaires Ei telles que
                                                   BE1 · · · E r = I n .
D’après la remarque préliminaire appliquée r fois, on a
                            det(B · E1 E2 · · · E r ) = det B · det E1 · det E2 · · · det E r = det I n = 1
On en déduit
                                                                      1
                                                    det B =                        ·
                                                              det E1 · · · det E r
Pour la matrice AB, il vient
                                                 (AB) · (E1 · · · E r ) = A · I n = A.
Ainsi
                                   det(ABE1 · · · E r ) = det(AB) · det E1 · · · det E r = det A.
Donc :
                                                                   1
                                    det(AB) = det A ×                           = det A × det B.
                                                           det E1 · · · det E r
D’où le résultat dans ce cas.
Si B n’est pas inversible, rg B < n, il existe donc une relation de dépendance linéaire entre les colonnes de B, ce qui
revient à dire qu’il existe un vecteur colonne X tel que BX = 0. Donc det B = 0, d’après le corollaire 1. Or BX = 0
implique (AB)X = 0. Ainsi AB n’est pas inversible non plus, d’où det(AB) = 0 = det Adet B dans ce cas également.




3.3. Déterminant des matrices inversibles
Comment savoir si une matrice est inversible ? Il suffit de calculer son déterminant !
   Corollaire 3.
   Une matrice carrée A est inversible si et seulement si son déterminant est non nul. De plus si A est inversible, alors :

                                                                           1
                                                          det A−1 =
                                                                 
                                                                          det A


Démonstration.
 • Si A est inversible, il existe une matrice A−1 telle que AA−1 = I n , donc det(A) det(A−1 ) = det I n = 1. On en déduit
   que det A est non nul et det(A−1 ) = det1 A .
 • Si A n’est pas inversible, alors elle est de rang strictement inférieur à n. Il existe donc une relation de dépendance
   linéaire entre ses colonnes, c’est-à-dire qu’au moins l’une de ses colonnes est combinaison linéaire des autres. On
   en déduit det A = 0.


Exemple 4.
Deux matrices semblables ont même déterminant.
En effet : soit B = P −1 AP avec P ∈ G L n (K) une matrice inversible. Par multiplicativité du déterminant, on en déduit
que :
                                    det B = det(P −1 AP) = det P −1 det Adet P = det A,
                      1
puisque det P = det P .
               −1




3.4. Déterminant de la transposée

   Corollaire 4.

                                                                 
                                                           det AT = det A

## L5 p. 12
DÉTERMINANTS                                                                            4. CALCULS DE DÉTERMINANTS    12

Démonstration. Commençons par remarquer que la matrice E d’une opération élémentaire est soit triangulaire
(substitution), soit symétrique c’est-à-dire égale à sa transposée (échange de lignes et homothétie). On vérifie
facilement que det E T = det E.
Supposons d’abord que A soit inversible. On peut alors l’écrire comme produit de matrices élémentaires, A = E1 · · · E r .
On a alors
                                                            AT = E rT · · · E1T
et
                               det(AT ) = det(E rT ) · · · det(E1T ) = det(E r ) · · · det(E1 ) = det(A).
D’autre part, si A n’est pas inversible, alors AT n’est pas inversible non plus, et det A = 0 = det AT .


Remarque.
Une conséquence du dernier résultat, est que par transposition, tout ce que l’on a dit des déterminants à propos des
colonnes est vrai pour les lignes. Ainsi, le déterminant est multilinéaire par rapport aux lignes, si une matrice a deux
lignes égales, son déterminant est nul, on ne modifie pas un déterminant en ajoutant à une ligne une combinaison
linéaire des autres lignes, etc.

Voici le détail pour les opérations élémentaires sur les lignes :
1. L i ← λL i avec λ 6= 0 : le déterminant est multiplié par λ.
2. L i ← L i + λL j avec λ ∈ K (et j 6= i) : le déterminant ne change pas.
3. L i ↔ L j : le déterminant change de signe.

  Mini-exercices.
                                                   
                      a 1 3                 1   0   2
   1. Soient A = 0 b 2 et B =  0             d   0. Calculer, lorsque c’est possible, les déterminants des matrices A,
                      0 0 c                −2   0   1
      B, A−1 , B −1 , AT , B T , AB, BA.
   2. Calculer le déterminant de chacune des matrices suivantes en se ramenant par des opérations élémentaires à
      une matrice triangulaire.
                                                                                              
                                                                           1  2   4     8
                                1 0 6          1 1 1                       1 3 9
                         a b    3 4 15 1 j j 2  avec j = e 3
                                                                         2iπ
                                                                                          27 
                         c d                          2
                                                                              1 4 16 64 
                                  5 6 21         1 j      j
                                                                               1 5 25 125



4. Calculs de déterminants
Une des techniques les plus utiles pour calculer un déterminant est le « développement par rapport à une ligne (ou
une colonne) ».


4.1. Cofacteur

   Définition 1.
   Soit A = ai j ∈ Mn (K) une matrice carrée.
    • On note Ai j la matrice extraite, obtenue en effaçant la ligne i et la colonne j de A.
    • Le nombre det Ai j est un mineur d’ordre n − 1 de la matrice A.
    • Le nombre Ci j = (−1)i+ j det Ai j est le cofacteur de A relatif au coefficient ai j .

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

## L8 p. 5
Maths en PT*                                                                                                 Année 2026 - 2027


Application : (déterminant de deux matrices semblables, à savoir)


      Si deux matrices carrées sont semblables alors elles ont le même déterminant. (réciproque fausse)




 Propriété 4. Pour toute matrice A ∈ Mn (K), on a :                            det (AT ) = det(A).




Conséquences : Le déterminant a les mêmes propriétés vis-à-vis des lignes que des colonnes :

      1. multilinéarité : linéarité par rapport à chaque ligne de la matrice ;
      2. antisymétrie : en échangeant deux lignes on change le signe du déterminant ;
      3. si une ligne est nulle ou si deux lignes sont identiques, le déterminant est nul ;
      4. si on ajoute à une ligne une combinaison linéaire des autres, le déterminant est inchangé.

Ainsi, on peut calculer un déterminant par l’algorithme du pivot de Gauss sur les lignes.

                            RRR a             b   b    b    b RRRR
                              RRR                                R
                                RRR b         a   b    b    b RRRR
                                  R                              R
Exercice 5. Calculer ∆ = RRRR b               b   a    b    b RRRR.
                                  RRR                            R
                                    RRR b     b   b    a    b RRRR
                                      RRR b                      R
                                        R     b   b    b    a RRRR




2.3     Développement par rapport à une colonne ou une ligne



 Théorème 6. Soit A = (ai,j )1≤i≤n ∈ Mn (K).
                                          1≤j≤n


      On note Ai,j la matrice obtenue en supprimant la ligne i et la colonne j de A.
                                                       n
      1. Si j ∈ [ 1, n]], alors det(A) = ∑(−1)i+j ai,j det(Ai,j )                     (développement p/r à la colonne j).
                                                      i=1

                                                      n
      2. Si i ∈ [ 1, n]], alors det(A) = ∑ (−1)i+j ai,j det(Ai,j )                    (développement p/r à la ligne i).
                                                      j=1




                                                                  RRR 0               ⋯ 0 an RRRR
                           RRR 1 0 −1 5 RRR                         RRR                             RRR
                             RRR                 RRR                  RRR
                                                                                               0 RRRR
                                                                                        .    .
                               RRR 0 −1 3    0 RRR                      R ⋮           .. ..
Exercice 6. Calculer ∆ = RRR                       RRR et ∆n = RRRR                                   RRR (matrice antidiagonale).
                                 RRR 0 1     1 RR                       RRR                  .          R
                                                                                               ⋮ RRRR
                                           5
                                   RRR 2 0           RRR                  RRR 0       a2 . .
                                             −2        RR                   RRR a                       R
                                                                                       0 ⋯ 0 RRRR
                                     R     0
                                                                              R 1




Lycée Jean Perrin                                                    Page 5/7                                         Marseille
