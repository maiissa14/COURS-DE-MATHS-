# Partie VI : lignes du tableau

| R283 | Trace d'une matrice carrée | définition | L2:p3,L3:p18,L4:p19,L5:p5 | VI.A.1 | mixte ; notation tr (programme) |  |
| R284 | Traces de I_n, 0_n et diag(1, j, j²) (2.2.1) | exemple | L2:p4,L3:p18 | VI.A.1 | garder L2, corrigé ; L3 ne donne que tr(I_n) |  |
| R285 | Linéarité de la trace | propriété | L2:p4,L3:p18,L4:p19,L5:p6 | VI.A.2 | mixte ; première preuve L2 p4, deuxième preuve L3 p18 (Annexe A) |  |
| R286 | La trace est une forme linéaire | remarque | L2:p4,L4:p19 | VI.A.2 | mixte |  |
| R287 | Trace de la transposée | propriété | L4:p19 | VI.A.2 | garder L4 |  |
| R288 | Noyau de la trace : hyperplan, dimension n² − 1 | propriété | L3:p18-19,L4:p19 | VI.A.2 | garder L4 (« à savoir ») ; première et deuxième preuves L3 p18-19 (exercice 76, Annexe A) ; ERREURS E31 et E32 |  |
| R289 | tr(AB) = tr(BA) pour A et B carrées | propriété | L2:p4,L3:p18,L4:p19 | VI.A.3 | mixte ; première preuve L2 p4, deuxième preuve L3 p18 (Annexe A) |  |
| R290 | tr(AB) = tr(BA) pour A de taille n×p et B de taille p×n | propriété | L5:p6 | VI.A.3 | garder L5 ; hypothèse plus large, non fusionnée |  |
| R291 | Trace d'un produit de trois matrices | remarque | L2:p4 | VI.A.3 | garder L2 |  |
| R292 | Calcul de tr(AB) et tr(BA) sur deux matrices 3×3 (2.2.2) | exemple | L2:p4,L2:p6 | VI.A.3 | garder L2, corrigé p. 6 ; ERREUR E33 |  |
| R293 | Deux matrices semblables ont même trace | corollaire | L2:p4,L3:p21,L4:p19,L5:p6 | VI.A.4 | mixte ; preuve L2 p4 (Annexe A) |  |
| R294 | La réciproque est fausse | mise en garde | L2:p4-5,L4:p19 | VI.A.4 | mixte ; contre-exemple L2 dans la ligne suivante |  |
| R295 | 0_2 et la matrice (0 1 ; 0 0) : même trace, non semblables | exemple | L2:p5 | VI.A.4 | garder L2 |  |
| R296 | D = P^{-1}AP : comparer tr(D) et tr(A) (exercice 75) | exemple | L3:p18 | VI.A.4 | garder L3 ; sans correction |  |
| R297 | Montrer que A et B ne sont pas semblables (exercice 19) | exemple | L4:p19 | VI.A.4 | garder L4 ; sans correction |  |
| R298 | Trace d'un endomorphisme en dimension finie | définition | L2:p5,L3:p21,L4:p19,L5:p6 | VI.B.1 | mixte |  |
| R299 | La définition ne dépend pas de la base choisie | remarque | L2:p5,L5:p6 | VI.B.1 | mixte |  |
| R300 | Méthode : calculer la trace d'un endomorphisme | méthode | L5:p10 | VI.B.1 | garder L5 (méthode 1.6) |  |
| R301 | Trace de la dérivation sur ℝ_n[X] | exemple | L5:p10 | VI.B.1 | garder L5, corrigé |  |
| R302 | Trace et rang d'un projecteur | propriété | L3:p25,L4:p21 | VI.B.2 | mixte |  |
| R303 | Trace et rang d'une symétrie | propriété | L3:p25,L4:p22 | VI.B.2 | mixte |  |
| R304 | Trace, rang et bijectivité des homothéties, projecteurs, symétries (exercice 99) | exemple | L3:p25 | VI.B.2 | garder L3, corrigé ; ERREUR E34 |  |

# Passages sources

## L2 p. 3
1. 2.      Matrice dans une base adaptée
Théorème : Caractérisation matricielle de la stabilité
Soit E un K-espace vectoriel de dimension n  ℕ* et F un sous-espace vectoriel de E, de dimension p  ⟦1; 𝑛⟧.
Soit u un endomorphisme de E.
F est stable par u si et seulement si pour tout supplémentaire de F dans E, la matrice de u dans toute base B adaptée à la
                                                        𝐴 𝐵
décomposition E = F  G est de la forme MatB (u) = (          ) où A  Mp(K), B  Mp,n−p(K) et C  Mn−p(K).
                                                        0 𝐶

Explications. Soit E un K-espace vectoriel de dimension n  ℕ* et F un sous-espace vectoriel de E, de dimension p  ⟦1; 𝑛⟧.
Notons B1 = (f1 ; … ; fp) une base de F.
Soit G un supplémentaire de F dans E. alors dim G = n − p. Soit B2 = (g1 ; … ; gn−p) une base de G.
Soit B = B1  B2 = (f1 ; … ; fp ; g1 ; … ; gn−p) une base adaptée à la décomposition F  G = E.
                                                      × ⋯ × × ⋯ ×                → 𝑓1
                                                      ⋮        ⋮ ⋮          ⋮      ⋮
                                                      × ⋯ × × ⋯ ×                → 𝑓𝑝
