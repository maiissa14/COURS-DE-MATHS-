# Partie V : lignes du tableau

| R261 | Sous-espace vectoriel stable par un endomorphisme | définition | L2:p2,L3:p25,L4:p20,L5:p5 | V.A.1 | mixte ; f(F) ⊂ F, équivalent à : pour tout x ∈ F, f(x) ∈ F |  |
| R262 | E est toujours stable | remarque | L2:p2 | V.A.1 | garder L2 |  |
| R263 | Stabilité vérifiée sur une base de F | propriété | L4:p20,L5:p5 | V.A.1 | mixte |  |
| R264 | Méthode : montrer qu'un sous-espace vectoriel est stable | méthode | L2:p2,L5:p10 | V.A.1 | mixte ; L2 : vecteur quelconque ; L5 ajoute le cas F = Vect(...) |  |
| R265 | 𝕂_n[X] stable par P ↦ (X² − 1)P' − (nX − 1)P (1.1.1) | exemple | L2:p2,L2:p6 | V.A.1 | garder L2, corrigé p. 6 |  |
| R266 | ℝ_n[X] stable par P ↦ (X² + 1)P' − nXP | exemple | L5:p10 | V.A.1 | garder L5, corrigé |  |
| R267 | Vect(e_1,e_2) et Vect(e_3) stables par (x−y, x+y, 2z) | exemple | L3:p26 | V.A.1 | garder L3, corrigé |  |
| R268 | Si F est stable, x ↦ f(x) de F dans F est un endomorphisme de F | propriété | L2:p2,L3:p26,L4:p20 | V.A.2 | mixte ; preuve L2 p2 (Annexe A) |  |
| R269 | Endomorphisme induit | définition | L2:p2,L3:p26,L4:p20,L5:p5 | V.A.2 | mixte ; notation f_F (D4) |  |
| R270 | L'endomorphisme induit n'est défini que sur F | remarque | L2:p2 | V.A.2 | garder L2 |  |
| R271 | Ne pas confondre endomorphisme induit et restriction | mise en garde | L2:p2 | V.A.2 | garder L2 |  |
| R272 | Noyau et image de l'endomorphisme induit | propriété | L5:p5 | V.A.2 | garder L5 |  |
| R273 | P ↦ X²P' − (2X+1)P : sous-espace stable, automorphisme induit (exercice 20) | exemple | L4:p20 | V.A.2 | garder L4 ; sans correction |  |
| R274 | Caractérisation matricielle de la stabilité (triangulaire supérieure par blocs) | théorème | L2:p3,L3:p26-27,L4:p20,L5:p5 | V.B.1 | mixte ; L2 et L5 : équivalence ; L3 et L4 : sens direct ; explications L2 p3 à garder |  |
| R275 | Explications : lecture des coefficients nuls de la matrice | preuve | L2:p3 | V.B.1 | garder L2 (Annexe A, preuve du théorème précédent) |  |
| R276 | Le bloc A est la matrice de l'endomorphisme induit | propriété | L3:p26-27,L4:p20,L5:p5 | V.B.1 | mixte |  |
| R277 | Matrice par blocs, triangulaire supérieure par blocs | définition | L2:p3 | V.B.1 | garder L2 |  |
| R278 | Matrice de l'endomorphisme induit par (x−y, x+y, 2z), base complétée | exemple | L3:p26 | V.B.1 | garder L3, corrigé ; ERREURS E28 et E29 |  |
| R279 | Deux supplémentaires stables : matrice diagonale par blocs | propriété | L3:p27,L4:p20 | V.B.2 | mixte |  |
| R280 | Décomposition E = F_1 ⊕ … ⊕ F_m stable : matrice diagonale par blocs | théorème | L2:p3 | V.B.2 | garder L2 |  |
| R281 | Deux sous-espaces stables dans ℝ^4 ; lecture sur une matrice 5×5 (exercice 102) | exemple | L3:p27 | V.B.2 | garder L3 ; sans correction ; ERREUR E30 |  |
| R282 | Sous-espaces de ℝ^3 stables par deux matrices (exercice 21) | exemple | L4:p20 | V.B.2 | garder L4 ; sans correction |  |

