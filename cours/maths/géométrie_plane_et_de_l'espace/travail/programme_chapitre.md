# Programme du chapitre (PTSI)

Recopié tel quel de `sources/maths/programme_1.md`.

```text
Géométrie du plan et de l’espace
À l’issue de la terminale, les étudiants connaissent le plan géométrique euclidien et l’espace géométrique euclidien de
                                                                                                  °!
dimension 3 en tant qu’ensembles de points, la façon d’associer à deux points A et B le vecteur AB , ainsi que les propriétés
                                                                                            °!
opératoires usuelles. À ce titre, on pourra utiliser la notation B = A + ~u , équivalente à AB = ~
                                                                                                 u.
Cette section permet d’illustrer géométriquement la théorie des systèmes linéaires et de renforcer l’intuition géométrique
en lien avec l’étude des espaces vectoriels abstraits. Il convient d’avoir recours à de nombreuses figures en dimension 2 et
en dimension 3.

A - Géométrie du plan

                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Modes de repérage

Coordonnées cartésiennes. Coordonnées polaires d’un
point du plan supposé muni d’un repère orthonormé (ou
orthonormal).

b) Produit scalaire

Norme euclidienne dans R2 .                                        Interprétation de la norme en termes de distance.
Définition géométrique du produit scalaire : si ~
                                                u et ~
                                                     v sont        Interprétation en termes de projection orthogonale.
non nuls, alors                     °     ¢
                 u ·~
                 ~  v = k~
                         u kk~
                             v k cos ~
                                     u ,~
                                        v
et ~
   u ·~
      v = 0 sinon.
Bilinéarité, symétrie.                                             La démonstration n’est pas exigible.


© Ministère de l’Enseignement supérieur, de la Recherche et de l’Innovation, 2021                            Mathématiques PTSI
http://www.enseignementsup-recherche.gouv.fr                                                                              18/31

<!-- p. 20 -->
C ONTENUS                                               C APACITÉS & C OMMENTAIRES
Expression dans une base orthonormée.
Identité remarquable k~      v k2 = k~
                          u +~       u k2 + k~
                                             v k2 + 2~
                                                     u ·~
                                                        v.               Formule de polarisation associée.
Caractérisation de l’orthogonalité de deux vecteurs.

c) Produit mixte dans le plan orienté

Définition géométrique : si ~    u et ~v sont
                                          ° non ¢ nuls, alors            Interprétation en terme d’aire orientée d’un parallélo-
                   [~
                    u ,~
                       v ] = k~
                              u kk~
                                  v k sin ~u ,~
                                              v                          gramme.
et [~
    u ,~
       v ] = 0 sinon.                                                    La notion d’orientation du plan est admise.
Bilinéarité, antisymétrie.                                               La démonstration n’est pas exigible.
Expression dans une base orthonormée directe.
Caractérisation de la colinéarité de deux vecteurs.

d) Droites

Paramétrage et équation cartésienne d’une droite défi-                   Notation A + Vect(~u ).
                                                                                                      °°!                 °°!
nie par un point et un vecteur directeur, par deux points                Lignes de niveau de M 7! ~u . AM et de M 7! [~
                                                                                                                      u , AM ].
distincts, par un point et un vecteur normal.                            Application à des problèmes de régionnement du plan.
Projeté orthogonal d’un point sur une droite.                            Application à des calculs de distances.

e) Cercles

Équation cartésienne et paramétrage d’un cercle en re-                   Caractérisation du cercle de diamètre [AB ] par l’équation
                                                                         °°! °°!
père orthonormé.                                                         M A · M B = 0.
                                                                         Exemples de problèmes d’intersection.



B- Géométrie de l’espace

                              C ONTENUS                                               C APACITÉS & COMMENTAIRES

a) Modes de repérage

Coordonnées cartésiennes. Coordonnées cylindriques.

b) Produit scalaire

Norme euclidienne dans R3 .
Définition géométrique du produit scalaire.
Bilinéarité, symétrie, expression dans une base orthonor-                Les démonstrations sont hors programme.
mée.

c) Produit vectoriel dans l’espace orienté

Définition géométrique du produit vectoriel de deux vec-                 Notation ~u ^~v.
teurs : si ~
           u et ~
                v sont non colinéaires, alors le produit vecto-          La notion d’orientation de l’espace, reposant sur les
riel de ~
        u et ~
             v est le vecteur ~n orthogonal au plan Vect(~     u ,~
                                                                  v ),   conventions physiques usuelles, est admise.
de norme k~   u kk~
                  v k| sin(~
                           u ,~
                              v )|, tel que (~
                                             u ,~
                                                v ,~
                                                   n ) soit une base     Interprétation de k~
                                                                                            u ^~
                                                                                               v k comme aire du parallélogramme
directe ; sinon le produit vectoriel est le vecteur nul.                 construit sur ~
                                                                                       u et ~
                                                                                            v.
Bilinéarité, antisymétrie, expression dans une base ortho-               Les démonstrations sont hors programme.
normée directe.
Condition de colinéarité de deux vecteurs.

d) Produit mixte dans l’espace orienté

Définition du produit mixte de trois vecteurs :                          Interprétation de [~
                                                                                            u ,~
                                                                                               v, w
                                                                                                  ~ ] comme volume orienté du pa-
                 [~
                  u ,~
                     v, w
                        ~ ] = (~
                               u ^~
                                  v) · w
                                       ~.                                rallélépipède construit sur les vecteurs ~
                                                                                                                  u ,~
                                                                                                                     v et w
                                                                                                                          ~.

Trilinéarité, antisymétrie, expression dans une base or-                 Les démonstrations sont hors programme.
thonormée directe.



© Ministère de l’Enseignement supérieur, de la Recherche et de l’Innovation, 2021                            Mathématiques PTSI
http://www.enseignementsup-recherche.gouv.fr                                                                              19/31

<!-- p. 21 -->
C ONTENUS                                                C APACITÉS & C OMMENTAIRES
Condition de coplanarité de trois vecteurs.

e) Plans et droites

Différents modes de définition d’un plan : par un point            Notation A + Vect(~
                                                                                     u ,~
                                                                                        v ).
et deux vecteurs non colinéaires, un point et un vecteur
normal, trois points non alignés.
Représentation paramétrique et équation cartésienne.               Application à des problèmes de régionnement de l’espace.
                                                                   Exemples de problèmes d’intersections de plusieurs
                                                                   plans.
Différents modes de définition d’une droite : par un point
et un vecteur directeur, par deux points distincts, comme
intersection de deux plans.
Représentation paramétrique et système d’équations car-
tésiennes.
Projeté orthogonal d’un point sur une droite ou un plan.           Application à des calculs de distances.
                                                                   Exemples de problèmes d’intersection.

f ) Sphères

Équation cartésienne d’une sphère en repère ortho-                 Exemples de problèmes d’intersection.
normé.
```