Soit u un endomorphisme de E. Alors MatB(u) =                                          .
                                                      × ⋯ × × ⋯ × → 𝑔1
                                                      ⋮        ⋮ ⋮          ⋮      ⋮
                                                    (× ⋯ × × ⋯ ×) → 𝑔𝑛−𝑝
                                                   u(f1)… u(fp) u(g1) … u(gn−p)
                                                                                            × ⋯ × × ⋯ ×                → 𝑓1
                                                                                            ⋮        ⋮ ⋮          ⋮       ⋮
                                                                                            × ⋯ × × ⋯ ×                → 𝑓𝑝
F est stable par u  u(F)  F   i  ⟦1; 𝑝⟧, u(fi)  F = Vect(f1 ; … ; fp)  MatB(u) =                                     .
                                                                                            0 ⋯ 0 × ⋯ × → 𝑔1
                                                                                            ⋮        ⋮ ⋮          ⋮       ⋮
                                                                                          ( 0 ⋯ 0 × ⋯ ×) → 𝑔𝑛−𝑝
                                                                                              u(f1)… u(fp) u(g1) … u(gn−p)

                                                      𝐴 𝐵
Remarque : Quand on définit une matrice, comme (            ), à l'aide de matrices, on parle d'une matrice par blocs.
                                                      0 𝐶
On dit aussi que la matrice est triangulaire supérieure par blocs.

Théorème : Matrice d'une application linéaire dans une base adaptée à la décomposition en somme directe
Soit E un K-espace vectoriel de dimension n et F1, …, Fm des sous-espaces vectoriels formant une somme directe de E, de
dimensions respectives p1, …, pm avec ∑𝑚 𝑖=1 𝑝𝑖 = n.
Soit pour tout i  ⟦1; 𝑚⟧, Bi une base de Fi et B = (B1 ; … ; B m) une base adaptée à la décomposition E = F1  …  Fm.
Soit u un endomorphisme de E tel que pour tout i  ⟦1; 𝑚⟧, Fi est stable par u.
                                 𝐴1 0 ⋯ 0
                                 0 𝐴2 ⋯ 0
Alors MatB(u) est de la forme (                     ) où pour tout i  ⟦1; 𝑚⟧, Ai  M𝑝𝑖 (K).
                                  ⋮    ⋮   ⋱      ⋮
                                 0    0 ⋯ 𝐴𝑚
On dit que cette matrice est diagonale par blocs.
                                                                                                        2. Matrices carrées