# Passages sources

## L2 p. 2
Chapitre 4        COMPLÉMENTS D'ALGÈBRE LINÉAIRE − Partie 2

Dans ce chapitre, K désigne le corps ℝ ou ℂ et E est un K-espace vectoriel.

1. Sous-espaces vectoriels stables par un endomorphisme
       1. 1. Définition
Définition : Stabilité d'un sous-espace vectoriel par un endomorphisme
Soit E un K-espace vectoriel et F un sous-espace vectoriel de E. Soit u un endomorphisme de E.
On dit que F est stable par u si u(F)  F.

Remarque : De façon évidente, si u est un endomorphisme de E, alors E est stable par u. Donc cela n'a pas d'intérêt de
parler de la stabilité de E. Ce qui fait que quand on parle de stabilité, c'est d'un sous-espace vectoriel de E.

Conséquence immédiate
Soit E un K-espace vectoriel et F un sous-espace vectoriel de E. Soit u un endomorphisme de E.
F est stable par u si et seulement si  x  F, u(x)  F.

Méthode
Pour démontrer qu'un sous-espace vectoriel F d'un K-espace vectoriel E est stable par un endomorphisme u de E, on
prend un vecteur x  F. On démontre que u(x)  F.

Exemple 1.1.1. : Soit n  ℕ. Soit u : K[X] → K[X] : P  (X 2 − 1)P ʼ − (nX − 1)P. Montrer que Kn[X] est stable par u.

Propriété
Soit E un K-espace vectoriel et F un sous-espace vectoriel de E. Soit u un endomorphisme de E.
Supposons que F est stable par u.
Soit uF, l'application F dans F associant à tout vecteur x  F la valeur u(x).
Alors uF est un endomorphisme de F.

Remarque : L'endomorphisme uF est définie ainsi uF : F → F : x  u(x).
Ainsi,  x  F, uF(x) = u(x).
L'endomorphisme uF n'est pas défini pour des vecteurs qui ne sont pas dans F.

Démonstration
       Soit E un K-espace vectoriel et F un sous-espace vectoriel de E. Soit u un endomorphisme de E.
       Supposons que F est stable par u.

Soit $u_F : F\to F : x\to u(x)$
$u_F$ est bien définie. En effet les images des vecteurs de F sont bien dans F car F est stable par u
Comme $\forall x\in F,\ u_F(x)=u(x)$, alors la linéarité de u entraîne celle de $u_F$ ❑

Définition : Endomorphisme induit par la stabilité d'un sous-espace vectoriel par un autre endomorphisme
Soit E un K-espace vectoriel et F un sous-espace vectoriel de E. Soit u un endomorphisme de E.
Si F est stable par u, alors on appelle endomorphisme induit par u sur F l'endomorphisme uF de F associant à tout
vecteur x  F la valeur u(x).

Remarque : • Ce qui est important ici, c'est la stabilité de F par u.
• Il ne faut pas confondre avec la restriction de u à F, qui est une application linéaire de F dans E, notée u|F.
L'application linéaire u|F est définie ainsi u|F : F → E : x  u(x).
Ainsi,  x  F, u|F(x) = u(x).
L'application linéaire u|F n'est pas défini pour des vecteurs qui ne sont pas dans F.




                                                                                                                         1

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

