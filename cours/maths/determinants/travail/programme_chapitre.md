# Programme officiel : section Déterminants (recopiée telle quelle)

Recopie brute des programmes convertis. Artefacts de conversion à lire ainsi : « ! » = →, « 2 » entre deux objets = ∈, « ∏ » = λ, « n 4 » = n ⩾ 4, « n ° p » = n − p, « F » isolé = marqueur de la mise en page du PDF (sans contenu).

## Niveau 1 : PTSI (sources/maths/programme_1.md, p. PDF 25-26)

```
Matrices et déterminants
Les objectifs de cette section sont les suivants :
  – présenter les liens entre applications linéaires et matrices, de manière à exploiter les changements de registres
     (géométrique, numérique, formel) ;
  – étudier l’effet d’un changement de bases sur la représentation matricielle d’une application linéaire et d’un vecteur ;
F – introduire la notion de déterminant d’une matrice carrée et en établir les principales propriétés.F
[…]
F B - Déterminants
Le déterminant est présenté dans sa version matricielle. L’interprétation géométrique en terme d’aire et de volume
algébrique est faite via le produit mixte défini dans la section « Géométrie du plan et de l’espace ». Les capacités attendues
sont la connaissance et l’utilisation des propriétés du déterminant permettant un calcul simple via des opérations
élémentaires. Tout excès de technicité est exclu et l’outil informatique est utilisé dès que le calcul s’avère trop lourd. Le
vocabulaire des formes multilinéaires alternées, le groupe symétrique et les formules de Cramer sont hors programme.

                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Déterminant d’une matrice carrée

Il existe une unique application f : Mn (K) ! K vérifiant          La démonstration de ce théorème pour n 4 et la notion
les trois propriétés suivantes :                                   générale de forme multilinéaire sont hors programme.
  i. f est linéaire par rapport à chacune des colonnes de          Pour n 2 {2, 3}, on fait le lien avec le produit mixte de deux
     sa variable ;                                                 ou trois vecteurs.
                                                                   On notera det(A) le nombre f (A) pour toute matrice A
 ii. f est antisymétrique par rapport aux colonnes de sa
                                                                   de Mn (K).
     variable ;
iii. f (I n ) = 1.


b) Propriétés du déterminant

Le déterminant d’une matrice ayant deux colonnes égales
est nul.
Expression de det(∏A) pour ∏ 2 K et A 2 Mn (K).
Effet sur un déterminant des opérations élémentaires en            Les étudiants doivent savoir calculer un déterminant par
colonnes.                                                          opérations élémentaires sur les colonnes.
Déterminant d’une matrice triangulaire.
Une matrice carrée est inversible si et seulement si son
déterminant est non nul.
Déterminant d’un produit de matrices carrées.                      La démonstration est hors programme.
Déterminant de l’inverse.
Déterminant de la transposée.                                      La démonstration est hors programme.
                                                                   Le déterminant vérifie les mêmes propriétés vis-à-vis des
                                                                   lignes que des colonnes.
Développement par rapport à une colonne ou une ligne               La démonstration n’est pas exigible.
du déterminant d’une matrice.                                      La notion de comatrice est hors programme.

c) Déterminant d’une famille de vecteurs, d’un endomorphisme

Déterminant d’une famille de vecteurs dans une base.               La formule de changement de base pour un déterminant
Caractérisation des bases.                                         est hors programme.
Déterminant d’un endomorphisme. Caractérisation des                Traduction sur le déterminant d’un endomorphisme des
automorphismes.                                                    propriétés relatives au déterminant d’une matrice. F

```

## Niveau 2 : PT (sources/maths/programme_2.md, p. PDF 8)

```
B - Déterminants

Le déterminant est présenté dans sa version matricielle. L’interprétation géométrique en termes d’aire et de volume
algébrique est faite via le produit mixte défini en première année. Les capacités attendues sont la connaissance et
l’utilisation des propriétés du déterminant permettant un calcul simple via des opérations élémentaires. Tout excès
de technicité est exclu et l’outil informatique est utilisé dès que le calcul s’avère trop lourd. Le vocabulaire des formes
multilinéaires alternées, le groupe symétrique et les formules de Cramer sont hors programme.

                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Déterminant d’une matrice carrée

Il existe une unique application det : Mn (K) ! K véri-            La démonstration de ce théorème pour n 4 et la notion
fiant les trois propriétés suivantes :                             générale de forme multilinéaire sont hors programme.
  i. det est linéaire par rapport à chacune des colonnes           Pour n 2 {2, 3}, on fait le lien avec le produit mixte de deux
     de sa variable ;                                              ou trois vecteurs.

 ii. det est antisymétrique par rapport aux colonnes de
     sa variable ;
iii. det(I n ) = 1.


b) Propriétés du déterminant

Le déterminant d’une matrice ayant deux colonnes égales
est nul.
Expression de det(∏A) pour ∏ 2 K et A 2 Mn (K).
Effet sur un déterminant des opérations élémentaires en            Les étudiants doivent savoir calculer un déterminant par
colonnes.                                                          opérations élémentaires sur les colonnes.
Déterminant d’une matrice triangulaire.
Une matrice carrée est inversible si et seulement si son           Le déterminant d’une matrice carrée est nul si et seule-
déterminant est non nul.                                           ment si la famille de ses colonnes est liée.
Déterminant d’un produit de matrices carrées.                      La démonstration est hors programme.
Déterminant de l’inverse.
Déterminant de la transposée.                                      La démonstration est hors programme.
                                                                   Le déterminant vérifie les mêmes propriétés vis-à-vis des
                                                                   lignes que des colonnes.
Développement par rapport à une colonne ou une ligne               La démonstration n’est pas exigible.
du déterminant d’une matrice.                                      La notion de comatrice est hors programme.

c) Déterminant d’une famille de vecteurs, d’un endomorphisme

Déterminant d’une famille de vecteurs dans une base.               La formule de changement de base pour un déterminant
Caractérisation des bases.                                         est hors programme.
Déterminant d’un endomorphisme. Caractérisation des                Traduction sur le déterminant d’un endomorphisme des
automorphismes.                                                    propriétés relatives au déterminant d’une matrice.

```

## Mentions du déterminant ailleurs dans le programme PT (pour information)

```
première année, introduit la notion de déterminant en dimension quelconque et aboutit à une solide étude de la
b) Polynôme caractéristique
Polynôme caractéristique d’une matrice carrée, d’un en-            Notations ¬ A , ¬ f .
domorphisme d’un espace vectoriel de dimension finie.
Les valeurs propres d’un endomorphisme de dimension
finie sont les racines de son polynôme caractéristique.
                                                                   Expressions du déterminant et de la trace d’un endomor-
                                                                   phisme trigonalisable, d’une matrice trigonalisable en
Déterminant d’une matrice orthogonale, d’une isométrie
                                                                   La formule donnant la courbure à partir du déterminant
Nature d’un point critique.                                        Classification à l’aide du déterminant et de la trace de la
```