(Annotation manuscrite : $A=PNP^{-1}$, avec « ancienne » sous $A$, « nouvelle » pointant sur $N$, « avec $P=\mathrm{Mat}_{\mathcal B,\mathcal B'}(u)$ », $P\in GL_n(\mathbb K)$.)

      2. 1. Matrices semblables                                                         Définition : Matrices carrées semblables
Soit A et B deux matrices de Mn(K).
A et B sont semblables s'il existe une matrice inversible P telle que P −1AP = B.

Remarque : Si A est la matrice d'un endomorphisme u d'un K-espace vectoriel E, relativement à une base B de E, alors dire
que A et B sont semblables, revient à dire que B est la matrice du même endomorphisme u dans une autre base B ʼ de E.
Remarque : Les matrices In et On ne sont semblables qu'à elles-mêmes !

          2. 2.      Trace d'une matrice carrée
Définition : Trace d'une matrice carrée
Soit n  ℕ*. Soit A une matrice de Mn(K).
On appelle trace de A la somme des coefficients diagonaux de A.
On la note Tr(A).
Autrement dit, si A = (ai,j)1  i  n et 1  j  n, alors Tr(A) = ∑𝑛𝑖=1 𝑎𝑖,𝑖 .
                                                                                                                                          2

## L2 p. 4
Exemple 2.2.1. : Soit n ∈ ℕ*. Calculer Tr(In), Tr(On) et Tr(Diag(1 ; j ; j²)).
(Réponses manuscrites : $=n$ ; $=0$ ; $=1+j+j^2=0$.)

Propriété : Linéarité de la trace
Soit n  ℕ*.
L'application Tr : Mn(K) → K : A  Tr(A) est linéaire.

Démonstration à connaître
       Soit Tr : Mn(K) → K : A  Tr(A).
       Soit (A ; B)  (Mn(K))2 et (λ ; µ)  K 2. Notons A = (ai,j)1  i  n et 1  j  n et B = (bi,j)1  i  n et 1  j  n.

Notons $\lambda A+\mu B=(C_{i,j})_{1\le i,j\le n}$ avec $\forall(i,j)\in[\![1,n]\!]^2, c_{i,j}=\lambda a_{i,j}+\mu b_{i,j}$
On a : $Tr(\lambda A+\mu B)=\sum_{i=1}^n c_{i,i}=\sum_{i=1}^n(\lambda a_{i,i}+\mu b_{i,i})=\lambda\sum_{i=1}^n a_{i,i}+\mu\sum_{i=1}^n b_{i,i}$ par linéarité de $\sum$ ❑

Remarque : L'application trace est une forme linéaire.

                            3            2   1           0            1   1
Exemple 2.2.2. : Soit A = (−1            2   1) et B = (−1            0   1). Calculer Tr(AB) et Tr(BA).
                            0            1   3           1            1   1

On constate que la trace ne change pas quel que soit l'ordre du produit. Cela se démontre de façon générale.

Propriété : Trace d'un produit de deux matrices
Soit A et B deux matrices de Mn(K).
On a : Tr(AB) = Tr(BA).

Démonstration à connaître
       Soit (A ; B)  (Mn(K))2. Notons A = (ai,j)1  i  n et 1  j  n et B = (bi,j)1  i  n et 1  j  n.

$AB=(C_{i,j})_{1\le i,j\le n}$ avec $\forall(i,j)\in[\![1,n]\!]^2, c_{i,j}=\sum_{k=1}^n a_{i,k}b_{k,j}$
$BA=(D_{i,j})_{1\le i,j\le n}$ avec $\forall(i,j)\in[\![1,n]\!]^2, d_{i,j}=\sum_{k=1}^n b_{i,k}a_{k,j}$
• $Tr(AB)=\sum_{i=1}^n c_{i,i}=\sum_{i=1}^n(\sum_{k=1}^n a_{i,k}b_{k,i})=\sum_{1\le i,k\le n}a_{i,k}b_{k,i}$
• $Tr(BA)=\sum_{i=1}^n d_{i,i}=\sum_{i=1}^n(\sum_{k=1}^n b_{i,k}a_{k,i})=\sum_{1\le i,k\le n}b_{i,k}a_{k,i}=\sum_{1\le i,k\le n}a_{k,i}b_{i,k}$
donc Tr(AB)=Tr(BA) avec un changement d'indice judicieux ❑

Remarque : En utilisant l'associativité du produit de matrices, on a :
        (A ; B ; C)  (Mn(K))3, Tr(ABC) = Tr(BCA) = Tr(CAB).
                                                                  donc Tr(AB)=Tr(BA) avec un changement d’indice judicieux
Propriété
Deux matrices semblables de Mn(K) ont la même trace.

Remarquons que cette propriété est une implication.

Démonstration à connaître
       Soit (A ; B)  (Mn(K))2. Supposons que A et B sont semblables.

Montrons que Tr(A)=Tr(B)
Par définition, $A=PBP^{-1}$ avec P une matrice inversible de $M_n(\mathbb K)$ ($\in G_{L_n}(\mathbb K)$)
Alors $Tr(A)=Tr(PBP^{-1})=Tr(P^{-1}\times PB)=Tr(I_nB)=Tr(B)$

## L2 p. 5
……………………………………………………………………………………………………………………

        ……………………………………………………………………………………………………………………

        ……………………………………………………………………………………………………………………

        …………………………………………………………………………………………………………………❑

Remarque : Il s'agit d'une implication qui peut aussi se dire :
Si deux matrices sont semblables, alors elles ont la même trace.
La réciproque est fausse. En effet, on peut trouver deux matrices de même trace qui ne sont pas semblables.
                     0 1
Par exemple O2 et (       ) qui ont la même trace égale à 0.
                     0 0

        2. 3.    Trace d'un endomorphisme

Soit E un K-espace vectoriel de dimension finie n. Soit u  L(E).
Toutes les matrices représentant u sont semblables par définition, et ont donc la même trace.
Cette trace est une sorte d'invariant pour u. Il est alors pertinent de l'appeler trace de u.

Définition
Soit E un K-espace vectoriel de dimension finie n.
Soit u un endomorphisme de E.
On appelle trace de u la trace de la matrice de u dans une base quelconque de E.
On la note Pt
           Tr(u).




                                                                                                              4

## L2 p. 6
(Page manuscrite.)
Exemple 1.1.1 :
$u:\mathbb K[X]\to\mathbb K[X]$, $P\mapsto(X^2-1)P'-(nX-1)P$
• $u$ linéaire
• $\forall P\in\mathbb K[X], u(P)\in\mathbb K[X]$ : $u$ est bien définie
• Mq $u(\mathbb K_n[X])\subset\mathbb K_n[X]$, ie $\forall P\in\mathbb K_n[X], u(P)\in\mathbb K_n[X]$
Soit $P\in\mathbb K_n[X]$, on a $\deg(P)\le n$
Notons $P=\sum_{k=0}^n a_kX^k$
$u(P)=(X^2-1)\sum_{k=1}^n ka_kX^{k-1}-(nX-1)\sum_{k=0}^n a_kX^k$
$=na_nX^{n+1}+\sum_{k=0}^n\dots X^k-nXa_nX^n+\sum_{k=0}^n\dots X^k$
alors $\deg(u(p))\le n$
alors $u(p)\in\mathbb K_n[X]$

Exemple 2.2.2 :
$AB=\begin{pmatrix}3&2&1\\-1&2&1\\0&1&3\end{pmatrix}\begin{pmatrix}0&1&1\\-1&0&1\\1&1&1\end{pmatrix}=\begin{pmatrix}-1&4&6\\-1&0&2\\2&3&4\end{pmatrix}$ (colonnes notées $C_1\,C_2\,C_3$)
$BA=\begin{pmatrix}-1&3&4\\-3&-1&2\\2&5&5\end{pmatrix}$
$\mathrm{Tr}(AB)=3$, $\mathrm{Tr}(BA)=3$
ou $A=\begin{pmatrix}3&2&1\\-1&2&1\\0&1&3\end{pmatrix}=(C_1\,C_2\,C_3)=\begin{pmatrix}L_1\\L_2\\L_3\end{pmatrix}$
$AB=(C_1\,C_2\,C_3)(C_3-C_2\quad C_1+C_3\quad C_1+C_2+C_3)=\begin{pmatrix}-1&2&6\\-1&0&2\\2&3&4\end{pmatrix}$, $\mathrm{Tr}(A)=3$
$BA=\begin{pmatrix}0&1&1\\-1&0&1\\1&1&1\end{pmatrix}\begin{pmatrix}L_2+L_3\\L_3-L_1\\L_1+L_2+L_3\end{pmatrix}\begin{pmatrix}L_1\\L_2\\L_3\end{pmatrix}=\begin{pmatrix}-1&3&4\\-2&-1&2\\2&5&5\end{pmatrix}$, $\mathrm{Tr}(BA)=3$

## L3 p. 18
2    Applications linéaires


2.C.1 )     Trace d’une matrice

    Définition 73: Trace d’une matrice carrée
                                                                                                   n
                                                                                                   X
      On appelle trace d’une matrice carrée A ∈ Mn (K) le nombre Tr(A) =                                   aii .
                                                                                                     i=1


     Exemple

     Tr(In ) = n.

    Proposition 74
          — Pour toutes matrices A, B ∈ Mn (K)2 , et λ ∈ K, Tr(λA + B) = λ Tr(A) + Tr(B).
          — Pour toutes matrices A, B ∈ Mn (K)2 , Tr(AB) = Tr(BA).


     Démonstration. — On note A = (ai,j )i,j∈[[1,n]] , B = (bij )i,j∈[[1,n]] .
       Alors λA + B = (λai,j + bij )i,j∈[[1,n]] donc
                                               n
                                               X                   n
                                                                   X       n
                                                                           X
                             Tr(λA + B) =        (λaii + bii ) = λ   aii +   bii = λ Tr(A) + Tr(B).
                                                   i=1                           i=1         i=1

     — On note A = (ai,j )i,j∈[[1,n]] , B = (bij )i,j∈[[1,n]] .
                                                 X n                                               n
                                                                                                   X
       Alors AB = (cij )i,j∈[[1,n]] avec cij =        aik bkj et BA = (dij )i,j∈[[1,n]] avec dij =   bik akj .
                                                         k=1                                                              k=1
          Alors
                                         n X
                                         X n
                             Tr(AB) =               aik bki
                                         i=1 k=1
                                         Xn X n                                  n X
                                                                                 X n                                  n X
                                                                                                                      X n
                             Tr(BA) =               bik aki          =                     bki aik          =                   aik bki .
                                                               (indices muets)                       (interversion)
                                         i=1 k=1                                 k=1 i=1                              i=1 k=1

          D’où l’égalité Tr(AB) = Tr(BA).


    Exercice 75
                                                          
                         3   −1                    1     1
      On pose A =                     et P =                     .
                         2    0                    1     2
          1. Calculer D = P −1 AP puis donner Tr(D).
          2. Comparer Tr(D) et Tr(A).
          3. Retrouver le résultat autrement.

    Exercice 76
      Déterminer la dimension de l’espace H = {A ∈ Mn (C) : Tr(A) = 0}.


     Démonstration. Deux méthodes :
     — Première méthode.
       L’application Tr : Mn (C) → C est une forme linéaire non nulle donc par le théorème du rang dim ker(Tr) =
       dim Mn (C) − dim C = n2 − 1.
       Or ker(Tr) = H donc H est de dimension 1.



Lycée Jules Dumont d’Urville - PT                            Compléments d’Algèbre                                                          17

## L3 p. 19
2     Applications linéaires


      — Seconde méthode.
        Soit A ∈ H. On note A = (aij )i,j∈[[1,n]] .
                       Xn                           n−1
                                                    X
        Tr(A) = 0 ⇐⇒       aii = 0 ⇐⇒ ann = −           aii .
                             i=1                             i=1
                       n−1
                       X     n
                             X                 n X
                                               X i−1                 n
                                                                     X
          Ainsi, A =               aij Eij +             aij Eij +         aii (Eii − Enn ).
                       i=1 j=i+1               i=2 j=1               i=1
          La famille B = (Eij )1⩽i<j⩽n ∪ (Eij )1⩽j<i⩽n ∪ (Eii − Enn )1⩽i⩽n est une famille de matrices de traces
          nulles, donc dans H, génératrice de H.
          Elles forment une famille libre, classiquement.
          B est donc une base de H.
                                                    n(n − 1)
          En conclusion : dim H = Card(B) = 2                + (n − 1) = (n − 1)(n + 1) = n2 − 1.
                                                       2


2.C.2 )     Matrice d’une application linéaire
      Soient E, F des K-espaces vectoriels de dimensions finies.
      On note BE = (e1 , . . . , ep ) et BF = (f1 , . . . , fn ) des bases respectivement de E et F .
      Une application linéaire f ∈ L (E, F ) est complètement déterminée par l’image des vecteurs de BE .
      En effet, si x ∈ E, il existe un unique (λ1 , . . . , λp ) ∈ Kp , x = λ1 e1 + · · · + λp ep .
      Alors puisque f est linéaire f (x) = λ1 f (e1 ) + · · · + λp f (ep ).
                                                n
                                                X
      On note pour tout j ∈ [[1, p]], f (ej ) =    aij ei .
                                                 i=1

    Définition 77
      On appelle matrice de f ∈ L (E, F ) relativement aux bases BE , BF ,
                                                                                             n
                                                                                             X
      la matrice M atBE ,BF (f ) = (aij )(i,j)∈[[1,n]]×[[1,p]] ∈ Mn,p avec f (ej ) =               aij ei :
                                                                                             i=1

                                                          f (e1 )                  f (ej )           f (ep )
                                                                                                            
                                                     e1    a11    ...               a1j      ...      a1,p
                                                         ..                          ..                .. 
                                                         .                            .                 . 
                                                                                                            
                                   M atBE ,BF (f ) = ei 
                                                         ai1     ...               aij      ...      aip   
                                                         .                          ..                  .. 
                                                         ..                          .                   . 
                                                     en    an1 . . .                anj      ...      anp

      Si E = F et BE = BF , on note simplement M atBE (f ).

     Exemple

     Pour tout base B de E de dimension n, M atB (idE ) = In .

    Exercice 78
          1. On note B = ((1, 0, 0), (0, 1, 0), (0, 0, 1)) la base canonique de R3
             et B 0 = ((1, 0, 0), (1, 1, 0), (1, 1, 1)).
             On note f ∈ L (R3 ) définie par f (x, y, z) = (x + z, −2x + y + z, 2y + 3z).
             (a) Vérifier que B 0 est une base de R3 .
             (b) Donner M atB (f ), M atB0 ,B (f ), M atB0 (f ) et M atB,B0 (f ).
          2. Déterminer, relativement à la base canonique de R2 [X], la matrice de l’endomorphisme
             g : R2 [X] 7→ XP 0 − P .