# Autres mentions

## Rôle de la géométrie dans le programme (lignes 205-209)

```text
que les probabilités sont introduites au second semestre. Si la géométrie n’apparaît explicitement que dans la section
« Géométrie du plan et de l’espace », son importance va au-delà comme outil de représentation des objets du programme.
Ainsi, le programme préconise le recours à des figures géométriques pour l’étude des nombres complexes, l’algèbre
linéaire, les espaces euclidiens, les fonctions d’une variable réelle. Les notions de géométrie affine et euclidienne
étudiées au lycée sont reprises dans un cadre plus général.
```

## Présentation de la section (lignes 223-225)

```text
La section de géométrie prolonge l’étude du plan et de l’espace faite au lycée, en y ajoutant notamment produit vectoriel
et produit mixte. Elle permet d’illustrer géométriquement la théorie des systèmes linéaires et de renforcer l’intuition
géométrique en lien avec l’étude des espaces vectoriels abstraits.
```

## Petits systèmes linéaires (lignes 428-432)

```text
Système linéaire à coefficients réels de deux ou trois équa-       Interprétation géométrique : intersection de droites
tions à deux ou trois inconnues.                                   dans R2 , de plans dans R3 .
Algorithme du pivot et mise en évidence des opérations             Notations L i $ L j , L i √ ∏L i (∏ 6= 0), L i √ L i + ∏L j .
élémentaires.
```

