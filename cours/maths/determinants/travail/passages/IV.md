# Partie IV : lignes du tableau

| R127 | Notation : A_{i,j} désigne la matrice extraite de A en supprimant la i-ème ligne et la j-ème colonne | notation | L2:p3,L5:p7,12,L7:p5,L8:p5 | IV.A.1 | fusion (notation unifiée) | |
| R128 | Définition : le mineur d'indice (i,j) de A est le déterminant Δ_{i,j} de la matrice extraite A_{i,j} (L5 : mineur d'ordre n - 1) | définition | L1:p8,L3:p8,L4:p9,L5:p12,L6:p10,L7:p5 | IV.A.1 | fusion ; contradiction C2 (L2) | |
| R129 | Définition (version L2) : le mineur d'indices (i0,j0) est (-1)^{i0+j0} Det(A_{i0j0}) | définition | L2:p3 | IV.A.1 | contradiction C2 (ce que les autres sources appellent cofacteur) ; programme silencieux ; garder les deux versions | |
| R130 | Définition : le cofacteur d'indice (i,j) est (-1)^{i+j} Δ_{i,j} | définition | L1:p8,L5:p12,L6:p10,L7:p5 | IV.A.1 | fusion | |
| R131 | Figure : matrice A et matrice extraite A_{i,j} (ligne i et colonne j enlevées) | figure | L3:p8,L5:p13 | IV.A.1 | fusion ; tableau ou TikZ | |
| R132 | Tableau des signes (-1)^{i+j} en damier, en commençant par + pour le coefficient (1,1) | remarque | L2:p6,L3:p8,L5:p13,L6:p10 | IV.A.1 | fusion ; ERREUR L3 p8 « en haut à droite » (voir signalements) | |
| R133 | Exemple : Δ_{1,1} = -3 et Δ_{2,3} = -6 pour la matrice (1 2 3 ; 4 5 6 ; 7 8 9) | exemple | L4:p9 | IV.A.1 | garder L4 | |
| R134 | Exemple 5 : matrices extraites A11, A32 et cofacteurs correspondants | exemple | L5:p13 | IV.A.1 | garder L5 | |
| R135 | Exemple : A_{2,3}, mineur -6 et cofacteur 6 pour la matrice (1 2 3 ; 4 5 6 ; 7 8 9), et sa comatrice | exemple | L7:p5 | IV.A.1 | garder L7 (la partie comatrice est HP, hors programme PTSI et PT) | |
| R136 | Théorème : développement par rapport à la colonne j, det A = somme sur i de (-1)^{i+j} a_{i,j} Δ_{i,j}, et par rapport à la ligne i | théorème | L1:p8,14,L2:p3,L3:p8,L4:p9,L5:p13-14,L6:p9-10,L7:p5,L8:p5 | IV.A.2 | fusion (énoncé du programme ; démonstration non exigible) ; preuves L1 p14 (colonne puis transposition, L1 p8), L5 p14 (existence et transposition), L6 p9 (calcul) | |
| R137 | Remarque : un déterminant de taille n est une combinaison linéaire de déterminants de taille n - 1, ceux de matrices extraites | remarque | L6:p10 | IV.A.2 | garder L6 | |
| R138 | Proposition : si A = (A' * ; 0 ... 0 a_{n,n}), alors det A = a_{n,n} det A' | proposition | L1:p7,14 | IV.A.2 | garder L1 ; preuve L1 p14 (non exigible) | |
| R139 | Corollaire : si A = (A' 0 ; * ... * a_{n,n}) (dernière colonne nulle sauf a_{n,n}), alors det A = a_{n,n} det A' | corollaire | L1:p7 | IV.A.2 | garder L1 ; preuve L1 p7 | |
| R140 | Remarque : on retrouve le déterminant d'une matrice triangulaire par développement | remarque | L7:p5 | IV.A.2 | garder L7 | |
| R141 | Exemple 14 : développement d'un déterminant 3 x 3 suivant la troisième colonne | exemple | L1:p9 | IV.A.2 | garder L1 | |
| R142 | Exemple : déterminant 4 x 4 développé selon la deuxième ligne (résultat 6) | exemple | L4:p9 | IV.A.2 | garder L4 | |
| R143 | Exemple 7 : déterminant 4 x 4 développé selon la deuxième colonne (résultat 83) | exemple | L5:p14 | IV.A.2 | garder L5 | |
| R144 | Exemple : développement du déterminant de (1 4 7 ; 2 5 8 ; 3 6 9) selon la première colonne, nul : matrice non inversible | exemple | L6:p10 | IV.A.2 | garder L6 | |
| R145 | Exemples : déterminant 4 x 4 développé selon L2 (résultat -48) ; un déterminant 3 x 3 à coefficients affines en x est un polynôme de degré au plus 3 | exemple | L7:p5 | IV.A.2 | garder L7 | |
| R146 | Mini-exercices : matrices extraites, mineurs, cofacteurs ; déterminants par développement ; déterminant triangulaire par développement | exemple | L5:p15-16 | IV.A.2 | garder L5 ; sans correction (la question sur l'inverse par comatrice est HP) | |
| R147 | Remarque : retrouver les déterminants de taille 2 et 3 par développement (première colonne pour la taille 2, troisième ou dernière colonne pour la taille 3) ; on peut développer suivant la rangée de son choix | remarque | L1:p9,L2:p6 | IV.A.3 | fusion | |
| R148 | Exemple 6 : retrouver la formule 3 x 3 par développement suivant la première ligne | exemple | L5:p14 | IV.A.3 | garder L5 | |
| R149 | Remarque : calculer le produit mixte de trois vecteurs revient à développer selon la colonne C1 | remarque | L3:p8 | IV.A.3 | garder L3 | |
| R150 | Méthodes de calcul pratique : produit en croix (taille 2) ; matrice triangulaire « ou triangulaire par blocs » ; triangulation par opérations ; développement ; méthode implicite par récurrence | méthode | L2:p6 | IV.B.1 | garder L2 (annexe C) ; ERREUR sur les blocs (voir signalements) | |
| R151 | Point méthode : pivot de Gauss vers une triangulaire ; zéros puis développement ; somme constante des lignes ; récurrence | méthode | L8:p6 | IV.B.1 | garder L8 (annexe C) | |
| R152 | Point méthode : les règles de transformation servent à prouver qu'un déterminant est nul ou à faire apparaître des zéros avant de développer | méthode | L1:p7 | IV.B.1 | garder L1 (annexe C) | |
| R153 | Remarque : on s'intéresse surtout à la nullité d'un déterminant, d'où l'intérêt d'une forme factorisée (triangulation) | remarque | L2:p9 | IV.B.1 | garder L2 | |
| R154 | Remarque : privilégier la méthode du pivot, qui donne des résultats factorisés ; développer selon une rangée riche en zéros | remarque | L6:p10 | IV.B.1 | garder L6 | |
| R155 | Méthode : calcul par triangulation, avec les pièges L1 ← L2 - L1 (multiplie par -1) et C3 ← 2C3 - C1 - C2 (multiplie par 2) ; utile pour factoriser | méthode | L2:p8 | IV.B.2 | garder L2 (annexe C) | |
| R156 | Exemple : déterminant 3 x 3 par triangulation (résultat -9) | exemple | L2:p8 | IV.B.2 | garder L2 | |
| R157 | Méthode : algorithme de Gauss avec matrices élémentaires, T = A E1 ... Er donne det T = det A det E1 ... det Er | méthode | L5:p10 | IV.B.2 | garder L5 (annexe C) | |
| R158 | Exemple 3 : déterminant 3 x 3 par pivot sur les colonnes (résultat 165) | exemple | L5:p10 | IV.B.2 | garder L5 | |
| R159 | Méthode : se ramener à une matrice triangulaire par opérations élémentaires sur les lignes ou les colonnes, en tenant compte de leurs effets | méthode | L4:p10,L7:p4 | IV.B.2 | fusion (L7 : triangulaires ou diagonales, éventuellement par blocs) ; annexe C | |
| R160 | Remarque : de la triangulaire au cas général par échelonnement, procédé similaire à Gauss-Jordan | remarque | L3:p6-7 | IV.B.2 | garder L3 | |
| R161 | Remarque : on peut calculer un déterminant par l'algorithme du pivot de Gauss sur les lignes | remarque | L8:p5 | IV.B.2 | garder L8 | |
| R162 | Exemple : déterminant 4 x 4 (2 -8 6 8 ; ...) par opérations successives, résultat -36 (L7 : la famille des colonnes est une base de R^4) | exemple | L4:p10,L7:p5 | IV.B.2 | fusion (même exemple) ; solution L4 p10 | |
| R163 | Exemple : déterminant 4 x 4 par opérations sur lignes et colonnes (résultat 2) | exemple | L6:p9 | IV.B.2 | garder L6 | |
| R164 | Méthode : pour un déterminant régulier, commencer par L1 ← L1 + ... + Ln ou C1 ← C1 + ... + Cn et factoriser la valeur constante obtenue | méthode | L6:p9,L8:p6 | IV.B.2 | garder L6 (annexe C ; même idée que le point 3 de L8 p6) | |
| R165 | Exemple : det((a b b ; b a b ; b b a)) = (a + 2b)(b - a)^2 | exemple | L6:p9 | IV.B.2 | garder L6 | |
| R166 | Exemple 13 : forme factorisée du déterminant de Vandermonde 3 x 3 par opérations sur les lignes | exemple | L1:p8 | IV.B.2 | garder L1 | |
| R167 | Mini-exercices : déterminants par opérations élémentaires (matrices triangulaires, Vandermonde 4 x 4, matrice en j = e^{2iπ/3}) | exemple | L5:p12 | IV.B.2 | garder L5 ; sans correction | |
| R168 | Exercice 3 : déterminant 4 x 4 numérique | exemple | L8:p4 | IV.B.2 | garder L8 ; sans correction | |
| R169 | Exercice 5 : déterminant 5 x 5 à diagonale a et coefficients b | exemple | L8:p5 | IV.B.2 | garder L8 ; sans correction | |
| R170 | Point méthode : combiner opérations élémentaires (faire apparaître des zéros) et développement suivant une rangée riche en zéros | méthode | L1:p8 | IV.B.3 | garder L1 (annexe C) | |
| R171 | Méthode 20.1 : comment calculer le déterminant d'une matrice carrée (zéros, développement, itération jusqu'à la taille 2) | méthode | L2:p7 | IV.B.3 | garder L2 (annexe C) | |
| R172 | Remarque : la méthode de développement en pratique (rangée avec le plus de zéros et de coefficients simples, signes, matrices extraites) | remarque | L3:p8 | IV.B.3 | garder L3 | |
| R173 | Remarque : en pratique, faire apparaître une ligne ou une colonne de zéros sauf une valeur | remarque | L3:p9 | IV.B.3 | garder L3 | |
| R174 | Remarque : le développement ramène une taille n à n déterminants de taille n - 1, soit n! sous-déterminants ; utile seulement avec beaucoup de zéros, après opérations élémentaires | remarque | L5:p14 | IV.B.3 | garder L5 | |
| R175 | Exemple : déterminant 4 x 4 par L1 ← L1 + L3 puis développement (résultat 4) | exemple | L6:p10 | IV.B.3 | garder L6 | |
| R176 | Exemples 1.6.1, 1.6.2, 1.6.3 : déterminants D1 (3 x 3) et D2 (4 x 4) par développement, déterminant 2 x 2, reprise avec des zéros | exemple | L3:p9,13 | IV.B.3 | garder L3 ; correction manuscrite illisible (L3 p13) | |
| R177 | Méthode 20.3 : calcul d'un déterminant d'ordre n par récurrence (développer pour relier D_n à D_{n-1} et D_{n-2}, puis conditions initiales) | méthode | L2:p6,8 | IV.B.4 | garder L2 (annexe C) | |
| R178 | Notation : on indique en indice l'ordre d'un déterminant | notation | L2:p9 | IV.B.4 | garder L2 | |
| R179 | Exemple : déterminant tridiagonal de 1, D_n = D_{n-1} - D_{n-2}, D_n = cos(nπ/3) + sin(nπ/3)/racine(3), suite 6-périodique | exemple | L2:p8-9 | IV.B.4 | garder L2 (u_n de la source renommé D_n) | |
| R180 | Exemple : déterminant tridiagonal (3, 2, 1) égal à 2^{n+1} - 1 | exemple | L6:p10 | IV.B.4 | garder L6 ; preuve dans la source (récurrence) | |
| R181 | Exemple : déterminant de Vandermonde, égal au produit des (x_j - x_i) pour i < j ; matrice inversible si et seulement si les x_i sont distincts | exemple | L6:p12 | IV.B.4 | garder L6 ; preuve dans la source (polynôme en X) | |
| R182 | Exercice 6 : déterminant 4 x 4 et déterminant anti-diagonal Δn | exemple | L8:p5 | IV.B.4 | garder L8 (Δn renommé D_n) ; sans correction | |

# Passages sources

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

## L1 p. 8
I Déterminant d’une matrice carrée de taille n

       Ex. 13. Soit a , b et c trois scalaires. Cherchons une expression factorisée du déterminant :
                                                   !                 !
                                                   ! 1   a     a2 !
                                                   !              !
                                                 ∆=! 1   b     b2 ! .
                                                   ! 1   c     c2 !

       On a successivement :
               !                            !
               ! 1  a               a2   !
               !                  2    2 !               L2 ← L2 − L1
             ∆=! 0 b−a           b −a !
               ! 0 c−a                                   L3 ← L3 − L1
                                 c2 − a2 !
                                 !                  !
                                 ! 1    a        a2 !
                                 !                  !
                = (b − a)(c − a) ! 0    1       b+a !    (mise en facteur dans L2 et L3 )
                                 ! 0    1       c+a !
                                 !                  !
                                 ! 1    a        a2 !
                                 !                  !
                = (b − a)(c − a) ! 0    1       b+a !    L3 ← L3 − L2
                                 ! 0    0       c−b !
                = (b − a)(c − a)(c − b).                 (déterminant d’une matrice triangulaire)


       Pour simplifier l’énoncé des propositions qui suivent, on adopte la notation suivante.
       Notation    Soit A ∈ Mn (IK) et (i, j) ∈ [[1, n]]2 . On note ∆i,j , le déterminant de
       la matrice extraite de A obtenue en supprimant la i -ème ligne et la j -ème colonne
       de A.

       Théorème 12 (Développement suivant une colonne)
         Soit A = (ai,j )1⩽i,j⩽n ∈ Mn (IK). On a :
                                                             n
                                                             "
                                 ∀j ∈ [[1, n]]    det A =          ai,j (−1)i+j ∆i,j .
                                                             i=1
                                                                         Démonstration (non exigible) page 889

       En appliquant ce résultat à la transposée, on obtient le théorème suivant.
       Théorème 13 (Développement suivant une ligne)
         Soit A = (ai,j )1⩽i,j⩽n ∈ Mn (IK). On a :
                                                            n
                                                            "
                                 ∀i ∈ [[1, n]]    det A =          ai,j (−1)i+j ∆i,j .
                                                             j=1


       Terminologie    Pour (i, j) ∈ [[1, n]]2 , le déterminant ∆i,j et le scalaire (−1)i+j ∆i,j
       sont appelés respectivement mineur et cofacteur d’indice (i, j).

Exo      Point méthode Dans la pratique, pour calculer un déterminant, on pourra combiner
25.4     l’utilisation des opérations élémentaires pour faire apparaitre des coeﬃcients nuls
         et la formule de développement suivant une colonne ou une ligne (qui contient
Exo
25.5     beaucoup de coeﬃcients nuls par exemple).


                                                                                                        883

## L1 p. 9
Chapitre 25. Déterminant (option PSI)

Ex. 14. Soit a ∈ IK . En développant suivant la troisième colonne, on a :
                     !            !      !        !     !        !
                     ! 1   a    2 !      ! a
                     !            !            2 !!      ! 1   a !!
                     ! a   2    0 ! = 2 !!        ! + 3 !!
                     ! a                   a   1           a   2 !
                           1    3 !
                                      = 2(a − 2a) + 3(2 − a2 ) = 6 − 2a − 3a2 .

Calcul du déterminant d’ordre 2 et 3
Les formules de développement suivant une colonne permettent de retrouver l’expres-
sion du déterminant d’une matrice de taille 2 ou 3 .       !     !
                                                           ! a c !
 • En développant suivant la première colonne, on obtient !!     ! = ad − bc.
                                                             b d !
 • En développant suivant la troisième colonne puis en utilisant l’expression d’un
   déterminant d’ordre 2 , on obtient :
   !                 !
   ! a1,1 a1,2 a1,3 !         !           !       !           !        !           !
   !                 !        !           !       !           !        !           !
   ! a2,1 a2,2 a2,3 ! = a3,3 ! a1,1 a1,2 ! − a2,3 ! a1,1 a1,2 ! + a1,3 ! a2,1 a2,2 !
   !                 !        ! a2,1 a2,2 !       ! a3,1 a3,2 !        ! a3,1 a3,2 !
   ! a3,1 a3,2 a3,3 !

                            =      a3,3 (a1,1 a2,2 − a2,1 a1,2 ) − a2,3 (a1,1 a3,2 − a3,1 a1,2 )
                                 + a1,3 (a2,1 a3,2 − a3,1 a2,2 )
                            =      a1,1 a2,2 a3,3 + a3,1 a1,2 a2,3 + a2,1 a3,2 a1,3
                                 − a2,1 a1,2 a3,3 − a1,1 a3,2 a2,3 − a3,1 a2,2 a1,3 .

II    Déterminant et algèbre linéaire
1     Déterminant d’une famille de vecteurs
Soit E un espace vectoriel de dimension n muni d’une base B .
Définition 3
 Soit (u1 , . . . , un ) ∈ E n . On appelle déterminant de la famille (u1 , . . . , un ) dans
 la base B , noté detB (u1 , . . . , un ), le déterminant de la matrice MatB (u1 , . . . , un ).


Ex. 15. Comme MatB (B) = In , on a detB (B) = 1 .
Ex. 16. Si l’on note B la base canonique de IKn et C1 , . . . , Cn les colonnes d’une matrice A ,
on a évidemment det A = detB (C1 , . . . , Cn ) .

En reprenant les propriétés du déterminant d’une matrice, on obtient la proposition
suivante.
Proposition 14
  Soit (u1 , . . . , un ) ∈ E n . Le scalaire detB (u1 , . . . , un ) est inchangé si l’on ajoute à
  l’un des vecteurs une combinaison linéaire des autres.

Proposition 15
  Une famille de n vecteurs de E est une base de E si, et seulement si, son détermi-
  nant dans la base B est non nul.
                                                                             Démonstration page 890


884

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

## L2 p. 6
Méthodes

Calcul pratique de déterminants

Pour calculer le déterminant d'une matrice $A\in\mathcal{M}_n(\mathbb{K})$, plusieurs méthodes sont possibles que nous allons détailler ci-après.
- Si $A\in\mathcal{M}_2(\mathbb{K})$ vous effectuez un produit en croix.
- Si $A$ est triangulaire (ou triangulaire par blocs) son déterminant est le produit des coefficients diagonaux.
- Sinon, on dispose de deux méthodes explicites :
  - par opérations élémentaires sur les lignes ou les colonnes, on triangule la matrice $A$,
  - par développement, on développe $\mathrm{Det}(A)$ suivant une rangée *i.e.* une ligne ou une colonne.
- Pour calculer un déterminant $\Delta_n$ d'ordre $n\in\mathbb{N}^*$, on peut aussi utiliser une méthode implicite. En développant par rapport à une ligne ou une colonne, on met en évidence une relation de récurrence entre $\Delta_n$ et $\Delta_{n-1}$ ou $\Delta_{n-2}$. $(\Delta_n)$ apparaît ainsi comme le terme général d'une suite récurrente.

Développement suivant une ligne ou une colonne

Étant donné une matrice $A\in\mathcal{M}_n(\mathbb{K})$, le **théorème 20.3** permet de développer $\mathrm{Det}(A)$ suivant une rangée (une ligne ou une colonne) de $A$.

1. Si $A$ est une matrice carrée d'ordre 2, on obtient $\mathrm{Det}\,A$ comme un *produit en croix* des coefficients. Ainsi, en développant suivant sa première colonne :
$$\mathrm{Det}(A)=\begin{vmatrix}a_{11}&a_{1,2}\\a_{2,1}&a_{2,2}\end{vmatrix}=a_{1,1}\times a_{2,2}-a_{2,1}\times a_{1,2}$$

2. Si $A$ est une matrice carrée d'ordre 3, le **théorème 20.3** permet de développer (ici par rapport à la dernière colonne) comme une combinaison linéaire de 3 déterminants d'ordre 2 :
$$\begin{vmatrix}a_{1,1}&a_{1,2}&a_{1,3}\\a_{2,1}&a_{2,2}&a_{2,3}\\a_{3,1}&a_{3,2}&a_{3,3}\end{vmatrix}=+a_{1,3}\cdot\begin{vmatrix}a_{2,1}&a_{2,2}\\a_{3,1}&a_{3,2}\end{vmatrix}-a_{2,3}\cdot\begin{vmatrix}a_{1,1}&a_{1,2}\\a_{3,1}&a_{3,2}\end{vmatrix}+a_{3,3}\cdot\begin{vmatrix}a_{1,1}&a_{1,2}\\a_{2,1}&a_{2,2}\end{vmatrix}$$
(la ligne et la colonne du coefficient développé sont barrées dans chaque déterminant intermédiaire de la source)

Plus généralement, vous pouvez développer un déterminant $3\times3$ par rapport à la rangée (ligne ou colonne) de votre choix : chaque coefficient $a_{i,j}$ de la rangée, affecté du bon signe $(-1)^{i+j}$, est multiplié par le déterminant de la matrice $A_{i,j}$ obtenue en rayant la ligne et la colonne du coefficient $a_{i,j}$.

Remarque : pour s'y retrouver en ce qui concerne les signes, on utilise le tableau de signes
$$\begin{vmatrix}+&-&+\\-&+&-\\+&-&+\end{vmatrix}$$

(pied de page : p. 600, CHAPITRE 20)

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

## L2 p. 8
Calcul d'un déterminant par triangulation

Le déterminant d'une matrice triangulaire (supérieure ou inférieure) est toujours égal au produit de ses coefficients diagonaux.
À l'aide d'opérations élémentaires sur les lignes et les colonnes d'un déterminant, nous pouvons ramener le calcul d'un déterminant à celui d'un déterminant d'une matrice triangulaire, à la manière d'un processus Gaussien, en prenant garde toutefois que le déterminant est $n$-linéaire alterné, par exemple,
- l'opération élémentaire $L_1\leftarrow L_2-L_1$ multiplie le déterminant par $-1$
- l'opération élémentaire $C_3\leftarrow 2C_3-C_1-C_2$ multiplie le déterminant par $2$ !
Cette méthode est particulièrement utile pour obtenir une expression factorisée du résultat.

Exemple : $\Delta=\begin{vmatrix}2&3&5\\1&0&1\\-1&2&4\end{vmatrix}$
$=\begin{vmatrix}0&3&3\\1&0&1\\0&2&5\end{vmatrix}$ ($L_1\leftarrow L_1-2\cdot L_2$ ; $L_3\leftarrow L_3+L_2$)
$=3\begin{vmatrix}0&1&1\\1&0&1\\0&2&5\end{vmatrix}$ (linéarité par rapport à la première ligne)
$=3\begin{vmatrix}0&1&1\\1&0&1\\0&0&3\end{vmatrix}$ ($L_3\leftarrow L_3-2L_1$)
$=-3\begin{vmatrix}1&0&1\\0&1&1\\0&0&3\end{vmatrix}$ ($L_1\leftrightarrow L_2$)
D'où $\Delta=-3\times1\times1\times3=-9$.

Calcul par récurrence

**Méthode 20.3.** — Comment calculer un déterminant d'ordre $n$.
On considère une suite de déterminants $\Delta_n$ d'ordre $n\in\mathbb{N}^*$. Pour obtenir l'expression de $\Delta_n$ en fonction de $n$, une méthode consiste à démontrer que $\Delta_n$ est le terme général d'une suite récurrente.
[1] Soit $n\in\mathbb{N}^*$, arbitraire. On développe $\Delta_n$ suivant une ligne ou une colonne afin de mettre en évidence une relation de récurrence entre $\Delta_n$ et $\Delta_{n-1}$.
Il est parfois nécessaire de développer suivant une deuxième ligne ou colonne pour avoir une relation de récurrence entre $\Delta_n$, $\Delta_{n-1}$ et $\Delta_{n-2}$.
[2] La relation de récurrence ainsi obtenue et les valeurs initiales $\Delta_1$, $\Delta_2$, permettent d'obtenir l'expression de $\Delta_n$ en fonction de $n$.

Exemple : pour tout entier $n\geqslant1$, on note $A_n$ la matrice dans $\mathcal{M}_n(\mathbb{R})$ ne comportant que des 0, sauf ceux situés sur la diagonale, ceux situés juste au dessus de la diagonale et ceux situés juste en dessous de la diagonale, tous ces coefficients valant 1. Calculons le déterminant de la matrice $A_n$.
Notons pour tout $n\geqslant1$, le nombre $u_n=\mathrm{Det}\,A_n$. Lorsque $n$ vaut 1, on a : $A_1=(1)$ et $u_1=1$. Lorsque $n$ vaut 2, on a : $A_2=\begin{pmatrix}1&1\\1&1\end{pmatrix}$ et $u_2=0$.

(pied de page : p. 602, CHAPITRE 20)

## L2 p. 9
Pour $n\geqslant3$, en développant le déterminant $\mathrm{Det}(A_n)$ par rapport à la première colonne, on obtient :
$$u_n=u_{n-1}-\begin{vmatrix}1&0&0&\cdots&0\\1&1&1&\ddots&\vdots\\0&1&\ddots&\ddots&0\\\vdots&&\ddots&\ddots&1\\0&\cdots&0&1&1\end{vmatrix}_{n-1}.$$
Notation : comme dans le calcul ci-dessus, il est commode d'indiquer en indice l'ordre d'un déterminant.
En développant maintenant le dernier déterminant par rapport à la première ligne, celui-ci vaut $u_{n-2}$. On dispose finalement de la formule de récurrence linéaire d'ordre 2 :
$$u_1=1,\quad u_2=0\quad\text{et}\quad\forall n\geqslant3,\ u_n=u_{n-1}-u_{n-2}.$$
On adopte directement la méthode de l'équation caractéristique associée au polynôme : $P(X)=X^2-X+1$. Tous calculs faits, on aboutit à : $u_n=\cos\left(\frac{n\pi}{3}\right)+\frac{1}{\sqrt3}\cdot\sin\left(\frac{n\pi}{3}\right)$.
Il s'agit toujours d'un entier, puisque les matrices $A_n$ sont à coefficients entiers, et la suite $(u_n)_{n\in\mathbb{N}^*}$ est 6-périodique, ce qui n'était a priori difficilement imaginable !

Exploitation des déterminants

Le déterminant d'une matrice carrée est une valeur numérique qui permet d'apporter des réponses à des questions qualitatives. Plus précisément, on sera la plupart du temps intéressé par la nullité ou pas d'un déterminant, ce qui renforce l'intérêt du calcul du déterminant par triangulation, méthode qui permet d'obtenir l'expression du déterminant sous forme factorisée.

**Méthode 20.4.** — Comment utiliser les déterminants en algèbre linéaire.
Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension $n$ rapporté à une base $\mathcal{B}=(e_1,\ldots,e_n)$, , $(a_1,\ldots,a_n)$ une famille de vecteurs de $E$ et $f:E\to E$ un endomorphisme de $E$.
- Pour montrer qu'une matrice $A$ est inversible, on calcule son déterminant. $A$ est inversible si et seulement si $\mathrm{Det}(A)\neq0$,
- Pour montrer que $f$ est un automorphisme de $E$, on calcule son déterminant. $f$ est un automorphisme si et seulement si $\mathrm{Det}(f)\neq0$.

Mise en œuvre : exercice 20.2

Exemple : soit $n$ un entier naturel. On définit l'application $f:P(X)\mapsto X^n\cdot P(\frac1X)$ sur l'espace $E=\mathbb{R}_n[X]$. Montrons que $f$ est un automorphisme de $E$.
On vérifierait tout d'abord que la formule proposée est encore un polynôme de degré inférieur ou égal à $n$ et que $f$ est linéaire.
La matrice $A$ représentant l'endomorphisme $f$ selon la base canonique $\mathcal{B}=(1,X,\cdots,X^n)$ de $\mathbb{R}_n[X]$ est la matrice $A\in\mathcal{M}_{n+1}(\mathbb{R})$ ne comportant pratiquement que des zéros avec une diagonale de 1 partant du coin bas-gauche vers le coin opposé. Il ne reste plus qu'à calculer $\mathrm{Det}A$ ...

(pied de page : DÉTERMINANTS*, p. 603)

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

## L3 p. 9
5 0       2           4
                                0 2 1
                                                  0 1       1           0
Exemple 1.6.1. : Calculer D1 = |2 3 0| et D2 = |                          | avec cette méthode.
                                                  0 −3 5                0
                                1 1 1
                                                  3 0 −1                3
                            𝑎 𝑏
Exemple 1.6.2. : Soit A = (     )  M2(K). Calculer det(A).
                            𝑐 𝑑

Pratiquement, on va chercher à faire apparaître une ligne ou une colonne de zéros sauf une valeur.

Exemple 1.6.3. : Reprendre l’exemple 1.6.1.

2. Déterminant d'une famille de vecteurs
Définition
Soit E un K-espace vectoriel de dimension finie n et B une base de E.
Soit (x1 ; .. ; xn) une famille de n vecteurs de E.
On appelle déterminant de la famille (x1 ; … ; xn) dans la base B, le déterminant de la matrice MatB(x1 ; … ; xn).
On note parfois detB(x1 ; … ; xn).
                                      𝑎1,𝑗                                                               𝑎1,1 ⋯ 𝑎1,𝑛
Si, pour tout j  ⟦1; 𝑛⟧, on note ( ⋮ ) les coordonnées de xj dans la base B, alors detB(x1 ; … ; xn) = | ⋮   ⋱    ⋮ |.
                                      𝑎𝑛,𝑗                                                               𝑎𝑛,1 ⋯ 𝑎𝑛,𝑛

Attention ! D'une part, le déterminant dépend de la base choisie !
D'autre part, on ne peut faire cela qu'avec une famille de n vecteurs (n étant la dimension de E).

                         1          −1
Exemple 2.1. : Soit u = ( ) et v = ( ) deux vecteurs de ℝ 2, dont la base canonique est notée B0 = (e1 ; e2).
                         2           2
Notons B = (u ; v). Calculer le déterminant de la famille (u ; v) dans la base B0, puis dans la base B.

On retrouve les mêmes propriétés que le déterminant d'une matrice carrée :

Propriétés
(i) detB(x1 ; … ; xn) est linéaire par rapport à chaque vecteur xi.
(ii) detB(x1 ; … ; xn) est nul si deux vecteurs parmi les xi sont égaux.
(iii) Le déterminant est multiplié par −1 si on échange deux vecteurs dans la famille (x1 ; … ; xn).
(iv) detB(x1 ; … ; xn) ne change pas si, à un des vecteurs xi, on ajoute une combinaison linéaire
d'autres vecteurs de la famille (x1 ; … ; xn).

Théorème : Caractérisation des bases
Soit E un K-espace vectoriel de dimension finie n et B une base de E.
Soit (x1 ; .. ; xn) une famille de n vecteurs de E.
La famille (x1 ; .. ; xn) est une base de E si et seulement si detB(x1 ; … ; xn)  0.

Démonstration

                  base de E       admet n pivots non nuls (rang=n)
         ……………………………………………………………………………………………………………………

         …………………………………………………………………………………………………………………❑

Exemple 2.3. très très important ! : Soit E = ℝ 3. Soit une base B = (e1 ; e2 ; e3).
Justifier que la famille F = (e1 + e3 ; e2 + e3 ; −e1 + e2 + e3) est une base de E.
                                          1          −1             3
Exemple 2.4. : Soit E = ℝ 3. Soit u = (2), v = ( 0 ) et w = (4). Justifier que la famille F = (u ; v ; w) est liée.
                                          1           1             1

3. Déterminant d'un endomorphisme
Propriétés
Soit E un K-espace vectoriel de dimension finie n.
Soit B et B ʼ deux bases de E.
Soit   L(E) et A = MatB() et A ʼ = MatB ʼ().
Alors det(A) = det(A ʼ).

                                                                                                                          6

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

## L5 p. 13
DÉTERMINANTS                                                                                           4. CALCULS DE DÉTERMINANTS   13

                                                                                              
                                          a11 . . . a1, j−1 a1, j a1, j+1 . . . a1n
                                        ..       ..              ..                 ..
                                                                                              
                                                                                               
                                        .         .               .                  .        
                                        i−1,1 . . . ai−1, j−1 ai−1, j ai−1, j+1 . . . ai−1,n 
                                       a                                                      
                                                                                              
                                                                                              
                                    A=   ai,1 . . . ai, j−1 ai, j ai, j+1 . . . ai,n 
                                                                                              
                                                                                              
                                        ai+1,1 . . . ai+1, j−1 ai+1, j ai+1, j+1 . . . ai+1,n 
                                                                                              
                                        ..        ..              ..               ..
                                                                                              
                                                                                               
                                        .          .               .                .         
                                          an1 . . . an, j−1 an, j an, j+1 . . . ann


                                                                                                      
                                             a1,1     ...         a1, j−1     a1, j+1     ...    a1,n
                                            ..                       ..         ..                .. 
                                            .                         .          .                 . 
                                                                                                      
                                           ai−1,1    ...        ai−1, j−1   ai−1, j+1    ...   ai−1,n 
                                    Ai j =                                                            
                                           a
                                            i+1,1    ...        ai+1, j−1   ai+1, j+1    ...   ai+1,n 
                                                                                                       
                                            .                       ..                           .. 
                                            ..                       .                            . 
                                               an,1   ...         an, j−1     an, j+1     ...   an,n
Exemple5.           
          1    2   3
Soit A = 4    2   1. Calculons A11 , C11 , A32 , C32 .
          0    1   1
                                                     
                                      1    2     3                      
                         A11 =                        = 2             1
                                                     
                                      4    2     1                              C11 = (−1)1+1 det A11 = +1.
                                                        1             1
                                      0    1     1

                                                                             
                                                             1      2    3                 
                                               A32 =                          = 1        3
                                                                             
                                                             4      2    1
                                                                                4        1
                                                             0      1    1

                                           C32 = (−1)3+2 det A32 = (−1) × (−11) = 11.



Pour déterminer si Ci j = + det Ai j ou Ci j = − det Ai j , on peut se souvenir que l’on associe des signes en suivant le
schéma d’un échiquier :
                                                      + − + − ...
                                                                         
                                                    − + − + . . .
                                               A =  + − + − . . .
                                                                         
                                                                         
                                                      .. .. .. ..
                                                       . . . .
Donc C11 = + det A11 , C12 = − det A12 , C21 = − det A21 ...


4.2. Développement suivant une ligne ou une colonne

   Théorème 4 (Développement suivant une ligne ou une colonne).
   Formule de développement par rapport à la ligne i :
                                               Xn                          n
                                                                           X
                                      det A =     (−1)i+ j ai j det Ai j =   ai j Ci j
                                                       j=1                               j=1

   Formule de développement par rapport à la colonne j :
                                               Xn                          n
                                                                           X
                                      det A =     (−1)i+ j ai j det Ai j =   ai j Ci j
                                                      i=1                                i=1

## L5 p. 14
DÉTERMINANTS                                                                                    4. CALCULS DE DÉTERMINANTS   14

Démonstration. Nous avons déjà démontré la formule de développement suivant une ligne lors de la démonstration du
théorème 1 d’existence et d’unicité du déterminant. Comme det A = det AT , on en déduit la formule de développement
par rapport à une colonne.

Exemple 6.
Retrouvons la formule des déterminants 3 × 3, déjà présentée par la règle de Sarrus, en développement par rapport à
la première ligne.

                         a11   a12        a13
                         a21   a22        a23   =   a11 C11 + a12 C12 + a13 C13
                         a31   a32        a33
                                                         a22 a23             a     a23         a       a22
                                                =   a11             − a12 21            + a13 21
                                                         a32 a33             a31 a33           a31 a32
                                                =   a11 (a22 a33 − a32 a23 ) − a12 (a21 a33 − a31 a23 )
                                                    + a13 (a21 a32 − a31 a22 )
                                                =   a11 a22 a33 − a11 a32 a23 + a12 a31 a23 − a12 a21 a33
                                                    + a13 a21 a32 − a13 a31 a22 .


4.3. Exemple
Exemple 7.
                                                                  
                                                    4 0 3 1
                                                   4 2 1 0 
                                               A= 0 3 1 −1
                                                                   

                                                    1 0 2 3
On choisit de développer par rapport à la seconde colonne (car c’est là qu’il y a le plus de zéros) :
                      det A =        0C12 + 2C22 + 3C32 + 0C42
                                       (développement par rapport à la deuxième colonne)
                                        4 3 1           4 3 1
                               =     +2 0 1 −1 − 3 4 1 0
                                        1 2 3           1 2 3
                                      on n’oublie pas les signes des cofacteurs et on recommence
                                     en développant chacun de ces deux déterminants 3 × 3
                                                                          
                                              1 −1        3 1        3 1
                               =     +2 +4           −0         +1
                                              2 3         2 3        1 −1
                                       (par rapport à la première colonne)
                                                                        
                                              3 1        4 1       4 3
                                     −3 −4          +1        −0
                                              2 3        1 3       1 2
                                       (par rapport à la deuxième ligne)
                                                                                       
                               =     +2 + 4 × 5 − 0 + 1 × (−4) − 3 − 4 × 7 + 1 × 11 − 0
                               =     83
Remarque.
Le développement par rapport à une ligne permet de ramener le calcul d’un déterminant n× n à celui de n déterminants
(n − 1) × (n − 1). Par récurrence descendante, on se ramène ainsi au calcul de n! sous-déterminants, ce qui devient
vite fastidieux. C’est pourquoi le développement par rapport à une ligne ou une colonne n’est utile pour calculer
explicitement un déterminant que si la matrice de départ a beaucoup de zéros. On commence donc souvent par faire
apparaître un maximum de zéros par des opérations élémentaires sur les lignes et/ou les colonnes qui ne modifient
pas le déterminant, avant de développer le déterminant suivant la ligne ou la colonne qui a le plus de zéros.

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

## L8 p. 6
Maths en PT*                                                                                           Année 2026 - 2027



Point méthode : Pour calculer un déterminant, on peut :

      1. appliquer l’algorithme du pivot de Gauss sur les lignes ou les colonnes pour se ramener
         au calcul du déterminant d’une matrice triangulaire ;
         le déterminant d’une matrice triangulaire est le produit de ses coefficients diagonaux ;

      2. effectuer des opérations élémentaires sur les lignes et les colonnes pour faire apparaı̂tre
         un maximum de 0 sur une ligne ou une colonne ;
         ensuite on développe par rapport à cette ligne ou cette colonne ;

      3. si la somme des coefficients de chaque ligne donne le même résultat, remplacer la
         première colonne par la somme des colonnes, annuler tous ses coefficients sauf un puis
         développer par rapport à cette première colonne ;

      4. par un développement par rapport à une ligne ou une colonne, obtenir une relation de
         récurrence entre le déterminant d’ordre n et celui d’ordre n − 1, puis trouver le résultat
         à l’ordre n par un raisonnement en cascade ou par récurrence.




3     Déterminant d’une famille de vecteurs ou d’un endomorphisme

Dans cette section, E est un K-e.v. de dimension finie n ≥ 2 et de base B = (e1 , . . . , en ).


3.1    Déterminant d’une famille de vecteurs dans une base



Définition 1. Soient (u1 , . . . , un ), une famille de n vecteurs de E, où n = dim(E).

      On appelle déterminant dans la base B de la famille de vecteurs (u1 , . . . , un ) le scalaire
                                       RRR a                          R
                                         RRR 1,1 a1,2 ⋯ a1,n RRRRR                                         ⎛ a1,j ⎞
                                           RR a2,1 a2,2 ⋯ a2,n RRR
                                            R                                                              ⎜ a    ⎟
           detB (u1 , . . . , un ) = RRR                              RRR, où ∀j ∈ [ 1, n]], MatB (uj ) = ⎜ 2,j ⎟.
                                            RRRR    ⋮    ⋮   ⋱  ⋮       RRR                                ⎜   ⋮  ⎟
                                               RRR an,1 an,2 ⋯ an,n RRR   R                                ⎝ an,j ⎠



Remarque : detB (u1 , . . . , un ) = det (MatB (u1 , . . . , un )) et sa valeur dépend de la base B choisie.

Exercice 7. Dans R2 , on considère u1 = (−1, 2), u2 = (1, 1), v1 = (3, 1) et v2 = (2, −3).
Montrer que B = (u1 , u2 ) est une base de R2 et calculer detB (v1 , v2 ).




Lycée Jean Perrin                                       Page 6/7                                                     Marseille