Lycée Jules Dumont d’Urville - PT                         Compléments d’Algèbre                                    18

## L3 p. 21
2     Applications linéaires



                                                                                                   
                                                                       3       −1     0      1        4
          M atB0 (f (1, −1, 2)) = M atB,B0 (f )M atB ((1, −1, 2)) =  −2       −1    −2   −1  =  −5  .
                                                                       0        2     3      2        4
                                 
                               4
     M atB0 (f (1, −1, 2)) =  −5  signifie f (1, −1, 2) = 4(1, 0, 0) − 5(1, 1, 0) + 4(1, 1, 1) = (3, −1, 4).
                               4



2.D -      Matrice de passage, changement de base, matrices semblables
      Soient B, B 0 deux bases d’un K-espace vectoriel de dimension finie n ∈ N.
      On note PB→B0 la matrice de passage de B à B 0 .
      On rappelle qu’il s’agit de la matrice M atB (B 0 ), des coordonnées de la base B 0 dans la base B.
                                                −1
      On rappelle que PB→B0 ∈ GLn (R) et PB→B        0 = PB0 →B .


    Théorème 80: Formules de passage
      On note P = PB→B0 .
      Soit f ∈ L (E).
          — Soit x ∈ E. On note X = M atB (x) et X 0 = M atB0 (x0 ).
             Alors X = P X 0 ⇐⇒ X 0 = P −1 X.
          — On note M = M atB (f ) et M 0 = M atB0 (f ).
             Alors M = P M 0 P −1 ⇐⇒ M 0 = P −1 M P .

     Exemple

     On reprend l’endomorphisme f ∈ L (R3 ) définie par f (x, y, z) = (x + z, −2x + y + z, 2y + 3z).
     On note B = ((1, 0, 0), (0, 1, 0), (0, 0, 1)) et B 0 = ((1, 0, 0), (1, 1, 0), (1, 1, 1)).
                                                                                              −1         
                                            1 1 1                                         1 1 1        1 −1 0
                                                                          −1           0 1 1  =  0 1 −1 .
     Matrices de passage : PB→B0 =  0 1 1  ; PB0 →B = PB→B                    0 =


                                         0 0 1                                         0 0 1       0 0  1
                              1 0 1                                          3      2      2
     M = M atB (f ) =  −2 1 1  et M 0 = M atB0 (f ) =  −2 −3 −5  .
                              0 2 3                                          0      2      5
     On vérifie par le calcul
                                                                                                
                               1 1 1              3     2     2          1 −1 0                  1 0 1
             P M 0 P −1 =  0 1 1   −2 −3 −5   0 1 −1  =  −2 1 1  = M.
                               0 0 1              0     2     5          0 0          1          0 2 3

    Définition 81
      Deux matrices M, M 0 sont dites semblables s’il existe P ∈ GLn (K) telle que M 0 = P −1 M P .

    Proposition 82
      Si M et M 0 sont semblables alors : Tr(M ) = Tr(M 0 ) et rg(M ) = rg(M 0 ).

    Définition 83
         — On appelle trace d’un endomorphisme f ∈ L (E), la trace de la matrice M atB de f dans n’importe quelle
           base B de E. On note Tr(f ).
         — On appelle rang d’un endomorphisme f ∈ L (E), le rang de la matrice M atB de f dans n’importe quelle
           base B de E. On note rg(f ).