## L3 p. 26
3    Sous-espaces stables


     Exemple

     Soit f ∈ L (R3 ) définie par f (x, y, z) = (x − y, x + y, 2z).
     On note B = (e1 , e2 , e3 ) la base canonique de R3 et F = Vect(e1 , e2 ).
     Alors F est stable par f .
     En effet, soit x ∈ F : ∃(a, b) ∈ R2 , x = ae1 + be2 = (a, b, 0).
     Alors, f (x) = f (a, b, 0) = (a − b, a + b, 0) = (a − b)(1, 0, 0) + (a + b)(0, 1, 0) = (a − b)e1 + (a + b)e2 ∈ F.
     De même G = Vect(e3 ) est stable par f .

    Définition 101: endomorphisme induit
      Soit E un espace vectoriel, f ∈ L (E) un endomorphisme de E et F un sous-espace stable par f .
      Pour tout x ∈ F, f (x) ∈ F donc l’application restreinte f|F : F → F ⊂ E est :
           — définie sur F ,
           — linéaire,
           — à valeurs dans F .
      Il s’agit donc d’une endomorphisme de F appelé endomorphisme induit par f sur F .

     Exemple : endomorphisme induit et matrice

     On reprend l’application f ∈ L (R3 ) définie par f (x, y, z) = (x − y, x + y, 2z).
     On note B = (e1 , e2 , e3 ) la base canonique de R3 .
     F = Vect(e1 , e2 ) est stable par f . On peut donc considérer l’endomorphisme induit f|F : F → F défini pour tout
     x = ae1 + be2 = (a, b, 0) ∈ F par

                            f|F (x) = f|F (a, b, 0) = f (a, b, 0) = (a − b, a + b, 0) = ae1 + be2 ∈ F.

     BF = (e1 , e2 ) est une base de F .
     La matrice M atBF (f|F ) ∈ M2 (R) est égale à :

                                                                     f (e1 ) f (e2 )
                                                                                    
                                                           e            1     −1
                                               M at(f|F ) = 1
                                                           e2           1       1
     On complète BF en une base B 0 = (e1 , e2 , ε3 ) de R3 avec Vect(ε3 ) un supplémentaire quelconque de F dans
     R3 .
     On obtient sans calcul que dans la base adaptée à R3 = F ⊕ Vect(ε3 ) :

                                               f (e1 ) f (e2 ) f (ε3 )                                       
                                                                                                        ∗
                                       e1         1     −1        ∗                     M at(f|F )           
                         M atB0 (f ) = e2        1       1       ∗ =         
                                                                               
                                                                                                              
                                                                                                              
                                       ε3         0       0       ∗
                                                                                   0                  0   ∗

     Cette forme est intéressante et suffira parfois.
     En revanche, il est simple et plus intéressant ici de compléter BF en la base canonique (e1 , e2 , e3 ) car on fait alors
     apparaitre un supplémentaire stable par f : G = Vect(e3 ).
     Dans la base B(e1 , e2 , e3 ) adaptée à R3 + F ⊕ Vect(e3 ) on a
                                                                               
                                                                       1 −1 0
                                             M atB (e1 , e2 , e3 ) =  1 1 0  .
                                                                       0 0 2

     Plus généralement, supposons que F ⊂ E est stable par f .
     On note BF = (e1 , . . . , ep ) une base de F .
     Si E est de dimension finie, on complète BF en une base B = (e1 , . . . , ep , ep+1 , . . . , en ) de E.


Lycée Jules Dumont d’Urville - PT                    Compléments d’Algèbre                                                       25

## L3 p. 27
4    Hyperplans en dimension finie


     On obtient un supplémentaire G = Vect(ep+1 , . . . , en ) de F dans E.
     La matrice de f dans B = BF ∪ BG s’écrit alors dans cette base adaptée :

                                                  f (e1 )          ...  f (ep ) f (ep+1 ) . . .          f (en )
                                                                                                                
                                        e1                                          ∗     ...               ∗
                                        ..                                         ..                      .. 
                                         .
                                                            M at(f|F )              .                       .  
                                     ep                                            ∗     ...               ∗ 
                        M atB (f ) =                                                                            
                                     ep+1 
                                                                                   ∗     ...               ∗   
                                     ..                                             ..                      .. 
                                      .                      0    n−p,p              .                       . 
                                     en                                                   ∗       ...       ∗
     On suppose de plus que le supplémentaire G de F dans E construit est stable par f .
     On obtient dans une base adaptée B = BF ∪ BG :

                                             f (e1 )         ...           f (ep ) f (ep+1 )      ...       f (en )
                                                                                                                     
                                   e1
                                   ..                                                                                
                                    . 
                                                      M at(f|F )                               0p,n−p                
                                                                                                                      
                                 ep                                                                                  
                    M atB (f ) =                                                                                     
                                 ep+1 
                                      
                                                                                                                      
                                                                                                                      
                                 ..                                                                                  
                                  .                        0n−p,p                             M at(f|G )             
                                  en

    Exercice 102
          1. On considère l’endomorphisme f ∈ L (R4 ) définie par f (x, y, z, t) = (x − y, x + y, z + t, z − t).
             Déterminer deux sous-espaces F, G stables par f et supplémentaires dans E.
             Construire la matrice de f dans une base adaptée à E = F ⊕ G.
          2. On considère l’endomorphisme f ∈ R4 [X] de matrice dans la base canonique de R4 [X] :
                                                                           
                                                      1 1 0 0 0
                                                    1 −1 0 0 0 
                                                                           
                                             M =   0 0 2 0 0 .
                                                                            
                                                    0 0 0 1 2 
                                                      0 0 0 −1 1

             Déterminer tous les sous-espaces stables par f que l’on peut lire sur sa matrice.