## Module d'un nombre complexe (lignes 499-501)

```text
Module.                                                            Interprétation géométrique de |z ° z 0 |, cercles et disques.
Relation |z|2 = zz, module d’un produit, d’un quotient.
Inégalité triangulaire, cas d’égalité.
```

## Interprétation géométrique des nombres complexes (lignes 544-552)

```text
h) Interprétation géométrique des nombres complexes

Interprétation géométrique des module et arguments                 Traduction de l’alignement, de l’orthogonalité.
    c °a
de        .
    b°a
Interprétation géométrique des applications z 7! az et             Il s’agit d’introduire certaines transformations du plan :
z 7! z + b pour (a, b) 2 C§ £ C.                                   translations, homothéties, rotations.
Interprétation géométrique de la conjugaison.                      L’étude générale des similitudes est hors programme.
```

## Projections et symétries (lignes 1515-1516)

```text
Projection ou projecteur, symétrie : définition géomé-                   On incite les étudiants à se représenter géométriquement
trique, caractérisation par p 2 = p, par s 2 = id.                       ces notions par des figures en dimension 2 et 3.
```

## Matrice d'une rotation (lignes 1579-1581)

```text
Matrice d’un vecteur, d’une famille de vecteurs dans une           Exemple : matrice d’une rotation vectorielle du plan,
base, d’une application linéaire dans un couple de bases,          d’une homothétie.
d’un endomorphisme dans une base.
```

## Déterminant et géométrie (lignes 1642-1645)

```text
Le déterminant est présenté dans sa version matricielle. L’interprétation géométrique en terme d’aire et de volume
algébrique est faite via le produit mixte défini dans la section « Géométrie du plan et de l’espace ». Les capacités attendues
sont la connaissance et l’utilisation des propriétés du déterminant permettant un calcul simple via des opérations
élémentaires. Tout excès de technicité est exclu et l’outil informatique est utilisé dès que le calcul s’avère trop lourd. Le
```

## Déterminant et produit mixte (lignes 1652-1661)

```text
Il existe une unique application f : Mn (K) ! K vérifiant          La démonstration de ce théorème pour n 4 et la notion
les trois propriétés suivantes :                                   générale de forme multilinéaire sont hors programme.
  i. f est linéaire par rapport à chacune des colonnes de          Pour n 2 {2, 3}, on fait le lien avec le produit mixte de deux
     sa variable ;                                                 ou trois vecteurs.
                                                                   On notera det(A) le nombre f (A) pour toute matrice A
 ii. f est antisymétrique par rapport aux colonnes de sa
                                                                   de Mn (K).
     variable ;
iii. f (I n ) = 1.
```

## Déterminant d'une famille de vecteurs (lignes 1681-1684)

```text
c) Déterminant d’une famille de vecteurs, d’un endomorphisme

Déterminant d’une famille de vecteurs dans une base.               La formule de changement de base pour un déterminant
Caractérisation des bases.                                         est hors programme.
```

## Boules du plan (lignes 2034-2037)

```text
a) Ouverts de R2 , fonctions continues

Boules de R2 muni de la norme euclidienne canonique.
Ouverts.
```

Recherche sans résultat dans tout le programme : Cauchy-Schwarz, plan médiateur, perpendiculaire commune, double produit vectoriel, coordonnées sphériques.