Lycée Jules Dumont d’Urville - PT                  Compléments d’Algèbre                                            20

## L3 p. 25
3     Sous-espaces stables


    Exercice 99
     Déterminer la trace et le rang des endomorphismes remarquables étudiés dans les précédents paragraphes : homo-
     thétie, projecteur, symétrie.
     Préciser s’il s’agit d’automorphismes.


      Solution.
         Homothétie.
         ∗ Si λ = 0, l’homothétie f = 0idE est l’endomorphisme nul, de trace et de rang nuls.
         ∗ Si λ 6= 0, l’homothétie admet pour matrice dans toute base B de E, M atB (f ) = λIn .
         λIn est de rang n et de trace λn.
         Si λ 6= 0, f = λidE est un automorphisme car M atB (λIn ) est inversible (d’inverse λ1 In ).
         Projecteur
         La matrice de p dans une base adaptée B à E = F ⊕ G B = (e1 , . . . , ed , ed+1 , . . . , en ) est
                                                                       | {z } |           {z        }
                                                                                  Im(p)              ker(p)
                                                p(e1 )                 p(ed ) p(ed+1 )              p(en )
                                                                                                                
                                         e1       1
                                                             ..                                                 
                                                                  .                                             
                                                                                                                
                                         ed                             1                                       
                             M atB (p) =                                                                        
                                         ed+1 
                                                                                0                               
                                                                                                                 
                                                                                         ..                     
                                                                                              .                 
                                         en                                                            0
         On obtient rg(p) = Tr(p) = d = dim F .
         p ∈ L est un automorphisme si et seulement M atB (p) ∈ GLn (K) donc si et seulement si d = n.
         Le seul projecteur bijectif est donc l’identité (F = E, G = {0E }).
         Symétrie
         La matrice de s dans une base adaptée B à E = F ⊕ G B = (e1 , . . . , ed , ep+1 , . . . , en ) est
                                                                        | {z } |          {z        }
                                                                                ker(s−idE )        ker(s+idE )
                                                     p(e1 )            p(ed ) p(ed+1 )              p(en )
                                                                                                                
                                            e1         1
                                                             ..                                                 
                                                                  .                                             
                                                                                                                
                                         ed                            1                                        
                             M atB (s) =                                                                        
                                         ed+1 
                                                                               −1                               
                                                                                                                 
                                                                                         ..                     
                                                                                              .                 
                                         en                                                          −1
         On obtient rg(s) = n
         s est donc un automorphisme : la bijection réciproque est s lui-même car s ◦ s = idE .
         On a Tr(s) = Tr(M atB (s)) = d − (n − d) = 2d − n.