4-        Hyperplans en dimension finie

    Définition 103: hyperplan
      Soit E un K-espace vectoriel de dimension finie.
      On dit que H est un hyperplan de E si H est un sous-espace vectoriel de E admettant une droite vectorielle
      comme supplémentaire :
                                              ∃u 6= 0E , E = H ⊕ Vect(u).


    Théorème 104: caractérisation d’un hyperplan (dimension)
      Soit E un K-espace vectoriel de dimension finie n.
      Alors H est un hyperplan si et seulement si dim H = n − 1.




Lycée Jules Dumont d’Urville - PT                      Compléments d’Algèbre                                              26

## L4 p. 20
Maths en PT*                                                                              Année 2026 - 2027


2.5    Endomorphismes particuliers

Dans toute cette section, f est un endomorphisme de E, et F et G sont des s.e.v. de E.



Définition 21. On dit que F est stable par f ssi f (F ) ⊂ F           (c.à.d. ∀x ∈ F , f (x) ∈ F ).



Remarque : Si B1 = (e1 , . . . , ep ) est une base de F , alors on a : f (F ) ⊂ F ssi ∀i ∈ 1, p , f (ei ) ∈ F .
                                                                                           




Théorème 25. (et définition)

      Si F est stable par f alors l’application fF : x ∈ F 7−→ f (x) est linéaire et à valeurs dans F .

      Autrement dit, fF est un endomorphisme de F , appelé endomorphisme induit par f sur F .




Exercice 20. Pour P ∈ R[X], on pose f (P ) = X 2 P ′ − (2X + 1)P .

      1. Montrer que f est un endomorphisme de R[X].

      2. Montrer qu’il existe un unique n0 ∈ N tel que Rn0 [X] est stable par f .

      3. Montrer que l’endomorphisme induit, noté fn0 , est un automorphisme de Rn0 [X].



Propriété 25. (en dimension finie) Soit B = (B1 , B2 ) une base adaptée à E = F ⊕ G.

                                                         
                                                  A B
      1. Si F est stable par f alors MatB (f ) =            , où A = MatB1 (fF ) ;
                                                   0 D
                                                                  
                                                          A 0
      2. Si F et G sont stables par f alors MatB (f ) =              , où D = MatB2 (fG ).
                                                           0 D




Exercice 21. Donner des s.e.v. de R3 stables par l’endomorphisme canoniquement associé à A :
                                                                       
                               3 0      0                      3 0     0
                   a) A =  0 −1 4  ;                b) A =  0 −1 0 .
                               0 3 −1                          0 0 −1



Définition 22. On appelle homothétie de E de rapport λ ∈ K l’endomorphisme hλ = λidE .



Remarque : Si λ ̸= 0 alors hλ ∈ GL(E) et h−1
                                          λ = h1/λ . Dans toute base B de E, MatB (hλ ) = λIp .




Lycée Jean Perrin                               Page 20/22                                          Marseille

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
