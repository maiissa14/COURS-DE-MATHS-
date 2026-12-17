# Partie I : lignes du tableau

| R1 | Remarque historique : Maclaurin (1748), Cramer, Vandermonde et Laplace (développements), Cauchy (théorèmes généraux) | remarque | L2:p1 | I.A.1 | garder L2 (encadré historique court en tête de chapitre) | |
| R2 | Remarque historique : Cardan, puis Leibniz et Cramer | remarque | L4:p1 | I.A.1 | garder L4 (encadré historique, distinct de la ligne précédente) | |
| R3 | Citation de Jacobi (1830) sur le but des mathématiques | remarque | L7:p1 | I.A.1 | garder L7 (épigraphe facultative) | |
| R4 | Introduction : le déterminant associe un nombre à n vecteurs de R^n (volume du parallélépipède), à une matrice ; il décide de l'inversibilité et sert aux systèmes linéaires | remarque | L5:p1 | I.A.1 | garder L5 (introduction du chapitre) | |
| R5 | Introduction : visée pratique, calcul sans excès de technicité par opérations élémentaires ou développements | remarque | L7:p1 | I.A.1 | garder L7 (introduction ; rejoint le bandeau du programme) | |
| R6 | Objectifs : montrer l'inversibilité ; calculer par multilinéarité, manipulations de lignes et colonnes, développements ; fonctions polynomiales ; volumes en dimension n | remarque | L2:p2 | I.A.1 | garder L2 (objectifs, à placer près de l'encadré des attendus) | |
| R7 | Cadre du chapitre : K = R ou K = C, n entier naturel non nul (n ⩾ 2 pour la théorie générale) | remarque | L1:p1,L4:p6,L8:p1 | I.A.1 | mixte (cadre du programme PT : K désigne R ou C) | |
| R8 | Cadre général : K corps commutatif (L5) ou corps quelconque (L6), en pratique R ou C | remarque | L5:p1,L6:p1,5 | I.A.1 | HP (hors programme PTSI et PT : le programme fixe K = R ou C) ; L6 p5 suppose la caractéristique différente de 2 dans une preuve, voir C1 | |
| R9 | Définition géométrique : dans le plan muni d'une base orthonormée directe, det(u,v) = norme(u) norme(v) sin(u,v) si u et v non nuls, 0 sinon | définition | L4:p2,L7:p1 | I.A.1 | fusion | |
| R10 | Exemples : det(i,j) = 1, det(j,i) = -1 ; det(i,i) = det(j,j) = 0 | exemple | L4:p2 | I.A.1 | garder L4 | |
| R11 | Terminologie : det(u,v) est aussi appelé produit mixte de u et v, noté [u,v] | définition | L4:p2 | I.A.1 | garder L4 | |
| R12 | Interprétation : det(u,v) est l'aire orientée (algébrique) du parallélogramme engendré par u et v | remarque | L4:p2,L7:p1 | I.A.1 | fusion ; figures L4 p2 et L7 p1 à refaire en TikZ | |
| R13 | Propriété : det(u,v) = 0 si et seulement si u et v sont colinéaires (parallélogramme aplati) | propriété | L4:p2,L7:p1 | I.A.2 | fusion | |
| R14 | Théorème : (u,v) est libre dans R^2 si et seulement si det(u,v) ≠ 0 ; (u,v) est une base de R^2 si et seulement si det(u,v) ≠ 0 | théorème | L4:p2,L7:p1 | I.A.2 | mixte (L4 : libre et base ; L7 : base) | |
| R15 | Proposition : bilinéarité (linéarité à gauche et à droite) et antisymétrie det(v,u) = -det(u,v) | proposition | L4:p3,L7:p1 | I.A.2 | fusion ; preuve L4 p3 | |
| R16 | Théorème : dans une base orthonormée directe, det(u,v) = xy' - yx' (déterminant 2 x 2 des coordonnées) | théorème | L4:p2,L7:p1-2 | I.A.3 | fusion ; preuve L7 p2 | |
| R17 | Rappel : produit vectoriel u ∧ v de deux vecteurs non colinéaires (norme = aire non orientée du parallélogramme, orthogonal au plan, (u,v,u∧v) directe) ; u ∧ v = 0 si colinéaires ; u ∧ v = norme(u) norme(v) valeur absolue de sin(u,v) n1 | définition | L4:p4-5 | I.B.1 | garder L4 (rappel de la section Géométrie du programme PTSI) | |
| R18 | Définition : det(u,v,w) est le produit mixte [u,v,w] = (u ∧ v) · w | définition | L4:p5,L7:p2 | I.B.1 | fusion | |
| R19 | Interprétation : [u,v,w] = A h = V, volume orienté (algébrique) du parallélépipède engendré ; nul si et seulement si u, v, w coplanaires | remarque | L4:p5,L7:p2 | I.B.1 | fusion ; ERREUR L4 p5 « aire orientée » (voir signalements) ; figures L4 p5 et L7 p2 | |
| R20 | Théorème : (u,v,w) est libre dans R^3 si et seulement si det(u,v,w) ≠ 0 ; base de R^3 si et seulement si det(u,v,w) ≠ 0 | théorème | L4:p5,L7:p2 | I.B.2 | mixte ; ERREUR L4 p5 coquille det(u,v) (voir signalements) | |
| R21 | Proposition : trilinéarité et antisymétrie du produit mixte | proposition | L4:p5-6,L7:p2 | I.B.2 | fusion | |
| R22 | Exemples : det(u, v + λv', w) = det(u,v,w) + λ det(u,v',w) ; det(w,v,u) = -det(u,v,w) | exemple | L4:p6 | I.B.2 | garder L4 | |
| R23 | Théorème : expression du produit mixte dans une base orthonormée directe (déterminant 3 x 3 des coordonnées, développé puis en six termes) | théorème | L4:p5,L7:p2 | I.B.3 | fusion (forme la plus complète : L4, avec l'étape développée) | |
| R24 | Définition : déterminant d'une matrice A = (a b ; c d) de M2(R), det(A) = ad - bc | définition | L4:p3 | I.C.1 | garder L4 (cadre M2(R)) | |
| R25 | Proposition : pour A ∈ M2(K), det A = ad - bc (conséquence du théorème fondamental) | proposition | L1:p3,12,L5:p1 | I.C.1 | fusion (L1 écrit A par colonnes (a,b) et (c,d), L5 par lignes : même formule, notation unifiée) ; preuve L1 p12 ; principe de démonstration L1 p3 | |
| R26 | Théorème-définition (n = 2) : il existe une unique application det de M2(K) dans K bilinéaire, antisymétrique, avec det(I2) = 1 ; det(A) = ad - bc | théorème | L8:p1 | I.C.1 | garder L8 | |
| R27 | Remarque : det(A) est le déterminant des vecteurs u = ai + cj et v = bi + dj, c'est-à-dire des colonnes C1, C2 ; bilinéarité et antisymétrie valent pour les matrices ; échanger les colonnes multiplie par -1 | remarque | L4:p3 | I.C.1 | garder L4 | |
| R28 | Remarque : produit des termes de la diagonale principale moins produit des termes de l'autre diagonale (schéma) | remarque | L5:p1 | I.C.1 | garder L5 ; figure L5 p1 | |
| R29 | Exemples : det(I2) = 1 ; déterminant d'une matrice triangulaire 2 x 2 = ad | exemple | L4:p4 | I.C.1 | garder L4 | |
| R30 | Exemple 7 : det((1 2 ; 3 4)) = -2 | exemple | L1:p3 | I.C.1 | garder L1 | |
| R31 | Théorème : A ∈ M2 est inversible si et seulement si det(A) = ad - bc ≠ 0 | théorème | L4:p4 | I.C.1 | garder L4 ; deux preuves L4 p4 (première : endomorphisme associé ; seconde : produit par (d -b ; -c a)) | |
| R32 | Théorème : inverse d'une matrice 2 x 2 : si ad - bc ≠ 0, A^{-1} = (1/(ad - bc)) (d -b ; -c a) | théorème | L8:p2,L7:p6,L6:p11 | I.C.1 | HP (hors programme PTSI et PT : la formule de l'inverse 2 x 2 n'est pas au programme, qui demande l'inverse par opérations élémentaires) ; mixte (L8 énoncé, L7 remarque « très utile », L6 exemple de la formule d'inversion) | |
| R33 | Définition : déterminant d'une matrice de M3(R) par la formule à six termes | définition | L4:p6 | I.C.2 | garder L4 (cadre M3(R)) | |
| R34 | Proposition : pour A ∈ M3(K), formule à six termes (conséquence du théorème fondamental) | proposition | L1:p4,12,L5:p1 | I.C.2 | fusion ; preuve L1 p12 ; principe de démonstration L1 p4 | |
| R35 | Théorème-définition (n = 3) : unique application det de M3(K) dans K trilinéaire, antisymétrique, det(I3) = 1 ; formule aei + bfg + cdh - ceg - bdi - afh | théorème | L8:p2 | I.C.2 | garder L8 | |
| R36 | Remarque : det(A) est le déterminant des vecteurs colonnes, noté det(C1, C2, C3) | remarque | L4:p6 | I.C.2 | garder L4 | |
| R37 | Exemple : det(I3) = 1 | exemple | L4:p6 | I.C.2 | garder L4 | |
| R38 | Règle de Sarrus, version L1 : recopier les deux premières lignes sous la matrice et faire les produits en diagonale avec le signe + ou - | méthode | L1:p4 | I.C.2 | garder L1 (annexe C) ; figure L1 p4 | |
| R39 | Règle de Sarrus, version L5 et L6 : recopier les deux premières colonnes à droite, ajouter les diagonales descendantes, retrancher les diagonales montantes | méthode | L5:p2,L6:p5 | I.C.2 | fusion (L6 : diagonales descendantes et montantes) ; annexe C ; figure L5 p2 ; variante différente de la ligne précédente (pas une contradiction) | |
| R40 | Mise en garde : la règle de Sarrus ne se généralise pas aux matrices de taille différente de 3 | mise en garde | L1:p4,L5:p2 | I.C.2 | fusion (forme la plus complète : L1 « différente de 3 », L5 « supérieure à 3 ») | |
| R41 | Exemple 1 : calcul d'un déterminant 3 x 3 par la règle de Sarrus (résultat -6) | exemple | L5:p2 | I.C.2 | garder L5 | |
| R42 | Exemple 8 : déterminants 3 x 3 triangulaires par la formule | exemple | L1:p4 | I.C.2 | garder L1 | |
| R43 | Exemple 1.1.4 : déterminants d'une matrice 2 x 2 et d'une matrice 3 x 3 | exemple | L3:p4,12 | I.C.2 | garder L3 ; correction manuscrite illisible (L3 p12), à signaler comme exemple sans correction | |
| R44 | Théorème : A ∈ M3(R) est inversible si et seulement si det(A) ≠ 0 | théorème | L4:p6 | I.C.2 | garder L4 (sans preuve dans la source) | |
| R45 | Interprétation (cas réel, plan) : si les colonnes de A sont les coordonnées de u, v dans une base orthonormée directe, det(A) = [u,v] = norme(u) norme(v) sin(u,v), aire algébrique (positive si (u,v) directe) ; det(I2) = 1 aire du carré unité | remarque | L1:p4,L8:p2 | I.C.3 | mixte | |
| R46 | Interprétation (cas réel, espace) : det(A) = [u,v,w] = (u ∧ v) · w ; volume algébrique du parallélépipède (positif si directe), sa valeur absolue est le volume ; det(I3) = 1 volume du cube unité | remarque | L1:p4,L8:p3 | I.C.3 | mixte | |
| R47 | Remarque : pour A ∈ M2(K), la valeur absolue de det(A) est l'aire du parallélogramme construit sur les colonnes ; pour A ∈ M3(K), le volume du parallélépipède ; lien avec le produit mixte | remarque | L3:p4 | I.C.3 | garder L3 | |
| R48 | Proposition 1 : l'aire du parallélogramme engendré par v1, v2 est la valeur absolue de det(v1, v2) | proposition | L5:p2-4 | I.C.3 | garder L5 ; preuve L5 p3-4 (dimension 2) ; figures L5 p2-4 | |
| R49 | Proposition 2 : le volume du parallélépipède engendré par v1, v2, v3 est la valeur absolue de det(v1, v2, v3) | proposition | L5:p3-4 | I.C.3 | garder L5 ; preuve : « cas tridimensionnel analogue » (L5 p4) ; figure L5 p3 | |
| R50 | Remarque : unité d'aire = aire du carré unité de R^2, unité de volume = volume du cube unité de R^3 | remarque | L5:p3 | I.C.3 | garder L5 | |
| R51 | Mini-exercices : déterminants de A, B, AB, A+B, A^{-1}, λA, A^T (tailles 2 et 3) ; aire d'un parallélogramme ; volume d'un parallélépipède | exemple | L5:p4 | I.C.3 | garder L5 ; sans correction | |
| R52 | Exercice 1 : aire du parallélogramme engendré par u = -i + 2j et v = 3i + j et angle orienté (u,v) | exemple | L8:p2 | I.C.3 | garder L8 ; sans correction | |
| R53 | Exercice 2 : volume engendré par (AB, AC, AD) et distance de D au plan (ABC) | exemple | L8:p3 | I.C.3 | garder L8 ; sans correction ; ERREUR « parallélogramme » (voir signalements) | |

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

## L1 p. 4
I Déterminant d’une matrice carrée de taille n
       Proposition 3
         Soit A ∈ M3 (IK). Alors :
                          det A =            a1,1 a2,2 a3,3 + a2,1 a3,2 a1,3 + a3,1 a1,2 a2,3
                                           − a3,1 a2,2 a1,3 − a1,1 a3,2 a2,3 − a2,1 a1,2 a3,3 .
                                                                                             Démonstration page 887
       Principe de démonstration.                Vérifier que la fonction :
                               A !→         a1,1 a2,2 a3,3 + a2,1 a3,2 a1,3 + a3,1 a1,2 a2,3
                                          − a3,1 a2,2 a1,3 − a1,1 a3,2 a2,3 − a2,1 a1,2 a3,3
       satisfait les hypothèses du théorème 1 de la page 877.

                                                                                                         −
Exo    Cette formule peut se retrouver à
25.2                                                                   a1,1        a1,2         a1,3     −
       l’aide de la règle dite de Sarrus ; on
       recopie les deux premières lignes de la
                                                                       a2,1        a2,2         a2,3     −
       matrice sous la troisième et l’on eﬀec-
       tue les produits en diagonale, chacun
       étant aﬀecté du signe + ou − selon le                           a3,1        a3,2         a3,3
       schéma ci-contre.
                                                                       a1,1        a1,2         a1,3     +
       Attention
       Cette méthode n’est pas généralisable                           a2,1        a2,2         a2,3     +
       à des matrices de taille diﬀérente de 3 .
                                                                                                         +
       Ex. 8. En utilisant la formule de la proposition 3, on obtient :
                !                     !                              !                      !
                !a1,1   a1,2    a1,3 !                               !a1,1     0          0 !
                !                    !                               !                      !
                ! 0     a2,2    a2,3 ! = a1,1 a2,2 a3,3       et     !a2,1    a2,2        0 ! = a1,1 a2,2 a3,3 .
                ! 0      0      a3,3 !                               !a       a3,2    a3,3 !
                                                                        3,1


       Interprétation géométrique dans le cas réel
       Munissons le plan d’une base orthonormée directe (!ı, !) et considérons deux vec-
       teurs !u(x, y) et !v (x! , y ! ). Alors, d’après la propriété de calcul du produit mixte dans
       une base orthonormée directe (cf. page 594) , on a :
                                                              !      !
                                                              ! x x! !
                                                 [!u, !v ] = !!      !.
                                                                y y! !
       On rappelle que [!u, !v ] s’interprète géométriquement comme l’aire orientée du paral-
       lélogramme construit sur les vecteurs !u et !v .
       Munissons l’espace d’une base orthonormée directe (!ı, !, !k) et considérons trois vec-
       teurs !u(x, y, z), !v (x! , y ! , z ! ) et w(x
                                                   ! !! , y !! , z !! ). Alors, d’après la propriété de calcul du
       produit mixte dans une base orthonormée directe (cf. page 625) , on a :
                                                                !                !
                                                                ! x x! x!! !
                                                                !                !
                                                          ! = !! y y ! y !! !! .
                                                [!u, !v , w]
                                                                ! z z ! z !! !
                           !              !
       On rappelle que ![!u, !v , w]  ! ! s’interprète géométriquement comme le volume du paral-
       lélépipède construit sur les vecteurs !u , !v et w               !.

                                                                                                                   879

## L1 p. 12
Démonstrations


                                                 Démonstrations
                                !                "
                                     a       c
Proposition 2     Posons f :                         !→ ad − bc .
                                     b       d
                  !             "                !             "
                      a     c            !            a!   c
   •   Soit A =                     et A =                         . Soit (λ, µ) ∈ IK2 . Alors on a :
                      b     d                         b!   d

                          f (λA + µA! ) = (λa + µa! )d − (λb + µb! )c

                                             = λ(ad − bc) + µ(a! d − b! c) = λf (A) + µf (A! ).

       Cela montre que l’application f est linéaire par rapport à la première colonne de sa variable.
       On montre de même la linéarité par rapport à la seconde colonne.
                  !             "                !             "
                      a     c            !            c    a
   •   Soit A =                     et A =                         . Alors on a :
                      b     d                         d    b

                                      f (A! ) = cb − da = −(ad − bc) = −f (A),
       ce qui montre que l’application f est antisymétrique par rapport aux colonnes de sa variable.
   •   Enfin, on a f (I2 ) = 1 × 1 − 0 × 0 = 1 .
   D’après le théorème 1 de la page 877, pour tout A ∈ M2 (IK) , on a f (A) = det A .

Proposition 3     Posons f : A !→              a1,1 a2,2 a3,3 + a2,1 a3,2 a1,3 + a3,1 a1,2 a2,3
                                             − a3,1 a2,2 a1,3 − a1,1 a3,2 a2,3 − a2,1 a1,2 a3,3 .
   •   Soit A ∈ M3 (IK) et A! ∈ M3 (IK) obtenue en remplaçant la première colonne de A par la
               # ! $
                 a1,1
       colonne   a!2,1   . Soit (λ, µ) ∈ IK2 . Alors on a :
                 a!3,1

         f (λA + µA! )

          =       (λa1,1 + µa!1,1 ) a2,2 a3,3 + (λa2,1 + µa!2,1 ) a3,2 a1,3 + (λa3,1 + µa!3,1 ) a1,2 a2,3
                − (λa3,1 + µa!3,1 ) a2,2 a1,3 − (λa1,1 + µa!1,1 ) a3,2 a2,3 − (λa2,1 + µa!2,1 ) a1,2 a3,3 .
          = λf (A) + µf (A! ).

       Cela montre que l’application f est linéaire par rapport à la première colonne de sa variable.
       On montre de même la linéarité par rapport aux deux autres colonnes.
   •   Soit A ∈ M3 (IK) et A! ∈ M3 (IK) obtenue en échangeant les deux premières colonnes de
       la matrice A . Alors on a :
                            f (A! ) =          a1,2 a2,1 a3,3 + a2,2 a3,1 a1,3 + a3,2 a1,1 a2,3
                                             − a3,2 a2,1 a1,3 − a1,2 a3,1 a2,3 − a2,2 a1,1 a3,3
                                    = −f (A),

       ce qui montre que l’application f est antisymétrique par rapport aux deux premières colonnes
       de sa variable. On démontre de même que f est antisymétrique par rapport aux colonnes de
       sa variable.
   •   Enfin, on a directement f (I3 ) = 1 .
   D’après le théorème 1 de la page 877, pour tout A ∈ M3 (IK) , on a f (A) = det A .


                                                                                                            887

## L2 p. 1
Chapitre
Déterminants*

Après des études musicales, Alexandre Vandermonde
devient un brillant violoniste. Ce n'est que vers
trente-cinq ans qu'il s'intéresse aux mathématiques,
avec succès puisqu'il entre peu après à l'Académie

des Sciences. Ses travaux concernent les résolutions

de systèmes linéaires ; il est l’un des principaux
artisans de la théorie des déterminants dont il donne
différentes méthodes de calcul. Fidèles à ses premières
amours, il publie un ouvrage sur la musique.

m Un peu d'histoire

Les systèmes linéaires sont à l’origine de la notion de déterminant. C'est dans l'objectif
de définir l'intersection de courbes algébriques qu'en 1748, le mathématicien écossais
Colin Maclaurin résout explicitement des systèmes de deux ou trois équations. Il
tente de donner une formule de résolution générale dans laquelle apparaît ce qu'on
appelle, depuis Cauchy, un déterminant. Deux ans plus tard Gabriel Cramer retrouve
ces formules dans le cas plus général de n équations.

Les premières études détaillées sur les déterminant sont l’œuvre d'Alexandre
Vandermonde et Pierre-Simon Laplace qui, dans les années 1770, ont l’idée d'intro-
duire des développements par rapport à une ligne ou une colonne. Cauchy, au début
du siècle suivant, démontre les théorèmes généraux de cette théorie. Les déterminants
prendront alors tout à fait leur place dans la formalisation de l'algèbre linéaire.

## L2 p. 2
Objectifs

les incontournables
- Montrer plus facilement qu'un endomorphisme ou une matrice carrée est inversible.
- Calculer des déterminants :
  - grâce à la notion de multilinéarité ;
  - grâce à des manipulations sur des lignes ou des colonnes ;
  - grâce à des développements par rapport à des lignes ou des colonnes.

et plus si affinités
- Utiliser les fonctions polynomiales pour résoudre des problèmes de déterminants.
- Calculer les volumes en dimension $n$.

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

## L4 p. 1
C HAPITRE 5 : D ÉTERMINANTS

                                    L’Italien Girolamo Cardano (1501-1576), connu en français sous le nom de Cardan,
                                    a joué un rôle important dans l’histoire des mathématiques en posant les bases de la
                                    théorie des équations cubiques. Bien qu’il n’ait pas directement développé la notion
                                    de déterminant telle qu’elle est connue aujourd’hui, ses travaux ont contribué à l’émer-
                                    gence de méthodes pour résoudre des systèmes d’équations linéaires, ce qui a ensuite
                                    ouvert la voie à l’étude systématique des déterminants.
                                    Les idées de Cardan sur les solutions d’équations polynomiales ont contribué à l’éla-
                                    boration de l’algèbre moderne, où la compréhension des systèmes linéaires et des
                                    matrices est cruciale. Les mathématiciens qui ont suivi, comme Leibniz et Cramer,
                                    ont formalisé la notion de déterminant pour les matrices de dimensions plus grandes.

      Jérôme Cardan

Plan du chapitre

1   Déterminant en dimension 2                                                                                                 1
    1.A Définition géométrique . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .         1
    1.B Définition algébrique et propriétés . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .        1
    1.C Déterminant d’une matrice carrée de taile 2 . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .          2

2   Déterminant en dimension 3                                                                                                 3
    2.A Définition géométrique . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .         3
    2.B Définition algébrique . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .        4
    2.C Déterminant d’une matrice carrée de taille 3 . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .         5

3   Déterminant en dimension finie n ⩾ 2                                                                                       5
    3.A Déterminant d’une matrice carrée carrée . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .          5
    3.B Déterminant et opérations sur les matrices . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .         6
    3.C Développement par rapport à une ligne, une colonne . . . . . . . . . . . . . . . . . . . . . . . . . . . .             8

4   Déterminant d’une famille de vecteurs, d’un endomorphisme                                                                  9

## L4 p. 2
1     Déterminant en dimension 2



1-        Déterminant en dimension 2
1.A -       Définition géométrique
                                                               →− →−
      La plan euclidien est muni d’une base orthonormée directe i , j
                                                                   →
                                                                   −   →
                                                                       −
      Tout vecteur →
                   −
                   u ∈ R2 se décompose de manière unique →  −u =x i +y j .
      On appelle déterminant de deux vecteurs →−u et →
                                                     −
                                                     v le nombre :
                                                                                     →
                                                                                     − −       →
                                                                                               −
                                                ||→
                                                  −
                                                  u || ||→
                                                         −
                                                         v || sin(→
                                                                  −
                                                                  u,→
                                                                    −           →
                                                                                −
                                                                                u 6= 0 et →
                                            (
                                                                    v)     si             v 6= 0
                            det(→
                                −
                                u,→
                                  −
                                  v)=                                           →
                                                                                −    →
                                                                                     −         →
                                                                                               −
                                                0                          si   u = 0 ou →−v = 0

     Exemple
         →
         − → −             →
                           − → −
     det( i , j ) = 1, det( j , i ) = −1.

      On l’appelle également produit mixte des vecteurs →−u et →
                                                               −
                                                               v , noté [→
                                                                         −
                                                                         u,→
                                                                           −v ].
      Interprétation géométrique :
      det(→
          −u,→
             −v ) est l’aire orientée du parallélogramme engendré par les vecteurs →
                                                                                   −
                                                                                   u et →
                                                                                        −
                                                                                        v.




      L’aire orientée du parallélogramme est nulle si et seulement s’il est aplati.
      Ainsi, det(→−
                  u,→−v ) = 0 ⇐⇒ →  −
                                    u,→
                                      −
                                      v sont colinéaires.
     Exemple
         →
         − → −          →
                        − → −
     det( i , i ) = det( j , j ) = 0.

Plus généralement :
    Théorème 1
      La famille (→
                  −
                  u,→−v ) est libre dans R2 si et seulement si det(→
                                                                   −
                                                                   u,→−
                                                                      v ) 6= 0.
      Par conséquent, ( u , v ) est une base de R si et seulement si det(→
                       →
                       −   →
                           −                       2                     − u,→
                                                                             −v ) 6= 0.



1.B -       Définition algébrique et propriétés
    Théorème 2: Expression dans une base orthonormée directe
                                        →
                                        − → −
     Dans une base orthonormée directe ( i , j ) de R2 , le déterminant det(→
                                                                            −
                                                                            u,→
                                                                              −
                                                                              v ) des vecteurs
     →
     −     →
           −      →
                  −    →
                       −     0 →
                               −     0 →
                                       −
      u = x i + y j et v = x i + y j se calcule ainsi :

                                                              x    x0
                                             det(→
                                                 −
                                                 u,→
                                                   −
                                                   v)=                   = xy 0 − yx0 .
                                                              y    y0




Lycée Jules Dumont d’Urville - PT                         Déterminants                             1

## L4 p. 3
1     Déterminant en dimension 2


    Proposition 3: Bilinéarité et antisymétrie
      Soient →
             −
             u,→−
                v ,→−
                    w ∈ R2 et λ ∈ R.
         — Le déterminant est bilinéaire.
            ∗ Linéaire à gauche : det(λ→ −u +→ −
                                               v ,→
                                                  −
                                                  w ) = λ det(→
                                                              −u,→ −
                                                                   w ) + det(→
                                                                             − v ,→
                                                                                  −
                                                                                  w ).
                                      →
                                      −     →
                                            −    →
                                                 −           →
                                                             −   →
                                                                 −          →
                                                                            −    →
                                                                                 −
            ∗ Linéaire à droite : det( u , λ v + w ) = λ det( u , v ) + det( u , w ).
         — Le déterminant est antisymétrique : det(→ −
                                                     v ,→
                                                        −u ) = − det(→−u,→−
                                                                          v ).


      Démonstration. — Bilinéairité.
                       →
                       −     →
                             − −        →
                                        −      →
                                               − −           →
                                                             −        →
                                                                      −
        On note →−
                 u =x i +y j ,→  v = x0 i + y 0 j et →w = x00 i + y 00 j .
                                   →
                                   −               →
                                                   −
        Alors λ→
               −u +→ −
                     v = (λx + x0 ) i + (λy + y 0 ) j et


                                                    λx + x0       x00
                        det(λ→
                             −
                             u +→
                                −
                                v ,→
                                   −
                                   w) =
                                                    λy + y 0      y 00
                                               = (λx + x0 )y 00 − x00 (λy + y 0 )
                                               = λ(xy 00 − x00 y) + (x0 y 00 − x00 y 0 )
                                                      x    x00           x0   x00
                                               =λ                 +                  = λ det(→
                                                                                             −
                                                                                             u,→
                                                                                               −
                                                                                               w ) + det(→
                                                                                                         −
                                                                                                         v ,→
                                                                                                            −
                                                                                                            w ).
                                                      y    y 00          y0   y 00

        On obtient de même det(→
                               −
                               u , λ→
                                    −
                                    v +→
                                       −
                                       w ) = λ det(→
                                                   −
                                                   u,→
                                                     −
                                                     v ) + det(→
                                                               −
                                                               u,→
                                                                 −
                                                                 w ).
      — Antisymétrie.


                                      x0   x                                                   x   x0
                    det(→
                        −
                        v ,→
                           −
                           u) =                  = x0 y − y 0 x = −(xy 0 − yx0 ) = −                    = − det(→
                                                                                                                −
                                                                                                                u,→
                                                                                                                  −
                                                                                                                  v ).
                                      y0   y                                                   y   y0



1.C -      Déterminant d’une matrice carrée de taile 2
    Définition 4: Déterminant d’une matrice carrée
                       
                   a b
     Soit A =             ∈ M2 (R) une matrice carrée.
                   c d
     On appelle déterminant de la matrice A, le nombre noté det(A) :

                                                                   a     b
                                                   det(A) =                   = ad − bc
                                                                   c     d


     Remarques
                                                   →
                                                   −      →
                                                          − −        →
                                                                     −     →
                                                                           −
     Il s’agit du déterminant des vecteurs →−u = a i + c j et →v =b i +dj .
     Les propriétés de bilinéarité et d’antisymétrie sont donc également vérifiées
                                                                                 pour
                                                                                      les déterminant
                                                                                                    de matrices.
                                                                                   a               b
     On dit également qu’il s’agit du déterminant des vecteurs colonnes C1 =           et C2 =         :
                                                                                   c               d
     det(A) = det(C1 |C2 ).
     On retrouve alors que l’échange de deux colonnes a pour effet de multiplier le déterminant par −1 :

                                       a   b                                               b   a
                     det(C1 |C2 ) =               = ad − bc = −(bc − ad) = −                       = − det(C2 |C1 )
                                       c   d                                               d   c




Lycée Jules Dumont d’Urville - PT                             Déterminants                                               2

## L4 p. 4
2    Déterminant en dimension 3


     Exemple

                  1 0
     det(I2 ) =          = 1.
                  0 1
     Plus généralement, le déterminant d’une matrice triangulaire est le produit de ses coefficients diagonaux :

                                                  a   b              a   0
                                                           = ad =          .
                                                  0   d              c   d

    Théorème 5
               
            a b
     A=           est inversible si et seulement si det(A) = ad − bc 6= 0.
            c d


     Démonstration. — Première preuve.
       Soit f l’endomorphisme canoniquement associé à A.
       Les colonnes de la matrice A s’interprètent alors comme les coordonnées des vecteurs :
       →
       −u = f (e1 ) = ae1 + ce2 et →  −v = f (e2 ) = be1 + de2 .
       A est inversible ⇐⇒ f est un automorphisme ⇐⇒ f est surjective ⇐⇒ im(f ) = R2
       (car R2 est de dimension finie).
       Ainsi A est inversible si et seulement si la famille (→ −
                                                               u,→−v ) engendre un espace de dimension 2 ; il suffit donc
                        →
                        −   →
                            −
       que la famille ( u , v ) soit libre (et donc une base).
       Finalement A est inversible si et seulement si det(→  −
                                                             u,→ −
                                                                 v ) = ad − bc 6= 0.
     — Seconde preuve.
       On calcule le produit matriciel :
                                                                                  
                                      a b          d −b              ad − bc     0
                                                               =                           (∗).
                                      c d          −c a                 0     ad − bc
                                                                                                       
                                      a b           1       d −b                  1      d −b         a b
       — Si ad − bc 6= 0 alors                  × ad−bc                 = I2 = ad−bc                             Dans ce
                                      c d                  −c a                          −c a         c d
                                                                                  
                         a b                                                 d −b
           cas A =                est inversible d’inverse A−1 = ad−bc1
                                                                                       .
                         c d                                                −c a
       — Si ad − bc = 0 alors A n’est pas inversible.
                                              −1
           Sinon, en multipliant (∗) par A à gauche, on obtient
                       d    −b
           A−1 A                    = A−1 0 = 0.
                      −c a
                                          
                                 d −b
           On obtiendrait                     = 0 i.e. a = b = c = d = 0 et par conséquent A = 0 ce qui contredit
                                −c a
           l’inversibilité de la matrice A.



2-        Déterminant en dimension 3
2.A -      Définition géométrique
                                                                             →
                                                                             − → − →−
     On suppose l’espace euclidien muni d’une base orthonormée directe ( i , j , k ).
     Le produit vectoriel u ∧ v de deux vecteurs non colinéaires est le vecteur →  −
                                                                                   n tel que :
         →
         −
     — n est de norme :
         ||→
           −
           n || = ||→
                    −
                    u || ||→
                           −
                           v || | sin(→
                                      −
                                      u,→
                                        −
                                        v )| = A aire non orienté du parallélogramme engendré par →
                                                                                                  −
                                                                                                  u,→
                                                                                                    −
                                                                                                    v
         →
         −                                 →
                                           −
     — n est orthogonal au plan V ect( u , v ) →
                                               −
     — et tel que (→−u,→ −v ,→
                             −
                             n ) est une base directe.
     Si n 1 est de norme 1 et directement orthogonal au plan (→
        →
        −                                                       −u,→−
                                                                    v ), on a donc
                                           →
                                           −
                                           u ∧→
                                              −
                                              v = ||→
                                                    −
                                                    u || ||→
                                                           −
                                                           v || | sin(→
                                                                      −
                                                                      u,→
                                                                        −
                                                                        v )|→
                                                                            −
                                                                            n 1.


Lycée Jules Dumont d’Urville - PT                         Déterminants                                                      3

## L4 p. 5
2     Déterminant en dimension 3


                                                     →
                                                     −
      Si →
         −
         u et →
              −
              v sont colinéaires, on définit →
                                             −
                                             u ∧→−
                                                 v = 0.
      Soit →
           −
           w un troisième vecteur de R3 .
      On note det(→
                  −u,→ −
                       v ,→
                          −
                          w ) le produit mixte :


                               [→
                                −
                                u,→
                                  −
                                  v ,→
                                     −
                                     w ] = (→
                                            −
                                            u ∧→−v)·→   −
                                                        w = ||→ −
                                                                u || ||→
                                                                       −
                                                                       v || | sin(→
                                                                                  −
                                                                                  u,→
                                                                                    −
                                                                                    v )|→
                                                                                        −
                                                                                        n1 ·→
                                                                                            −
                                                                                            w
                                              −
                                              →      →
                                                     −                   →
                                                                         −
                                         = A||n || || w || cos(ϕ) = A|| w || cos(ϕ)
                                                     1

   où ϕ = (→−
            w,→
              −
              n ) est l’angle formé par les vecteurs →
                                                     −
                                                     w et →
                                                          −
                                                          u ∧→
                                                             −
                                                             v et A l’aire non orientée du parallélogramme engendré
    →
    −  →
       −
par u , v .

     →
     −
     n
                                                   h
                                         cos ϕ = →−
                                                || w ||
                                                                                                           [→
                                                                                                            −
                                                                                                            u,→
                                                                                                              −
                                                                                                              v ,→
                                                                                                                 −
                                                                                                                 w ] = Ah = V

                                                                                                           où V est l’aire orientée du parallé-
                                                                                                           lépipède engendré par les vecteurs
                                                                                                           →
                                                                                                           −u,→−
                                                                                                               v ,→
                                                                                                                  −
                                                                                                                  w.
                  →
                  −
                  w                                                                                        V est nul si et seulement si les vec-
                                                                                                           teurs →
                                                                                                                 −
                                                                                                                 u,→ −
                                                                                                                     v ,→
                                                                                                                        −
                                                                                                                        w sont coplanaires : le
       h̄    ϕ                                                                                             parallélépipède est alors aplati.
                              →
                              −
                              v


                                                                     →
                                                                     −
                                                                     u

    Théorème 6
      La famille (→
                  −
                  u,→−v ,→
                         −
                         w ) est libre dans R3 si et seulement si det(→
                                                                      −
                                                                      u,→ −
                                                                          v ,→
                                                                             −
                                                                             w ) 6= 0.
      Par conséquent, ( u , v , w ) est une base de R si et seulement si det(→
                       →
                       −   →
                           −    →
                                −                     3                      −
                                                                             u,→− v ) 6= 0.



2.B -       Définition algébrique
    Théorème 7: Expression dans une base orthonormée directe
                                        →
                                        − → − → −
     Dans une base orthonormée directe ( i , j , k ) de R3 , le déterminant det(→
                                                                                −
                                                                                u,→
                                                                                  −
                                                                                  v ,→
                                                                                     −
                                                                                     w ) des vecteurs
     →
     −      →
            −       →
                    −     →
                          −
      u =x i +y j +zk
     →
     −       →
             −        →
                      −     →
                            −
      v = x0 i + y 0 j + z 0 k
     →
     −        →
              −         →
                        −      →
                               −
      w = x00 i + y 00 j + z 00 k
     se calcule ainsi :
                                        x   x0    x00
                   det(→
                       −
                       u,→
                         −
                         v ,→
                            −
                            w) =        y   y0    y 00   = x(y 0 z 00 − z 0 y 00 ) − x0 (yz 00 − zy 00 ) + x00 (yz 0 − zy 0 )
                                        z   z0    z 00
                                                         = xy 0 z 00 + x0 y 00 z + x00 yz 0 − x00 y 0 z − y 00 z 0 x − z 00 x0 y


    Proposition 8: Trilinéarité et antisymétrie
      Le déterminant est :
         — trilinéaire : l’application est linéaire par rapport à chacune des variables.
         — antisymétrique : échanger deux vecteurs a pour effet de multiplier le déterminant par −1.




Lycée Jules Dumont d’Urville - PT                           Déterminants                                                                  4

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

## L5 p. 1
Déterminants

Vidéo  partie 1. Déterminant en dimension 2 et 3
Vidéo  partie 2. Définition du déterminant
Vidéo  partie 3. Propriétés du déterminant
Vidéo  partie 4. Calculs de déterminants
Vidéo  partie 5. Applications des déterminants
Fiche d'exercices  Calculs de déterminants

Le déterminant est un nombre que l’on associe à n vecteurs (v1 , . . . , vn ) de Rn . Il correspond au volume du parallélépi-
pède engendré par ces n vecteurs. On peut aussi définir le déterminant d’une matrice A. Le déterminant permet de
savoir si une matrice est inversible ou pas, et de façon plus générale, joue un rôle important dans le calcul matriciel et
la résolution de systèmes linéaires.

Dans tout ce qui suit, nous considérons des matrices à coefficients dans un corps commutatif K, les principaux
exemples étant K = R ou K = C. Nous commençons par donner l’expression du déterminant d’une matrice en petites
dimensions.



1. Déterminant en dimension 2 et 3

1.1. Matrice 2 × 2
En dimension 2, le déterminant est très simple à calculer :
                                                        
                                                    a b
                                              det           = ad − bc.
                                                    c d
C’est donc le produit des éléments sur la diagonale principale (en bleu) moins le produit des éléments sur l’autre
diagonale (en orange).

                                                                       −
                                                                     
                                                            a   b
                                                                     
                                                            c   d

                                                                      +



1.2. Matrice 3 × 3
Soit A ∈ M3 (K) une matrice 3 × 3 :
                                                                             
                                                        a11     a12       a13
                                                   A = a21
                                                               a22       a23  .
                                                        a31     a32       a33
Voici la formule pour le déterminant :
                   det A = a11 a22 a33 + a12 a23 a31 + a13 a21 a32 − a31 a22 a13 − a32 a23 a11 − a33 a21 a12 .

## L5 p. 2
DÉTERMINANTS                                                                                                1. DÉTERMINANT EN DIMENSION 2 ET 3   2

Il existe un moyen facile de retenir cette formule, c’est la règle de Sarrus : on recopie les deux premières colonnes à
droite de la matrice (colonnes grisées), puis on additionne les produits de trois termes en les regroupant selon la
direction de la diagonale descendante (à gauche), et on soustrait ensuite les produits de trois termes regroupés selon
la direction de la diagonale montante (à droite).
                                                                                                                           
                       a11   a12   a13   a11       a12                                   a11       a12   a13   a11   a12   
                                                                                                                           
                                                                                                                           
                       a21   a22   a23   a21       a22                                   a21       a22   a23   a21   a22   
                                                                                                                           
                                                                                                                           
                        a31   a32   a33   a31       a32                                     a31       a32   a33   a31   a32
                                                                                                                           



Exemple 1.                                                                 
                                            2                    1        0
Calculons le déterminant de la matrice A = 1                    −1       3.
                                            3                    2        1
Par la règle de Sarrus :
                                  det A = 2 × (−1) × 1 + 1 × 3 × 3 + 0 × 1 × 2
                                            − 3 × (−1) × 0 − 2 × 3 × 2 − 1 × 1 × 1 = −6.
                                                                                                 
                                                       2            1        0   2        1      
                                                                                                 
                                                                                                 
                                                
                                                       1            −1       3   1        −1     
                                                                                                  
                                                                                                 
                                                                                                 
                                                        3            2        1   3        2


Attention : cette méthode ne s’applique pas pour les matrices de taille supérieure à 3. Nous verrons d’autres méthodes
qui s’appliquent aux matrices carrées de toute taille et donc aussi aux matrices 3 × 3.


1.3. Interprétation géométrique du déterminant
On va voir qu’en dimension 2, les déterminantscorrespondent à des aires et en dimension 3 à des volumes.
Donnons nous deux vecteurs v1 = ( ac ) et v2 = db du plan R2 . Ces deux vecteurs v1 , v2 déterminent un parallélogramme.

                                            y


                                                        v2



                                            ~j
                                                                                      v1

                                            O               ~i                                    x


   Proposition 1.
   L’aire du parallélogramme est donnée par la valeur absolue du déterminant :
                                                                         
                                                                      a b
                                          A = det(v1 , v2 ) = det            .
                                                                      c d


De manière similaire, trois vecteurs de l’espace R3 :
                                                                                                  
                                                                                                      
                                            a11             a12                                   a13
                                    v1 = a21
                                                    v2 = a22 
                                                                                           v3 = a23 
                                            a31             a32                                   a33
définissent un parallélépipède.

## L5 p. 3
DÉTERMINANTS                                                                         1. DÉTERMINANT EN DIMENSION 2 ET 3   3



                                                   v3



                                                        v2                 v1


À partir de ces trois vecteurs on définit, en juxtaposant les colonnes, une matrice et un déterminant :
                                                                               
                                                                    a11 a12 a13
                                         det(v1 , v2 , v3 ) = det a21 a22 a23  .
                                                                    a31 a32 a33

   Proposition 2.
   Le volume du parallélépipède est donné par la valeur absolue du déterminant :

                                                         V = det(v1 , v2 , v3 ) .
                                           2
On prendra
           comme unité d’aire dans R l’aire3 du carré unité dont les côtés sont les vecteurs de la base canonique
  1     0
  0 , 1 , et comme unité de volume dans R , le volume du cube unité.
                                                                                                
Démonstration. Traitons le cas de la dimension 2. Le résultat est vrai si v1 = ( 0a ) et v2 = d0 . En effet, dans ce cas on
                                                                                                               
                                                                                                           a 0
a affaire à un rectangle de côtés |a| et |d|, donc d’aire |ad|, alors que le déterminant de la matrice            vaut ad.
                                                                                                           0 d



                                                   v2
                                             d


                                              ~j
                                                                                v1
                                             O           ~i                a



Si les vecteurs v1 et v2 sont colinéaires alors le parallélogramme est aplati, donc d’aire nulle ; on calcule facilement
que lorsque deux vecteurs sont colinéaires, leur déterminant est nul.
                                                                                                      
Dans la suite on suppose que les vecteurs ne sont pas colinéaires. Notons v1 = ( ac ) et v2 = db . Si a 6= 0, alors
                                                 0 
v20 = v2 − ab v1 est un vecteur vertical : v20 = d− ab c .
L’opération de remplacer v2 par v20 ne change pas l’aire du parallélogramme (c’est comme si on avait coupé le triangle
vert et on l’avait collé à la place le triangle bleu).



                                                        v2
                                             v20

                                              ~j
                                                                                v1

                                             O           ~i

Cette opération ne change pas non plus le déterminant car on a toujours :
                                                              
                                                    a   0
                             det(v1 , v20 ) = det                = ad − bc = det(v1 , v2 ) .
                                                    b d − ab c

On pose alors v10 = ( 0a ) : c’est un vecteur horizontal. Encore une fois l’opération de remplacer v1 par v10 ne change ni
l’aire des parallélogrammes ni le déterminant car
                                                                    
                                         0    0           a   0
                                    det(v1 , v2 ) = det                = ad − bc = det(v1 , v2 ) .
                                                          0 d − ab c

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

## L6 p. 1
Christophe Bertault — Mathématiques en MPSI




                                                           DÉTERMINANTS
           Dans ce chapitre, K est un corps quelconque, mais en pratique, nous travaillerons essentiellement avec les corps R et C.
       La lettre n désigne un entier naturel non nul.



                   1        AIRES ET VOLUMES ORIENTÉS PAR RAPPORT À UNE BASE
          Il est difficile de définir proprement les notions d’aire dans le plan et de volume dans l’espace et nous n’y arriverons pas
       pour des surfaces ou des volumes quelconques, mais nous pouvons le faire dans quelques cas simples. Prenons pour point
       de départ de nos investigations la donnée d’une « unité d’aire orientée » dans le plan et d’une « unité de volume orienté »
       dans l’espace.
          — Dans le plan, une unité d’aire orientée n’est jamais qu’un parallélogramme                                       e2
                                                                                                      e2
               orienté, i.e. une base B = (e1 , e2 ) directe.
             — Dans l’espace, une unité de volume orienté n’est jamais qu’un parallélépipède                                                     b       e1
                                                                                                                  b                e1   e3
               orienté, i.e. une base B = (e1 , e2 , e3 ) directe.

            À partir de cette brique élémentaire, nous pouvons donner une aire à n’importe quel parallélogramme du plan et un
       volume à n’importe quel parallélépipède de l’espace. Notons detB (x 1 , x 2 ) l’aire orientée du parallélogramme engendré par
       une famille (x 1 , x 2 ) de vecteurs du plan et detB (x 1 , x 2 , x 3 ) le volume orienté du parallélépipède engendré par une famille
       (x 1 , x 2 , x 3 ) de vecteurs de l’espace. L’indice B indique que ces aires/volumes orientés sont calculés par rapport à l’unité

       d’aire/volume orienté que B constitue. En particulier :                detB (B ) = 1.

           Quant à l’orientation d’une aire dans le plan, elle signifie simplement qu’on comptera positivement l’aire d’un parallélo-
       gramme engendré par une base directe et négativement l’aire d’un parallélogramme engendré par une base indirecte. Même
       principe pour les volumes orientés. Par exemple, dans le plan : detB (e2 , e1 ) = −detB (B ) = −1 car la base (e2 , e1 ) est
       indirecte.                                                         2v
                   2e2
                                                                                                                       v                     v
                                                                 v

                                                                                   b
                                                                                                    2u
                                       3e1                       b
                                                                          u
               b
                                                            w
                                                                                                                               b                     b
                                                                                                                                                         u′
                                        2                                     2w                                                                     u
                      
                 3e1             3
detB       2e2 ,           =2×     detB (e2 , e1 )          detB (2u, 2v, 2w) = 23 detB (u, v, w)                      detB (u + u′ , v)
                  2              2
                                                                                                                            = detB (u, v) + detB (u′ , v)
                           = −3 detB (B ) = −3

             Ces figures nous permettent de comprendre quelques propriétés des aires et des volumes orientés. Plus précisément :

                                                                     (u, v) est une base du plan    ⇐⇒     detB (u, v) 6= 0.
             — Caractérisation des bases :
                                                              (u, v, w) est une base de l’espace    ⇐⇒     detB (u, v, w) 6= 0.

                   En d’autres termes, la colinéarité de deux vecteurs est caractérisée dans le plan par le caractère aplati du parallélo-
                   gramme qu’ils engendrent. Même principe dans l’espace.
                   En particulier, detB (u, u) = 0 dans le plan et detB (u, v, w) = 0 dans l’espace dès que deux des trois vecteurs u, v et w
                   sont égaux. On dit que l’application detB est alternée.

             — Antisymétrie :                 Le signe de detB (u, v) et detB (u, v, w) est changé chaque fois qu’on permute deux vecteurs.


             — Multilinéarité :                 L’application detB est linéaire par rapport à chacune de ses variables.


                                                                           (u, v) est une base directe du plan        ⇐⇒   detB (u, v) > 0.
             — Caractérisation de l’orientation :
                                                                     (u, v, w) est une base directe de l’espace       ⇐⇒   detB (u, v, w) > 0.


                                                                               1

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

## L7 p. 1
MATHÉMATIQUES 2026 – 2027                                                                                                               1




5                Déterminants
                                    « M. Fourier avait l’opinion que le but principal des mathématiques était l’utilité
                            publique et l’explication des phénomènes naturels ; mais un philosophe comme lui aurait
                            dû savoir que le but unique de la science, c’est l’honneur de l’esprit humain, et que sous ce
                                 titre, une question de nombres vaut autant qu’une question du système du monde »
                                                                                                    Charles Gustave Jacobi (1830)

    Plan de cours

            I         Définition géométrique du déterminant en dimensions 2 et 3 . . . . . . . . . . . .                    1
            II        Généralisation de la notion de déterminant . . . . . . . . . . . . . . . . . . . . . . . . . .        2


Les déterminants ayant été étudiés en première année, nous nous contenterons ici de rappeler les définitions
et propriétés essentielles sans nous étendre sur la démonstration de certains résultats. Ce chapitre a une visée
pratique, un de ses objectifs étant d’apprendre à calculer des déterminants – sans excès de technicité – à l’aide
d’opérations élémentaires ou au moyen de développements par rapport à une ligne ou une colonne.


        I | Définition géométrique du déterminant en dimensions 2 et 3
A – Déterminant dans le plan
Le plan euclidien est supposé muni d’une base orthonormée directe notée (⃗ı , ȷ⃗).
On rappelle que le déterminant de deux vecteurs u⃗ et v⃗ est défini par :

                      det(u⃗ , v⃗) = ||u||
                                       ⃗ × ||v⃗|| × sin((u⃗ , v⃗)) si u⃗ et v⃗ sont non nuls, det(u⃗ , v⃗) = 0 sinon.



                                                                       ⃗ v⃗) n’est rien d’autre que l’aire algébrique du paral-
                                                                   det(u,
                 v⃗
                                                                   lélogramme engendré par u⃗ et v⃗. Ainsi, det(u,  ⃗ v⃗) = 0 si et
                                                                   seulement si u⃗ et v⃗ sont colinéaires. Le parallélogramme
                                                                   engendré est alors « aplati », son aire est nulle.
                          u⃗
  Parallélogramme engendré par deux vecteurs


    Théorème 5.1
  Le déterminant vérifie les propriétés suivantes :
      (i) Pour tous u⃗ , v⃗, w⃗ ∈ R2 et λ ∈ R,
                • det(λu⃗ + v⃗, w⃗ ) = λdet(u⃗ , w⃗ )+det(v⃗, w⃗ ) et det(u⃗ , λv⃗ + w⃗ ) = λdet(u⃗ , v⃗)+det(u⃗ , w⃗ ) (bilinéarité)
                • det(u⃗ , v⃗) = −det(v⃗, u)
                                          ⃗ (antisymétrie)
      (ii) (u⃗ , v⃗) est une base de R2 si, et seulement si, det(u⃗ , v⃗) ̸= 0.


    Théorème 5.2 : Expression du déterminant dans une base orthonormale directe
  Si on note (x , y ) et (x ′ , y ′ ) les coordonnées des vecteurs u⃗ et v⃗ dans la base orthonormale directe (⃗
                                                                                                               ı , ȷ⃗),

                                                                   x   x′
                                                  det(u⃗ , v⃗) =          = x y ′ − y x′
                                                                   y   y′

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

## L8 p. 2
Maths en PT*                                                                            Année 2026 - 2027


Interprétation géométrique : Dans R2 muni d’une base orthonormée directe B = (⃗i, ⃗j), si les colonnes
d’une matrice A non nulle sont les coordonnées respectives de deux vecteurs u⃗ et v⃗ dans la base B,
alors on a :
                               det(A) = [⃗u, v⃗] = ∥⃗u∥ × ∥⃗         u, v⃗).
                                                           v ∥ × sin(⃗
                                         ²
                                             produit mixte

Ainsi, det(A) est l’aire (algébrique) du parallélogramme engendré par ces deux vecteurs : cette aire
est positive si la famille (⃗u, v⃗) est directe, négative sinon. En particulier, det (I2 ) = 1 est l’aire du
carré unité engendré par les vecteurs ⃗i et ⃗j.




                 ⃗ = −⃗i + 2⃗j et v⃗ = 3⃗i + ⃗j.
Exercice 1. Soit u
                                                  ⃗ et v⃗ et la mesure de l’angle orienté (⃗
Calculer l’aire du parallélogramme engendré par u                                         u, v⃗).



                                                                         a b
Théorème 2. (inverse d’une matrice carrée d’ordre 2) Soit A = (           ) ∈ M2 (K).
                                                                         c d

                                                                         1     d −b
      A est inversible ssi det(A) = ad − bc ≠ 0. Dans ce cas, A−1 =          (      ).
                                                                      ad − bc −c a




1.2    Cas des matrices carrées d’ordre 3 (n = 3)


Théorème 3. (et définition) Il existe une unique application det ∶ M3 (K) Ð→ K qui vérifie :

      1. det est linéaire par rapport à chacune des colonnes de sa variable (trilinéaire) ;

      2. en échangeant deux colonnes, on change le signe de la valeur de det (antisymétrique) ;

      3. det(I3 ) = 1.

      Pour A ∈ M3 (K), det(A) est appelé déterminant de A, et on a :

                 ⎛ a b c ⎞                  RRRR a b c RRRR
                                               R            R
            ∀A = ⎜ d e f ⎟ , det(A) = RRRR d e f RRRR = aei + bf g + cdh − ceg − bdi − af h.
                 ⎝ g h i ⎠                     RRR          RR
                                                 RR g h i RRR



Lycée Jean Perrin                                    Page 2/7                                     Marseille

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