3-        Sous-espaces stables

    Définition 100
      On dit qu’un sous-espace vectoriel F ⊂ E est stable par un endomorphisme f ∈ L (E) si f (F ) ⊂ F :

                                                        ∀x ∈ F, f (x) ∈ F.




Lycée Jules Dumont d’Urville - PT                    Compléments d’Algèbre                                            24

## L4 p. 19
Maths en PT*                                                                           Année 2026 - 2027



Définition 18. A, B ∈ Mn (K) sont semblables ssi il existe P ∈ GLn (K) telle que B = P −1 AP .



Remarque : 2 matrices semblables représentent un même endomorphisme dans 2 bases différentes.


Exercice 18. Montrer que les matrices A et B sont semblables si :
                                                                            
                                                        1 1                2 0
   a) A = diag(1, 2, 3) et B = diag(3, 1, 2) ; b) A =             et B =         .
                                                        1 1                0 0



                                                                                 n
                                                                                 X
Définition 19. La trace de A = (ai,j )1≤i≤n ∈ Mn (K) est définie par tr(A) =         ai,i .
                                       1≤j≤n
                                                                                 i=1




Propriété 24. (de la trace) Soient A, B ∈ Mn (K) et λ ∈ K. Alors on a :

    1. tr(A + λB) = tr(A) + λtr(B), tr(AB) = tr(BA) et tr(AT ) = tr(A) ;

    2. si A et B sont semblables alors rg(A) = rg(B) et tr(A) = tr(B) (réciproque fausse).




Application : (noyau de la trace, à savoir)


    tr : A 7−→ tr(A) est une forme linéaire sur Mn (K), son noyau est un hyperplan de Mn (K)
    d’équation a11 + a22 + · · · + ann = 0 et dim(Ker(tr)) = n2 − 1.



Exercice 19. Montrer que A et B ne sont pas semblables si :
                                                                  
             1 1              0 0                   1 0              0 0
   a) A =            et B =          ;    b) A =            et B =        .
             1 1              0 3                   1 1              0 2




Définition 20. La trace de f ∈ L (E) est définie par tr(f ) = tr(A),

    où A est la matrice de f dans une base quelconque de E.




Lycée Jean Perrin                             Page 19/22                                       Marseille

## L4 p. 21
[FIGURE p.21 : projection sur F parallèlement à G]
Maths en PT*                                                                                   Année 2026 - 2027



Définition 23. Si E = F ⊕ G alors tout vecteur u de E s’écrit de manière unique :
                                     u = u1 + u2 avec u1 ∈ F et u2 ∈ G.

                                                                                 E −→ E
    On appelle projecteur sur F parallèlement à G l’application p :                     .
                                                                                 u 7−→ u1




   Remarque : Soit p le projecteur sur F parallèlement à G.
   1. ∀u ∈ E, u ∈ F ⇐⇒ p(u) = u ⇐⇒ u − p(u) = 0E ;
   2. ∀u ∈ E, u ∈ G ⇐⇒ p(u) = 0E ;
   3. idE − p est le projecteur sur G parallèlement à F .




Théorème 26. (caractérisation des projecteurs) Soit une application p : E −→ E.

    1. p est un projecteur ssi p ∈ L (E) et p ◦ p = p.

    2. Dans ce cas, E = Im(p) ⊕ Ker(p), Im(p) = Ker(idE − p) et
        p est le projecteur sur F = Im(p) parallèlement à G = Ker(p).




Application : (matrice d’un projecteur dans une base adaptée, à savoir)


    si B = (e1 , . . . , ek , ek+1 , . . . , en ) est une base adaptée à E = Im(p) ⊕ Ker(p) alors on a :

                      MatB (p) = diag(1, . . . , 1, 0, . . . , 0),   rg(p) = k et tr(p) = k.
                                      | {z } | {z }
                                             k coef.   n−k coef.




Exercice 22. Expliciter le projecteur p de R2 sur D1 = Vect((2, 1)) parallèlement à D2 = Vect((−1, 1)).




Définition 24. Si E = F ⊕ G alors tout vecteur u de E s’écrit de manière unique :
                                     u = u1 + u2 avec u1 ∈ F et u2 ∈ G.

                                                                                         E −→     E
    On appelle symétrie par rapport à F parallèlement à G l’application s :                        .
                                                                                         u 7−→ u1 − u2




Lycée Jean Perrin                                     Page 21/22                                        Marseille

## L4 p. 22
[FIGURE p.22 : symétrie par rapport à F parallèlement à G]
Maths en PT*                                                                                Année 2026 - 2027




   Remarque : Soit s la symétrie p/r à F parallèlement à G.
   1. ∀u ∈ E, u ∈ F ⇐⇒ s(u) = u ⇐⇒ u − s(u) = 0E ;
   2. ∀u ∈ E, u ∈ G ⇐⇒ s(u) = −u ⇐⇒ u + s(u) = 0E ;
   3. −s est la symétrie par rapport à G parallèlement à F ;
   4. p = 21 (s + idE ) est le projecteur sur F parallèlement à G.




Théorème 27. (caractérisation des symétries) Soit une application s : E −→ E.

    1. s est une symétrie ssi s ∈ L (E) et s ◦ s = idE .

    2. Dans ce cas, E = Ker(idE − s) ⊕ Ker(idE + s) et s est la symétrie
        par rapport à F = Ker(idE − s) parallèlement à G = Ker(idE + s).




Application : (matrice d’une symétrie dans une base adaptée, à savoir)


    si B = (e1 , . . . , ek , ek+1 , . . . , en ) est une base adaptée à E = Ker(idE − s) ⊕ Ker(idE + s),

                MatB (s) = diag(1, . . . , 1, −1, . . . , −1),   rg(s) = n et tr(s) = 2k − n.
                                | {z } | {z }
                                     k coef.    n−k coef.




                                      R3       −→                           R3
Exercice 23. Montrer que f :
                                   (x, y, z) 7−→ (−x − 2y − 2z, 2x + 3y + 2z, −2x − 2y − z)
est une symétrie de R3 . Déterminer ses espaces caractéristiques et sa matrice dans une base adaptée.



Application : (matrices symétriques et antisymétriques, à savoir)


    Soit Sn (K) = {M ∈ Mn (K) / M T = M } et An (K) = {M ∈ Mn (K) / M T = −M }.

    Alors Sn (K) et An (K) sont des s.e.v. de Mn (K) et Mn (K) = Sn (K) ⊕ An (K).

    De plus, M ∈ Mn (K) 7−→ M T est la symétrie par rapport à Sn (K) parallèlement à An (K).




Lycée Jean Perrin                                 Page 22/22                                          Marseille

## L5 p. 5
définie par un système d'équations du type
$$\begin{cases}ax+by+cz=0\\ \alpha x+\beta y+\gamma z=0\end{cases}$$
où $(a,b,c)$ et $(\alpha,\beta,\gamma)$ sont des éléments de $\mathbb K^3$ non proportionnels.

## Sous-espace stable

**Définition :** Soit $g$ un endomorphisme de $E$, et $F$ un sous-espace vectoriel de $E$. On dit que $F$ est **stable** par $g$ si pour tout vecteur $x$ de $F$, le vecteur $g(x)$ appartient à $F$.

**Commentaire** — Le sous-espace vectoriel $F$ est stable par $g$ si et seulement si $g(F)\subset F$.

**Proposition 1.11** — Soit $g$ un endomorphisme de $E$, $F$ un sous-espace vectoriel de $E$ et $(e_1,\dots,e_p)$ une base de $F$. Les propositions suivantes sont équivalentes :
(i) $F$ est stable par $g$ ;
(ii) pour tout $i\in[\![1,p]\!]$, $g(e_i)\in F$.

**Définition :** Soit $g$ un endomorphisme de $E$, et $F$ un sous-espace vectoriel de $E$ stable $g$. L'application
$$f:\ F\longrightarrow F,\quad x\longmapsto g(x)$$
est **l'endomorphisme induit par $g$ sur $F$**.

**Commentaire** — Puisque $F$ est stable par $g$, l'application $f$ est bien à valeurs dans $F$, elle est linéaire car $g$ l'est : c'est un endomorphisme de $F$ et on a :
$$\ker(f)=\ker(g)\cap F\quad\text{et}\quad\operatorname{Im}(f)=g(F).$$

**Théorème 1.12** (caractérisation matricielle) — Soit $E$ un $\mathbb K$-espace vectoriel de dimension $n$, $F$ un sous-espace vectoriel de dimension $p$ et $g$ un endomorphisme de $E$. Les propositions suivantes sont équivalentes :
(i) $F$ est stable par $g$ ;
(ii) pour tout supplémentaire $G$ de $F$ dans $E$, la matrice de $g$ dans toute base $\mathscr B$ adaptée à la décomposition $E=F\oplus G$ est de la forme :
$$\operatorname{Mat}_{\mathscr B}(g)=\begin{pmatrix}A&B\\0&C\end{pmatrix}$$
où $A\in\mathscr M_p(\mathbb K)$, $B\in\mathscr M_{p,n-p}(\mathbb K)$ et $C\in\mathscr M_{n-p}(\mathbb K)$.

**Commentaire** — Un telle base $\mathscr B$ s'obtient par concaténation d'une base $\mathscr C$ de $F$ et d'une base de $G$. La matrice $A$ est la matrice dans la base $\mathscr C$ de l'endomorphisme induit par $g$ sur $F$.

## Trace d'une matrice carrée, d'un endomorphisme

**Définition :** On appelle **trace** d'une matrice $A$ de $\mathscr M_n(\mathbb K)$ la somme des coefficients diagonaux de cette matrice. Elle est notée $\operatorname{Tr}(A)$.

## L5 p. 6
**Proposition 1.13** — L'application trace définie par
$$\operatorname{Tr}:\ \mathscr M_n(\mathbb K)\longrightarrow\mathbb K,\quad A\longmapsto\operatorname{Tr}(A)$$
est linéaire.

**Proposition 1.14** — Soit $n$ et $p$ deux entiers non nuls et soit $A\in\mathscr M_{n,p}(\mathbb K)$, $B\in\mathscr M_{p,n}(\mathbb K)$. On a :
$$\operatorname{Tr}(AB)=\operatorname{Tr}(BA)$$

**Corollaire 1.15** — Deux matrices semblables de $\mathscr M_n(\mathbb K)$ ont même trace.

**Définition :** Soit $E$ un $\mathbb K$-espace vectoriel de dimension finie et soit $g$ un endomorphisme de $E$. On appelle **trace** de $g$ la trace d'une matrice représentant $g$ dans une base de $E$. On la note $\operatorname{Tr}(g)$.

**Commentaire** — Deux matrices semblables ayant même trace, la définition précédente est bien cohérente. En effet, le choix d'une base de $E$ n'intervient pas dans la valeur de la trace de l'endomorphisme $g$.

## L5 p. 10
## Comment montrer que $F$ est stable par $u$

**Méthode 1.5** —
- On montre que l'image par u d'un vecteur quelconque de F est encore un vecteur de F.
- Si on sait que $F=\operatorname{Vect}(f_1,\dots,f_n)$, il suffit de montrer que pour tout $i\in[\![1,n]\!]$, $u(f_i)$ est un vecteur de F.

**Mise en œuvre : exercice 1.21, exercice 1.22 et exercice 1.23.**

**Exemple 1.5** — Soit $n\in\mathbb N^*$. Montrer que $\mathbb R_n[X]$ est stable par l'application linéaire $\Delta$ définie sur $\mathbb R[X]$ par :
$$\forall P\in\mathbb R[X],\quad\Delta(P)=(X^2+1)P'-nXP.$$
Puisque $(1,X,\dots,X^n)$ est une base de $\mathbb R_n[X]$, pour justifier que $\mathbb R_n[X]$ est stable par $\Delta$ il suffit de vérifier que, pour tout entier $k\in[\![0,n]\!]$, on a : $\Delta(X^k)\in\mathbb R_n[X]$.
Soit $k\in[\![0,n]\!]$ on a :
$$\Delta(X^k)=(k-n)X^{k+1}+kX^{k-1}.$$
- Si $k<n$, on a $\deg(\Delta(X^k))=k+1\le n$ et par conséquent $\Delta(X^k)\in\mathbb R_n[X]$.
- Pour $k=n$, on a $\Delta(X^n)=nX^{n-1}\in\mathbb R_n[X]$.
Finalement $\mathbb R_n[X]$ est stable par $\Delta$.

## Comment calculer la trace d'un endomorphisme $f$ de $E$

**Méthode 1.6** — On choisit une base $\mathscr B=(e_1,\dots,e_n)$ de E, la trace de f est la trace de la matrice $\operatorname{Mat}_{\mathscr B}(f)$. Deux possibilités :
- on détermine $\operatorname{Mat}_{\mathscr B}(f)$ entièrement, puis on calcule sa trace ;
- on détermine uniquement les coefficients diagonaux de $\operatorname{Mat}_{\mathscr B}(f)$, c'est-à-dire pour tout $i\in[\![1,n]\!]$, la coordonnée de $f(e_i)$ selon $e_i$.
La trace de f est alors la somme des coefficients diagonaux ainsi obtenus.

**Mise en œuvre : exercice 1.24 et exercice 1.26.**

**Exemple 1.6** — Soit $n\in\mathbb N^*$ et f l'endomorphisme de $\mathbb R_n[X]$ défini par :
$$\forall P\in\mathbb R_n[X],\quad f(P)=P'.$$
Déterminer la trace de f.

On note $\mathscr B=(1,X,\dots,X^n)$ la base canonique de $\mathbb R_n[X]$. On a :
$$f(1)=0\quad\text{et}\quad\forall k\in[\![1,n]\!],\quad f(X^k)=kX^{k-1}.$$
Pour tout $k\in[\![0,n]\!]$, la coordonnée de $f(X^k)$ selon $X^k$ est nulle. Les coefficients diagonaux de la matrice $\operatorname{Mat}_{\mathscr B}(f)$ sont tous nuls et par conséquent
$$\operatorname{Tr}(f)=0.$$
